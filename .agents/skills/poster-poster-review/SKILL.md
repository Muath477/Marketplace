---
name: poster-poster-review
description: "Step 6: an independent review of the finished poster. Use for: راجع البوستر, رأي ثاني, هل البوستر واضح؟, poster review, second opinion on the poster."
---

# Poster review

The person who made the poster cannot judge it. A fresh reviewer sees only what a viewer would see.

## Steps

1. Make sure the check passed, then refresh the preview:
   `python3 ../../../plugins/content/poster/scripts/poster_export.py preview posters/<slug>/poster.html --width 1100`
2. Start a sub-agent with the Agent tool (`../../../plugins/content/poster/agents/poster-reviewer.md`). Give it only: the path to `export/preview.png`, the path to `brief.md`, the path to `check-report.json`, and the path to `../../../plugins/content/poster/references/review-rubric.md`. Do not give it `poster.json`, `copy.md`, `concept.md` or any earlier preview. Instruct it to follow the rubric's process exactly and to answer with the score table, the three-second read in its own words, a final line `Verdict: ship` or `Verdict: fix`, and at most five exact changes.
3. Save its answer as `posters/<slug>/review.md`.
4. If the verdict is `fix`, apply each change in the stage that owns it:
   - wording: `$poster-poster-copy`
   - look, size, spacing: `$poster-poster-layout`
   - picture: `$poster-poster-visual`
   - facts: ask him, then `brief.md`
   Rebuild, run `poster-check`, refresh the preview and review again. Allow two review rounds, then show him both and let him decide.
5. When the verdict is `ship`, send him `export/preview.png` with SendUserFile (display render) and the reviewer's three-second read in Arabic. Run `poster_flow.py done`, wait for his yes, then `approve`.

## When no sub-agent is available

Do the review yourself with the same rubric, start `review.md` with "Not independent: reviewed by the maker", and tell him so in one line.

## Rules

- The reviewer judges the picture, not the intentions. If the brief's action is not visible, that is the top finding.
- Do not argue with a finding to keep a design. Change it or ask him.
- `Verdict: ship` must be literal text in `review.md`; the workflow checks for it.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
