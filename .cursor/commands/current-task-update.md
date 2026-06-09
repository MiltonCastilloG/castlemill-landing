---
name: current-task-update
description: Update current-task/current-task-context.yaml from Nicki's compact workflow summary.
type: subagent
subagent: current-task-update
tools:
  read: true
  write: true
  delete: false
  shell: false
  grep: false
  glob: false
  semantic_search: false
  task: false
  web_search: false
  web_fetch: false
  mcp: false
  ask_question: true
  todo_write: true
  generate_image: false
  switch_mode: false
---

# Update current task context

This command launches a **subagent**, not inline parent work.

Launch the **current-task-update** subagent (`.cursor/agents/current-task-update.md`) in an isolated context via the Task tool or `/current-task-update` subagent invocation. Pass all user text after this command as the subagent prompt. Do not execute the workflow in the parent agent.

The subagent reads `.cursor/skills/current-task-update/SKILL.md` and `.cursor/skills/current-task-update/current-task-context-format.md`. Its `tools` frontmatter defines allowed tools — the subagent must not use any tool marked `false`.

## Examples

```
/current-task-update worktrees/hero-section

worktree: worktrees/hero-section
completed_step: spec
completed_status: complete
artifact: current-task/specs/hero-section.yaml
next_step: plan
open_questions: []
summary: Spec captured requirements and acceptance criteria.
```

Output is:

```
current-task/current-task-context.yaml
```
