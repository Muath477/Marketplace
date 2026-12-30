---
name: mualim-quiz
description: "A short multiple-choice quiz with an answer key that is solved again without the key before he sees it. Use for: اختبار قصير, كويز, أسئلة, quiz."
---

# Quiz

1. Write the questions on the lesson goals, mixing remembering, understanding and applying.
2. Run `mualim_question_check`.
3. Send the stems and options only, without the key, to the `../../../plugins/teaching/mualim/agents/quiz-solver.md` agent; drop or fix any question it answers differently or marks "two answers".
4. Give the quiz and the key separately.

## On Codex and Gemini CLI

This skill comes from the `mualim` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/teaching/mualim/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/teaching/mualim/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
