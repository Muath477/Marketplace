# Workflows

Each file is a workflow that Claude Code runs with several agents at once. They need the Workflow tool (Claude Code in the terminal, desktop or IDE). In the Claude app, the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/lugha:lugha-weekly` | Count the week's repeated mistakes, build drills for the top three, check every answer key | `writing_path`, `plugin_dir` | `workdir` |
| `/lugha:team-room` | One debate room: blind positions, anonymous attacks, a judge from outside | `room_type` (`method-room`) | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

A weekly run is 3 agent runs.
