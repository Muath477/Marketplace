# Workflows

Each file is a workflow that Claude Code runs with several agents at once. They need the Workflow tool (Claude Code in the terminal, desktop or IDE). In the Claude app, the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/bayan:bayan-analyze` | Profile, three analysts from three angles, a skeptic who reruns every tool call, then the Arabic findings | `data_path` | `question`, `workdir`, `plugin_dir` |
| `/bayan:team-room` | One debate room: blind positions, anonymous attacks, a judge from outside | `room_type` (`insight-room`, `chart-room`) | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

An analysis is about 6 agent runs.
