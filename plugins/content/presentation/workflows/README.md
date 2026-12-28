# Workflows

Each file here is a workflow that Claude Code runs in the background with many agents at once. They need the Workflow tool, which is in Claude Code (terminal, desktop and IDE). In the Claude app the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/presentation:deck-polish-loop` | Review a deck, fix the named slides, review again, up to three rounds | `deck_dir` | `max_rounds` |
| `/presentation:storyline-options` | Three storylines written blind, ranked by three listeners | `brief_path` |  |
| `/presentation:presentation-talk-forge` | Three storylines drafted blind and attacked by listeners, then (with `chosen_storyline`) every slide with spoken notes, timed, refuted and fixed up to three rounds | `deck_dir` | `minutes`, `chosen_storyline` |
| `/presentation:team-room` | Run one debate room: blind positions, anonymous attacks, then a judge from outside the room. | `room_type` | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

When a result has a `files` list, write each entry to its `path` with its exact `content`.
