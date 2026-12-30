---
name: qudurat-mock-exam
description: "A timed practice test by section, then a per-section score and the mistakes to review. Use for: اختبار تجريبي, محاكاة, mock exam."
---

# Mock exam

1. Take the section count and time from `references/exam-formats.md`, marked as approximate. If the reference lacks a number, ask the student for their official test guide; never fill it in.
2. Build the sections from checked original questions (`../../../plugins/learning/qudurat/workflows/qudurat-practice-set.js` when the Workflow tool exists).
3. Give one section at a time; the student answers all, then sees results.
4. Run `qudurat_mock_score`. Show the weakest sections and add every wrong question to review.

## On Codex and Gemini CLI

This skill comes from the `qudurat` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/qudurat/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/qudurat/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
