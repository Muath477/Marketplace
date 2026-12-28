---
description: "Find and fix a bug."
argument-hint: "[bug-description-or-failing-command]"
---

# `/code:debug` — Systematic Root-Cause Debug

You are executing `/code:debug` for: `$ARGUMENTS`.

## Workflow Steps

1. **3-Way Hypothesis Debate (`code:code-debug-flow`):**
   - Launch 3 competing root-cause passes (`data-cause`, `logic-cause`, `environment-cause`) and rank hypotheses by probability and cheapest disproof.
2. **Reproduce, Isolate & Fix (`code-debugger`):**
   - Build a minimal failing check first, test Hypothesis #1 before #2, apply ONE minimal beginner-readable fix (max 20 lines/fn, zero comments, zero AI attribution), search callers for the same bug, and lock in a permanent regression test.
3. **Independent Verification (`code-verifier`):**
   - Verify full tests + `code_gate.py check` pass freshly after the fix and deliver a concise Arabic summary.
