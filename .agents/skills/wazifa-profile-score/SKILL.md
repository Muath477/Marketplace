---
name: wazifa-profile-score
description: "Scores the LinkedIn profile out of 100 on twelve parts, then lists the fixes in the order that wins back the most points. Use for: قيّم بروفايلي, كم درجة لنكدإني, score my LinkedIn, rate my profile."
---

# Profile score

1. Get the profile: pasted text, a PDF export or a screenshot of each part. Never sign in to LinkedIn for the person, and never score a part that was not seen; mark it "not seen".
2. Score each item of `references/profile-rubric.json`. Be honest: most first profiles land between 30 and 50.
3. Show the table first, then the total:

```text
PROFILE SCORE  41/100
headline          3/12  job title only, no skills, no proof
about_open        2/10  opens with "passionate about"
featured          0/8   empty
```

4. List the fixes from the most points lost to the least, one line each.
5. Hand the rewrites to `$wazifa-linkedin-profile`. Facts come only from `wazifa/cv/cv.json`.
6. Score again after the person pastes the changes and show the real difference. Name what a rewrite cannot fix, such as recommendations or activity.
7. Save the table to `wazifa/profiles/linkedin-score.md` with the date.

The rubric is adapted from `Jakeschincariol/linkedin-agent-skill` (MIT), with its license in `LICENSE-linkedin-agent`.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
