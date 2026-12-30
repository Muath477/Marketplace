---
name: wazifa-job-hunt
description: "Searches the job sites and ranks new jobs against your CV. Use for: ابحث عن وظائف, وش نزل اليوم, وظائف جديدة, find jobs, search all job sites."
---

# Job hunt

Read `../../../plugins/jobs/wazifa/references/job-sites.md` first.

1. Read `titles.md` and `answers.json`. If there are no titles, run `$wazifa-job-titles`.
2. Search the web for each title with the city and month, then open the sites themselves in the browser. Read career pages of companies that keep appearing. Read job alerts in Gmail when connected.
3. Open each post, on the company page when there is one. The years shown in a job list are often wrong, so read them in the post. Keep only posts that are still open, in the right city, and from the last 30 days unless the person says otherwise.
4. Check the blockers first: nationality, city, required certificate, years, salary below the minimum. A failed blocker is `skipped` with the reason.
5. Score the rest out of 100: must-haves proven 50, level fits 20, moves toward the goal 15, posted recently 10, quick to apply 5. The score is a sorting aid and is shown as one.
6. Save each one. The script refuses a job already in the list.

```
python3 ../../../plugins/jobs/wazifa/scripts/jobs.py add "Company" "Role" --city Riyadh --site bayt --link URL --score 72 --notes "needs Docker"
python3 ../../../plugins/jobs/wazifa/scripts/jobs.py list --status found
```

7. Offer a CV for each of the best ones with `$wazifa-cv-per-job`. Show the best ten: role, company, why it fits in one line, the main gap, the link. Say which sites could not be read.

Suspicious posts are skipped and named: a fee to apply, bank details, a personal chat number as the only contact, or a salary far above the market.

## Daily run

Use `$wazifa-daily`. It searches and prepares, and never applies, because nobody is there to approve.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
