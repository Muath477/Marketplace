---
name: mualim
description: "Start here for teaching: lesson plans, worksheets, quizzes, rubrics, grades, comments and parent messages, in Arabic. Use for: معلم, تحضير درس, ورقة عمل, اختبار قصير, روبرك, تحضير, teacher."
---

# Mualim

Entry point for teachers. Ask, one question at a time: subject, grade, lesson title, and the textbook page (a photo or file). Then open the right skill.

## Route

| The teacher wants | Open |
|---|---|
| a lesson plan | `mualim:lesson-plan`, or the `mualim:mualim-lesson` workflow (pass `plugin_dir: ${CLAUDE_PLUGIN_ROOT}`, `topic`, `grade`) |
| a worksheet at three levels | `mualim:worksheet` |
| a quiz with a checked key | `mualim:quiz` |
| a rubric | `mualim:rubric` |
| grades from rubric levels | `mualim:grades` |
| comments on students' work | `mualim:feedback` |
| a message to parents | `mualim:parent-message` |

Keep files in `mualim/`.

## Other plugins

- Slides for the lesson: `presentation:presentation`. A poster for the class: `poster:poster`.
- A hard topic explained with drawings: `iq:iq`.
- Message wording: `human-voice:channel-write`.

## Rules

- Content comes from the textbook page he gives. Without it, say which facts he should check.
- Follow `${CLAUDE_PLUGIN_ROOT}/references/lesson-format.md` unless his school template differs.
- Students by first name or number only. Never send anything to parents or students; drafts only.
- Run checks through the `mualim-tools` MCP, or `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`.
