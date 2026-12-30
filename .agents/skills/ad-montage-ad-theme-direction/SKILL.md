---
name: ad-montage-ad-theme-direction
description: "Locks the colors, fonts, motion and caption style of an ad from the brand or the idea. Use for: ثيم الإعلان, ألوان الإعلان, هوية الفيديو, ad theme."
---

# Ad Theme Direction (تصميم الإعلان على الثيم والفكرة)

Every video ad must feel visually fused with either the real brand/platform or the emotional tension of its core idea — never random white-outline captions slapped on unmatched stock clips.

## Two Theme Modes

### Mode A: Brand / Project Theme Lock (`brand-lock`)
Use when promoting Muath's app, SaaS, course, or product:
1. Run MCP **`montage_theme_extract`** on the repo/CSS/tokens folder to capture real hex palette, font stack, dark/light polarity, and caption pill defaults.
2. Bind title cards, lower thirds, kinetic captions (`ass_colors`), and end-card directly to the extracted tokens.

### Mode B: Idea-Born Visual & Motion Theme (`idea-born`)
Use for new campaign concepts or creator-led hooks:
1. Derive **Visual Grade & Palette** directly from `thinking-dossier.md` (`visual_metaphor` + viewer emotion).
2. Lock **Motion Tempo** (`cuts_per_5s`, camera whip vs steady UI push), **Color Grade Mood**, **Sound Texture** (crisp dry VO vs percussive beat vs ambient silence), and **Arabic Caption Styling** (`caption_bg`, `caption_fg`, `accent`).

## Lock, Enact & Audit

1. Call MCP **`montage_theme_lock`** -> writes `theme-lock.json` and `visual-direction.md` inside `projects/{slug}/`, auto-computing verified ASS `&H00BBGGRR` caption colors and enforcing `>= 4.5:1` contrast.
2. Require every crew stage (`montage-storyboard`, `montage-assets`, `montage-sound`, `montage-edit`, `montage-captions`) to read `theme-lock.json` & `visual-direction.md`.
3. Run MCP **`montage_theme_audit`** alongside `ad-qa` before publish gate — verify mobile caption contrast, ASS color usage, off-palette hex drift, and platform safe zones (`tiktok`/`reels`/`snapchat`).

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
