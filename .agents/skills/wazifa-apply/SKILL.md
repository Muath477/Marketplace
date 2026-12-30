---
name: wazifa-apply
description: "Prepares and sends job applications after your approval. Use for: قدم لي, قدم على هذي الوظائف, كمل التقديم, apply for me, apply to these jobs."
---

# Apply

Read `../../../plugins/jobs/wazifa/references/form-rules.md` and `../../../plugins/jobs/wazifa/references/job-sites.md` first.

## 1. Prepare

For each picked job: tailor with `$wazifa-cv-per-job`, open the form, and read every question on every page. Match each one to `answers.json`. Collect the questions with no saved answer and ask them once for the whole batch.

Write `pack.json` as in `../../../plugins/jobs/wazifa/references/flow.md`, and have `form-reviewer` check it.

## 2. One approval card

Show a table: company, role, CV file, salary given, any answer that weakens the application, and who presses submit. Then ask for one yes. The yes covers these jobs with these answers. A new job or a changed answer needs a new yes. Record it with `job_flow.py approve`, which refuses when an earlier stage is not finished.

## 3. Send

| Site | Who submits |
|---|---|
| The site or company form allows it | fill it in the person's own browser, check the review page, submit |
| The site bars automated use (LinkedIn, and any other whose terms say so) | prepare the pack: link, CV file, and answers in form order. The person presses the buttons |
| Email application | draft it in Gmail with the CV; send only after a yes for that text and address |

- Work through jobs one at a time, with the person present.
- Before submitting, read the review page back: right CV, right phone and email, answers as approved.
- Just before sending, run `job_flow.py status` for the job. Send only when it says `next: sent`.
- Count a job as `applied` only after the site confirms it, then record the confirmation with `job_flow.py sent`. Otherwise it is `draft` with the reason.
- A daily limit, a warning or a block ends work on that site for the day. Never slow down, disguise or reroute to get past one.

```
python3 ../../../plugins/jobs/wazifa/scripts/jobs.py update 3 --status applied --cv-file <file> --next-step "follow up in 7 days"
```

## 4. Report

Sent, waiting for the person (with the exact missing item), skipped with the reason, and anything notable that was answered in the person's name.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
