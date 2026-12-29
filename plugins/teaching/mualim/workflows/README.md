# Workflows

Each file is a workflow that Claude Code runs with several agents at once. They need the Workflow tool (Claude Code in the terminal, desktop or IDE). In the Claude app, the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/mualim:mualim-lesson` | Lesson plan with timing, a three-level worksheet, an exit quiz solved blind by a second agent, a review for weak and strong students, one lesson pack | `topic`, `grade`, `plugin_dir` | `source_path`, `lesson_minutes`, `workdir` |
| `/mualim:team-room` | One debate room: blind positions, anonymous attacks, a judge from outside | `room_type` (`lesson-room`) | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

A lesson pack is 5 agent runs.
