---
name: mualim
description: "Start here for teaching: lesson plans, worksheets, quizzes, rubrics, grades, comments and parent messages, in Arabic. Use for: معلم, تحضير درس, ورقة عمل, اختبار قصير, روبرك, تحضير, teacher."
---

# Mualim

Entry point for teachers. Ask, one question at a time: subject, grade, lesson title, and the textbook page (a photo or file). Then open the right skill.

## Route

| The teacher wants | Open |
|---|---|
| a lesson plan | `$mualim-lesson-plan`, or the `../../../plugins/teaching/mualim/workflows/mualim-lesson.js` workflow (pass `plugin_dir: ../../../plugins/teaching/mualim`, `topic`, `grade`) |
| a worksheet at three levels | `$mualim-worksheet` |
| a quiz with a checked key | `$mualim-quiz` |
| a rubric | `$mualim-rubric` |
| grades from rubric levels | `$mualim-grades` |
| comments on students' work | `$mualim-feedback` |
| a message to parents | `$mualim-parent-message` |

Keep files in `mualim/`.

## Other plugins

- Slides for the lesson: `$presentation`. A poster for the class: `$poster`.
- A hard topic explained with drawings: `$iq`.
- Message wording: `$human-voice-channel-write`.

## Rules

- Content comes from the textbook page he gives. Without it, say which facts he should check.
- Follow `../../../plugins/teaching/mualim/references/lesson-format.md` unless his school template differs.
- Students by first name or number only. Never send anything to parents or students; drafts only.
- Run checks through the `mualim-tools` MCP, or `node ../../../plugins/teaching/mualim/mcp/call_tool.mjs <tool> '<json>'`.

## On Codex and Gemini CLI

This skill comes from the `mualim` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/teaching/mualim/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/teaching/mualim/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
