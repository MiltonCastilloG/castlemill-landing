---
name: close-task
description: Archive compact current-task context into task-archive/<slug>/summary.yaml and delete current-task/.
type: subagent
subagent: close-task
tools:
  read: true
  write: true
  delete: true
  shell: true
  grep: false
  glob: true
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

# Close task

This command launches a **subagent**, not inline parent work.

Launch the **close-task** subagent (`.cursor/agents/close-task.md`) in an isolated context via the Task tool or `/close-task` subagent invocation. Pass all user text after this command as the subagent prompt. Do not execute the workflow in the parent agent.

The subagent reads `.cursor/skills/close-task/SKILL.md` and `.cursor/skills/close-task/archive-format.md`. Its `tools` frontmatter defines allowed tools — the subagent must not use any tool marked `false`.

## Examples

```
/close-task worktrees/hero-section
```

Output is:

```
task-archive/hero-section/summary.yaml
```

After writing the archive, the subagent deletes:

```
worktrees/hero-section/current-task/
```
