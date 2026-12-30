---
name: wazifa-mvp-cut-room
description: "A team cuts an idea to its smallest useful version. Use for: غرفة أصغر نسخة, وش الـ MVP, mvp cut room, debate the smallest version."
---

# MVP cut room ✂️

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/jobs/wazifa/references/team-protocol.md` first. This feeds `$wazifa-stress-test` for the experiment and `$wazifa-idea-handoff` for the first phase of the project.

## Inputs

- the idea card
- the verdict if it exists

## Roster

| Member | Stance |
|---|---|
| ✂️ `minimalist` | One feature, one user, one week. Cuts until it breaks, then adds back one thing. |
| 💎 `user-value-defender` | Defends the feature without which nobody would care. Attacks cuts that remove the value. |
| 🔨 `builder` | Estimates the real effort for his skills and time. Attacks anything that cannot be built in the time. |
| 🧪 `risk-tester` | Picks the assumption that most needs proof and the smallest build that tests it. |
| 🎯 `product-judge` (judge) | Outside the room. |

## Question

"What is the smallest version that proves or disproves the weakest assumption?"

## Criteria

1. It tests the weakest assumption.
2. One user, one job.
3. Buildable in the time he has.
4. Keeps the value that matters.
5. A numeric success criterion before building.

## Steps

1. Run the protocol with the room folder `wazifa/rooms/<slug>/mvp-cut-room/` in the working folder. In round 1 each member writes the version (feature list, who uses it, what it proves) under `## Position`, why this cut under `## Reasons`, and what it cannot prove under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: a feature in a rival version that is not needed, or a cut that removes the value.
3. The judge's `## Decision` is the minimal version, the features left out, the numeric success criterion, and the scores. `## Needs the person` holds what counts as success for him.
4. Show the person the decision in Arabic. Give the cut to `$wazifa-stress-test` and `$wazifa-idea-handoff`.

## Rules

- The room writes no code and no plan.
- The success criterion is fixed before any build.
- Tell the person the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
