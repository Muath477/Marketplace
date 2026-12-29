# qudurat

Prep for the Saudi Qudurat (GAT), Tahsili and STEP English tests, in Arabic. A level check, a weekly plan to the exam date, original practice questions that a second agent solves without the key before they reach the student, explained mistakes, spaced review and timed mock tests.

## Start

`/qudurat` then say the exam, the date and what feels hardest.

## Skills

| Skill | Does |
|---|---|
| `qudurat` | entry point |
| `level-check` | about 16 questions, weakest sections first |
| `study-plan` | weeks to the exam, more time for weak sections |
| `practice` | original questions one at a time |
| `explain-mistake` | why it was wrong and one reusable idea |
| `review` | spaced review of past mistakes |
| `mock-exam` | a timed test with per-section results |
| `exam-day` | the last week and the day |

## Agents

`question-writer`, `question-checker`, `exam-tutor`, `study-coach`.

## Workflows

`qudurat-practice-set` (write, solve blind, keep what both agree on) and `team-room` (`question-room`).

## MCP

`qudurat-tools`: `qudurat_study_plan`, `qudurat_mock_score`, `qudurat_question_check`, `qudurat_review_schedule`. Node only, no packages. Without MCP: `node mcp/call_tool.mjs <tool> '<json>'`.

The exam formats come from public guides read on 2026-12-29; check them on etec.gov.sa. Questions are original, not from real exams.
