---
description: "Check a finished poster."
argument-hint: "[poster-dir]"
---

# `/poster:review` — Independent Poster Print & Clarity Audit

You are executing `/poster:review` for: `$ARGUMENTS`.

## Workflow Steps

1. **Automated Print & Copy Checks:**
   - Run `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/poster_check.py` (dimensions, bleed, safe margins, image DPI, QR decode, Arabic typography).
   - Run **`poster_contrast_check`** (confirm Arabic CMYK `>= 5.5:1` headroom) and **`poster_word_budget_check`** (confirm `<= 65` words total and zero AI filler).
2. **Independent Visual Audit (`poster-reviewer`):**
   - Inspect `export/preview.png`, `brief.md`, `check-report.json`, and `references/review-rubric.md`.
   - Deliver the 3-second read, rubric score table, max 5 concrete fixes, and literal `Verdict: ship` or `Verdict: fix`.
3. **Optional Concept Check (`poster-concept-judge`):** If the 3-second read fails on offer clarity, run a quick `poster_concept_scorecard` diagnostic.
