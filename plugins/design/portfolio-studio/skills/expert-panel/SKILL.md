---
name: expert-panel
description: "Six blind reviewers on the built site at once: eye-before-reading tester, senior designer, staff engineer, Arabic reader, recruiter and fact guard, merged into one ranked fix list. Use for: لجنة, راجعوه خبراء, رأي مصمم, رأي مهندس, expert review, design committee."
---

# Expert panel

1. Build the site and take screenshots first (`build`, then the `browser-auditor` agent).
2. Run the `portfolio-studio:expert-panel` workflow with `site`, `screenshots`, `profile_path`, `facts_path`, `brief_path`, `repos` and reference screenshots from `trends` if any.
3. Reviewers never see who built it and never edit. Read `${CLAUDE_PLUGIN_ROOT}/references/expert-lessons.md` to know what earlier panels caught.
4. Fix in this order: facts, Arabic stop-level issues, first glance, design, engineering, recruiter. Then run the panel once more.
5. Report the scores honestly to him, including what is still weak.
