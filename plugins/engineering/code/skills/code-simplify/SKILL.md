---
name: code-simplify
description: "Makes working code shorter and simpler without changing what it does. Use for: بسّط الكود, قصّر الكود, نظّف الكود, simplify code, shorten code."
---

# Code Simplify

Simplifies existing working code into Muath's beginner-readable style **without changing behavior**. Never refactor blindly and never break passing behavior.

## Mandatory Process

### 1. Lock Behavior First (Baseline Gate)
Run existing tests, linter, and a representative normal + edge check **before changing a single line**.
- If baseline checks are failing before you start, **stop and report the existing failures** (use `code-debug` instead of refactoring broken code).

### 2. Measure the Debt
Run `code_limits_scan` and `code_gate_run` (`subcommand: "check"`) on the target files to list every violation:
- comments and docstrings,
- functions over 20 lines (or blocker over 35),
- files over 120 code lines (or blocker over 200),
- nesting over 3 levels (blocker over 4),
- parameters over 4 (blocker over 6),
- nested comprehensions, nested ternaries, `reduce` chains,
- generic names (`handleData`, `processItem`, `utils`, `helpers`, `temp`, `result1`),
- unused imports/variables or single-use `utils`/`helpers` files.

### 3. Simplify Safely (One Small Transform at a Time)
Apply transformations that preserve exact inputs, outputs, and edge handling:
1. **Strip all comments, docstrings, and step-narration headers.** Code must explain itself through names and structure.
2. **Unpack clever one-liners into plain steps.** Replace nested comprehensions, chained `.map().filter().reduce()`, and nested ternaries with named variables, plain `for` loops, and early-return `if/else` guards.
3. **Rename generic identifiers to domain words.** Turn `processData(item)` into domain names like `calculateInvoiceTotal(invoice)`.
4. **Collapse "modular mirage" and banned helper files.** Move single-use `utils.js` / `helpers.py` functions back into the single page file that uses them; rename files used by 2+ pages after the domain (`format_price.js`, `invoice_totals.py`).
5. **Split oversized functions by domain step.** Break functions over 20 lines into clear top-down sub-steps while staying shallow (nesting depth max 2-3).
6. **Delete dead code, pass-through wrappers, and unrequested options/fallbacks.**

### 4. Re-Run Tests & `code_gate.py`
Run the exact baseline tests plus `code_gate.py check` after edits. Every check must pass with **zero BLOCKERS**. If a step turns tests red, revert that step immediately.

### 5. Arabic Before/After Report
Report to Muath in Arabic:
- **قبل وبعد:** line counts per file, longest function before/after, and how many comments/generic names were removed.
- **التغييرات:** plain bullet list of what was simplified and why.
- **التحقق:** exact test and `code_gate.py check` output showing identical passing behavior.
