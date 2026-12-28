---
description: "Think through and score a video ad idea."
argument-hint: "[product-or-ad-idea]"
---

# `/ad-montage:idea` — Ad Idea Lab, Market Intel & 50-Point Stress Test

You are executing `/ad-montage:idea` for: `$ARGUMENTS`.

## Workflow Steps (`id` inside `ad-montage`)

1. **Deep Thinking & Silent-3s Metaphor (`ad-creative-director` / `ad-deep-think`):**
   - Deconstruct buyer hesitation via 5 Whys, 6 Story Lenses, and the Silent-Autoplay 3-Second Visual Test -> save `projects/<slug>/thinking-dossier.md`.
2. **Think Together (`ad-idea-strategist` / `ad-idea-lab`):**
   - Ask **one crisp question at a time** (max 3–4 rounds) to lock down the Saudi/MENA viewer, exact pain quote, frame-1 visual proof, single CTA, and clichés to refuse -> save `projects/<slug>/idea-card.md`.
3. **4-Angle KSA & Complaint Intel (`ad-idea-strategist` / `ad-market-intel`):**
   - Run **`google-search` MCP** (`google_ksa_ad_trends`, `google_buyer_complaints`, `google_search`, fallback `WebSearch`) across KSA competitor ads, global winning formats, real buyer complaints, and ad clichés -> save `projects/<slug>/market-intel.md`.
4. **Pre-Production Stress Test & Visual Theme Lock (`ad-concept-judge` + `ad-theme-direction`):**
   - Run 2 pre-mortems (`viewer-scrolls-at-2s` + `ad-spend-burn`), 3 blind judges (`/50` via `montage_concept_scorecard`, flagging `spread >= 4`), and lock `theme-lock.json` + `visual-direction.md`.
   - Or run automated workflows `ad-montage:ad-idea-validation` and `ad-montage:ad-theme-direction-flow`.
5. **Arabic Gate Summary:** Show verdict (`produce` / `adjust` / `drop`), median score `/50`, chosen `visual_metaphor`, top buyer-complaint hook, and ask whether to launch `/ad-montage:produce`.
