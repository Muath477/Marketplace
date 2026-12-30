---
name: ad-montage-montage-campaign
description: "Plans a set of videos for a launch instead of one. Use for: حملة تسويقية, خطة إطلاق, أكثر من مقطع للحملة, launch campaign, content kit."
---

# Campaign

Read `brief.md` and `../../../plugins/content/ad-montage/references/marketing-map.md`.

## The kit

| Piece | Length | Job |
|---|---|---|
| main film | 40 to 70 s | make it understood |
| two or three cuts | 15 to 30 s | each a different idea, person or objection |
| teaser | 6 to 15 s | stop the thumb before launch day |
| a person speaking | 15 to 30 s | trust, filmed on a phone |
| poster and motion poster | still, 6 to 10 s | share in groups, print, stories |

Start with the pieces the goal needs. A small budget takes the main film, one cut and a poster.

## Steps

1. Lock one look: a single `theme-lock.json` for every piece. For posters run `theme_bridge.py` in the poster plugin, see `$poster-poster-motion`.
2. Give each piece its own line: method from `creative-methods.md`, opening, person it speaks to, goal, measure.
3. Compare the openings side by side. If two could swap without anyone noticing, replace one.
4. Order them: teaser, launch day film and poster, then one cut every few days, each answering a question people asked.
5. Produce the main film first through `$ad-montage-montage-studio`. The other pieces reuse its shots and voice.
6. Write `campaign.md`: the table, the dates, who publishes, what is missing.

## Rules

- Same colours, type and end card in every piece. Different ideas.
- Paid or sponsored posts in Saudi Arabia can need a licence. Point him to the regulator's page and do not give legal advice.
- Publishing is his step.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
