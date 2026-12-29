# Workflows

Each file is a workflow that Claude Code runs with several agents at once. They need the Workflow tool (Claude Code in the terminal, desktop or IDE). In the Claude app, the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/taswiq:taswiq-campaign` | Buyer and rival research in parallel, two blind plans, funnel and budget math, a judge who picks and fills a 28-day calendar | `brief_path`, `today` | `workdir`, `plugin_dir` |
| `/taswiq:team-room` | One debate room: blind positions, anonymous attacks, a judge from outside | `room_type` (`positioning-room`, `channel-room`) | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

A campaign run is about 6 agent runs.
