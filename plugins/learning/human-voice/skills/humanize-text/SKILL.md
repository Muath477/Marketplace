---
name: humanize-text
description: "Rewrites stiff or translated text into natural writing. Use for: حسّن الأسلوب, أعد الصياغة, خلّه بشري, humanize, rewrite naturally."
---

# Humanize Text

Turns any stiff draft into natural human writing, in positive terms, with an automatic check and a self-score out of 50.

## Steps

1. **Diagnose the draft with the MCP tools:** run **`voice_ai_tell_lint`** and **`voice_readability_check`** to find canned phrases, `تم + من قبل` or `تم` before a present-tense verb, stacked `قام بـ`, and flat rhythm (`sentence_length_std`).
2. **Rewrite in positive terms, following `core-instructions.md`:**
   - Put the point on line 1 and keep every fact and number.
   - Turn stacked verbal nouns into direct active verbs.
   - Match `style_dials` and the examples in `voice-dna.json` when it exists.
   - Write with a clear recommendation and varied sentence length.
3. **Keep the facts:** run **`voice_fact_diff`** with the source and the rewrite. Anything lost or added goes back to the source wording.
4. **Self-score out of 50 (`voice_scorecard`):** score the five axes (`directness`, `natural_arabic`, `rhythm_burstiness`, `voice_fit`, `clarity_density`). **Below 35/50 (`rewrite`)**, rewrite the weakest axes and run `voice_ai_tell_lint` again before delivering.
5. **High-stakes text:** for an important email, post or application message, offer the `human-voice-rewrite-court` skill, where three rewrites compete and judges vote.
