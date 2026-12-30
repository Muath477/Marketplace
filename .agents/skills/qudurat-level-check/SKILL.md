---
name: qudurat-level-check
description: "A short diagnostic: about 16 original questions across the sections, scored per section, weakest first. Use for: كم مستواي, اختبار تحديد مستوى, level check."
---

# Level check

1. Read `profile.md`; ask for the exam and track when missing.
2. Write 2 original questions per section at medium level and run `qudurat_question_check`. Fix format problems.
3. Ask them one at a time. Record right or wrong per section.
4. Run `qudurat_mock_score` and show the result: share right per section, the two weakest.
5. Save the weak sections in `profile.md` and offer `$qudurat-study-plan`.

Say plainly that 16 questions give a rough picture, not a score.

## On Codex and Gemini CLI

This skill comes from the `qudurat` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/qudurat/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/qudurat/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
