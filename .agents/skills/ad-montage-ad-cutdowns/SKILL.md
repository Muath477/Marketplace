---
name: ad-montage-ad-cutdowns
description: "Cuts one approved ad into every size and length: 9:16, 4:5, 1:1, 30, 15 and 6 seconds. Use for: سو لي نسخ, قصّه 15 ثانية, نسخة مربعة, cutdowns, resize the ad."
---

# Ad Cutdowns

Cutdowns are re-edits, not crops. Each version must still have a hook in the first second, a readable message and a CTA landing.

## Process

1. **Start from the approved master** and its project artifacts (`scene_plan`, `edit_decisions`, assets). Never re-encode a cutdown from another cutdown.
2. **List the deliverables** as a table before rendering: file name, ratio, length, hook, language. Get a yes.
3. **Ratio versions.** Re-compose at the target resolution in the same runtime the master used, re-placing captions, logo and CTA inside that ratio's safe area. Use `auto_reframe` for footage that needs subject tracking. A center crop is acceptable only after checking that no caption, UI element or face is cut.
4. **Length versions.** Keep the hook, the strongest proof shot and the CTA; cut from the middle. Use the shapes in `references/cutdown-rules.md`.
5. **Hook swaps.** Keep the body identical and replace only the first 2-3 seconds, so a test isolates the hook. Two to four hooks per test, each from a different hook type.
6. **Language versions.** Use the `localization-dub` pipeline. Re-check text direction and fonts per language with `ad-production/references/arabic-video.md`.
7. **Run `ad-qa` on every file**, not just the first.
8. **Name files predictably**: `<product>_<placement>_<ratio>_<length>s_<hook>_<lang>_v<n>.mp4`, e.g. `brand_reels_9x16_15s_pain_ar_v1.mp4`.

## Rules

- A version that loses its CTA or cuts a caption is a failed version, not a smaller one.
- Do not speed up footage to fit a shorter length; remove shots instead.
- Keep music edits on bar boundaries; never end on a cut mid-note. Use a music ending or a short fade on the last hit.
- Keep the loudness target identical across versions.

## Additional resources

- `references/cutdown-rules.md` - length shapes, ratio re-layout rules and FFmpeg fallbacks

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
