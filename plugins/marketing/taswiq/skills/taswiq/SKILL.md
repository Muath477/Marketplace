---
name: taswiq
description: "Start here for marketing: the buyer, the position, a campaign, a content calendar, Arabic search words and results. Use for: تسويق, حملة, خطة محتوى, سوشل ميديا, marketing, campaign."
---

# Taswiq

Entry point for marketing in Arabic. Ask what is being sold, to whom, the budget and the goal for the month, one question at a time, four at most. Then write `taswiq/<slug>/brief.md`: product, buyer, monthly budget, goal, numeric target, link.

## Route

| He wants | Open |
|---|---|
| to know the buyer | `taswiq:audience-map` |
| one line that sets him apart | `taswiq:positioning` |
| a campaign plan | `taswiq:campaign-plan`, or the `taswiq:taswiq-campaign` workflow (pass `plugin_dir: ${CLAUDE_PLUGIN_ROOT}`, `today`, `brief_path`, `workdir: taswiq/<slug>`) |
| a month of posts | `taswiq:content-calendar` |
| to be found on Google | `taswiq:arabic-seo` |
| links he can track | `taswiq:tracking-links` |
| to know what worked | `taswiq:results-read` |

Write every file in `taswiq/<slug>/`: `brief.md`, `audience.md`, `position.md`, `campaign.md`, `calendar.md`, `results.md`.

## Other plugins

- Video ads: `ad-montage:ad-montage`, which also reads the ad libraries.
- Posters and social images: `poster:poster`.
- Post and message wording: `human-voice:channel-write`.
- LinkedIn for a personal brand: `wazifa:linkedin`.
- Research on one question: `research-flow:research-flow`.

## Rules

- Claims about the market have links and dates. Numbers are recomputed with the `taswiq-tools` MCP, or `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`.
- Never post, send or pay for him. Never buy followers or reviews, and never write reviews in invented voices.
- Reply in Arabic, answer first.
