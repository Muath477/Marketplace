# Workflows

Each file here runs in the background with the Workflow tool in Claude Code. Without it, the `gist` skill does the same steps with sub-agents.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/fahm:fahm-question-ladder` | Turn a vague question into a ladder, answer each rung with iq or eli12, keep only what survives three refuters, then write the gist and a mini quiz | `question` | `slug`, `depth`, `language`, `material` |
| `/fahm:gist-and-check` | Write the gist of one material, check it for plain words and a human voice, and fix it once | `material` | `plugin_dir` |

A question ladder is about fifteen agent runs at standard depth: three drafts and a merge, four answers, three refuters, the gist with up to three check rounds, and the quiz. A gist check is about four.

When a result has a `files` list, write each entry to its path.
