---
name: taswiq
description: "Start here for marketing: the buyer, the position, a campaign, a content calendar, Arabic search words and results. Use for: تسويق, حملة, خطة محتوى, سوشل ميديا, marketing, campaign."
---

> Paths that start with `../../../plugins/marketing/taswiq` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# Taswiq

Entry point for marketing in Arabic. Ask what is being sold, to whom, the budget and the goal for the month, one question at a time, four at most. Then write `taswiq/<slug>/brief.md`: product, buyer, monthly budget, goal, numeric target, link.

## Route

| He wants | Open |
|---|---|
| to know the buyer | `../../../plugins/marketing/taswiq/skills/audience-map/SKILL.md` |
| one line that sets him apart | `../../../plugins/marketing/taswiq/skills/positioning/SKILL.md` |
| a campaign plan | `../../../plugins/marketing/taswiq/skills/campaign-plan/SKILL.md`, or the `../../../plugins/marketing/taswiq/workflows/taswiq-campaign.js` workflow (pass `plugin_dir: ../../../plugins/marketing/taswiq`, `today`, `brief_path`, `workdir: taswiq/<slug>`) |
| a month of posts | `../../../plugins/marketing/taswiq/skills/content-calendar/SKILL.md` |
| to be found on Google | `../../../plugins/marketing/taswiq/skills/arabic-seo/SKILL.md` |
| links he can track | `../../../plugins/marketing/taswiq/skills/tracking-links/SKILL.md` |
| to know what worked | `../../../plugins/marketing/taswiq/skills/results-read/SKILL.md` |

Write every file in `taswiq/<slug>/`: `brief.md`, `audience.md`, `position.md`, `campaign.md`, `calendar.md`, `results.md`.

## Other plugins

- Video ads: `$ad-montage`, which also reads the ad libraries.
- Posters and social images: `$poster`.
- Post and message wording: `../../../plugins/learning/human-voice/skills/channel-write/SKILL.md`.
- LinkedIn for a personal brand: `../../../plugins/jobs/wazifa/skills/linkedin/SKILL.md`.
- Research on one question: `$research-flow`.

## Rules

- Claims about the market have links and dates. Numbers are recomputed with the `taswiq-tools` MCP, or `node ../../../plugins/marketing/taswiq/mcp/call_tool.mjs <tool> '<json>'`.
- Never post, send or pay for him. Never buy followers or reviews, and never write reviews in invented voices.
- Reply in Arabic, answer first.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `arabic-seo`: `../../../plugins/marketing/taswiq/skills/arabic-seo/SKILL.md`
- `audience-map`: `../../../plugins/marketing/taswiq/skills/audience-map/SKILL.md`
- `campaign-plan`: `../../../plugins/marketing/taswiq/skills/campaign-plan/SKILL.md`
- `content-calendar`: `../../../plugins/marketing/taswiq/skills/content-calendar/SKILL.md`
- `positioning`: `../../../plugins/marketing/taswiq/skills/positioning/SKILL.md`
- `positioning-room`: `../../../plugins/marketing/taswiq/skills/positioning-room/SKILL.md`
- `results-read`: `../../../plugins/marketing/taswiq/skills/results-read/SKILL.md`
- `tracking-links`: `../../../plugins/marketing/taswiq/skills/tracking-links/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `taswiq` plugin. Where it says to run an agent, read `../../../plugins/marketing/taswiq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/marketing/taswiq/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
