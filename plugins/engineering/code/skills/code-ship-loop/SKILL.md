---
name: code-ship-loop
description: "Builds a small feature end to end: scope card, tests first, a fix loop until the tests are green, five blind reviewers whose findings are tested by refuters, and a final simplify pass that keeps the tests green. Use for: سو الميزة كاملة, اكتب التست وخله يمر, ابنها وراجعها, لين تخضر الاختبارات, ship this feature, build it test-first and review it."
---

# Code ship loop

The full build path for one small feature, from the first test to a verdict. It never commits or pushes; it stops with the change ready for Muath to read.

## Inputs

| Field | Needed | Meaning |
|---|---|---|
| `task` | yes | What the code must do, in his words |
| `target_dir` | no | Project folder, `.` by default |
| `test_command` | no | How to run the tests; the scope card picks one when empty |
| `max_code_lines` | no | Line budget; use the plugin setting `${user_config.default_budget}` when he gives none |
| `code_language` | no | Use the plugin setting `${user_config.code_language}` when he names none |

If `task` is missing, ask one short question for it before starting.

## Run it

With the Workflow tool in the session (Claude Code), run the workflow `code:code-ship-loop` with the inputs above as its arguments.

Without the Workflow tool (claude.ai or the phone app), follow the same phases with the Agent tool, three or four agents at a time, using this plugin's agents:

1. **Scope card**: save `scope.json` with `code_scope_card_init`: fewest files, 3 to 5 examples, the test command.
2. **Tests first**: `code-writer` writes the tests only; `code-verifier` runs them and they must fail for the right reason.
3. **Green loop**: `code-writer` writes the least plain code, `code-verifier` runs the tests and reads the output with `code_test_tally` (pass `previous_broken`). At most three rounds; stop when green or when a round makes no progress. Tests are never edited to pass.
4. **Blind review**: five `code-gate-reviewer` seats (length, syntax, logic, scope, reader), each alone, each finding with file and line.
5. **Refute findings**: three refuters try to prove each finding wrong; keep only what at least two of three say holds.
6. **Simplify and verify**: `code-simplifier` fixes the surviving findings and simplifies, running the tests after each edit and undoing any edit that turns them red; `code-verifier` runs the final test.
7. **Verdict**: `ship` only when the final run is green.

## Hand over

Follow the handover order in the `code` skill, in Arabic: what was built, the budget used, the verdict with the real test output, the surviving and dropped findings, then the file paths. Nothing is committed or pushed; for that he uses the `github:commit` skill and says yes.
