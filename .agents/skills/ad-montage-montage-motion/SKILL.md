---
name: ad-montage-montage-motion
description: "Sets the ad's motion system before the edit: kinetic typography that carries the message on mute, vertical-first framing, Arabic words that move by word, and one motion signature per ad. Use for: موشن الإعلان, حركة النصوص, كاينتك تايبوغرافي, نص متحرك, kinetic typography, motion system."
---

# Motion system for an ad

Read `../../../plugins/content/ad-montage/references/motion-2026.md` first. Most short video is watched muted, so the moving words carry the message.

## The path

1. **Mute test first.** Read the script with no sound: the on-screen words alone must tell the hook, the proof and the action. Rewrite the on-screen text until they do.
2. **Pick one motion signature with him**, offering three with a recommended one, from the ad's theme:
   - words that land on the beat, one phrase per cut;
   - a highlight bar that draws under the key word;
   - type that sits in the scene (on a wall, a screen, a product) and moves with the camera.
3. **Write the motion sheet** into the storyboard: per shot, the words on screen, how they enter, how long they hold, how they leave.
4. **Frame vertical first** (9:16), keeping text inside the safe zone, then make 1:1 and 16:9 cut-downs with `ad-cutdowns`.

## Arabic

- Words and phrases move as whole units, never letter by letter; joined letters must stay joined in every frame.
- The first word read enters first, from the right.
- Each Arabic phrase holds at least 2 seconds; the hook phrase holds until the first cut.
- Numerals match the captions (all Arabic-Indic or all Western).

## Check

Extract a frame every half second from the first 3 seconds and from the end card. In each frame the text is whole, joined, inside the safe zone and readable at phone size. Hand the sheet to `montage-captions` and `montage-edit`.

## Rules

- One motion signature per ad, used the same way each time.
- Motion never covers the product or the face that speaks.
- No effect the theme did not ask for.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
