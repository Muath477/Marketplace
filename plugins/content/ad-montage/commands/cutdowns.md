---
description: "Make short cuts and sizes from one ad."
argument-hint: "[project-dir]"
---

# `/ad-montage:cutdowns` — Multi-Platform Cutdowns & Hook A/B Variants

You are executing `/ad-montage:cutdowns` for: `$ARGUMENTS`.

## Workflow Steps (`ad-montage:ad-cutdowns-flow`)

1. **Hook A/B Generation (`hook-strategist`):**
   - Craft platform-native opening hooks (`tiktok`, `reels`, `snapchat`, `shorts`), verifying text safe zones via **`montage_safe_zone_check`** and hook word count via **`montage_script_pacing_check`**.
2. **Parallel Cutdowns (`montage-crew-worker`):**
   - Produce `6s`, `15s`, and `30s` cuts enforcing strict pacing (`ad-cutdowns` rules), `-14 LUFS`, and RTL Arabic captions.
3. **Independent Batch QA (`ad-auditor`):**
   - Audit every cutdown independently across all 7 dimensions and report `ship` / `fix` blockers per placement.
