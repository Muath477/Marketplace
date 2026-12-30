---
name: wazifa-skill-plan
description: "Finds the skill that blocks most jobs and plans how to learn it. Use for: وش ينقصني, وش أتعلم عشان أتوظف, خطة مهارات, what skills am I missing, skill gap."
---

# Skill plan

1. Read `wazifa/jobs.csv`, the saved `job.md` files and `keywords.json`. With fewer than ten posts, run `$wazifa-job-hunt` first or say the sample is small.
2. Count each must-have that is missing from `cv.json`. Show the top five with the count and which jobs they block.
3. Recommend one skill. Weigh how many jobs it opens, how close it is to what the person knows, and the time needed. Name what would change the choice.
4. Plan two to six weeks around the hours the person has: what to learn, from official documentation or a course with a link, and one small project that uses the skill the way the posts describe.
5. For the project idea, run `$wazifa-id` with one question: does this prove the skill to a recruiter. `$wazifa-mvp-cut-room` cuts it to a size that gets finished.
6. When the project works and is public, add it to `cv.json`, then rebuild the CV, LinkedIn and GitHub.

A skill enters the CV after it was used in something real, not when the plan starts. Offer calendar blocks; add them only on a yes.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
