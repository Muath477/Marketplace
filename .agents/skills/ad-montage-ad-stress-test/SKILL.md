---
name: ad-montage-ad-stress-test
description: "Scores a video ad idea out of 50 before any money is spent on it. Use for: اختبر فكرة الإعلان, هل الإعلان بينجح, stress test the ad."
---

# Ad Stress Test (`اختبار فكرة الإعلان قبل الإنتاج`)

Catch weak hooks and burning offers BEFORE paying for shooting, voiceover, or montage edits.

## Steps

1. **Two Independent Pre-Mortems (`ad-concept-judge`):**
   - `viewer-scrolls-at-2s` lens + `ad-spend-burn` lens (top 5 ranked failures each).
2. **Three Blind Judges (`/50` via `montage_concept_scorecard`):**
   - Score `hook_stop`, `pain_proof`, `ksa_cultural_fit`, `production_feasibility`, `cta_conversion` each `/10` with 1-line evidence.
   - Compute deterministic medians and flag `spread >= 4` disagreements.
   - Verdict: `produce >= 38`, `adjust 28–37`, `drop < 28`.
3. **Cheapest 6-Second Hook Experiment:**
   - Design one minimal validation test (e.g., two 6s lo-fi organic TikTok/Shorts cuts or 5 target-buyer sanity checks) with a concrete retention/CTR bar before full production.
4. **Output in Arabic:** Ranked risks, median score table, verdict, and next step (`ad-brief` or `ad-idea-court`).

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
