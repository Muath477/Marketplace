---
name: wazifa-pivot-room
description: "A team debates whether to stay, narrow or change direction. Use for: غرفة تغيير الاتجاه, أكمل المشروع ولا أغير, pivot room, should I change direction."
---

# Pivot room 🔀

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/jobs/wazifa/references/team-protocol.md` first. This feeds `$wazifa-capture-idea` for the decision and `$wazifa-think-together` for the alternatives.

## Inputs

- the project notes, README and the evidence he has (users, numbers, feedback)

## Roster

| Member | Stance |
|---|---|
| ➡️ `stay-the-course` | Keep going. Says what the evidence shows is working and how long to wait. |
| 🎯 `narrow-down` | Keep the idea but serve one smaller group or one feature better. |
| 👥 `change-audience` | Keep the product but find the group that needs it more. |
| 🔁 `change-problem` | Keep the audience but solve a problem they feel more strongly. |
| 🎯 `direction-judge` (judge) | Outside the room. |

## Question

"Which direction should this project take next, based on the evidence it has?"

## Criteria

1. Supported by evidence from the project.
2. Uses what is already built.
3. Fits his time and skills.
4. A cheap test within a week.
5. Reversible if it is wrong.

## Steps

1. Run the protocol with the room folder `wazifa/rooms/<slug>/pivot-room/` in the working folder. In round 1 each member writes the direction and what changes under `## Position`, the evidence under `## Reasons`, and what would make it wrong under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: where a rival direction ignores the evidence or throws away what is built.
3. The judge's `## Decision` is the direction, the order of the alternatives, the first test, and the scores. `## Needs the person` holds the direction he wants when evidence is thin.
4. Show the person the decision in Arabic. Give the decision to `$wazifa-think-together` as the alternatives, then `$wazifa-stress-test` for the experiment.

## Rules

- No claim about users without evidence he gave or a source.
- If there is no evidence, the room says so instead of inventing it.
- Tell the person the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
