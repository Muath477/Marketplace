---
name: muath-toolkit
description: "Lists the seven helpers in this plugin and opens the right one. Use for: الأدوات, وش عندي من أدوات, muath toolkit."
---

# Muath toolkit

Seven separate helpers. Match the request to one row and open that skill with the Skill tool. When two rows fit, ask one short question. When the user only asks what is here, show the table in his language and stop.

| Need | Skill |
|---|---|
| Looks up current library and framework docs before writing code | `$muath-toolkit-context7-docs` |
| Presents a topic as a detailed technical drawing set | `$muath-toolkit-drawing-set-sheets` |
| Finds skills, plugins and connectors and checks their safety before install | `$muath-toolkit-find-skills` |
| Maps a codebase into a graph and answers questions about how it connects | `$muath-toolkit-graphify` |
| Plans a startup idea in full: market, model, pricing, risks and validation | `$muath-toolkit-startup-design` |
| Translates Word, PowerPoint, Excel or PDF files and keeps their layout | `$muath-toolkit-tarjuman-file-handling` |
| Makes the hero image and diagram for a technical blog post | `$muath-toolkit-tech-blog-visuals` |

When no row fits, say so and do the work directly.

## On Codex and Gemini CLI

This skill comes from the `muath-toolkit` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/muath-toolkit/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/muath-toolkit/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
