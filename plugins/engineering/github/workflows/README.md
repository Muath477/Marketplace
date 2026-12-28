# Workflows

Each file here is a workflow that Claude Code runs in the background with many agents at once. They need the Workflow tool, which is in Claude Code (terminal, desktop and IDE). In the Claude app the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/github:github-repo-glowup` | Audit several repositories, three blind proposals each, refuters drop anything invented, and a change plan per repository. Writes nothing | `repos` | `local_paths`, `owner_name` |
| `/github:repo-audit` | Check a repository's commit authorship, GitHub Actions security and public files in parallel. Read only | nothing | `repo_path`, `repo_slug` |
| `/github:pr-check-flow` | Three readers from different sides, every finding challenged | `change` | `repo_dir`, `request` |
| `/github:team-room` | Run one debate room: blind positions, anonymous attacks, then a judge from outside the room. | `room_type` | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

When a result has a `files` list, write each entry to its `path` with its exact `content`.
