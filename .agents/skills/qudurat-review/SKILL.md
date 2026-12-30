---
name: qudurat-review
description: "Spaced review of past mistakes: shows what is due today and reschedules after each answer. Use for: مراجعة, راجع أخطائي, review."
---

# Review

1. Read `review.json`. Show only what is due today.
2. Ask each again as a fresh question on the same idea.
3. Run `qudurat_review_schedule` with right or wrong for each and save the new dates.
4. Say how many are due tomorrow.

## On Codex and Gemini CLI

This skill comes from the `qudurat` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/qudurat/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/qudurat/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
