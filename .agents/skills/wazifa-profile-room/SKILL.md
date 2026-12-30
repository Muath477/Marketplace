---
name: wazifa-profile-room
description: "A team checks that CV, LinkedIn and GitHub tell one story. Use for: لجنة البروفايل, قيموا بروفايلاتي, review my profiles together."
---

# Profile room

Read `../../../plugins/jobs/wazifa/references/team-protocol.md` first. State is kept with `../../../plugins/jobs/wazifa/scripts/room.py`. The list goes to `$wazifa-linkedin-profile` and `$wazifa-github-profile`.

## Inputs

- the CV text
- the LinkedIn text and the GitHub README, as seen

## Team

| Member | Stance |
|---|---|
| `recruiter` | Searches by title and skill: would this person appear, and be believed |
| `developer` | Opens the repositories and checks they match the claims |
| `fact-checker` | Every date, title or number that differs between the three |
| `language-editor` | Register, spelling and length in both languages |
| judge | A fresh agent outside the room |

## Question

"What does a stranger understand in ten seconds, and what should be fixed first?"

## Criteria

1. The same facts in all three
2. The target role is clear
3. Proof opens in one click
4. Same look and words
5. Clean language

## Steps

1. Say how many agent runs this takes, then open the room in `wazifa/rooms/profile-room/<slug>/`.
2. Round 1 is blind. Round 2 attacks the strongest rival, tied to a criterion and a line of evidence.
3. The judge writes the ordered change list, each item with where to change it.
4. Show the decision, the strongest objection, and the one question only the person can answer. The person decides.

No fact without a source. The room changes nothing by itself.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
