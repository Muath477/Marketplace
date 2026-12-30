---
name: qudurat
description: "Start here for Qudurat, Tahsili or STEP: level check, plan to the exam date, practice, mistakes, review and mock tests. Use for: القدرات, التحصيلي, ستيب, اختبار قياس, ذاكر معي للقدرات, GAT, STEP prep."
---

# Qudurat

Entry point for Saudi exam prep in Arabic. Ask, one question at a time: which exam (and which track), the exam date, hours a week, and what feels hardest. Then open the right skill.

## Route

| The student wants | Open |
|---|---|
| to know their level | `$qudurat-level-check` |
| a plan to the exam | `$qudurat-study-plan` |
| questions to practice | `$qudurat-practice`, or the `../../../plugins/learning/qudurat/workflows/qudurat-practice-set.js` workflow (pass `plugin_dir: ../../../plugins/learning/qudurat`, `exam`, `section`) |
| to understand a mistake | `$qudurat-explain-mistake` |
| to review what they got wrong before | `$qudurat-review` |
| a full timed test | `$qudurat-mock-exam` |
| tips for the last days | `$qudurat-exam-day` |

Keep files in `qudurat/`: `profile.md` (exam, date, track, weak sections), `plan.md`, `mistakes.md`, `review.json`.

## Other plugins

- English grammar and vocabulary from zero: `$lugha`.
- A deeper explanation with drawings: `$iq` or `$fahm`.

## Rules

- Read `../../../plugins/learning/qudurat/references/exam-formats.md`. Say the format comes from public guides and should be checked on etec.gov.sa.
- Write original questions only. Never claim a question is from a real exam.
- Run numbers through the `qudurat-tools` MCP, or `node ../../../plugins/learning/qudurat/mcp/call_tool.mjs <tool> '<json>'`.
- Explain in simple Arabic with one everyday example. Never promise a score.

## On Codex and Gemini CLI

This skill comes from the `qudurat` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/qudurat/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/qudurat/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
