# Workflows

Each file here runs in the background with the Workflow tool in Claude Code. Without it, the skill of the same name does the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/uiux-studio:uiux-studio-idea-to-screens` | Take an idea to a checked brief, flows, three blind directions, built screens and an audit whose findings survive a three-verifier vote | `idea` | `platform`, `screens`, `direction`, `workdir`, `design_dir`, `report_dir`, `live_url`, `user_constraints`, `reply_language` |
| `/uiux-studio:second-opinion` | Send a built page to up to three installed partner plugins, prove their findings with the ui-ux verifier, and join what survives | nothing | `target`, `live_url`, `reviewers` (a list), `design_dir`, `report_dir`, `plugin_dir` |

When a result has a `files` list, write each entry to its `path` with its exact `content`.
