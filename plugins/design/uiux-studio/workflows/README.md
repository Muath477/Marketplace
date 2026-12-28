# Workflows

Each file here runs in the background with the Workflow tool in Claude Code. Without it, the `second-opinion` skill does the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/uiux-studio:second-opinion` | Send a built page to up to three installed partner plugins, prove their findings with the ui-ux verifier, and join what survives | nothing | `target`, `live_url`, `reviewers` (a list), `design_dir`, `report_dir`, `plugin_dir` |

When a result has a `files` list, write each entry to its `path` with its exact `content`.
