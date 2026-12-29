# mualim

For teachers, in Arabic. Lesson plans in the school format with timed activities, worksheets at three levels, quizzes whose key a second agent checks without seeing it, rubrics and grades, comments on students' work, and messages to parents drafted for the teacher to send.

## Start

`/mualim` then the subject, the grade, the lesson and a photo of the textbook page.

## Skills

| Skill | Does |
|---|---|
| `mualim` | entry point |
| `lesson-plan` | goals, timed activities, three levels, end check |
| `worksheet` | support, core and extension with a key |
| `quiz` | a quiz solved again without the key |
| `rubric` | weighted criteria and level descriptions |
| `grades` | marks and class figures from rubric levels |
| `feedback` | strength, improvement, next step |
| `parent-message` | a short draft to a parent |

## Agents

`lesson-designer`, `quiz-writer`, `quiz-solver`, `inclusion-reviewer`.

## Workflows

`mualim-lesson` (plan, quiz, blind solve and review, lesson pack) and `team-room` (`lesson-room`).

## MCP

`mualim-tools`: `mualim_lesson_timing`, `mualim_rubric`, `mualim_grade_calc`, `mualim_question_check`. Node only, no packages. Without MCP: `node mcp/call_tool.mjs <tool> '<json>'`.

Students are named by first name or number only. Nothing is sent to parents or students by the plugin.
