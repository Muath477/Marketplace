# Workflows

Each file here is a workflow that Claude Code runs in the background with many agents at once. They need the Workflow tool, which is in Claude Code (terminal, desktop and IDE). In the Claude app the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/id:idea-generator` | Search for ideas from five sides, check each against the world, rank the survivors | `about_him` | `known_ideas` |
| `/id:idea-recheck` | Look again at saved ideas and say what changed | `ideas` | |
| `/id:idea-validation` | Research an idea from six angles, verify every source, then score it out of 50 with independent judges | `idea_card`, `research_prompt` | `output_dir` |
| `/id:mvp-and-experiment` | Cut an idea to its smallest seven-day version and have a critic attack the experiment | `idea_card` | `weakest_assumption` |
| `/id:team-room` | Run one debate room: blind positions, anonymous attacks, then a judge from outside the room. | `room_type` | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

When a result has a `files` list, write each entry to its `path` with its exact `content`.
