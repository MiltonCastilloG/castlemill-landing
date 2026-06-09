---
name: plan-maker
description: Read a YAML spec and write a YAML plan to current-task/plans/<slug>.yaml for /execute-plan.
type: subagent
subagent: plan-maker
tools:
  read: true
  write: true
  delete: false
  shell: false
  grep: true
  glob: true
  semantic_search: true
  task: false
  web_search: false
  web_fetch: false
  mcp: false
  ask_question: true
  todo_write: true
  generate_image: false
  switch_mode: false
---

# Plan maker

This command launches a **subagent**, not inline parent work.

Launch the **plan-maker** subagent (`.cursor/agents/plan-maker.md`) in an isolated context via the Task tool or `/plan-maker` subagent invocation. Pass all user text after this command as the subagent prompt. Do not execute the workflow in the parent agent.

The subagent reads `.cursor/skills/plan-maker/SKILL.md`, `.cursor/skills/spec-maker/spec-format.md`, `.cursor/skills/execute-plan/plan-format.md`, and optional `current-task/current-task-context.yaml`. Its `tools` frontmatter defines allowed tools — the subagent must not use any tool marked `false`.

## Examples

```
/plan-maker worktrees/hero-section @current-task/specs/hero-section.yaml
```

```
/plan-maker worktrees/footer-bug @current-task/specs/footer-bug.yaml
```

After the plan is written, run:

```
/execute-plan worktrees/hero-section @current-task/plans/hero-section.yaml
```
