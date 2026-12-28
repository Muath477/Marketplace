---
description: "Push one page in one direction."
argument-hint: "<bolder|quieter|distill|typeset|layout|colorize|delight> <page-path>"
---

# `/ui-ux:steer` — Single-Word Page Steering

You are executing `/ui-ux:steer` for arguments: `$ARGUMENTS`.

## Workflow Steps

1. **Read & Lock Context (`ui-scanner` + `ui-steer` skill):**
   - Read `${CLAUDE_PLUGIN_ROOT}/skills/ui-steer/SKILL.md`.
   - Read the target page and `DESIGN-LOCK.md` / `DESIGN.md` / `tokens.css` so steering NEVER breaks the locked theme.
2. **Propose 3 Concrete Variants First:**
   - Generate **3 distinct, concrete variations** strictly matching the steering word (`bolder`, `quieter`, `distill`, `typeset`, `layout`, `colorize`, or `delight`) while obeying `R1`–`R4`.
   - Present the 3 options clearly in Arabic and wait for Muath to pick one (or combine two).
3. **Apply Inside Theme Lock (`ui-builder`):**
   - Implement the chosen variant in clean 1-file-per-page code (`<=20` lines/fn, zero comments, logical RTL CSS).
   - Run `ui_ux_slop_lint` and `ui_ux_theme_lock_check`.
4. **Verify & Report (`ui-auditor`):**
   - Follow `ui-ux:live-check` and run the checkers the change touched, then deliver a crisp **Before / After / Why** summary in Arabic.
