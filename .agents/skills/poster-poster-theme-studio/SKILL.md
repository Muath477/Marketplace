---
name: poster-poster-theme-studio
description: "Locks the poster colors, fonts and layout from the brand or the idea. Use for: ثيم البوستر, ألوان البوستر, poster theme."
---

# Poster Theme Studio (تصميم على الثيم والفكرة)

A poster must never look like a default template (`#0F172A` + `#F59E0B`). Every color, typeface, surface elevation, spacing radius, pattern, and layout preset must either come straight from Muath's real brand/project or be born directly from `thinking-dossier.md`.

## Choose the Theme Mode

### Mode A: Brand / Project Theme Lock (`brand-lock`)
Use whenever the poster promotes Muath's own platform, product, event series, or repo:
1. Run MCP **`poster_theme_extract`** on the repo path, CSS file, `tokens.css`, or `poster.json`.
2. Review extracted hex palette, dark/light polarity, and typography alongside `project_profile.md` & `thinking-dossier.md`.
3. Pair the locked brand colors with the layout (`split`, `spotlight`, `bold`, `editorial`, `event`, `type`, `index`, `micro`) that best serves `visual_metaphor`.

### Mode B: Idea-Born Theme Synthesis (`idea-born`)
Use when no existing brand theme dictates the palette:
1. Derive **polarity & color psychology** directly from `thinking-dossier.md`'s emotional tension (never pick purple/amber defaults mechanically).
2. Choose **Arabic font pairing** from `assets/fonts/` (`Noto Kufi Arabic`, `IBM Plex Sans Arabic`, `Amiri`) matching voice: urgent/bold vs technical/modern vs literary/cultural.
3. Choose matching layout (`split`, `spotlight`, `bold`, `editorial`, `event`, `type`, `index`, `micro`) and pattern (`grid`, `dots`, `rays`, `diagonal`, `frame`, `grain`, `none`).

### Same look as a video

When the campaign already has a video, take its look instead of making a new one:
`python3 ../../../plugins/content/poster/scripts/theme_bridge.py <video project>/theme-lock.json posters/<slug> --layout type`

## Lock & Enforce

1. Call MCP **`poster_theme_lock`** with `{ folder, mode, idea_core, visual_metaphor, mood, background, foreground, accent, surface, display_font, body_font, layout, pattern, rationale }`.
   - Enforces WCAG contrast AND Arabic print margin (`>= 5.5:1` recommended for thin Arabic print strokes).
   - Generates `theme-lock.json` and `theme-brief.md`.
2. Build with `--theme-lock theme-lock.json` in `poster_build.py build` (or `"use_theme_lock": true` in `poster.json`), plus optional theme-specific `custom.css` crafted by `poster-art-director`.
3. Audit final HTML/CSS via MCP **`poster_theme_audit`** — resolve any color drift, missing tokens, or contrast warnings before visual review.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
