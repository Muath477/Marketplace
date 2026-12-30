---
name: poster-poster-hook-room
description: "A team debates the poster headline. Use for: غرفة العناوين, ابغى عنوان يشد, عنوان فيه تشويق وفكاهة, hook room, headline debate."
---

# Poster hook room ✍️

The headline decides whether anyone stops. Four voices argue it so the winner has survived attacks, not just been written.

Read `../../../plugins/content/poster/references/team-protocol.md` first. Use `$poster-poster-arabic` for register rules.

## Inputs

- `posters/<slug>/brief.md`, especially the must-have facts and the one action
- `../../../plugins/content/poster/references/arabic-typography.md`

## Roster

| Member | Stance |
|---|---|
| ✍️ `copywriter` | Curiosity gap in few words. Says less than the viewer wants to know. Never explains. |
| 😄 `humorist` | Light, smart humor that the target audience laughs with. Never at their expense, never a stereotype. Prefers a twist on something the audience already knows. |
| 🧐 `scroller` | Plays the real viewer: a beginner flicking through a feed at one second per post. Attacks anything unclear, too clever or too long. Reads each headline once and reports what they understood. |
| 🔤 `arabic-editor` | Natural register from the brief, clean line breaks, consistent digits and punctuation, Latin terms staying left to right. Rejects anything that reads as translated. |
| 🎯 `editor-in-chief` (judge) | Outside the room. |

## Question

"Which three headlines, with subhead and call to action, make the target viewer stop and know what to do?"

## Criteria

1. Curiosity: the viewer wants to know more.
2. Clarity: what, when and the one action are still obvious.
3. The humor lands without being explained.
4. Arabic reads natural and breaks cleanly in two or three lines.
5. Fits the word budget in `poster-copy`.

## What each member proposes

Five headlines each, with a subhead and call to action for the best two. Every fact (date, time, place, price, name) is copied verbatim from the brief. If a fact is missing, the member writes "missing" and does not fill it.

## Steps

1. Run the protocol with the room folder `posters/<slug>/rooms/hooks/`.
2. The judge's `## Decision` lists the top three with scores. The `## Needs Muath` section asks which tone he prefers when two are close.
3. Write `posters/<slug>/hook-shortlist.md` from the decision.
4. Show Muath the three in Arabic. Hand the chosen one to `$poster-poster-copy` as the headline candidate, with the runners-up as alternates.

## Rules

- No headline may promise something the brief does not state.
- No emoji in a headline unless the brief allows emoji.
- Humor never mentions a person, a place or a price that the brief does not name.
- The scroller's reading of each headline is quoted in the decision, because it is the nearest thing to a real viewer.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
