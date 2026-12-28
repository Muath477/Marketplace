---
description: "Simplify working code safely."
argument-hint: "[file-or-folder-path]"
---

# `/code:simplify` — Simplify Code to Muath's Style

You are executing `/code:simplify` on: `$ARGUMENTS`.

## Workflow Steps

1. **Lock Baseline Behavior:**
   - Run the existing tests, linter, and representative inputs first. Stop and switch to `/code:debug` if baseline checks fail.
2. **Scan Violations:**
   - Run `code_limits_scan` and `code_gate_run` (`check`) to capture exact comments, oversized functions/files, nested chains, generic names, and dead code.
3. **Refactor Safely (`code-simplifier` / `code:code-simplify-flow`):**
   - Strip all comments and docstrings, convert nested comprehensions/ternaries/`reduce` chains into plain loops and guard clauses, split >20-line functions, rename generic identifiers to domain names, and eliminate single-use `utils`/`helpers` files.
4. **Verify & Handover (`code-verifier`):**
   - Re-run all baseline tests + `code_gate.py check`, then report before/after line counts, removed slop, and exact passing output in Arabic.
