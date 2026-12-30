---
name: fahm-pick-tools
description: "Shows which plugins of this marketplace are installed and which fit what the user is learning now. Use for: وش أنزّل, وش البلقنات المناسبة للتعلم, which learning plugins."
---

# Pick tools

1. Run `claude plugin list --json` and read which plugins from this marketplace are installed. If it is not available, ask the user to run `/plugin` and paste the list.
2. Answer with `../../../plugins/learning/fahm/references/partners.md` in two short lists:
   - **Keep:** installed and useful now, one line each.
   - **Add:** at most two, each with why and `/plugin install <name>@muath-iq`.

| Learning | Add |
|---|---|
| any topic | `iq` |
| an exam subject | `study-brief` |
| research only | `research-flow` |
| a course over weeks | `teach` |
| code written with AI help | `learning-opportunities` |
| a picture explainer | `eli5`, `visual-explainer` |
| notes in Obsidian | `obsidian-visual-skills` |

Recommend, never install. Installing is the user's step.

## On Codex and Gemini CLI

This skill comes from the `fahm` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/fahm/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/fahm/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
