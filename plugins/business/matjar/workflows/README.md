# Workflows

Each file is a workflow that Claude Code runs with several agents at once. They need the Workflow tool (Claude Code in the terminal, desktop or IDE) and the store's official connector. In the Claude app, the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/matjar:matjar-audit` | Read the store read-only, audit pages, prices and reviews in parallel, keep only proven findings | `store`, `plugin_dir` | `workdir` |
| `/matjar:team-room` | One debate room: blind positions, anonymous attacks, a judge from outside | `room_type` (`offer-room`) | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

An audit is 5 agent runs. Nothing in the store changes.
