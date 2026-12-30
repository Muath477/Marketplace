---
name: ad-montage-ad-qa
description: "Checks a rendered video before publishing: frames, loudness, captions, safe zones, claims. Use for: راجع الإعلان, شيك الفيديو, جاهز للنشر؟, QA the ad, check the render."
---

# Ad QA

An ad is not presented until it passes this gate. Run it on every render and every cutdown. Report what was checked and, honestly, what was not.

## Checks

1. **File spec.** Run `ffprobe` and compare against the brief's placement (resolution, fps, codec H.264, pixel format yuv420p, AAC audio, duration within 0.5s of target). See `references/qa-commands.md`.
2. **Frames.** Extract frames at 0.0s, 0.5s, 2.0s, the midpoint, the last 2s and every scene boundary. Look at each one. Fail on black frames, frozen frames, broken overlays, cropped captions, or a blank first frame.
3. **Hook.** Frame at 0.5s shows motion or the product plus hook text. Brand or product visible by 2s.
4. **Safe zones.** Overlay the placement's safe area on the extracted frames; captions, logo and CTA sit inside it.
5. **Captions.** Match the final audio word for word. Arabic letters join, read right to left, no reversed punctuation, consistent numerals, no clipped dots. Max 2 lines.
6. **Audio.** Integrated loudness -14 LUFS (±1), true peak at or below -1 dBTP, no silence over 0.7s except intentional pauses, voice clearly above music, no clipping.
7. **CTA landing.** Exact CTA text and destination from the brief, on screen for at least 2 seconds, readable at phone size.
8. **Truth.** Every number, feature and claim on screen exists on the product today. No invented testimonials, prices, logos or UI.
9. **Brand.** Correct logo file, colors and fonts from the brief; no stray watermark or attribution text.

## Verdict

Score each dimension 1, 3 or 5:

| Dimension | 1 Fail | 3 Revise | 5 Ready |
|---|---|---|---|
| Spec and integrity | Wrong spec or broken frames | Minor spec drift | Matches the placement |
| Hook | Nothing happens in 2s | Hook present but slow | Motion + message in frame 1 |
| Message | Unclear what is sold | Clear but crowded | One message, instantly clear |
| Captions and text | Wrong words or broken Arabic | Small timing or layout issues | Correct, readable, inside safe area |
| Audio | Clipping, silence or wrong level | Mix slightly off | On target, voice clear |
| CTA | Missing or unreadable | Short or crowded | Exact, readable, held |
| Truth and brand | Any invented claim or wrong logo | Minor brand drift | Accurate and on brand |

- Any score of 1 blocks the ad. Fix the cause and re-render; never present a blocked ad as finished.
- All 5s or a mix of 5 and 3 with fixes listed: ready, with the fix list.
- End the report with "Not verified:" listing anything not checked (for example, playback on a real phone).

## Additional resources

- `references/qa-commands.md` - ffprobe, frame extraction, safe-zone overlay and loudness commands

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
