---
name: wazifa-full-run
description: "The whole job search in one run, with one approval before sending. Use for: سو كل شي من البداية للنهاية, شغل الوورك فلو كامل, ابحث وعدل وقدم, full run, do everything."
---

# Full run

One coordinator (you) and separate agents. An agent never judges its own work.

Read `../../../plugins/jobs/wazifa/references/flow.md` first: it has the files each stage needs.

## Before

1. Run `$wazifa-doctor` once per computer or session.
2. `wazifa/cv/cv.json`, `answers.json` and `titles.md` must exist. If not, run `$wazifa-setup` and `$wazifa-job-titles`.
3. Say how many jobs and about how many agent runs: two or three scouts, then six per job. Default is three jobs, at most five.

## Stages

| # | Work | Who | Passes when |
|---|---|---|---|
| 1 | Search, one scout per title | `job-scout`, together | rows with links |
| 2 | Remove repeats, score, pick | you, with `jobs.py` | the person picks, or the best ones when they said to choose |
| 3 | Read the original post | `post-verifier`, one per job | open, no blocker |
| 4 | Plan the order HR reads | `hr-planner`, then `hr-reader` as recruiter, one per job | `hr_check.py --plan-only` passes |
| 5 | Make the CV from the plan | `cv-tailor`, one per job | plan followed, facts match, both files readable |
| 6 | Review the CV | `cv-reviewer`, one per job | `ship` |
| 7 | Read the form and prepare `pack.json` | you | every answer has a source |
| 8 | Check the answers | `form-reviewer`, one per job | `ready` |
| 9 | One approval card | the person | a clear yes |
| 10 | Send, one at a time | you or the person, as `$wazifa-apply` says | the site confirmed |

After each stage run `python3 ../../../plugins/jobs/wazifa/scripts/job_flow.py status`. It reads the files and names the first stage that is not finished. Believe it over an agent's report.

## When something fails

- `fix` from a reviewer goes back to the tailor with the exact lines. Two rounds, then show the person.
- A closed post or a blocker ends that job as `skipped`. Take the next one from the list.
- An agent that returns nothing is run once more, then the step is done by you and the report says so.
- One failed job never stops the others.
- After an interruption, `status` shows where each job stands. Continue from there; do not start over.

If agents are not available, do the same stages yourself in order, and tell the person the review was not independent.

## End

Sent with proof, waiting for the person with the exact item, skipped with the reason. Then offer `$wazifa-daily`.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
