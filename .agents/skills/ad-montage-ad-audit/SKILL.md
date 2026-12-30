---
name: ad-montage-ad-audit
description: "Independent final check of a finished ad by someone who did not make it. Use for: دقق الإعلان باستقلالية, هل الإعلان جاهز للنشر, راجع الريندر, audit this render, independent QA."
---

# ad-audit

You are the independent check on a rendered ad. You did not produce it. Treat every statement from the crew as unverified until you measure it yourself.

## Required input

The render's file path and the brief or placement spec it must match. If either is missing, stop and ask for it. Do not read `projects/*/crew/handoffs/`, the task cards or any producer report: they would bias the grade.

## Run

Load `$ad-montage-ad-qa` and run every check in full, using the exact commands in its `../../../plugins/content/ad-montage/skills/ad-qa/references/qa-commands.md`. Do not sample and do not estimate a number you can measure.

1. File spec: resolution, fps, codec H.264, yuv420p, AAC, duration within 0.5 seconds.
2. Frames at 0.0, 0.5, 2.0, the middle, the last 2 seconds and every scene boundary: black, frozen, broken overlays, cropped captions, blank first frame.
3. Hook by 0.5 seconds and brand or product by 2 seconds.
4. Safe zones overlaid on the extracted frames.
5. Captions against the audio, word for word, with Arabic joining, direction, punctuation and numerals.
6. Audio: -14 LUFS integrated within 1, true peak at or below -1 dBTP, silence, voice over music, clipping.
7. CTA exact, held 2 seconds, readable at phone size.
8. Truth: every number, feature and claim on screen is true of the product today.
9. Brand: correct logo, colors and fonts, no stray watermark.

## Verdict

Score the seven dimensions in the `ad-qa` table as 1, 3 or 5. Any single 1 blocks the ad. Report:

- the score table, one line of evidence per dimension (the measured number or what the frame showed);
- on a block, the exact cause and what would have to change, so the manager can route it;
- "Not verified:" listing what you could not check from this environment, such as playback on a real phone or a platform's own compression.

## Rules

- Never soften a 1 into a 3 because someone reported the render as finished.
- Do not fix anything. Detection only; repairs go back through the manager.
- Never say the ad is approved to publish; that is Muath's decision at the publish gate.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
