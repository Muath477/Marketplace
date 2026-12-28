# Workflows

Each file here is a workflow that Claude Code runs in the background with many agents at once. They need the Workflow tool, which is in Claude Code (terminal, desktop and IDE). In the Claude app the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/research-flow:research-run` | Research a question from several angles at once, check every claim against its page, then write a cited answer. | `question` | `angles`, `decision`, `channels`, `language` |
| `/research-flow:research-refresh` | Open an older report's sources again: what holds, what changed, what is new | `report_path`, `today` | `ledger_path` |
| `/research-flow:research-flow-claim-court` | Plan angles blind, sweep each one, put every claim before three verifiers who vote, settle conflicts, then write a cited report and check it until it holds | `question` | `decision`, `channels`, `depth`, `language`, `slug`, `today` |
| `/research-flow:team-room` | Run one debate room: blind positions, anonymous attacks, then a judge from outside the room. | `room_type` | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

When a result has a `files` list, write each entry to its `path` with its exact `content`.
