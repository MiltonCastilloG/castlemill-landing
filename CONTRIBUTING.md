# Contributing to castlemill-landing

This document describes how to work on the CastleMill landing page and how we keep project practices written down. **Treat it as a living guide:** when you add a workflow, folder, or convention, update the relevant section here in the same change (or in a follow-up PR if the scope is large).

For install, dev server, and static export to S3, see [README.md](README.md).

## Prerequisites

- Node.js and npm (versions aligned with what the team uses for Next.js 15; lockfile is `package-lock.json`).

## Local workflow

```bash
npm install
npm run dev
```

- App router entry: [app/](app/).
- Development URL: `http://localhost:3000` (default Next.js port).

## Checks before you open a PR

Run these locally; extend this list here when we add CI or new scripts.

| Command                 | Purpose                                 |
| ----------------------- | --------------------------------------- |
| `npm run lint`          | ESLint across the repo (`eslint .`)     |
| `npm run format:check`  | Prettier formatting validation          |
| `npm test`              | Unit/component tests with Vitest        |
| `npm run test:coverage` | Coverage report + threshold enforcement |
| `npx tsc --noEmit`      | TypeScript type-check                   |
| `npm run build`         | Production build                        |
| `npm run deploy:s3`     | Build + sync `out/` to S3               |

If you change static export behavior, run `npm run build` and confirm output under `out/` as in the README.
Deploy values should live in local `.env` (you can use `.env.example` as template).

### Coverage policy

Coverage is enforced with Vitest (`npm run test:coverage`) using V8 provider.

- Global thresholds: lines/statements `75`, functions `50`, branches `50`.
- `src/features/**/*.{ts,tsx}`: lines/statements `90`, functions `80`, branches `70`.
- `src/components/**/*.{ts,tsx}`: lines/statements `70`, functions `50`, branches `50`.

Scope notes:

- Included for coverage: `app/**/*.{ts,tsx}` and `src/**/*.{ts,tsx}`.
- Excluded from coverage: test files, barrel files (`index.ts`), and `src/test/**` helpers.

## Project layout

| Path                               | Role                                                                 |
| ---------------------------------- | -------------------------------------------------------------------- |
| [app/](app/)                       | Next.js App Router: `layout.tsx`, `page.tsx`, global styles          |
| [src/components/](src/components/) | UI components                                                        |
| [src/config/](src/config/)         | App-wide static configuration/constants (no runtime behavior)        |
| [src/hooks/](src/hooks/)           | React hooks (e.g. observable state helpers)                          |
| [src/features/](src/features/)     | Encapsulated features (state + behavior), including translation/i18n |

### Choosing `src/config` vs `src/features`

Use these rules when deciding where shared modules belong:

- Put app-wide static constants/config in `src/config/` (for example route maps, fixed limits, environment-independent constants).
- Keep `src/components/` focused on UI and component-local data/translations.
- Move a concern to `src/features/<name>/` once it gains behavior/state/hooks/services, even if it started as config.

### Adding new `src/features` modules

Prefer a dedicated subfolder per concern (e.g. `translation/`, future `analytics/`) with:

- **Internal files** — config/types, store, hooks, helpers as needed.
- **Barrel file** — `index.ts` re-exports the public API so app code imports from one path (e.g. `@/features/translation` or `../features/translation`).

Update the table in this section when you introduce a new top-level area under `src/features/` or materially change `app/` / `src/` structure.

### Translation / i18n (`src/features/translation`)

Current layout:

- `config.ts` — `Language` type, defaults, shared types.
- `store.ts` — RxJS `BehaviorSubject` for the active language (`language$`, `setLanguage`, etc.).
- `useTranslations.ts` — `useTranslations(translations)` hook that binds component-local dictionaries to the observable language.
- `index.ts` — public feature API (hooks + store).

When adding strings:

1. Create/extend a component-local `translations.ts` with a typed dictionary for that component’s keys.
2. Call `useTranslations(componentTranslations)` inside the component to access `t(key)` values.
3. For app-wide navigation labels, keep IDs/routes in `src/config/navigation/items.ts` and labels in `src/config/navigation/translations.ts`, then resolve labels via `useTranslations` in UI code.

Document here if we later adopt a different i18n approach or move persistence (e.g. URL, cookie) into this module.

