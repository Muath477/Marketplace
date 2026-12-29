# Workflows

Each file is a workflow that Claude Code runs with several agents at once. They need the Workflow tool (Claude Code in the terminal, desktop or IDE). In the Claude app, the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/qudurat:qudurat-practice-set` | A writer makes original questions, a second agent solves them without the key, and only the ones both agree on are kept | `exam`, `section`, `plugin_dir` | `count`, `level`, `workdir` |
| `/qudurat:team-room` | One debate room: blind positions, anonymous attacks, a judge from outside | `room_type` (`question-room`) | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

A practice set is 3 agent runs.
