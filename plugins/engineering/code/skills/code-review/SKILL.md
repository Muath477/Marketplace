---
name: code-review
description: "Reviews code against your style rules and against what was asked. Use for: راجع الكود, ريفيو, مراجعة الكود, review, PR review."
---

# Code Review (Standards + Spec)

Review code on **two completely separate axes** so style opinions never hide missing requirements, and requirement gaps never get lost inside formatting nits.

## Two Independent Axes

Run in two separate passes (or parallel agents in `code:code-gate-panel`):

### Axis 1: Standards (Muath Style & Classic Smells)
Verify changed files against:
- **Numeric limits (`../code-gate/references/code-limits.md`):** function max 20 lines (blocker > 35), file max 120 code lines (blocker > 200), nesting max 3 (blocker > 4), params max 4 (blocker > 6).
- **Zero slop:** zero comments or docstrings, zero unused imports/vars, zero placeholders, zero AI attribution or AI instruction files.
- **Weak-to-good readability:** one file per page; shared code only when 2+ pages use it; domain names (zero `handleData`/`processItem`/`utils`/`helpers`); plain loops and guard clauses over clever chains.
- **Classic smells (judgment calls):** unclear name -> rename; duplicate block -> single named function; long function -> split by step; speculative wrapper -> inline/delete.

### Axis 2: Spec & Correctness
Compare changed files strictly against Muath's request and `scope.json`:
- Is every requirement covered cleanly?
- Were unrequested files, options, flags, classes, or dependencies added?
- Does it handle normal, edge (empty, zero, long, Arabic RTL), and invalid inputs? (Name the concrete input that breaks wrong logic.)

## Report Format

1. **First line:** Score `X/10` + the single most important fix.
2. **`## Standards`** — grouped by `must fix`, `should fix`, `nit`, each with `file:line`, one-sentence problem, and fixed snippet.
3. **`## Spec`** — missing behavior, scope creep, and concrete breaking inputs with `file:line`.
4. **Test & Gate Output** — exact fresh test and `code_gate.py check` output. Add 2-4 lines explaining *why* the top fixes help clarity.

## Handling Incoming Review Comments

When review feedback arrives from Muath or a teammate: read all comments first, check each claim against the real codebase/runtime (never agree blindly), fix confirmed issues one at a time while re-running tests, refute wrong claims with file:line evidence, and finish with `code-verify`.
