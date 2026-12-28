---
name: muath-toolkit
description: "Lists the helpers in this plugin and opens the right one. Use for: الأدوات, وش عندي من أدوات, muath toolkit."
---

# Muath toolkit

Seven separate helpers plus a safety sweep. Match the request to one row and open that skill with the Skill tool. When two rows fit, ask one short question. When the user only asks what is here, show the table in his language and stop.

Reply language setting: ${user_config.reply_language} (ar = Arabic, en = English, both = Arabic then English). Install safety bar: ${user_config.safety_bar} (standard: a medium risk means install with care; strict: any medium risk means avoid). Pass both to the skill you open.

| Need | Skill |
|---|---|
| Looks up current library and framework docs before writing code | `muath-toolkit:context7-docs` |
| Presents a topic as a detailed technical drawing set | `muath-toolkit:drawing-set-sheets` |
| Finds skills, plugins and connectors and checks their safety before install | `muath-toolkit:find-skills` |
| Checks several skills, plugins or MCP servers at once with blind reviewers and refuters, and gives each install, install with care or avoid | `muath-toolkit:muath-toolkit-skill-safety-sweep` |
| Maps a codebase into a graph and answers questions about how it connects | `muath-toolkit:graphify` |
| Plans a startup idea in full: market, model, pricing, risks and validation | `muath-toolkit:startup-design` |
| Translates Word, PowerPoint, Excel or PDF files and keeps their layout | `muath-toolkit:tarjuman-file-handling` |
| Makes the hero image and diagram for a technical blog post | `muath-toolkit:tech-blog-visuals` |

When no row fits, say so and do the work directly.

## Workflow, agents and tools

- Workflow `muath-toolkit:muath-toolkit-skill-safety-sweep`: fetch each candidate without running it, four blind reviewers (install scripts, network, secrets, hooks), three refuters per finding with a majority vote, a verdict per candidate, and a report checked against the findings in up to three rounds. Opened through the skill of the same name.
- Agents: `muath-toolkit:skill-security-reviewer` (reviews one security angle of a folder, read only) and `muath-toolkit:security-refuter` (tries to prove a finding wrong and votes).
- MCP tools (server `muath-toolkit-tools`, local, no network):
  - `mcp__plugin_muath-toolkit_muath-toolkit-tools__scan_skill_risks`: scans a skill, plugin or MCP folder for curl piped to a shell, rm -rf, secret file reads, hooks, install scripts, prompt injection and external hosts. Hits are leads to read, not verdicts.
  - `mcp__plugin_muath-toolkit_muath-toolkit-tools__count_codebase`: files and lines per language and the largest files.
  - `mcp__plugin_muath-toolkit_muath-toolkit-tools__list_top_structure`: top-level folders and files with what the project is.
