---
name: wazifa-job-court
description: "A team argues whether a job is worth your time. Use for: أقدم ولا لا, محكمة الوظيفة, تستاهل الوظيفة, should I apply, is this job worth it."
---

# Job court

Read `../../../plugins/jobs/wazifa/references/team-protocol.md` first. State is kept with `../../../plugins/jobs/wazifa/scripts/room.py`. The verdict goes to `$wazifa-apply` or back to `$wazifa-job-titles`. When the question is a whole career idea or a business, use `$wazifa-idea-court`.

## Inputs

- `job.md` or the titles being compared
- `cv.json` and `answers.json`

## Team

| Member | Stance |
|---|---|
| `advocate` | The strongest honest case for applying |
| `skeptic` | Each must-have the CV does not prove |
| `recruiter` | Screens the blockers first: nationality, city, years, certificate |
| `market-realist` | What the same hour could buy elsewhere |
| judge | A fresh agent outside the room |

## Question

"Should the person apply now, close a named gap first, or skip?"

## Criteria

1. Passes every blocker
2. Most must-haves are proven
3. Gaps can be explained honestly
4. Moves toward the goal
5. Worth the time

## Steps

1. Say how many agent runs this takes, then open the room in `wazifa/rooms/job-court/<slug>/`.
2. Round 1 is blind. Round 2 attacks the strongest rival, tied to a criterion and a line of evidence.
3. The judge writes `apply`, `fix first` or `skip`, with the gap and the cheapest way to close it. A failed blocker comes first and is not softened.
4. Show the decision, the strongest objection, and the one question only the person can answer. The person decides.

No fact without a source. The room changes nothing by itself.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
