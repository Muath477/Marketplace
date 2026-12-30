---
name: wazifa-github-profile
description: "Matches the GitHub profile to the CV: README, header and pinned repos. Use for: بروفايل قيت هب, README البروفايل, خل القيت هب نفس السيرة, GitHub profile, match GitHub to my CV."
---

# GitHub profile

1. Read the public profile and repositories. Compare names, titles and project claims with `cv.json`. A project on the CV should have a link a stranger can open. List the ones that do not.
2. Build:

```
python3 ../../../plugins/jobs/wazifa/scripts/profile_art.py wazifa/cv/cv.json
python3 ../../../plugins/jobs/wazifa/scripts/github_readme.py wazifa/cv/cv.json
```

   This writes `README.md` and `github-header.svg`. In the repository the header is saved as `header.svg`.
3. Edit the README for a developer reading it: one line on who, projects with working links first, skills, contact. Every link sits inside its word, with no printed address. No badge walls, visitor counters or quotes.
4. Open every link. Remove or fix the dead ones. Projects that look weak go to `$wazifa-github-projects`.
5. Show the README and the header, and the bio (up to 160 characters) that matches the LinkedIn headline.
6. After a yes: the repository is public and named exactly like the username. Read the existing README first and keep anything the person wants. Commit as the person, with a short message and no tool credit. Load `$github-commit` when it is installed.
7. Recommend up to six repositories to pin, a reason each: has a README, runs, shows a different skill. The person sets pins on the profile page.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
