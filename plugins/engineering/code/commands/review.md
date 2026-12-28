---
description: "Review code and score it out of 10."
argument-hint: "[target-files-or-diff]"
---

# `/code:review` — Standards + Spec Code Review

You are executing `/code:review` for: `$ARGUMENTS`.

## Workflow Steps

1. **Run Objective Scans:**
   - Run tests/linter, `code_limits_scan`, and `code_gate.py check` to gather hard metrics (no guessing).
2. **Separate Two-Axis Review (`code-gate-reviewer` & `code-verifier`):**
   - **Standards Pass:** weak-to-good level, one file per page, domain naming, zero comments, numeric limits, classic smells.
   - **Spec Pass:** traceability to Muath's request / `scope.json`, unrequested extras, concrete inputs that break logic.
3. **Deliver Structured Report:**
   - First line `X/10` + top fix, separated `## Standards` and `## Spec` sections grouped by `must fix`, `should fix`, `nit` with `file:line`, and fresh verification output.
