# Tetris microservice integration

Slug: `tetris-microservice-integration`. Branch: `feature/tetris-microservice-integration`. Type: feature.

## Story

/tetris route · iframe embed of tetris-clone-frp's transparent-chrome contract · configurable microservice origin · Play Tetris nav retargeted

## Outcome

Target: `main`. Pushed branch: `feature/tetris-microservice-integration`.

## Process

**Describe.** Story: visiting /tetris renders the sibling tetris-clone-frp microservice; Play Tetris nav item links there.

**Spec.** New /tetris route consumes tetris-clone-frp's documented transparent-chrome embed contract via a configurable origin env var; playTetris nav item retargeted; no new deps, no-commit.

**Subtasks.** 11-item checklist: route, env-configured origin, iframe embed, nav retarget, Header test update, `.env.example` entry, component tests, lint/test/build.

**Execute.** All subtasks done: /tetris route with iframe embed sized to fill the page, origin read from a new public env var (documented in `.env.example`), playTetris nav item retargeted from `/coming-soon` to `/tetris`, Header test updated, new Tetris component tests added, lint/test/build green.

**Fix.** Prettier formatting fixed on 3 files (`Tetris.tsx`, `Header.test.tsx`, `LandingBanner.test.tsx`); format:check/lint/test re-verified clean. 5 pre-existing, unrelated `dom.test.ts` failures left out of scope.

**Review.** sheep-review verified the feature diff (9 files) matches spec exactly, fix-pass changes correctly scoped, pre-commit hook passes clean end-to-end.

**Sync.** Initial sync blocked by a pre-existing husky pre-commit failure: stray `pnpm-lock.yaml`/`pnpm-workspace.yaml` plus pnpm-installed `node_modules` broke `@rushstack/eslint-patch` resolution. Confirmed unrelated to this task's diff — reproduced on the base commit with zero changes. Fixed by removing the stray pnpm artifacts, a clean `npm install` against the existing `package-lock.json`, and formatting `CONTRIBUTING.md` with Prettier. Commit `ae0f309` "feat: integrate tetris microservice into landing page" created, pre-commit hook passed clean. `origin/main` was already an ancestor, so no merge was needed. Pushed `feature/tetris-microservice-integration` with upstream tracking set up.

## Decisions

- **Pre-commit hook failure scope.** Treated as a pre-existing repo issue unrelated to this task's diff (reproduced on base commit with zero changes), fixed as part of the sync fix pass rather than folded into the feature diff.
- **Post-sync checklist correction.** A trivial 3-line checklist-bookkeeping correction applied after sync completed, with user approval.
- **PR.** None opened — out of scope for sync; branch pushed with upstream tracking only.

## Suggestions

- **Sync.** When a pre-commit hook fails on a task's first sync attempt, check whether it reproduces on the unmodified base commit before assuming the task's diff caused it — stray package-manager artifacts (pnpm files alongside an npm-managed repo) can break hook tooling independent of any feature work. Evidence: stray `pnpm-lock.yaml`/`pnpm-workspace.yaml` plus pnpm-installed `node_modules` broke `@rushstack/eslint-patch` resolution; reproduced on the base commit with zero changes, confirming it predated this task.
