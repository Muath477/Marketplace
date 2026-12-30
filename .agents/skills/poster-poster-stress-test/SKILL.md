---
name: poster-poster-stress-test
description: "Scores a poster idea out of 50 before design or printing. Use for: اختبر فكرة البوستر, stress test the poster."
---

# Poster Stress Test (`اختبار فكرة البوستر قبل التصميم`)

Never spend hours designing and printing a poster whose headline or offer fails in 3 seconds.

## Steps

1. **Two Independent Pre-Mortems (`poster-concept-judge`):**
   - Passerby lens (why people glance and ignore it) + Print/Conversion lens (why scans/signups fail).
2. **Three Blind Judges (`/50` via `poster_concept_scorecard`):**
   - Score `stop_power`, `offer_clarity`, `visual_edge`, `audience_fit`, `action_conversion` each `/10` with 1-line evidence.
   - Compute deterministic medians and flag any criterion with `spread >= 4` as an explicit disagreement.
   - Verdict: `build >= 38`, `adjust 28–37`, `drop < 28`.
3. **Cheapest Pre-Print Experiment:**
   - Propose a fast 24–48h check (e.g., 5-person 3-second flash test or 2-headline social poll) testing the weakest `[HYPOTHESIS]` with a numeric pass bar before building `poster.html`.
4. **Output in Arabic:** Ranked risks, median score table, verdict, and next step (`poster-brief` or `poster-idea-court`).

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
