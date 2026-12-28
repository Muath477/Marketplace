---
description: "Build screens inside the design."
argument-hint: "[screen-or-plan]"
---

# `/ui-ux:build` — Build Mode Implementation & Independent Verification

You are executing `/ui-ux:build` for scope: `$ARGUMENTS`.

## Workflow Steps

1. **Pre-Flight Check:**
   - Read `docs/design/DESIGN.md`, `docs/design/DESIGN-LOCK.md`, `docs/design/tokens.css`, and `docs/design/ia-and-flows.md` (`build-mode.md`).
   - If `DESIGN.md` does not exist yet, pause and run `/ui-ux:design` first so colors/fonts/layout are never invented ad-hoc.
2. **Arabic UX Copy Prep (`arabic-ux-writer` + `ux-copy-room`):**
   - Settle natural Saudi-friendly MSA buttons (verbs first), labels, empty states (why + next action), and recovery errors before coding screens.
3. **One-File-Per-Page Craft Build (`ui-builder`):**
   - Build each screen strictly inside locked tokens using CSS logical properties (`ms-/me-/ps-/pe-`, `text-align: start`), `<bdi>` mixed text, full 8-state matrix, `<=20` lines/fn, `<=120` lines/file, weak-to-good simplicity, zero comments, zero AI attribution.
   - Run `ui_ux_slop_lint` (`slop-lint.mjs`) after every batch of edits (`P0 = 0`).
4. **Measure, check, fix:**
   - Follow `ui-ux:live-check` for each screen, then `ui-ux:auditors`. The builder never judges its own screen.
   - `ui-builder` fixes the real findings with the smallest change. Measure again. Two rounds at most, then show what is left.
   - Done means `verdict.py` says `ship`.
5. **Code gate:** run `code-gate` (`code_gate.py`), then hand over with a short Arabic summary and suggestions kept apart from the work.
