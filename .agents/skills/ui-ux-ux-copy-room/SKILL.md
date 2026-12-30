---
name: ui-ux-ux-copy-room
description: "A team debates the words in an interface. Use for: غرفة النصوص, ناقشوا نصوص الواجهة, ux copy room, debate the button and error text."
---

# UX copy room ✍️

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/design/ui-ux/references/team-protocol.md` first. This feeds `$ui-ux-ux-writing`, which still applies the text to the screens.

## Inputs

- the screens or components with their current text
- `../../../plugins/design/ui-ux/skills/ui-ux/references/rules.md`

## Roster

| Member | Stance |
|---|---|
| ✍️ `arabic-ux-writer` | Natural Arabic in the product's register, verbs on buttons, no translated phrases. |
| ✂️ `brevity-hawk` | Cuts every word that does not change what the user does next. |
| 😕 `confused-user` | Reads each line once and reports what they think will happen. |
| 🎧 `support-agent` | Knows the real complaints. Attacks any line that will create a ticket. |
| 🎯 `copy-chief` (judge) | Outside the room. |

## Question

"Which words make each button, label, error and empty state clear on the first read?"

## Criteria

1. The user knows what happens next.
2. Shortest wording that stays clear.
3. Natural Arabic, correct RTL with Latin terms.
4. Errors say what happened and what to do.
5. Consistent terms across screens.

## Steps

1. Run the protocol with the room folder `rooms/<slug>/ux-copy-room/` in the working folder. In round 1 each member writes the proposed text for each element under `## Position`, why it is clear under `## Reasons`, and what a user could misread under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: the element where a rival wording would confuse a user or create a support ticket.
3. The judge's `## Decision` is a table of element and final text, the alternatives kept for A/B, and the scores. `## Needs Muath` holds tone choices and any claim only he can confirm.
4. Show Muath the decision in Arabic. Give the table to `$ui-ux-ux-writing` to apply and check on the screens.

## Rules

- No text promises behaviour the product does not have.
- Terms are chosen once and reused.
- Tell Muath the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
