---
description: "Plan the screens and the visual direction."
argument-hint: "[idea-or-project-profile]"
---

# `/ui-ux:design` — Platform, IA, Direction Debate & Design Tokens

You are executing `/ui-ux:design` for input: `$ARGUMENTS`.

## Workflow Steps

1. **Ensure Stage 0 Profile Exists (`ui-scanner`):**
   - Read `project_profile.md` if present; otherwise run `ui-scanner` + `google-search` MCP first to gather real context and gaps.
2. **Market now (`market-scout`):** follow `ui-ux:market-now` when `docs/design/market.md` is missing or older than 45 days. Directions are built on live products, never from the head.
3. **Structure, IA & Visual Order (`ux-architect`):**
   - Follow `${CLAUDE_PLUGIN_ROOT}/skills/platform-design/SKILL.md`, `flows-and-ia/SKILL.md`, and `layout-and-responsive/SKILL.md`.
   - Write `docs/design/PLATFORM-PLAN.md` (surface modes `R5`, nav model, breakpoints, touch targets) and `docs/design/ia-and-flows.md` (shallow sitemap `<=3`, failure/empty/loading paths, 1-file-per-page screen inventory, 390px + 1440px wireframes passing `C2`).
4. **3 Candidate Directions & `direction-room` Debate (`brand-director` + `direction-room`):**
   - Each direction names two live products from `market.md`, the habit it breaks, the part a visitor can touch or drive, and its cost on a phone (`idea-to-direction.md` 2.3).
   - Run the 4-member `direction-room` debate (`restrained-minimalist`, `expressive-maker`, `system-thinker`, `usability-skeptic` → Art Director Judge) via `ui-ux:team-room` or parallel subagents.
   - Present the 3 candidates concisely in Arabic so Muath picks or blends his preferred direction.
5. **Lock Contract & Verify Contrast (`brand-director`):**
   - Write `docs/design/DESIGN.md`, `docs/design/DESIGN-LOCK.md`, and OKLCH light/dark `docs/design/tokens.css`.
   - Measure every token pair with `python3 ${CLAUDE_PLUGIN_ROOT}/live/tokens_check.py docs/design/tokens.css`.
   - Hand off to `/ui-ux:build` after Muath approves the gate.
