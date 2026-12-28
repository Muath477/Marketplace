---
description: "Check a finished video ad before publishing."
argument-hint: "[render-or-project-dir]"
---

# `/ad-montage:audit` — Independent 8-Dimension Ad Audit

You are executing `/ad-montage:audit` for: `$ARGUMENTS`.

## Workflow Steps

1. **Deterministic Spec & Theme Checks:**
   - Run **`montage_safe_zone_check`** for target platforms (`tiktok`, `reels`, `snapchat`, `shorts`), **`montage_script_pacing_check`**, and **`montage_theme_audit`** against `theme-lock.json`.
2. **Independent `ad-auditor` Evaluation:**
   - Follow `ad-qa` strictly (`ffprobe`/`ffmpeg` spec, frame grabs, 0–3s hook timing, Arabic RTL caption contrast & ASS tokens, `-14 LUFS`, theme coherence, and verbatim truth vs `brief.md`).
   - Return the 8-dimension score table, concrete blockers with timestamps/coordinates, and blocking verdict (`ship` / `fix`). Never edit renders directly.
