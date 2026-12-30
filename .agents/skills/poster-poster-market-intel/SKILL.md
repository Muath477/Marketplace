---
name: poster-poster-market-intel
description: "Counts what real posters in this topic look like now. Use for: بحث عن بوسترات, شوف السوق قبل التصميم, مراجع للبوستر, poster research, poster references."
---

# Poster market intel

Design from counted evidence, not from memory. Start from `../../../plugins/content/poster/references/market-2026.md` and refresh anything older than 30 days. Use the `google-search` tools when they answer, otherwise the session's web search.

## Four angles

1. **Local**: posters and campaigns for the same topic in Saudi Arabia and the Gulf (`google_competitor_campaigns`).
2. **Craft**: typographic and campaign references from design galleries (`google_poster_inspiration`).
3. **The passer-by**: why people ignore or misread such posters: missing date, unclear price, tiny Arabic text.
4. **Worn out**: the pictures everyone in this topic uses.

With the Workflow tool, `../../../plugins/content/poster/workflows/poster-trend-scan.js` does this step. Without it, start two or three `../../../plugins/content/poster/agents/poster-trend-scout.md` agents, one angle each. A small notice for a door or a class needs four references, not twelve.

## Count

Look at 12 or more real posters and fill one row each in `posters/<slug>/market-intel.md`:

| link | year | main element (type, photo, object, pattern) | light or dark | colours | headline words | offer shown | action shown | what you see at stamp size |
|---|---|---|---|---|---|---|---|---|

Put `Read on: YYYY-MM-DD` at the top with today's date; the flow refuses this stage without it or when it is older than 30 days.

Write the shares under it: "8 of 12 lead with a photo of people". With fewer than 12, give the real number and call it an impression.

## Decide

- **Follow**: what helps people recognise the topic.
- **Break**: what everyone does, so leaving it makes the poster visible.
- **Refuse**: three worn-out pictures.

## Rules

- Every row and claim has a link you opened, or the words `ما لقيت`.
- Judge only posters you saw as pictures, not from a page's text.
- Describe references. Never copy a layout, illustration or logo.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
