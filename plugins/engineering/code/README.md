# code (كود)

A dedicated coding-methodology and Code Gate plugin tailored to Muath Al-Mutairi's writing style: **weak-to-good beginner readability**, **one file per page**, **strict Scope Card control**, **zero comments or AI attribution**, **automated numeric limits**, **independent 5-reviewer debate**, and **verified execution before handover**.

## What's new in 1.3.0

- `code-ship-loop` workflow and skill: scope card, tests written first, a fix loop that stops when tests are green or a round makes no progress (three rounds at most), five blind reviewers, three refuters per finding with a majority vote, and a final simplify pass that must keep the tests green. It never commits.
- `code_test_tally` tool: reads pytest, unittest, node --test or jest output and says passed, broken, green, and whether a fix round made progress.
- Settings (`userConfig`): reply language (`ar`, `en`, `both`), default code language, and default line budget for new scope cards.
- Two eval cases in `evals/`.

## Core Code Standards

| Rule | Target | Blocker |
|---|---|---|
| One function | ~10 lines (split by step over 20) | Over 35 lines |
| One code file | Under 80 non-blank lines (warn over 120) | Over 200 lines |
| Nesting depth | 2 levels (guard clauses) | Over 4 levels |
| Parameters | 0 to 3 (warn over 4) | Over 6 params |
| Comments & docstrings | Zero (`//`, `/*`, `#`, `"""`, `'''`) | Any comment or docstring |
| File layout | One home file per page/command; `shared/` only for 2+ callers | `utils`, `helpers`, `common`, `misc`, `manager` |
| Naming | Domain words (`calculateDeliveryFee`, `overdueInvoices`) | `handleData`, `processItem`, `temp`, `result1` |
| Style | Plain `if/else`, `for` loops, named intermediates | Nested comprehensions, nested ternaries, `reduce` chains |
| Scope | Strictly what `scope.json` allows | Extra files, dependencies, flags, or unrequested layers |

## Commands (`/code:*`)

- `/code:write` — Build from a Scope Card (`scope.json`) -> Context7 docs -> Red-Green TDD (`code-writer`) -> `code_gate.py check` -> 5-reviewer panel -> `review-packet.md` -> Arabic handover.
- `/code:simplify` — Lock baseline tests, then simplify complex or verbose code into plain beginner-readable Muath-style code while proving identical test output.
- `/code:gate` — Run `code_gate.py check` + 5-seat blind & Round 2 adversarial debate (`length`, `syntax`, `logic`, `scope`, `reader`) + `review-packet.md` & `review-log.md`.
- `/code:debug` — Run 3-way hypothesis debate (`data` vs `logic` vs `environment`), minimal repro, single minimal plain fix, regression test, and gate verification.
- `/code:review` — Separate two-axis review (`## Standards` vs `## Spec`) scored out of 10 with `file:line` findings.

## Skills (`8`) & Agents (`5`)

- **Skills:** `code`, `code-ship-loop`, `code-gate`, `code-simplify`, `code-test-first`, `code-debug`, `code-review`, `code-verify`
- **Agents:** `code-writer`, `code-simplifier`, `code-gate-reviewer`, `code-debugger`, `code-verifier`
- **Workflows (`5`):** `code:code-ship-loop`, `code:code-build`, `code:code-simplify-flow`, `code:code-gate-panel`, `code:code-debug-flow`

## MCP Servers

1. `code-tools` (`mcp/code_mcp.mjs`):
   - `code_scope_card_init` — Creates and validates `scope.json` + `scope-card.md`.
   - `code_limits_scan` — Scans line counts, comments/docstrings, banned names, filenames, placeholders, and AI attribution.
   - `code_b0_audit` — Runs full Part B0 self-check against `scope.json` budget.
   - `code_gate_run` — Executes `skills/code-gate/scripts/code_gate.py` (`limits`, `scope-template`, `check`, `packet`).
   - `code_room_manage` — Runs anonymized blind debate rooms with Round 2 anti-sycophancy detection.
   - `code_test_tally` — Reads test output into passed, broken and green, and tells if a fix round made progress.
2. `context7` (`@upstash/context7-mcp`) — Fetches up-to-date framework and library documentation before coding.

## التثبيت

```text
/plugin install code --marketplace Muath477/Marketplace
```
