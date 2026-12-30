---
name: qudurat-practice
description: "Original practice questions for one section and level, one at a time, with the reason after each answer. Use for: أسئلة تدريب, تدرب معي, practice questions."
---

# Practice

1. Ask the section and the count (default 10).
2. Write original questions in the real exam's style and run `qudurat_question_check`. Then send the stems and options only, without the key, to the `../../../plugins/learning/qudurat/agents/question-checker.md` agent and drop any it answers differently or marks "two answers".
3. Ask one question at a time. After each answer: right or wrong, then the reason in two lines and why the tempting option is wrong.
4. Add wrong ones to `mistakes.md` and `review.json` with `qudurat_review_schedule`.

For a larger checked set, run the `../../../plugins/learning/qudurat/workflows/qudurat-practice-set.js` workflow.

## On Codex and Gemini CLI

This skill comes from the `qudurat` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/qudurat/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/qudurat/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
