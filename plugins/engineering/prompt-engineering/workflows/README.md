# Workflows

Each file here is a workflow that Claude Code runs in the background with many agents at once. They need the Workflow tool, which is in Claude Code (terminal, desktop and IDE). In the Claude app the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/prompt-engineering:prompt-tournament` | Three blind drafts, generated test cases, red-team attacks, scored rounds, an improve loop on the winner and a test report | `goal` | `test_cases`, `output_dir`, `reply_language` |
| `/prompt-engineering:prompt-beginner` | Build a prompt from a plain goal, audit it independently and explain it simply | `user_goal` | `context_notes`, `output_dir` |
| `/prompt-engineering:prompt-war-room-flow` | Three writers compete on one prompt, a red-teamer attacks the drafts and a judge picks the winner | `goal` | `test_cases`, `output_dir` |
| `/prompt-engineering:team-room` | Run one debate room: blind positions, anonymous attacks, then a judge from outside the room. | `room_type` | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

When a result has a `files` list, write each entry to its `path` with its exact `content`.
