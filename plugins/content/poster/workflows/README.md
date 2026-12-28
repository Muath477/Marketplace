# Workflows

Each file here is a workflow that Claude Code runs in the background with many agents at once. They need the Workflow tool, which is in Claude Code (terminal, desktop and IDE). In the Claude app the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/poster:poster-flow` | Make one poster from a brief: theme lock, three concepts, copy, build, print check and independent review | `brief_path`, `mood_path` | `output_dir`, `brand_source`, `sizes` |
| `/poster:poster-idea-validation` | Research a poster idea, verify the sources, then score it out of 50 with two pre-mortems and three blind judges | `idea_card` | `topic`, `output_dir` |
| `/poster:poster-series` | Write, build and review a set of matching posters in several sizes | `brief_path` | `items`, `sizes`, `output_dir` |
| `/poster:poster-theme-design` | Find the visual idea behind a poster, lock its theme, then build and review it | `brief_or_topic` | `output_dir`, `brand_source`, `sizes` |
| `/poster:poster-polish-loop` | Review a poster, fix what blocks it, review again with a fresh reviewer, up to three rounds | `poster_html`, `brief_path` | `max_rounds` |
| `/poster:poster-trend-scan` | Look at real recent posters from three angles, check every row, write `market-intel.md` | `topic`, `today` | `poster_dir`, `angles` |
| `/poster:poster-campaign-pack` | From one approved poster: blind copy options ranked by three viewers, then (with `chosen_copy`) every size built, attacked by refuters, fixed up to three rounds, and a pack list | `poster_dir` | `chosen_copy`, `sizes` |
| `/poster:team-room` | Run one debate room: blind positions, anonymous attacks, then a judge from outside the room. | `room_type` | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

When a result has a `files` list, write each entry to its `path` with its exact `content`.
