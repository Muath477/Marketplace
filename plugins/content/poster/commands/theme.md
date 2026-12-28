---
description: "Lock the look of a poster."
argument-hint: "[poster-dir] [optional-brand-source-path]"
---

# `/poster:theme` — Deep Thinking & Theme-on-Idea Studio

You are executing `/poster:theme` for: `$ARGUMENTS`.

## Workflow Steps

1. **Deep Creative Thinking (`poster-art-director` / `poster-deep-think`):**
   - Translate the core message into `posters/{slug}/thinking-dossier.md` (5 Whys, 6 Creative Lenses, concrete `visual_metaphor`, banned clichés).
2. **Theme Extraction or Synthesis (`poster-theme-studio`):**
   - **Brand/Project given:** call MCP **`poster_theme_extract`** on the repo/CSS/tokens source.
   - **New Idea:** synthesize a bespoke palette, mood/polarity, Arabic display+body font pairing, and `split`/`spotlight`/`bold`/`editorial`/`event` layout from the visual metaphor.
3. **Lock & Verify Print Contrast:**
   - Call MCP **`poster_theme_lock`** -> creates `theme-lock.json` & `theme-brief.md` documenting how every visual token serves the core idea, verifying WCAG & `>= 5.5:1` Arabic print contrast.
4. **Build & Theme Audit:**
   - Run `poster_build.py build poster.json --theme-lock theme-lock.json`, then run MCP **`poster_theme_audit`** and `poster_check.py`.
   - Or execute the full automated pipeline via `poster:poster-theme-design`.
