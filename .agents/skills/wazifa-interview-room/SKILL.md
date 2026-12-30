---
name: wazifa-interview-room
description: "A team builds the hardest interview for one CV and one job. Use for: غرفة المقابلة, وش أصعب سؤال بالمقابلة, interview room."
---

# Interview room 🎤

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/jobs/wazifa/references/team-protocol.md` first. This feeds `$wazifa-interview`, which writes the prep file and runs the mock interview.

## Inputs

- `job.md` and `keywords.json` of the job
- `wazifa/jobs/<company-role>/cv.json` and the full `wazifa/cv/cv.json`

## Roster

| Member | Stance |
|---|---|
| 🛠️ `technical-interviewer` | Goes deep on each must-have until the answer breaks. Asks for the decision he made and why. |
| 🧠 `behavioral-interviewer` | Situation, action, result, and what he would do differently. Looks for ownership and honesty. |
| 🔍 `cv-skeptic` | Reads only the CV and asks about gaps, short stays, big claims with no detail and missing must-haves. |
| 🎓 `coach` | Turns each question into an answer outline from his true facts, and marks where no example exists. |
| 🎯 `interview-coach` (judge) | Outside the room. |

## Question

"Which ten questions are most likely and most dangerous for this CV and this job, and how should he answer each?"

## Criteria

1. The question is likely for this role and this CV.
2. It exposes a real weakness or gap.
3. The answer outline uses only his true facts.
4. It is short enough to say in about two minutes.
5. Where he has no example, the outline says so.

## Steps

1. Run the protocol with the room folder `wazifa/jobs/<company-role>/rooms/interview-room/` in the working folder. In round 1 each member writes the questions ranked by danger under `## Position`, why each is likely under `## Reasons`, and the answer outline for the top three under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: a question of a rival that is unlikely for this role, or an outline that invents an experience.
3. The judge's `## Decision` is the ranked ten questions with answer outlines and the questions he should ask them, and the scores. `## Needs the person` lists the examples only he can supply.
4. Show the person the decision in Arabic. Give the decision to `$wazifa-interview` and offer the mock interview.

## Rules

- An outline never invents an experience, number or tool.
- The room does not give salary figures; `$wazifa-interview` handles them with sources.
- Tell the person the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
