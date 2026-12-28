---
description: "Lock the look and motion of a video ad."
argument-hint: "[project-dir] [optional-brand-source-path]"
---

# `/ad-montage:theme` — Deep Thinking & Video Theme Direction

You are executing `/ad-montage:theme` for: `$ARGUMENTS`.

## Workflow Steps

1. **Deep Creative Thinking (`ad-creative-director` / `ad-deep-think`):**
   - Build `projects/{slug}/thinking-dossier.md` (5-Whys buyer tension, 6-Lens story matrix, silent-autoplay 3s test, concrete `visual_metaphor`, banned clichés).
2. **Extract or Synthesize Theme (`ad-theme-direction`):**
   - **Brand/Project source given:** run MCP **`montage_theme_extract`** on the codebase/CSS files.
   - **New Idea:** synthesize cohesive palette, Arabic caption colors (`caption_bg` / `caption_fg` / `accent`), cut tempo (`cuts_per_5s`), color-grade mood, and sound texture from `thinking-dossier.md`.
3. **Lock Tokens & ASS Colors (`montage_theme_lock`):**
   - Generates `theme-lock.json` & `visual-direction.md` with verified mobile contrast (`>= 4.5:1`) and `&H00BBGGRR` ASS hex tokens.
4. **Audit Crew Deliverables (`montage_theme_audit`):**
   - Verify storyboard, captions, and platform safe zones (`tiktok`/`reels`/`snapchat`).
   - Or run automated workflow `ad-montage:ad-theme-direction-flow`.
