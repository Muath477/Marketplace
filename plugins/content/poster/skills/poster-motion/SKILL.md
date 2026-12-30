---
name: poster-motion
description: "Turns a poster into a short looping video. Use for: بوستر متحرك, حرّك البوستر, بوستر للستوري فيديو, motion poster, animate the poster."
---

# Motion poster

The still poster must work first. Motion stops the eye, it does not rescue a weak idea.

## Steps

1. Start from a poster with a passing check. For another shape make it with `poster:poster-variants` first: `instagram-post` for feeds, `instagram-story` for stories, `screen-16x9` for screens.
2. Film it:
   `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/poster_motion.py posters/<slug>/poster.html --mode reveal --seconds 8`

| Mode | Does | For |
|---|---|---|
| `reveal` | headline first, then each detail, a press on the action, back to the start | feeds and stories |
| `pulse` | everything readable all the time, ground and photo breathe, the action is pressed | screens in shops and halls |

3. Look at frames from the start, the middle and the last half second:
   `ffmpeg -v error -y -i posters/<slug>/export/motion-reveal.mp4 -vf "fps=2,scale=270:-2,tile=8x2" -frames:v 1 posters/<slug>/export/motion-sheet.png`
   The first frame must say what the poster is about. All facts must stay still for at least 2 seconds.
4. Send the video with SendUserFile and one Arabic line.

## Kinetic type

Read `${CLAUDE_PLUGIN_ROOT}/references/motion-2026.md`. Kinetic type is the most used motion look now, because stories and feeds play muted. With `reveal`, the headline arrives first and alone. Arabic headlines arrive word by word with the first word read first, never letter by letter, so joined letters stay joined in every frame. Check the frame sheet for broken words, then run `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/motion_lint.py posters/<slug>` on the page.

## Length

Six to ten seconds. More than five details need ten, or fewer details. The film has no sound.

## Beyond this

A poster that needs real footage, a voice or several scenes is a film: use `ad-montage:montage-studio` with the same look.

## Rules

- Same words and facts as the still poster.
- One moving idea. Do not add effects the poster does not have.
- Needs ffmpeg and Playwright.
