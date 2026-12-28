# Workflows

Each file here runs many agents at once in the background. They need the Workflow tool, which is in Claude Code (terminal, desktop and IDE). In the Claude app the skills do the same steps with sub-agents, a few at a time.

| Command | What it does | Needs | Optional |
|---|---|---|---|
| `/iq:study-topic` | Research a topic from five angles at once, write its sections, then audit the voice and open the source of every claim | `topic` | `angles`, `slug`, `workdir`, `today`, `plugin_dir` |
| `/iq:iq-deep-study` | Break a topic into questions, research each, let three fact checkers vote on every claim, write the sections blind, fix the voice in up to three rounds, and return the outline with the sources last | `topic` | `slug`, `depth`, `language`, `today`, `plugin_dir` |
| `/iq:page-check` | Check a finished page: the script, the voice audit and every cited source. Changes nothing | `page` | `plugin_dir` |

A study run is about eleven agent runs: five researchers, five writers, then the voice auditor and the fact checker together. A page check is four. A deep study is about fifteen at standard depth: one breakdown, five researchers, three fact checkers, five writers, and up to five voice runs.

When a result has a `files` list, write each entry to its path.
