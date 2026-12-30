---
name: wazifa-job-batch
description: "Prepares several known jobs at the same time. Use for: هذي خمس وظائف جهزها, جهز لي كل الوظائف المحفوظة, batch these jobs, prepare all my saved jobs."
---

# Job batch

For links the person gives, or jobs with status `found` in `wazifa/jobs.csv`. Five at a time.

1. Make a folder for each in `wazifa/jobs/<company-role>/` with `job.md`.
2. Run `post-verifier` for all of them together. Drop closed jobs and blockers, and say why.
3. Write `keywords.json` for each, run `hr-planner` for all of them together, then `hr-reader` as `recruiter` on each plan. A plan passes when `hr_check.py --plan-only` does.
4. Run `cv-tailor` for the rest together, one folder each.
5. Run `cv-reviewer` for each finished CV. Fixes return to the tailor, two rounds at most.
6. Run `python3 ../../../plugins/jobs/wazifa/scripts/job_flow.py status` and show one table: job, stage, main gap, files.
7. Continue with stages 7 to 10 of `$wazifa-full-run` for the jobs the person picks.

File details are in `../../../plugins/jobs/wazifa/references/flow.md`.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