### Theme color tokens

Color styling should use semantic Tailwind tokens instead of hardcoded palette shades where possible.

- Define/update semantic tokens in [tailwind.config.ts](tailwind.config.ts) under `theme.extend.colors`.
- Use `primary` tokens for global body/theme surfaces and shared body text roles.
- Use `secondary` tokens for footer-like/accent surfaces and matching UI surfaces.
- Prefer semantic classes (for example `bg-primary`, `dark:bg-primary-dark`, `border-secondary-border`, `dark:border-secondary-borderDark`) over raw classes like `bg-lime-50` / `dark:bg-teal-950`.
- Keep border tokens consistent with their surface role unless there is a clear, intentional design reason to diverge.
- When introducing a new color role, document its intent here in `CONTRIBUTING.md` in the same PR.

## Starting parallel task work

Use the `/start-task` slash command in Cursor to spin up isolated git worktrees. The agent pulls `main` first, classifies each work item, and creates one worktree per item under `worktrees/<slug>`.

### Usage

```
/start-task redesign hero section, fix footer link on mobile, chore: add worktree docs
```

Work items can be comma-separated. Prefixes like `fix:` or `chore:` help classification; otherwise the agent infers the type.

### Layout

| Path                             | Role                                           |
| -------------------------------- | ---------------------------------------------- |
| `worktrees/<slug>/`              | Local git worktree for one branch (gitignored) |
| `.cursor/agents/start-task.md`   | Subagent definition (YAML frontmatter)         |
| `.cursor/commands/start-task.md` | Slash command — launches the subagent          |
| `.cursor/skills/start-task/`     | Agent skill + `scripts/start-worktrees.sh`     |

### Branch prefixes

| Type     | Prefix      | Example branch                |
| -------- | ----------- | ----------------------------- |
| Feature  | `feature/`  | `feature/hero-section`        |
| Fix      | `fix/`      | `fix/footer-link-404`         |
| Chore    | `chore/`    | `chore/update-eslint`         |
| Docs     | `docs/`     | `docs/contributing-worktrees` |
| Refactor | `refactor/` | `refactor/extract-footer`     |
| Test     | `test/`     | `test/hero-coverage`          |
| Perf     | `perf/`     | `perf/lazy-load-images`       |

Worktree folders use the slug only (e.g. `worktrees/hero-section`); the branch keeps the prefix (e.g. `feature/hero-section`).

### After worktrees are created

