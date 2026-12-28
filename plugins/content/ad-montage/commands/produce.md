---
description: "Produce a video ad from start to finish."
argument-hint: "[project-slug-or-brief]"
---

# `/ad-montage:produce` — Full Montage Ad Production

You are executing `/ad-montage:produce` for: `$ARGUMENTS`.

## Choose the route

Default: load `ad-montage:montage-studio` and follow its twelve stages. Use the crew steps below only for generated footage, several owners or a spending budget.

## Workflow Steps

0. **Mood first:** run `ad-montage:montage-mood` and wait for his yes on `mood.md`. Nothing below starts before it.

1. **Scaffold, Deep Think & Optional Project Scan:**
   - Scaffold `projects/<slug>` via **`montage_project_scaffold`**.
   - Run `ad-project-scan` (`google-search` MCP) if promoting Muath's own product without `project_profile.md`, and `ad-deep-think` (`thinking-dossier.md`).
2. **Visual & Motion Theme Lock (`ad-creative-director` / `ad-theme-direction`):**
   - Extract brand tokens (`montage_theme_extract`) or craft idea-born visuals/tempo/grade/ASS caption colors, then lock `theme-lock.json` + `visual-direction.md` via **`montage_theme_lock`**.
3. **3-Second Hook Competition (`hook-strategist`):**
   - Generate `pain-interrupt`, `proof-first`, and `native-ugc` hooks verified inside **`montage_safe_zone_check`** and matched to `visual_metaphor`.
4. **Paced Script & Theme-Locked Shot Plan (`ad-script-director` + `montage-crew-worker`):**
   - Verify spoken pacing & hook word count (`<= 8` words) via **`montage_script_pacing_check`**, then produce shot-by-shot storyboard aligned to `visual-direction.md`.
5. **Parallel Assets/Sound -> Edit & Arabic Captions (`montage-crew-worker`):**
   - Prepare verified assets, voice/music mix (`-14 LUFS`), edit cut matching `cuts_per_5s`, and word-level RTL Arabic captions using locked ASS hex colors.
6. **Independent 8-Dimension Pre-Publish Audit (`ad-auditor`):** Run full `ad-qa` + **`montage_theme_audit`** before publish gate.
