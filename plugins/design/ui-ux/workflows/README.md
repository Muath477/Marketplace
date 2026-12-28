# Workflows

Each file here is a workflow that Claude Code runs in the background with many agents at once. They need the Workflow tool, which is in Claude Code (terminal, desktop and IDE). In the Claude app the skills do the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/ui-ux:ui-ux-screen-forge` | Open live products in the field, draft three blind directions, let a stranger judge and three checkers refute, build the screens, then fix them until contrast, RTL and accessibility pass | `idea` | `platform`, `screens`, `products`, `direction`, `workdir`, `design_dir`, `report_dir`, `live_url`, `plugin_dir`, `user_constraints`, `reply_language` |
| `/ui-ux:team-room` | Run one debate room: blind positions, anonymous attacks, then a judge from outside the room. | `room_type` | `inputs`, `user_constraints`, `question`, `criteria`, `members` |
| `/ui-ux:ui-build` | Agree the Arabic wording, build the screens inside the design tokens, then measure, check and fix them in at most two rounds | `screens` | `workdir`, `design_dir`, `live_url`, `report_dir`, `plugin_dir`, `user_constraints` |
| `/ui-ux:ui-full-audit` | Measure a page, send six specialist checkers, prove their findings, give one verdict. Changes nothing | nothing | `target_dir`, `live_url`, `page_name`, `surface`, `design_dir`, `report_dir`, `plugin_dir` |
| `/ui-ux:ui-polish` | Improve an existing interface without changing its colors, fonts or identity, with measurements before and after | nothing | `target_dir`, `live_url`, `design_dir`, `report_dir`, `plugin_dir`, `user_constraints` |
| `/ui-ux:ui-scan-and-direction` | Scan a project, open live products in its field, plan the screens, debate directions and write the design files | nothing | `target`, `design_dir`, `platform`, `mode`, `user_constraints` |

A full audit is about 14 agent runs. A screen forge is about 25 to 35. A build is about 9 for the first look and 7 for each fix round.

When a result has a `files` list, write each entry to its `path` with its exact `content`.
