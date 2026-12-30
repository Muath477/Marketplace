---
name: portfolio-studio-expert-panel
description: "Six blind reviewers on the built site at once: eye-before-reading tester, senior designer, staff engineer, Arabic reader, recruiter and fact guard, merged into one ranked fix list. Use for: لجنة, راجعوه خبراء, رأي مصمم, رأي مهندس, expert review, design committee."
---

# Expert panel

1. Build the site and take screenshots first (`build`, then the `browser-auditor` agent).
2. Run the `$portfolio-studio-expert-panel` workflow with `site`, `screenshots`, `profile_path`, `facts_path`, `brief_path`, `repos` and reference screenshots from `trends` if any.
3. Reviewers never see who built it and never edit. Read `../../../plugins/design/portfolio-studio/references/expert-lessons.md` to know what earlier panels caught.
4. Fix in this order: facts, Arabic stop-level issues, first glance, design, engineering, recruiter. Then run the panel once more.
5. Report the scores honestly to him, including what is still weak.

## On Codex and Gemini CLI

This skill comes from the `portfolio-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/portfolio-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/portfolio-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
