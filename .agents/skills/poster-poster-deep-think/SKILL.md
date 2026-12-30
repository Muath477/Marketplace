---
name: poster-poster-deep-think
description: "Digs for the one picture and tension behind a poster. Use for: عمّق فكرة البوستر, فكرة أعمق, deep think the poster."
---

# Poster Deep Think (التفكير العميق وبناء المفهوم)

Turns a generic announcement ("بوستر عن ...") into a sharp visual idea that stops someone walking past in under 3 seconds. Do NOT rush to colors or headlines before finishing this dossier.

## Process

### 1. First Principles Deconstruction (5 Whys)
Ask silently from `brief.md` / `project_profile.md` / `idea-card.md`:
- What surface announcement did Muath ask for?
- What is the real human tension, fear, pride, urgency, or desire behind it?
- What happens if the passerby walks past and ignores it? Why should they care *today*?

### 2. 6-Lens Creative Angle Matrix
Force yourself to generate one distinct poster seed per lens (discard weak ones):
1. **Visual Paradox:** Two unexpected visual ideas colliding that prove the benefit silently.
2. **Proof-First:** Lead with one undeniable artifact, screen, number, or real result.
3. **Everyday KSA Moment:** A recognizable Saudi daily detail, phrase, or setting (clean, natural, zero exaggeration).
4. **Contrarian Break:** Challenge what every competitor poster in this category says or shows.
5. **Before -> After Shift:** Contrast the painful old reality cleanly against the calm new state.
6. **Identity / Belonging:** Speak directly to who the viewer wants to become or represent.

### 3. Idea-to-Visual Metaphor Translation
Translate the strongest angle into a single **concrete visual metaphor** (`visual_metaphor`) a human eye parses before reading 3 words:
- Mood & Polarity (`dark` drama vs `light` daylight clarity)
- Spatial Focal Point (`split` hero proof vs `spotlight` centered launch vs `editorial` calm authority vs `bold` typographic punch vs `event` structured schedule)
- 3 Visual Clichés Explicitly Banned for this topic (no generic glowing brain/AI icons, handshakes, stock laptops, or random purple gradients).

### 4. Save `posters/{slug}/thinking-dossier.md`
Document: Core Truth, Target Passerby Objection, Top 2 Selected Angles, Chosen `visual_metaphor`, Recommended Mood/Polarity/Layout, and Banned Clichés, then hand off directly to `$poster-poster-theme-studio`.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
