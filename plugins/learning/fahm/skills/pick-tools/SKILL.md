---
name: pick-tools
description: "Shows which plugins of this marketplace are installed and which fit what the user is learning now. Use for: وش أنزّل, وش البلقنات المناسبة للتعلم, which learning plugins."
---

# Pick tools

1. Run `claude plugin list --json` and read which plugins from this marketplace are installed. If it is not available, ask the user to run `/plugin` and paste the list.
2. Answer with `${CLAUDE_PLUGIN_ROOT}/references/partners.md` in two short lists:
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
