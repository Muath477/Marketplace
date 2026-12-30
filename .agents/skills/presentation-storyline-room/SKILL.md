---
name: presentation-storyline-room
description: "A team debates the order and claims of a talk. Use for: غرفة الهيكل, ناقشوا ترتيب العرض, storyline room, debate the outline."
---

# Storyline room 🎞️

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/content/presentation/references/team-protocol.md` first. This feeds `$presentation-presentation-storyline`, which still writes the final table and asks for his approval.

## Inputs

- `decks/<slug>/brief.md` and its scope card
- `project_profile.md` when it exists

## Roster

| Member | Stance |
|---|---|
| 📖 `narrator` | Story arc: tension, payoff, one idea per slide. Cuts anything that is not part of the arc. |
| 🧐 `skeptical-listener` | A smart person who knows nothing about the topic. Attacks every jump and every unexplained term. |
| ⏱️ `timekeeper` | Minutes per slide. Cuts or merges whatever does not fit the time in the brief. |
| 🔤 `arabic-editor` | Titles as natural claims with a verb, in the register of the brief. |
| 🎯 `talk-coach` (judge) | Outside the room. |

## Question

"Which slide order and which action titles carry this talk to its goal inside the time?"

## Criteria

1. Every title is a claim that follows from the one before.
2. The talk fits the minutes in the brief.
3. A beginner never meets a term before it is explained.
4. One idea per slide.
5. It ends on the one next step from the brief.

## Steps

1. Run the protocol with the room folder `rooms/<slug>/storyline-room/` in the working folder. In round 1 each member writes a table of slides (number, layout, action title, evidence needed) under `## Position`, the reason for the order under `## Reasons`, and where a listener may get lost under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: the slide where a rival order loses the listener or runs past the time.
3. The judge's `## Decision` is the final storyline table in the shape `storyline.md` needs, the slides cut or merged, and the scores. `## Needs Muath` lists any slide that depends on a fact only he has.
4. Show Muath the decision in Arabic. Write the decision as the draft of `storyline.md` and give it to `$presentation-presentation-storyline`.

## Rules

- Facts come from the brief and `sources.md`. A member never invents a number or a name.
- No slide that the scope card does not support.
- Tell Muath the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
