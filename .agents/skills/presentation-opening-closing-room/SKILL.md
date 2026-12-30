---
name: presentation-opening-closing-room
description: "A team debates the first minute and the last slide of a talk. Use for: غرفة الافتتاح, كيف أبدأ العرض, opening room, how to open and close the talk."
---

# Opening and closing room 🚪

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/content/presentation/references/team-protocol.md` first. This feeds `$presentation-presentation-content` for the first and last slides and `$presentation-presentation-notes` for what is said.

## Inputs

- `decks/<slug>/brief.md`
- `storyline.md`

## Roster

| Member | Stance |
|---|---|
| 📖 `storyteller` | Opens with a short real moment from the audience's own world. |
| 🔥 `provocateur` | Opens with a claim or a question the room will disagree with. |
| ✂️ `minimalist` | The shortest possible opening and closing. Nothing a slide does not need. |
| 🔤 `arabic-editor` | Natural register, no translated phrases, short sentences a speaker can say. |
| 🎯 `talk-coach` (judge) | Outside the room. |

## Question

"Which opening and which closing make the room lean in and remember one thing?"

## Criteria

1. The first 30 seconds earn attention without a fact the brief lacks.
2. The opening leads to the goal of the talk.
3. The closing names the one next step.
4. It sounds natural when spoken in Arabic.
5. It fits the time and the first and last slide layouts.

## Steps

1. Run the protocol with the room folder `rooms/<slug>/opening-closing-room/` in the working folder. In round 1 each member writes two openings and one closing under `## Position`, why they work for this audience under `## Reasons`, and how they could backfire under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: the weakest moment of each rival opening and closing.
3. The judge's `## Decision` is the chosen opening and closing as slide text plus the spoken lines, and the runner-up. `## Needs Muath` asks which tone he prefers when two are close.
4. Show Muath the decision in Arabic. Give the slide text to `$presentation-presentation-content` and the spoken lines to `$presentation-presentation-notes`.

## Rules

- No story, number or quote that is not in the brief or in `sources.md`.
- Humor never mentions a person or a place the brief does not name.
- Tell Muath the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
