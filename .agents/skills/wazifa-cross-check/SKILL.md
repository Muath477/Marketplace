---
name: wazifa-cross-check
description: "Sends a finished CV to the partner reviewers that are installed, then keeps only suggestions that add no new fact. Use for: رأي ثاني في سيرتي, خل البلقنات الثانية تراجع, cross-check my CV."
---

# Cross-check

1. Find the CV and the job post: the file the user names, or the newest one in `wazifa/jobs/`.
2. Check which partners are installed with `$wazifa-pick-tools`. Use `job-hunt-skills` claim check and `resume-skills` ATS check, whichever are installed. For `hiring-panel`, run `/hiring-panel` on its own; it starts its own team.
3. Run them in parallel with the `/wazifa:cross-check` workflow, or one `partner-reviewer` agent each. They read and report; none edits the CV.
4. Send every suggestion to the `fact-keeper` agent with `wazifa/cv/cv.json`. It drops any suggestion that needs a fact, number, title or date the user does not have.
5. Report one list, worst first, with the partner that raised each item. Changes go through `$wazifa-cv-per-job` after the user agrees.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
