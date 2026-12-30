---
name: wazifa-daily
description: "One page each day: new jobs, replies, follow-ups and interviews. Use for: تقرير الوظائف اليومي, وش عندي اليوم في التقديم, شغل البحث كل يوم, daily job report."
---

# Daily run

1. `$wazifa-track`: read new replies and update the list.
2. `$wazifa-job-hunt`: search the saved titles for posts since the last run. Add at most ten, best first.
3. Prepare the CV for the best three with `$wazifa-cv-per-job`.
4. Report in this order, under one screen: replies that need an answer, interviews today and tomorrow, the three best new jobs with the main gap, follow-ups due, sites that could not be read.
5. End with one suggested action.

To schedule it, use the scheduled task tool of the session, on working days at the time the person picks. The task text names the folder to read and carries these rules: search and prepare only; never apply, send or publish; write "nothing new" when that is true.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
