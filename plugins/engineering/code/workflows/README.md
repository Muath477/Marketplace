# Workflows

Each file here is a workflow that Claude Code runs in the background with many agents at once. They need the Workflow tool, which is in Claude Code (terminal, desktop and IDE). In the Claude app the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/code:code-build` | Build a small feature test-first from a scope card, then have five reviewers check it | `task` | `target_dir`, `allowed_files`, `max_code_lines`, `test_command` |
| `/code:code-debug-flow` | Debate three possible causes of a bug, prove the real one, fix it once and lock a regression test | `bug_description` | `workdir`, `repro_command` |
| `/code:code-gate-panel` | Five reviewers read the same code blind, answer each other, and a manager gives one verdict | `target_path` | `scope_path`, `test_command` |
| `/code:code-simplify-flow` | Simplify working code without changing its behavior, with tests before and after | `target_path` | `test_command` |

When a result has a `files` list, write each entry to its `path` with its exact `content`.
