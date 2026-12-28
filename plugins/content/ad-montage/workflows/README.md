# Workflows

Each file here is a workflow that Claude Code runs in the background with many agents at once. They need the Workflow tool, which is in Claude Code (terminal, desktop and IDE). In the Claude app the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/ad-montage:ad-cutdowns-flow` | Turn one finished ad into 6, 15 and 30 second cuts per platform, with two hooks each and an independent check of every render | `brief_path` | `master_dir`, `platforms`, `durations`, `output_dir` |
| `/ad-montage:ad-idea-validation` | Research a video ad idea, verify the sources, then score it out of 50 with two pre-mortems and three blind judges | `idea_card` | `product`, `output_dir` |
| `/ad-montage:ad-production-flow` | Produce a short video ad from a brief: theme lock, competing hooks, script, storyboard, assets, edit, captions and an independent audit | `brief_path`, `mood_path` | `output_dir`, `brand_source`, `platforms`, `target_seconds` |
| `/ad-montage:ad-polish-loop` | Check a render, fix what blocks it, check again with a fresh auditor, up to three rounds | `render_path`, `brief_path` | `max_rounds` |
| `/ad-montage:ad-scenario-options` | Write several scenarios blind from the agreed mood and rank them | `mood_path` | `facts`, `shapes` |
| `/ad-montage:ad-trend-scan` | Count what recent ads do on four angles, check every row, write `market-intel.md` | `category`, `today` | `project_dir`, `angles` |
| `/ad-montage:ad-theme-direction-flow` | Find the visual idea and lock colors, motion and caption style for a video ad before production starts | `brief_or_topic` | `project_dir`, `brand_source`, `platforms` |
| `/ad-montage:ad-montage-campaign-sprint` | Hooks tournament (blind writers, viewer judges, bait dropped), then (with `chosen_hook`) a script and storyboard per platform, a claims and captions audit by refuters, and a fix loop of up to three rounds | `brief_path`, `mood_path` | `platforms`, `target_seconds`, `chosen_hook`, `output_dir` |
| `/ad-montage:team-room` | Run one debate room: blind positions, anonymous attacks, then a judge from outside the room. | `room_type` | `inputs`, `user_constraints`, `question`, `criteria`, `members` |

When a result has a `files` list, write each entry to its `path` with its exact `content`.
