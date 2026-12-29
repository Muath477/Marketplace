# Workflows

Each file is a workflow that Claude Code runs with several agents at once. They need the Workflow tool (Claude Code in the terminal, desktop or IDE). In the Claude app, the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/riyada:riyada-validate` | Market analyst, customer voice and investor skeptic test the idea in parallel, a checker recomputes the numbers, a judge scores it out of 50 | `idea_path`, `today` | `workdir`, `plugin_dir` |
| `/riyada:team-room` | One debate room: blind positions, anonymous attacks, a judge from outside | `room_type` (`idea-court`, `pricing-room`, `pitch-room`) | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

A validation is about 5 agent runs. A room is 7 to 13.
