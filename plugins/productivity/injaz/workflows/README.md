# Workflows

Each file is a workflow that Claude Code runs with several agents at once. They need the Workflow tool (Claude Code in the terminal, desktop or IDE) and the Gmail and Google Calendar connectors. In the Claude app, the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/injaz:injaz-morning` | Calendar and inbox read in parallel, tasks placed between meetings, a skeptic cuts the overload, a one-page morning brief | `today`, `now` (ISO with offset), `plugin_dir` | `workdir`, `plugin_dir` |
| `/injaz:team-room` | One debate room: blind positions, anonymous attacks, a judge from outside | `room_type` (`priority-room`) | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

A morning run is 5 agent runs. Nothing is sent, accepted or deleted.
