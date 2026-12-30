---
name: taswiq-tracking-links
description: "Makes UTM links for every post, ad and QR so results are readable later. Use for: روابط تتبع, UTM, tracking links."
---

# Tracking links

1. Agree short Latin names for sources, mediums and the campaign.
2. Run `taswiq_utm_build` for each placement; use `content` for the version.
3. Write a table in `campaign.md`: placement, link. Put the QR version through `$poster` when it goes on print.

## On Codex and Gemini CLI

This skill comes from the `taswiq` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/marketing/taswiq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/marketing/taswiq/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
