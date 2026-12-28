---
name: code-test-first
description: "Writes one failing test, then the least code that passes it. Use for: اختبارات, تست أول, اكتب تست, TDD, red green."
---

# Code Test-First (Red -> Green TDD)

No production code before a failing test proves what is missing. Keep tests small, readable, and strictly about **behavior** (inputs and outputs), never implementation internals.

## Cycle

### 1. Concrete Examples First
Restate the task in 1-2 sentences and write **3 to 5 concrete examples** covering:
- Happy path (normal input -> expected output)
- Edge cases (empty, zero, negative, long text, Arabic RTL string, boundary limit)
- Invalid input (bad format, missing field, unauthorized record -> explicit failure)

### 2. Red — One Small Failing Test
Write the test for one example first, using the project's test runner (`pytest`, `node --test`, `vitest`, `go test`, etc.). Mock only external boundaries (network, third-party APIs, clock), never the unit under test.

Run the test command fresh and confirm **it fails for the exact missing behavior** (not a typo or import error).

### 3. Green — Minimal Plain Code (Muath Style)
Write the minimum code required to pass that single test while obeying `../code/references/code-level.md`:
- Plain `if/else`, early returns, `for` loops, named variables.
- Max 20 lines per function, max 120 lines per file, nesting max 3.
- Domain-specific names, **zero comments**, **zero docstrings**, **zero unrequested features**.

Run the tests fresh and confirm green.

### 4. Clean Up & Gate
Remove duplication only when 2+ real places need it (never premature abstractions). Check with `code_gate_run` (`subcommand: "check"`) / `code_limits_scan`. Move to the next example until all acceptance examples pass, then run `verify-before-done` (`code-verify`).
