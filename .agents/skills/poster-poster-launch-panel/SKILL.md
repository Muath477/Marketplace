---
name: poster-poster-launch-panel
description: "Four viewers react to a finished poster before it goes out. Use for: لجنة المراجعة, مين يشوف البوستر, راجع البوستر بفريق, launch panel, panel review."
---

# Poster launch panel 🧑‍⚖️

`poster-review` uses one fresh reviewer. This panel uses four different viewers who argue, which catches what one reviewer's taste misses. It produces the same `review.md` the workflow needs.

Read `../../../plugins/content/poster/references/team-protocol.md` first. Run it after `poster-check` passes.

## Inputs (members see only these)

- `export/preview.png` (refresh with `poster_export.py preview posters/<slug>/poster.html --width 1100`)
- `brief.md`, `check-report.json`
- `../../../plugins/content/poster/references/review-rubric.md`

Members never receive `poster.json`, `copy.md`, `concept.md` or earlier previews.

## Roster

| Member | Stance |
|---|---|
| 👶 `beginner` | A first-time viewer scrolling a feed at 400 px width. Writes in one sentence what they think it is and what they should do. Anything they miss is a finding. |
| 🧑‍💻 `practitioner` | Knows the topic. Hunts wrong terms, wrong claims and anything that makes the poster look amateur to someone in the field. |
| 🔤 `arabic-typographer` | Reads joins, line breaks, digits, punctuation and Latin words inside Arabic lines. |
| ♿ `accessibility` | Contrast on the real background, smallest text at thumbnail size, color-only meaning, the reading order of a skimming eye. |
| 🎯 `ship-judge` (judge) | Applies the rubric. Not a member. |

## Question

"Would this poster work for its audience as it is, and if not, what are the at most five exact changes?"

## Criteria

The eight lines of `review-rubric.md`: three-second read, hierarchy, legibility at distance, contrast and color, Arabic quality, fit to the brief, distinctiveness, one action.

## Steps

1. Run the protocol with the room folder `posters/<slug>/rooms/launch/`. In round 1 each member writes their three-second read first, then the rubric scores from their seat, then their changes.
2. The judge's `## Decision` ends with the literal line `Verdict: ship` or `Verdict: fix`, following the rubric rule: ship only when no line is below 4 and the three-second read is 5. A `fix` lists at most five changes, each naming the element and the exact change.
3. Copy the judge's decision into `posters/<slug>/review.md`. The workflow checks for the literal verdict text. Add a line `Panel: four viewers, anonymous cross-critique`.
4. On `fix`, route each change to the stage that owns it (`poster-copy`, `poster-layout`, `poster-visual`, or the brief for facts), rebuild, run `poster-check`, refresh the preview and run the panel again. Two panel rounds at most, then show Muath both and let him decide.
5. On `ship`, show Muath `export/preview.png` and the beginner's three-second read in Arabic, then continue as `poster-review` step 5 says.

## Rules

- The judge never softens a rubric line to reach ship.
- If the beginner's read does not match the brief's action, that is the top finding.
- The panel judges the picture, not the intentions of whoever made it.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
