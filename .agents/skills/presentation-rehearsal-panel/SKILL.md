---
name: presentation-rehearsal-panel
description: "An audience panel reacts to a finished talk. Use for: بروفة العرض, كيف يتلقى الجمهور العرض, rehearsal panel, will this deck hold the room."
---

# Rehearsal panel 🎤

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/content/presentation/references/team-protocol.md` first. This feeds `$presentation-presentation-review`, which keeps the ship verdict and his approval.

## Inputs

- `export/contact-sheet.png` and the slide images
- `deck.json` and the speaker notes

## Roster

| Member | Stance |
|---|---|
| 🙋 `first-time-listener` | Hears every term for the first time. Reports the slide where they stopped following. |
| 🧠 `expert-heckler` | Knows the field. Finds the claim that is wrong, loose or missing a source. |
| 👓 `back-row-viewer` | Reads the slide images at small size. Reports what cannot be read from the back. |
| ⏱️ `timekeeper` | Adds up notes and slides against the minutes. Reports the slides that will overrun. |
| 🎯 `presenter-coach` (judge) | Outside the room. |

## Question

"Would this deck hold a real room, and which slides will lose it?"

## Criteria

1. A first-time listener follows from slide to slide.
2. An expert finds no error and no unsupported claim.
3. Every slide reads from the back of the room.
4. Notes and slides fit the time.
5. No slide the room will ask to skip.

## Steps

1. Run the protocol with the room folder `rooms/<slug>/rehearsal-panel/` in the working folder. In round 1 each member writes the slides where the room is lost under `## Position`, the evidence with slide numbers under `## Reasons`, and what they could not judge under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: a finding of a rival that is a false alarm, or one that both missed.
3. The judge's `## Decision` is `Verdict: ship` or `Verdict: fix`, the fixes in order with slide numbers, and the scores. `## Needs Muath` holds what only he can answer.
4. Show Muath the decision in Arabic. Give the fixes to the stage that owns them (`presentation-content` for words, `presentation-design` for look) and run `$presentation-presentation-review` after.

## Rules

- The room never edits the deck.
- A finding without a slide number is dropped by the judge.
- Tell Muath the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
