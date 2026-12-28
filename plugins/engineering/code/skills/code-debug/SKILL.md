---
name: code-debug
description: "Finds the real cause of a bug, then applies one small fix and a test. Use for: ديباق, فيه خطأ, ما يشتغل, debug, bug."
---

# Code Debug (Root Cause Only)

Never patch a symptom with a blind guard (`if x is None: return` without knowing why `x` became `None`). Find the single true root cause with evidence, fix it minimally in plain Muath-style code, and prove it cannot regress.

## Mandatory Sequence

### 1. Reproduce First
Read the exact error, stack trace, or wrong output. Build or run the smallest failing check that demonstrates the bug consistently. If you have not seen it fail in this session, keep isolating until you do.

### 2. Shrink the Case
Cut unrelated code paths, inputs, and config until only the minimal triggering input and lines remain. Record the exact `file:line` where expected behavior first diverges from actual behavior.

### 3. Rank Competing Hypotheses (3-Way Check)
Before editing code, evaluate the 3 failure lanes:
- **Data:** malformed input, missing/null state, encoding/RTL issue, schema mismatch.
- **Logic:** off-by-one, wrong condition, async ordering/race, stale state, broken assumption.
- **Environment:** runtime version, env vars, file permissions, locked port, package mismatch.

For complex bugs, launch `code:code-debug-flow` (or open a 3-seat `code_room_manage` room) so three independent passes propose and rank falsifiable hypotheses.

### 4. Test One Hypothesis at a Time
Run the cheapest diagnostic check for Hypothesis #1 first. Confirm or rule it out with real output before moving to #2. Never stack 3 speculative edits at once.

### 5. One Minimal Plain Fix + Regression Test
- Apply **one minimal fix** strictly at the root cause, matching Muath's rules (`max 20 lines/fn`, plain constructs, **zero comments**, zero unrelated edits).
- Search callers (`codegraph impact` or `grep`) to verify whether the same mistake exists elsewhere.
- Add a focused regression test covering the exact bug input, verify it passes alongside the full test suite, and run `code_gate.py check` on changed files.
- **Escalate after 2 failed fix attempts:** stop guessing and explain what two hypotheses failed and what design assumption broke.
