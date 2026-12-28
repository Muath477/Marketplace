---
description: "Make a poster from start to finish."
argument-hint: "[topic-or-poster-dir]"
---

# `/poster:create` — Full Gated Poster Production

You are executing `/poster:create` for: `$ARGUMENTS`.

## Workflow Steps

0. **Mood first:** run `poster:poster-mood` and wait for his yes on `mood.md`. Nothing below starts before it.

1. **Initialize, Deep Thinking & Project Scan:**
   - Initialize `posters/<slug>` via `scripts/poster_flow.py init`.
   - If the poster promotes Muath's own platform and `project_profile.md` is missing, run `poster-project-scan` with `google-search` MCP first.
   - Run `poster-deep-think` (`thinking-dossier.md`) + `poster-idea-lab`/`poster-stress-test` if the hook or metaphor is still blurry.
2. **Theme Lock on Brand or Idea (`poster-art-director` / `poster-theme-studio`):**
   - Run `poster_theme_extract` (when branding a real product/repo) or synthesize an idea-born theme from `thinking-dossier.md`, then lock `theme-lock.json` & `theme-brief.md` via `poster_theme_lock` (Gate).
3. **Brief -> Concept -> Copy (`poster-brief`, `poster-concept`, `poster-copywriter`):**
   - Lock facts verbatim in `brief.md` (Gate).
   - Propose 3 genuinely different theme-locked visual directions informed by `google_poster_inspiration` across layouts `bold`, `editorial`, `event`, `split`, `spotlight` (Gate).
   - Craft tight Arabic/English copy and verify via **`poster_word_budget_check`** + **`poster_contrast_check`**.
4. **Build, Print Check & Theme Audit (`poster-builder`):**
   - Confirm dimensions via **`poster_size_spec`**, build `poster.html` with `poster_build.py build poster.json --theme-lock theme-lock.json`, and pass `poster_check.py` + **`poster_theme_audit`** (zero blockers).
5. **Independent Review & Export (`poster-reviewer` -> `poster-export`):**
   - `poster-reviewer` inspects `export/preview.png`, `theme-brief.md`, & `check-report.json` (`Verdict: ship` required at Gate), then `poster_export.py` outputs print PDF with bleed + social PNGs.
