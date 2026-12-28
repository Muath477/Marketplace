---
description: "Think through and score a poster idea."
argument-hint: "[raw-poster-topic]"
---

# `/poster:idea` — Poster Idea Lab, Market Intel & 50-Point Stress Test

You are executing `/poster:idea` for topic: `$ARGUMENTS`.

## Workflow Steps (`id` inside `poster`)

1. **Deep Thinking (`poster-art-director` / `poster-deep-think`):**
   - Deconstruct the raw desire via 5 Whys, 6 Creative Lenses, and translate into a concrete `visual_metaphor` -> save `posters/<slug>/thinking-dossier.md`.
2. **Think Together (`poster-idea-strategist` / `poster-idea-lab`):**
   - Ask **one sharp question at a time** (max 3–4 quick rounds) to nail down the single viewer, core promise, 3-second tension hook, and visual clichés to refuse -> save `posters/<slug>/idea-card.md`.
3. **4-Angle Market & Visual Intel (`poster-idea-strategist` / `poster-market-intel`):**
   - Use **`google-search` MCP** (`google_competitor_campaigns`, `google_poster_inspiration`, `google_search`, fallback `WebSearch`) across `saudi-local`, `global-visual`, `audience-complaints`, and `visual-cliches`.
   - Save verified URLs and findings to `posters/<slug>/market-intel.md`.
4. **Pre-Print Stress Test & Theme Lock (`poster-concept-judge` + `poster-theme-studio`):**
   - Run 2 pre-mortems (`passerby-ignores` + `print-or-cta-fails`), 3 blind judges (`/50` via `poster_concept_scorecard`, flagging `spread >= 4`), and lock `theme-lock.json` for the winning metaphor.
   - Or execute automated pipelines via `poster:poster-idea-validation` and `poster:poster-theme-design`.
5. **Arabic Gate Summary:** Show verdict (`build` / `adjust` / `drop`), median score `/50`, chosen `visual_metaphor`, and ask whether to advance to `/poster:create posters/<slug>`.
