---
name: ad-montage-montage-samples
description: "Shows two or three short samples in different styles before the full build. Use for: عطني عينات, وريني أكثر من ستايل, جرب أسلوبين, show me samples, style options."
---

# Samples before the build

Six seconds are enough to judge a style and cheap to throw away.

## Steps

1. Pick one stretch of 5 to 9 s from the real script, the one with the key feature. All samples use the same stretch, so only the style changes.
2. Choose styles from evidence: at least one follows what `market-intel.md` shows is common now, at least one breaks from it for a stated reason.

| Style | Feels | Built from |
|---|---|---|
| travelling camera | calm, clear | `screen` or `clip`, camera to the spoken detail, one `lift` |
| landing cards | organised, rich | `cards`, then `gather` |
| drawn line | explains the invisible | `draw` with one stroke per phrase |
| type and contrast | bold, fast | `words` with `look: inverse` switching on the beat |
| real footage | human, warm | `clip` with short words on top |

3. Write `samples/a.json`, `b.json`, `c.json` as small timelines. Times start at the stretch itself: use the spoken references and render only that part.
   Put each timeline in the project root while rendering, because paths are relative to it.
4. `python3 ../../../plugins/content/ad-montage/studio/lint_timeline.py sample-a.json` then
   `python3 ../../../plugins/content/ad-montage/studio/render_video.py sample-a.json --start 12 --end 18 --out samples/a.mp4`
5. Look at stills before sending: `--still 14.2 --out samples/a.png`. Fix clipped words, empty areas and blur.
6. Send the files together. One line each: what it does and which scene it would serve. Recommend one.
7. Write his choice, in his words, in `samples.md`.

## "Mix them"

Mixing means each style in the scene it serves, not all of them at once: camera where there is text to follow, cards where things are equal, drawing where the sentence describes movement. Two styles and a constant type treatment are usually the limit.

## Rules

- Samples must differ with the colours removed. Same layout in another colour is one sample.
- The real product and the real words only. No placeholder text.
- If he dislikes all of them, ask which second bothered him most, then go through `$ad-montage-montage-feedback`.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
