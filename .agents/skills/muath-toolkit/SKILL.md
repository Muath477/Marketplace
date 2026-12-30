---
name: muath-toolkit
description: "Lists the seven helpers in this plugin and opens the right one. Use for: الأدوات, وش عندي من أدوات, muath toolkit."
---

> Paths that start with `../../../plugins/engineering/muath-toolkit` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# Muath toolkit

Seven separate helpers. Match the request to one row and open that skill with the Skill tool. When two rows fit, ask one short question. When the user only asks what is here, show the table in his language and stop.

| Need | Skill |
|---|---|
| Looks up current library and framework docs before writing code | `../../../plugins/engineering/muath-toolkit/skills/context7-docs/SKILL.md` |
| Presents a topic as a detailed technical drawing set | `../../../plugins/engineering/muath-toolkit/skills/drawing-set-sheets/SKILL.md` |
| Finds skills, plugins and connectors and checks their safety before install | `../../../plugins/engineering/muath-toolkit/skills/find-skills/SKILL.md` |
| Maps a codebase into a graph and answers questions about how it connects | `../../../plugins/engineering/muath-toolkit/skills/graphify/SKILL.md` |
| Plans a startup idea in full: market, model, pricing, risks and validation | `../../../plugins/engineering/muath-toolkit/skills/startup-design/SKILL.md` |
| Translates Word, PowerPoint, Excel or PDF files and keeps their layout | `../../../plugins/engineering/muath-toolkit/skills/tarjuman-file-handling/SKILL.md` |
| Makes the hero image and diagram for a technical blog post | `../../../plugins/engineering/muath-toolkit/skills/tech-blog-visuals/SKILL.md` |

When no row fits, say so and do the work directly.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `context7-docs`: `../../../plugins/engineering/muath-toolkit/skills/context7-docs/SKILL.md`
- `drawing-set-sheets`: `../../../plugins/engineering/muath-toolkit/skills/drawing-set-sheets/SKILL.md`
- `find-skills`: `../../../plugins/engineering/muath-toolkit/skills/find-skills/SKILL.md`
- `graphify`: `../../../plugins/engineering/muath-toolkit/skills/graphify/SKILL.md`
- `startup-design`: `../../../plugins/engineering/muath-toolkit/skills/startup-design/SKILL.md`
- `tarjuman-file-handling`: `../../../plugins/engineering/muath-toolkit/skills/tarjuman-file-handling/SKILL.md`
- `tech-blog-visuals`: `../../../plugins/engineering/muath-toolkit/skills/tech-blog-visuals/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `muath-toolkit` plugin. Where it says to run an agent, read `../../../plugins/engineering/muath-toolkit/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/muath-toolkit/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
