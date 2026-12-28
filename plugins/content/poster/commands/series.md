---
description: "Make a set of posters."
argument-hint: "[campaign-brief]"
---

# `/poster:series` — Multi-Poster Campaign Series Studio

You are executing `/poster:series` for: `$ARGUMENTS`.

## Workflow Steps

1. **Lock Shared Campaign System (`poster-idea-strategist` + `poster-series-studio`):**
   - Define the shared palette (`poster_contrast_check`), Arabic/Latin bundled font pairing, grid rules, and allowed variation axes across the series.
2. **Validate Core Concept First:**
   - Run a quick `poster_word_budget_check` on all series headlines/CTAs and verify facts verbatim before batch building.
3. **Batch Build & Verify (`poster-builder` + `poster:poster-series`):**
   - Build all series posters via `scripts/series_pack.py` and `poster_build.py`, running `poster_check.py` across every output.
4. **Batch Visual Review (`poster-reviewer`):**
   - Inspect contact-sheet previews and return `Verdict: ship` or concrete per-poster fixes before exporting print PDFs.
