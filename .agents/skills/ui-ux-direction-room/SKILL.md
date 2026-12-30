---
name: ui-ux-direction-room
description: "A team debates the design direction before anything is built. Use for: غرفة الاتجاه, ناقشوا اتجاه التصميم, direction room, debate the design direction."
---

# Direction room 🎨

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/design/ui-ux/references/team-protocol.md` first. This feeds the direction stage in `../../../plugins/design/ui-ux/skills/ui-ux/references/idea-to-direction.md`, which still writes `DESIGN.md`.

## Inputs

- `PRODUCT.md` and `PLATFORM-PLAN.md`
- `../../../plugins/design/ui-ux/skills/ui-ux/references/rules.md`

## Roster

| Member | Stance |
|---|---|
| ◽ `restrained-minimalist` | Few elements, strong hierarchy, quiet colour. Every decoration must earn its place. |
| 🎭 `expressive-maker` | A distinct personality: type, shape and motion that no template has. |
| 🧩 `system-thinker` | Tokens, components and states first. A direction that stays consistent in forty screens. |
| 🧐 `usability-skeptic` | Attacks any direction that hides the main action, fails in Arabic RTL or fails contrast. |
| 🎯 `art-director` (judge) | Outside the room. |

## Question

"Which design direction suits this product and its users inside the platform's constraints?"

## Criteria

1. Fits the product and the people who use it.
2. Does not read as a template default (rules R1 and R2).
3. Works in Arabic and RTL.
4. Buildable with few components and tokens.
5. Distinct from the other directions.

## Steps

1. Run the protocol with the room folder `rooms/<slug>/direction-room/` in the working folder. In round 1 each member writes a direction (palette idea, type, shape, density, motion, one signature move) under `## Position`, why it fits under `## Reasons`, and where it breaks under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: the screen or state where a rival direction fails, using the rules by number.
3. The judge's `## Decision` is the chosen direction in the shape `DESIGN.md` needs, the runner-up, and the scores. `## Needs Muath` asks which feeling he wants when two are close.
4. Show Muath the decision in Arabic. Write the decision as the input of the direction stage and continue with the Build stages. The theme lock applies from then on.

## Rules

- In Polish mode the theme is locked, so this room is for Build mode only.
- No member cites a tool or trend it cannot name a source for.
- Tell Muath the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
