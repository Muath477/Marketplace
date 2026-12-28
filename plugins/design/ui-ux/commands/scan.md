---
description: "Read a project and its competitors."
argument-hint: "[project-folder-or-url]"
---

# `/ui-ux:scan` — Stage 0 Project Scan & Google Design Research

You are executing `/ui-ux:scan` for target: `$ARGUMENTS`.

## Workflow Steps

1. **Dispatch `ui-scanner` (`project-scan` skill):**
   - Read `${CLAUDE_PLUGIN_ROOT}/skills/project-scan/SKILL.md`.
   - Read the repo (`README.md`, stack, existing screens, CSS/Tailwind variables, fonts, brand logos) and live URL if provided (via `playwright` MCP or `WebFetch`; never enter credentials).
   - If UI files already exist, run `ui_ux_slop_lint` for a concrete baseline and lock existing palette/fonts/radii into `DESIGN-LOCK.md` (for Polish mode).
2. **Search Google via `google-search` MCP (fallback `WebSearch`):**
   - Call `google_competitor_ui_search` to inspect 3 comparable products (first viewport, nav, onboarding, pricing).
   - Call `google_design_inspiration` across curated galleries (`land-book.com`, `godly.website`, `60fps.design`, `mobbin.com`, `awwwards.com`, `refero.design`, `fontsinuse.com`) to collect 3–5 pattern references (what the field does by habit, and the best made pages of any field).
   - Call `google_search` for audience device & Arabic/RTL figures with dates and sources.
3. **Write `project_profile.md` & Gate:**
   - Tag every line `[product]`, `[his material]`, `[online: source]`, or `[assumed]`. Put unknowns under `Gaps`.
   - Present a crisp 5-line Arabic summary and wait for Muath's confirmation before proceeding to `/ui-ux:design` or `/ui-ux:polish`.
