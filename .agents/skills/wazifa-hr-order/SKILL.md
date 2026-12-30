---
name: wazifa-hr-order
description: "Plans the CV the way HR reads it, before it is written: what comes first and what to write in each part. Use for: ترتيب الاتش ار, رتب سيرتي زي ما يبي الـ HR, وش أكتب في كل خانة, HR order, plan my CV before writing."
---

# HR order

It runs after the facts are saved and before any CV is written. The output is a plan, not a CV.

Read `../../../plugins/jobs/wazifa/references/hr-order.md` first.

## 1. What it needs

- `wazifa/cv/cv.json` with confirmed facts. If it is missing, run `$wazifa-setup`.
- The target role. For one job: `job.md` and `keywords.json` in its folder.
- `years_full_time` from `wazifa/answers.json`. Ask once if it is not there.

The plan is saved as `hr-plan.json` in `wazifa/cv/` for the full CV, or in the job folder for one job.

## 2. Plan

**With the Workflow tool:** run `/wazifa:hr-plan` with `cv_path`, `role`, `years`, `plan_path` and `plugin_dir` set to `../../../plugins/jobs/wazifa`. For a job add `post_path` and `keywords_path`. It uses five or six agent runs.

**Without it:** run `hr-planner`, then `hr-reader` three times together as `recruiter`, `system` and `hiring-manager`, then send their problems back to `hr-planner` once. For several jobs, use one planner for each job and one `hr-reader` as `recruiter`.

**Without agents:** do the same steps yourself, and say that nobody else checked the plan.

## 3. Check

```
python3 ../../../plugins/jobs/wazifa/scripts/hr_check.py <hr-plan.json> <full cv.json> --plan-only
```

The CV is not written until this passes.

## 4. Show it and ask

Show one table in the order HR will read: section, what will be written, why it is here. Under it, the gaps, then the questions in `ask`, in one message.

- An answer is a new fact. Add it to the full `cv.json` first, then update the plan.
- No answer means the line is written without it.
- Wait for a yes on the order. In `$wazifa-full-run` and `$wazifa-job-batch` do not stop for each job; show the plans with the approval card.

Then continue with `$wazifa-cv-build` or `$wazifa-cv-per-job`.

## 5. After the CV is written

```
python3 ../../../plugins/jobs/wazifa/scripts/hr_check.py <hr-plan.json> <written cv.json>
```

`PROBLEM` is fixed before building. `NOTE` marks a required word that is missing or has no proof: fix it only when it is true.

Never say a CV will be accepted by everyone. Say what was removed as a reason for refusal, and which gaps are still real.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
