---
name: wazifa-cv-per-job
description: "Makes a separate CV for each open job from your full CV. Use for: عدل السيرة حسب الوظيفة, سيرة لكل وظيفة, عدل cv على الوظائف المتاحة, a CV for each job, tailor my CV to these jobs."
---

# A CV for each job

## 1. Choose the jobs

- A link or pasted post: use it.
- Nothing given: take the best `found` jobs in `wazifa/jobs.csv`, up to five. When the list is empty or older than a week, run `$wazifa-job-hunt` first.

## 2. Read the original post

Job lists copy posts and get details wrong, above all the years of experience. Find the post on the company page or its application form. Check that it is open, and the years, city, nationality and main skills. When two copies disagree, use the original and tell the person.

A must-have skill that is the core of the job and missing from the CV means a poor match. Say so and offer the next job in place of a CV that hides it.

## 3. Plan, then tailor

For each job, in `wazifa/jobs/<company-role>/`:

1. `job.md`: the post, its link and the date read. `keywords.json`: `must` and `nice`, in the post's words.
2. `hr-plan.json`: run `$wazifa-hr-order` for this job. Nothing is written before it passes.
3. `cv.json`: a copy of the full CV that follows the plan, changed only in these ways:
   - the summary names the kind of role, with no skill the person lacks presented as known
   - `order` is the order in the plan
   - skills are regrouped, with the asked ones first and unrelated ones left out
   - projects and bullets are reordered, and reworded to show the side that matters to this job
   - certificates that do not help are removed
4. Titles, employers, dates, names and numbers stay exactly as they are.
5. Links stay inside their words. No address is written in a line.

## 4. Check, then build

```
python3 ../../../plugins/jobs/wazifa/scripts/hr_check.py <folder>/hr-plan.json <folder>/cv.json
python3 ../../../plugins/jobs/wazifa/scripts/cv_compare.py wazifa/cv/cv.json <folder>/cv.json
python3 ../../../plugins/jobs/wazifa/scripts/cv_build.py <folder>/cv.json --name <Name-Company-CV>
python3 ../../../plugins/jobs/wazifa/scripts/cv_check.py <folder>/<Name-Company-CV>.pdf <folder>/cv.json --keywords <folder>/keywords.json
```

`cv_compare.py` stops when a skill, number, date, title or employer is not in the full CV. Remove it, or ask the person; if it is true, add it to the full CV first. Read each `REWORDED` line beside the original, since a script cannot judge a claim that grew without a new number.

A missing keyword is either a gap or a true skill written in other words. Fix the second kind only.

Run `$wazifa-human-voice` on the new lines and look at the PDF as an image.

## 5. Show

One table: job, what moved up, what was removed, gaps, files. Then the questions whose true answer would strengthen a CV. After a yes, set the job to `ready` with its CV file and continue with `$wazifa-apply`:

```
python3 ../../../plugins/jobs/wazifa/scripts/jobs.py update <id> --status ready --cv-file <file>
```

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
