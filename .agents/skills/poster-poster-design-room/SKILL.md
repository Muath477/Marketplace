---
name: poster-poster-design-room
description: "A team debates the poster direction before the design. Use for: غرفة التصميم, ناقشوا فكرة البوستر, ابغى أفكار مختلفة, design room, debate the direction."
---

# Poster design room 🎨

Three designers who disagree on purpose, one judge, one gate. It replaces the single-voice guess at the start of `poster-concept` with a real argument.

Read `../../../plugins/content/poster/references/team-protocol.md` first. This skill only adds the roster, the question and the output.

## Inputs

- `posters/<slug>/brief.md` (approved)
- `../../../plugins/content/poster/references/poster-types.md`, `palettes.md`, `arabic-typography.md`
- `previous-directions.md` when the person already has other posters, so the room avoids repeating them

## Roster

| Member | Stance |
|---|---|
| 🔤 `typographer` | The type is the poster. No picture, no object. One headline, extreme scale contrast, the layout is the idea. |
| 🧩 `object-maker` | One drawn object or visual metaphor carries the idea, built from CSS shapes. The joke or the hook lives in the object. |
| 🎭 `storyteller` | The curiosity gap comes first. A viewer must want to know what happens next. The layout serves the hook and the humor. |
| 🎯 `art-director` (judge) | Outside the room. Picks the directions, not the favorite. |

## Question

"Which three directions should this poster be built in, for this audience and this brief?"

## Criteria

1. Three-second read: a stranger names the topic and the action.
2. Distinct at thumbnail size from the other options.
3. Fits the audience and the register in the brief.
4. Buildable with the poster builder or one hand-built page.
5. One action only.

## What each member proposes

One direction each, as: layout preset (`bold`, `editorial`, `event`) or a custom identity, palette from `palettes.md`, composition (type only, object, photo with scrim, pattern field, icon), headline angle with a real headline from the brief's facts, and what a 120 px thumbnail still shows. Facts are copied from the brief. Nothing is invented.

## Steps

1. Run the protocol with the room folder `posters/<slug>/rooms/design/`.
2. The judge writes `decision.md`. Its `## Decision` section must list three directions, ranked, and say in which two attributes each pair differs (preset, palette, composition, headline angle).
3. Write `posters/<slug>/concept-input.md` from the decision: the three directions as short blocks, ready to build.
4. Show Muath the decision at the gate in Arabic, then continue with `$poster-poster-concept`. In step 2 of that skill, use `concept-input.md` instead of defining the directions again. Everything else in `poster-concept` stays the same: real previews, his pick, `concept.md`.

## Rules

- If two directions look alike at thumbnail size, the judge replaces one before the gate.
- The room decides directions. It never touches `poster.json` or the page.
- A direction that needs a photo Muath has not provided is replaced, not assumed.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
