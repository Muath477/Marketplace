---
name: wazifa-job-titles
description: "Finds the job titles that fit your CV and the words to search with. Use for: وش الوظائف اللي تناسبني, مسميات الوظائف, وش أبحث عنه, what jobs fit me, job titles for my CV."
---

# Job titles

The same work is posted under many names. Searching one title misses most of it.

1. From `cv.json`, list what is proven: built it, used it at work, or only studied it. Mark each.
2. Search live posts in the target city for 8 to 12 candidate titles. Read at least ten real posts from the last month. Use `../../../plugins/jobs/wazifa/references/market-snapshot.md` as a starting guess only, since it is dated and small.
3. Sort the titles into three groups:
   - **Now:** most must-haves are proven
   - **Stretch:** one or two gaps that can be explained
   - **Later:** a skill or years that are missing
4. For each title give the Arabic and English search words, the level words that fit (junior, associate, trainee, graduate program, تمهير, حديث تخرج), and one real post as proof with its link.
5. Count the must-haves that repeat across the posts and are missing from the CV. Name the one skill that would open the most jobs, with the count ("asked for in 5 of 11 posts").
6. When the person asks for a title they want, include it, place it honestly in a group, and say what is missing.

Save the picked titles in `wazifa/titles.md`. When the choice between two directions is unclear, open `$wazifa-job-court` with the directions as the options.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
