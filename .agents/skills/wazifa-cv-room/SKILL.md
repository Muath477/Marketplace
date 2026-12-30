---
name: wazifa-cv-room
description: "A team decides if a CV is ready to send. Use for: لجنة السيرة, راجعوا سيرتي, السيرة جاهزة ولا لا, review my CV with a team."
---

# CV room

Read `../../../plugins/jobs/wazifa/references/team-protocol.md` first. State is kept with `../../../plugins/jobs/wazifa/scripts/room.py`. The fix list goes to `$wazifa-cv-build`.

## Inputs

- the built PDF and its `cv.json`
- the output of `cv_check.py`
- `job.md` when there is a target job

## Team

| Member | Stance |
|---|---|
| `recruiter` | Ten seconds on the page: what role, what proof, what is missing |
| `hiring-manager` | Asks how each claim would hold in an interview |
| `file-reader` | Reads the extracted text only, in order |
| `language-editor` | Vague, repeated or stock lines |
| judge | A fresh agent outside the room |

## Question

"Is this CV ready to send, and what must change first?"

## Criteria

1. The target role is clear at once
2. Claims have proof
3. The file reads in order
4. One page unless the experience needs two
5. Clean language

## Steps

1. Say how many agent runs this takes, then open the room in `wazifa/rooms/cv-room/<slug>/`.
2. Round 1 is blind. Round 2 attacks the strongest rival, tied to a criterion and a line of evidence.
3. The judge writes `Verdict: ship` or `Verdict: fix` with at most five changes in order. No fact may be added.
4. Show the decision, the strongest objection, and the one question only the person can answer. The person decides.

No fact without a source. The room changes nothing by itself.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
