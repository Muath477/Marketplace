# Workflows

Each file here runs in the background with the Workflow tool in Claude Code. Without it, the `gist` skill does the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/fahm:gist-and-check` | Write the gist of one material, check it for plain words and a human voice, and fix it once | `material` | `plugin_dir` |

About four agent runs.
