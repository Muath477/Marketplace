---
name: mualim
description: "Start here for teaching: lesson plans, worksheets, quizzes, rubrics, grades, comments and parent messages, in Arabic. Use for: معلم, تحضير درس, ورقة عمل, اختبار قصير, روبرك, تحضير, teacher."
---

> Paths that start with `../../../plugins/teaching/mualim` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# Mualim

Entry point for teachers. Ask, one question at a time: subject, grade, lesson title, and the textbook page (a photo or file). Then open the right skill.

## Route

| The teacher wants | Open |
|---|---|
| a lesson plan | `../../../plugins/teaching/mualim/skills/lesson-plan/SKILL.md`, or the `../../../plugins/teaching/mualim/workflows/mualim-lesson.js` workflow (pass `plugin_dir: ../../../plugins/teaching/mualim`, `topic`, `grade`) |
| a worksheet at three levels | `../../../plugins/teaching/mualim/skills/worksheet/SKILL.md` |
| a quiz with a checked key | `../../../plugins/teaching/mualim/skills/quiz/SKILL.md` |
| a rubric | `../../../plugins/teaching/mualim/skills/rubric/SKILL.md` |
| grades from rubric levels | `../../../plugins/teaching/mualim/skills/grades/SKILL.md` |
| comments on students' work | `../../../plugins/teaching/mualim/skills/feedback/SKILL.md` |
| a message to parents | `../../../plugins/teaching/mualim/skills/parent-message/SKILL.md` |

Keep files in `mualim/`.

## Other plugins

- Slides for the lesson: `$presentation`. A poster for the class: `$poster`.
- A hard topic explained with drawings: `$iq`.
- Message wording: `../../../plugins/learning/human-voice/skills/channel-write/SKILL.md`.

## Rules

- Content comes from the textbook page he gives. Without it, say which facts he should check.
- Follow `../../../plugins/teaching/mualim/references/lesson-format.md` unless his school template differs.
- Students by first name or number only. Never send anything to parents or students; drafts only.
- Run checks through the `mualim-tools` MCP, or `node ../../../plugins/teaching/mualim/mcp/call_tool.mjs <tool> '<json>'`.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `feedback`: `../../../plugins/teaching/mualim/skills/feedback/SKILL.md`
- `grades`: `../../../plugins/teaching/mualim/skills/grades/SKILL.md`
- `lesson-plan`: `../../../plugins/teaching/mualim/skills/lesson-plan/SKILL.md`
- `parent-message`: `../../../plugins/teaching/mualim/skills/parent-message/SKILL.md`
- `quiz`: `../../../plugins/teaching/mualim/skills/quiz/SKILL.md`
- `rubric`: `../../../plugins/teaching/mualim/skills/rubric/SKILL.md`
- `worksheet`: `../../../plugins/teaching/mualim/skills/worksheet/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `mualim` plugin. Where it says to run an agent, read `../../../plugins/teaching/mualim/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/teaching/mualim/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
