---
name: ad-montage-montage-captions
description: "Crew step: Arabic or English captions, on-screen text and the end card. Use for: ترجمة الإعلان, كابشن عربي, نصوص الفيديو, captions for the ad, end card."
---

# montage-captions

Crew role: captions and finish. Inputs: the edit, the final mix from the sound role, the script's on-screen text, the brief's logo, colors, fonts and CTA. Output: the final render and a finish report.

## Steps

1. Read `../../../plugins/content/ad-montage/skills/ad-production/references/arabic-video.md` and `platform-specs.md`. Follow them for fonts, joining, direction, numerals and safe zones.
1b. Follow the motion sheet from `montage-motion` for how on-screen words enter, hold and leave.
2. Captions: take the words from the final audio, not from the script file, so they match what is said. Maximum two lines, short phrases, timed to the voice. Arabic reads right to left, punctuation is not reversed, numerals are consistent with the on-screen text, and the font must support Arabic shaping with no clipped dots.
3. Typography: one font family from the brief, two weights at most, high contrast against the footage, a plate or shadow only when the background needs it.
4. Place captions, logo and CTA inside the placement's safe zone. Keep the lower area that the platform's interface covers free.
5. End card: the exact CTA text and destination from the brief, on screen at least 2 seconds, readable at phone size, the correct logo file.
6. Render at the placement spec with the runtime the proposal approved. Extract frames at 0.0, 0.5, 2.0, the middle, the last 2 seconds and each scene boundary, and look at each one for cropped text, broken joining and a blank first frame.

## Exit criteria

- Captions match the final audio word for word; two lines at most.
- Arabic text joins, reads right to left, no reversed punctuation, no clipped dots, consistent numerals.
- Captions, logo and CTA inside the safe zone in every extracted frame.
- CTA exact, held 2 seconds or more, readable at phone size.
- Final file matches the placement spec (check with `ffprobe`).
- No watermark, credit or attribution text that the brief did not ask for.

## Rules

- Do not change the cut or the mix. If the timing needs a change, report it under Open issues.
- Use only the logo and fonts the brief supplies. Never recreate a logo.
- Do not add text claims that are not in the approved script.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
