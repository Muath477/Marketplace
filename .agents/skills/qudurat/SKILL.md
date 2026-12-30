---
name: qudurat
description: "Start here for Qudurat, Tahsili or STEP: level check, plan to the exam date, practice, mistakes, review and mock tests. Use for: القدرات, التحصيلي, ستيب, اختبار قياس, ذاكر معي للقدرات, GAT, STEP prep."
---

> Paths that start with `../../../plugins/learning/qudurat` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# Qudurat

Entry point for Saudi exam prep in Arabic. Ask, one question at a time: which exam (and which track), the exam date, hours a week, and what feels hardest. Then open the right skill.

## Route

| The student wants | Open |
|---|---|
| to know their level | `../../../plugins/learning/qudurat/skills/level-check/SKILL.md` |
| a plan to the exam | `../../../plugins/learning/qudurat/skills/study-plan/SKILL.md` |
| questions to practice | `../../../plugins/learning/qudurat/skills/practice/SKILL.md`, or the `../../../plugins/learning/qudurat/workflows/qudurat-practice-set.js` workflow (pass `plugin_dir: ../../../plugins/learning/qudurat`, `exam`, `section`) |
| to understand a mistake | `../../../plugins/learning/qudurat/skills/explain-mistake/SKILL.md` |
| to review what they got wrong before | `../../../plugins/learning/qudurat/skills/review/SKILL.md` |
| a full timed test | `../../../plugins/learning/qudurat/skills/mock-exam/SKILL.md` |
| tips for the last days | `../../../plugins/learning/qudurat/skills/exam-day/SKILL.md` |

Keep files in `qudurat/`: `profile.md` (exam, date, track, weak sections), `plan.md`, `mistakes.md`, `review.json`.

## Other plugins

- English grammar and vocabulary from zero: `$lugha`.
- A deeper explanation with drawings: `$iq` or `$fahm`.

## Rules

- Read `../../../plugins/learning/qudurat/references/exam-formats.md`. Say the format comes from public guides and should be checked on etec.gov.sa.
- Write original questions only. Never claim a question is from a real exam.
- Run numbers through the `qudurat-tools` MCP, or `node ../../../plugins/learning/qudurat/mcp/call_tool.mjs <tool> '<json>'`.
- Explain in simple Arabic with one everyday example. Never promise a score.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `exam-day`: `../../../plugins/learning/qudurat/skills/exam-day/SKILL.md`
- `explain-mistake`: `../../../plugins/learning/qudurat/skills/explain-mistake/SKILL.md`
- `level-check`: `../../../plugins/learning/qudurat/skills/level-check/SKILL.md`
- `mock-exam`: `../../../plugins/learning/qudurat/skills/mock-exam/SKILL.md`
- `practice`: `../../../plugins/learning/qudurat/skills/practice/SKILL.md`
- `review`: `../../../plugins/learning/qudurat/skills/review/SKILL.md`
- `study-plan`: `../../../plugins/learning/qudurat/skills/study-plan/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `qudurat` plugin. Where it says to run an agent, read `../../../plugins/learning/qudurat/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/qudurat/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