1. `cd worktrees/<slug> && npm install` in each new worktree (worktrees do not share `node_modules`).
2. Open a new Cursor window rooted at the worktree path for isolated work.
3. Run `/spec-maker` to define requirements, then `/plan-maker`, `/execute-plan`, `/review-execution`, and `/review-triage` (see below).
4. Run the [checks before you open a PR](#checks-before-you-open-a-pr) from that worktree.

## Agent workflow pipeline

Nicki is the read-only orchestrator for the task workflow. It asks before each leaf-agent transition, invokes the next agent, passes the prior artifact plus task context, then calls `/current-task-update` to persist workflow state.

Leaf commands remain usable directly. When orchestrated by Nicki, they receive `current-task/current-task-context.yaml` as shared task context but do not edit it.

Ten leaf slash commands form a spec → plan → execute → review → triage → commit → push → merge → close pipeline. Each launches an isolated subagent (leaf worker — no nested delegation).

| Step             | Command                | Writes code?                                           | Output                                                           |
| ---------------- | ---------------------- | ------------------------------------------------------ | ---------------------------------------------------------------- |
| 1. Setup         | `/start-task`          | No                                                     | `worktrees/<slug>/`                                              |
| State update     | `/current-task-update` | No (only context YAML)                                 | `current-task/current-task-context.yaml`                         |
| 2. Spec          | `/spec-maker`          | No (only `current-task/specs/*.yaml`)                  | `current-task/specs/<slug>.yaml`                                 |
| State update     | `/current-task-update` | No (only context YAML)                                 | Updated `current-task/current-task-context.yaml`                 |
| 3. Plan          | `/plan-maker`          | No (only `current-task/plans/*.yaml`)                  | `current-task/plans/<slug>.yaml`                                 |
| State update     | `/current-task-update` | No (only context YAML)                                 | Updated `current-task/current-task-context.yaml`                 |
| 4. Execute       | `/execute-plan`        | Yes                                                    | Implemented changes + `current-task/executions/<slug>.yaml`      |
| State update     | `/current-task-update` | No (only context YAML)                                 | Updated `current-task/current-task-context.yaml`                 |
| 5. Review        | `/review-execution`    | No (only `current-task/reviews/*.yaml`)                | `current-task/reviews/<slug>.yaml`                               |
| State update     | `/current-task-update` | No (only context YAML)                                 | Updated `current-task/current-task-context.yaml`                 |
| 6. Triage review | `/review-triage`       | No (only validation, review-input, and next-step YAML) | `current-task/review-validations/rN-validation.yaml`             |
| State update     | `/current-task-update` | No (only context YAML)                                 | Updated `current-task/current-task-context.yaml`                 |
| 7. Commit        | `/commit-task`         | Yes (git commit only)                                  | Local commit + `current-task/commits/<slug>.yaml`                |
| State update     | `/current-task-update` | No (only context YAML)                                 | Updated `current-task/current-task-context.yaml`                 |
| 8. Push          | `/push-task`           | Yes (pre-push base merge + git push)                   | Remote branch + `current-task/pushes/<slug>.yaml`                |
| State update     | `/current-task-update` | No (only context YAML)                                 | Updated `current-task/current-task-context.yaml`                 |
| 9. Merge         | `/merge-task`          | Yes (merge into `main`, user-directed conflicts)       | Merge result + `current-task/merges/<slug>.yaml`                 |
| State update     | `/current-task-update` | No (only context YAML)                                 | Updated `current-task/current-task-context.yaml`                 |
| 10. Close        | `/close-task`          | Yes (archive + delete task context)                    | `task-archive/<slug>/summary.yaml`, then deletes `current-task/` |

Agent YAML artifacts for the active task live under `current-task/` inside each worktree:

```
worktrees/<slug>/current-task/
  current-task-context.yaml              # from /current-task-update
  specs/<slug>.yaml                    # from /spec-maker
  plans/<slug>.yaml                    # from /plan-maker
  executions/<slug>.yaml               # from /execute-plan
  reviews/<slug>.yaml                  # from /review-execution (approved + content)
  review-validations/rN-validation.yaml # from /review-triage
  review-inputs/rN-review.yaml         # guidance input for /review-execution
  next-steps/*.yaml                    # follow-up specs consumable by /plan-maker
  commits/<slug>.yaml                  # from /commit-task
  pushes/<slug>.yaml                   # from /push-task
  merges/<slug>.yaml                   # from /merge-task
```

Closed tasks are archived at the repository root:

```
task-archive/<slug>/summary.yaml        # from /close-task
```

```bash
# 1. Create worktrees
/start-task redesign hero section

# 2. Nicki persists task context with /current-task-update + a compact summary

# 3. Install deps in each new worktree
cd worktrees/hero-section && npm install

# 4. Define requirements
/spec-maker worktrees/hero-section redesign hero with headline, subcopy, CTA using semantic Tailwind tokens

# 5. Nicki updates context, then generates implementation plan from spec
/plan-maker worktrees/hero-section @current-task/specs/hero-section.yaml

# 6. Nicki updates context, then executes the plan and writes current-task/executions/hero-section.yaml
/execute-plan worktrees/hero-section @current-task/plans/hero-section.yaml

# 7. Nicki updates context, then reviews the implementation using spec, plan, execution handoff, and diff
/review-execution worktrees/hero-section

# 8. Nicki updates context, then validates review findings against the original task scope
/review-triage worktrees/hero-section

# 9. Nicki updates context, then creates a local commit
/commit-task worktrees/hero-section

# 10. Nicki updates context, then merges main into the branch and pushes it
/push-task worktrees/hero-section @current-task/commits/hero-section.yaml

# 11. Nicki updates context, then merges the pushed task branch into main
/merge-task worktrees/hero-section target: main

# 12. Nicki updates context, asks for feedback, then archives and deletes current-task/
/close-task worktrees/hero-section
```

Specs, plans, executions, reviews, review triages, review inputs, next-step specs, merge handoffs, commit handoffs, and push handoffs live under `current-task/` inside the worktree. You can commit them on the feature branch for review.

The context file is the canonical workflow state for Nicki. It records task identity, worktree scope, `current_step`, `next_step`, artifact paths, `open_questions`, and history. It intentionally has no broad task-level state enum; step pointers and history are the source of truth.

The plan file is the compact instruction contract from `/plan-maker` to `/execute-plan`. The execution file is the compact evidence contract from `/execute-plan` to `/review-execution`. The review file contains exactly `approved` (`true` or `false`) and `content` (pass summary or blocking issues). The review-triage file filters that review into findings that are valid for the current task, findings to discard, optional `current-task/next-steps/*.yaml` specs for important out-of-scope work, and optional `current-task/review-inputs/rN-review.yaml` guidance for rerunning review with `important-considerations`.

The commit file records the local commit SHA, message, included paths, excluded paths, and blockers if no commit was created. The push file records the pre-push base merge, remote branch, pushed commit SHA, upstream, conflict resolutions, and blockers if no push was performed. Commit and push are intentionally separate so publishing the branch remains an explicit step after the local commit is reviewable.

The merge file records the pushed task branch, target branch (`main` by default), conflicts, user-provided resolutions, checks, and blockers. Merge is intentionally after push: task work happens on its worktree branch, then `/merge-task` performs the first workflow step that integrates into `main`. Merge conflict resolution is user-directed: agents may summarize conflict hunks, but must ask before applying every conflicted file or hunk resolution.

The close archive is the compact long-term record of the task. It keeps task context, task definition, process/iterations, decisions, open questions, and suggestions for smoother future task development. `/close-task` writes `task-archive/<slug>/summary.yaml`, then deletes the worktree-local `current-task/` folder.

### Nicki orchestration

Use Nicki when you want the workflow controlled for you. Nicki:

- Reads workflow docs, general project docs, `current-task/current-task-context.yaml`, and task artifacts only.
- Does not write files, run shell commands, search source code, or edit application code.
- Asks before invoking each leaf agent.
- Invokes `/current-task-update` automatically after each completed leaf step except `/close-task`, which deletes `current-task/`.
- Stops and asks when `open_questions` is non-empty or context/artifacts disagree.

Nicki's canonical flow for new work:

```
start-task
current-task-update
spec-maker
current-task-update
plan-maker
current-task-update
execute-plan
current-task-update
review-execution
current-task-update
review-triage
current-task-update
commit-task
current-task-update
push-task
current-task-update
merge-task
current-task-update
close-task
```

If review triage produces valid blockers or next-step specs, Nicki asks whether to re-plan, execute a fix plan, rerun review with guidance, or start a follow-up task.

Nicki asks for explicit confirmation before every git side-effect transition:

- `commit-task` creates a local git commit.
- `push-task` merges `main` into the task branch, resolves conflicts only with user input, and pushes the branch to a remote.
- `merge-task` merges the pushed task branch into `main`.
- `close-task` writes `task-archive/<slug>/summary.yaml` and deletes `current-task/`.

Before invoking `close-task`, Nicki asks exactly: `Time for the feedback woof! Want?`

### Current task context

`/current-task-update` is the only writer for `current-task/current-task-context.yaml`. It consumes Nicki's compact summary after a step finishes.

Schema: [current-task-context-format.md](.cursor/skills/current-task-update/current-task-context-format.md).

Example fields:

```yaml
task:
  current_step: spec
  next_step: plan
  last_completed_step: start

open_questions: []
```

## Specifying work in a worktree

Use `/spec-maker` to analyze a task and write a structured YAML spec before any code exploration or planning. The agent defines **what** to build (requirements, scope, acceptance) — it does **not** name file paths or implementation steps.

### Usage

```
/spec-maker worktrees/hero-section redesign hero with headline, subcopy, and CTA using semantic Tailwind tokens
```

```
/spec-maker worktrees/footer-bug fix mobile nav link href from /about-us to /about
```

### Layout

| Path                             | Role                                                                     |
| -------------------------------- | ------------------------------------------------------------------------ |
| `.cursor/agents/spec-maker.md`   | Subagent definition (YAML frontmatter)                                   |
| `.cursor/commands/spec-maker.md` | Slash command — launches the subagent                                    |
| `.cursor/skills/spec-maker/`     | Agent skill + [spec-format.md](.cursor/skills/spec-maker/spec-format.md) |

Spec format is **YAML only** — documented in [spec-format.md](.cursor/skills/spec-maker/spec-format.md).

## Planning work in a worktree

Use `/plan-maker` to read a spec, explore the worktree codebase, and write a structured YAML implementation plan. The agent maps spec requirements to file-level steps in `current-task/plans/<slug>.yaml` — it does **not** edit application files.

### Usage

```
/plan-maker worktrees/hero-section @current-task/specs/hero-section.yaml
```

```
/plan-maker worktrees/footer-bug @current-task/specs/footer-bug.yaml
```

### Layout

| Path                             | Role                                   |
| -------------------------------- | -------------------------------------- |
| `.cursor/agents/plan-maker.md`   | Subagent definition (YAML frontmatter) |
| `.cursor/commands/plan-maker.md` | Slash command — launches the subagent  |
| `.cursor/skills/plan-maker/`     | Agent skill                            |

- Spec schema (input): [spec-format.md](.cursor/skills/spec-maker/spec-format.md)
- Plan schema (output): [plan-format.md](.cursor/skills/execute-plan/plan-format.md)

Plans should include `meta.worktree`, `meta.generated_by: plan-maker`, `meta.task`, `meta.spec`, constraints, and ordered `steps`. File actions (`create`, `modify`, `delete`) require `path` and exact `do` instructions; `verify` requires commands. Add `covers: [requirement-id]` when a step maps to spec requirements and review should trace that coverage.

## Executing a plan in a worktree

Use `/execute-plan` to run a YAML plan inside one worktree. The agent treats the worktree path as a **hard scope boundary** — it will not create, edit, or delete files outside that directory. It follows the plan step-by-step with minimal improvisation; ambiguous or out-of-scope steps trigger a question instead of a guess. At the end, it writes `current-task/executions/<slug>.yaml` so review can compare intended execution against the actual diff.

### Usage

Reference a plan file (preferred — produced by `/plan-maker`):

```
/execute-plan worktrees/hero-section @current-task/plans/hero-section.yaml
```

Or paste inline YAML:

```
/execute-plan worktrees/footer-bug

meta:
  worktree: footer-bug
  generated_by: plan-maker
  task: "fix mobile nav link href"

title: Fix footer mobile link
constraints:
  - no-commit
  - no-new-deps

steps:
  - id: fix-link
    action: modify
    path: src/components/Footer/Footer.tsx
    do: >
      Update the mobile nav link href from "/about-us" to "/about".
      Use the existing Link component pattern; do not change styling.

  - id: verify
    action: verify
    commands:
      - npm run lint
      - npm test -- Footer
```

### Layout

| Path                               | Role                                                                                                                                                |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.cursor/agents/execute-plan.md`   | Subagent definition (YAML frontmatter)                                                                                                              |
| `.cursor/commands/execute-plan.md` | Slash command — launches the subagent                                                                                                               |
| `.cursor/skills/execute-plan/`     | Agent skill + [plan-format.md](.cursor/skills/execute-plan/plan-format.md) + [execution-format.md](.cursor/skills/execute-plan/execution-format.md) |

Plan format is **YAML only** — documented in [plan-format.md](.cursor/skills/execute-plan/plan-format.md).

Execution format is **YAML only** — documented in [execution-format.md](.cursor/skills/execute-plan/execution-format.md). It records `meta`, touched `paths`, per-step status, verification evidence, deviations, open questions, hotspots, and optional review scope. It is a review map, not an approval.

## Reviewing execution in a worktree

Use `/review-execution` after `/execute-plan` to compare implementation against the spec, plan, execution handoff, and actual git diff. The agent runs verification checks, does **not** edit application code, and writes a YAML review with exactly `approved` and `content`.

### Usage

Auto-load spec, plan, and execution handoff from the worktree:

```
/review-execution worktrees/hero-section
```

Explicit references:

```
/review-execution worktrees/hero-section @current-task/specs/hero-section.yaml @current-task/plans/hero-section.yaml @current-task/executions/hero-section.yaml
```

With review guidance from `/review-triage`:

```
/review-execution worktrees/hero-section @current-task/review-inputs/r1-review.yaml
```

### Layout

| Path                                   | Role                                                                               |
| -------------------------------------- | ---------------------------------------------------------------------------------- |
| `.cursor/agents/review-execution.md`   | Subagent definition (YAML frontmatter)                                             |
| `.cursor/commands/review-execution.md` | Slash command — launches the subagent                                              |
| `.cursor/skills/review-execution/`     | Agent skill + [review-format.md](.cursor/skills/review-execution/review-format.md) |

Review format is **YAML only** — documented in [review-format.md](.cursor/skills/review-execution/review-format.md). Normal review output has only `approved` and `content`; guidance input from `/review-triage` may add `important-considerations`, which is input-only.

Review should use `current-task/executions/<slug>.yaml` as context, then independently inspect `git diff` and rerun verification. A missing execution file is a warning, not an automatic blocker, if the spec, plan, and diff provide enough information to review.

## Validating review scope

Use `/review-triage` after `/review-execution` to filter the review against the original task context. The agent reads `current-task/` (spec, plan, execution, review, and relevant source context), keeps valid in-scope findings, discards wrong or unrelated findings, and writes the next sequential validation YAML.

Important but out-of-scope findings should not block the current task. The validation agent writes those as normal spec YAML under `current-task/next-steps/`, so `/plan-maker` can consume them directly.

If the review is discarded or mostly invalid, the triage agent writes review guidance under `current-task/review-inputs/` using `approved`, `content`, and `important-considerations`. `/review-execution` can consume that file on a rerun, but still writes normal review output with only `approved` and `content`.

### Usage

Auto-load the review and current-task context:

```
/review-triage worktrees/hero-section
```

Explicit review:

```
/review-triage worktrees/hero-section @current-task/reviews/hero-section.yaml
```

### Layout

| Path                                | Role                                                         |
| ----------------------------------- | ------------------------------------------------------------ |
| `.cursor/agents/review-triage.md`   | Subagent definition (YAML frontmatter)                       |
| `.cursor/commands/review-triage.md` | Slash command — launches the subagent                        |
| `.cursor/skills/review-triage/`     | Agent skill + validation/review-guidance schemas             |
| `.cursor/skills/next-step-spec/`    | Format skill for follow-up specs consumable by `/plan-maker` |

Validation format is **YAML only** — documented in [validation-format.md](.cursor/skills/review-triage/validation-format.md).

Next-step specs are **YAML only** — documented in [next-step-spec](.cursor/skills/next-step-spec/SKILL.md), and use the same schema as [spec-format.md](.cursor/skills/spec-maker/spec-format.md).

Review guidance is **YAML only** — documented in [review-guidance-format.md](.cursor/skills/review-triage/review-guidance-format.md).

## Committing task work

Use `/commit-task` after review/triage says the task is ready, or when the user explicitly overrides blockers. The agent creates a **local commit only**, never pushes, and writes a commit handoff.

When orchestrated by Nicki, Nicki asks before invoking `/commit-task` because it creates a git commit. The commit should include task-relevant code changes plus committed task metadata such as `current-task/current-task-context.yaml`, specs, plans, executions, reviews, validations, review inputs, next-step specs, and merge handoffs. The commit handoff itself is written after the commit and remains local metadata for `/push-task`.

### Usage

```
/commit-task worktrees/hero-section
```

With a message hint:

```
/commit-task worktrees/hero-section message: Add hero section workflow
```

### Layout

| Path                              | Role                                                                          |
| --------------------------------- | ----------------------------------------------------------------------------- |
| `.cursor/agents/commit-task.md`   | Subagent definition (YAML frontmatter)                                        |
| `.cursor/commands/commit-task.md` | Slash command — launches the subagent                                         |
| `.cursor/skills/commit-task/`     | Agent skill + [commit-format.md](.cursor/skills/commit-task/commit-format.md) |

Commit format is **YAML only**. It records commit SHA, branch, message, included paths, excluded paths, checks, and blockers if no commit was created.

## Pushing task work

Use `/push-task` after `/commit-task`. The agent first merges `main` into the task branch, resolves conflicts only through the shared user-directed protocol, pushes the branch, never force-pushes, and writes a push handoff.

When orchestrated by Nicki, Nicki asks before invoking `/push-task` because it may create a pre-push merge commit and publishes the branch. `/push-task` may proceed with expected uncommitted local metadata from the previous step, such as `current-task/current-task-context.yaml` and `current-task/commits/<slug>.yaml`; it must stop for unrelated uncommitted changes.

### Usage

```
/push-task worktrees/hero-section @current-task/commits/hero-section.yaml
```

### Layout

| Path                                  | Role                                                                       |
| ------------------------------------- | -------------------------------------------------------------------------- |
| `.cursor/agents/push-task.md`         | Subagent definition (YAML frontmatter)                                     |
| `.cursor/commands/push-task.md`       | Slash command — launches the subagent                                      |
| `.cursor/skills/push-task/`           | Agent skill + [push-format.md](.cursor/skills/push-task/push-format.md)    |
| `.cursor/skills/conflict-resolution/` | Shared conflict-resolution protocol used when the pre-push merge conflicts |

Push format is **YAML only**. It records the pre-push base merge, remote, branch, pushed commit SHA, upstream, conflict resolutions, suggested next step, and blockers if no push was performed.

## Merging task work into main

Use `/merge-task` after `/push-task` to merge the pushed task branch into `main`. The agent may start the merge and inspect conflicts, but it must ask for explicit user input before resolving every conflicted file or hunk.

When orchestrated by Nicki, Nicki asks before invoking `/merge-task` because it integrates the pushed task branch into `main`. Merge is mandatory after push; if the pushed branch is already merged, `/merge-task` records a `no_op` merge handoff.

### Usage

```
/merge-task worktrees/hero-section
```

With an explicit target branch:

```
/merge-task worktrees/hero-section target: main
```

### Conflict resolution

For each conflict, the agent summarizes the conflict and asks the user whether to:

- Keep current branch version
- Keep source branch version
- Combine both
- Provide exact replacement text

The agent records every prompt and answer in `current-task/merges/<slug>.yaml`.

The conflict protocol lives in `.cursor/skills/conflict-resolution/SKILL.md` so `/merge-task` and `/push-task` use the same user-directed resolution rules without duplicating them.

### Layout

| Path                                  | Role                                                                       |
| ------------------------------------- | -------------------------------------------------------------------------- |
| `.cursor/agents/merge-task.md`        | Subagent definition (YAML frontmatter)                                     |
| `.cursor/commands/merge-task.md`      | Slash command — launches the subagent                                      |
| `.cursor/skills/merge-task/`          | Agent skill + [merge-format.md](.cursor/skills/merge-task/merge-format.md) |
| `.cursor/skills/conflict-resolution/` | Shared conflict-resolution protocol used by merge and push                 |

Merge format is **YAML only**. It records source/target branch, conflict files, user resolutions, checks, and blockers if merge did not complete.

## Closing task work

Use `/close-task` after `/merge-task` and after Nicki has updated context with the merge result. The agent writes a compact root-level archive and deletes the worktree-local `current-task/` folder.

Nicki must ask before invoking `/close-task` with: `Time for the feedback woof! Want?`

### Usage

```
/close-task worktrees/hero-section
```

### Layout

| Path                             | Role                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------ |
| `.cursor/agents/close-task.md`   | Subagent definition (YAML frontmatter)                                         |
| `.cursor/commands/close-task.md` | Slash command — launches the subagent                                          |
| `.cursor/skills/close-task/`     | Agent skill + [archive-format.md](.cursor/skills/close-task/archive-format.md) |

Archive format is **YAML only**. It writes `task-archive/<slug>/summary.yaml` with compact context, task definition, process/iterations, decisions, open questions, and suggestions. It does not copy the full `current-task/` tree.

To run the script manually:

```bash
.cursor/skills/start-task/scripts/start-worktrees.sh \
  "feature/hero-section:hero-section" \
  "fix/footer-bug:footer-bug"
```

## Commits and pull requests

- Prefer focused changes: one logical concern per PR when practical.
- PR descriptions should explain **what** changed and **why** in plain language, especially for UX or export/hosting impact.
- If your change introduces a new command, folder convention, or review expectation, **update this file** so the next contributor sees it.

## Changelog-style notes (optional)

You can append short dated bullets below when useful for the team (remove or trim if it gets noisy).

- **2025-03-22** — Initial `CONTRIBUTING.md`; documented the translation feature pattern and PR hygiene.
