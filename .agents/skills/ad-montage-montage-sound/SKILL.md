---
name: ad-montage-montage-sound
description: "Crew step: voice-over, licensed music, effects and the mix. Use for: صوت الإعلان, تعليق صوتي, موسيقى الإعلان, voiceover, ad music."
---

# montage-sound

Crew role: sound lead. Two visits: the assets stage (voice and music files) and the compose stage (final mix).

## Assets stage

1. Voice: use the user's recording if the brief provides one. Otherwise use the free local voice from the OpenMontage setup, or a paid one only if the brief allows and the manager approved the cost. Read the script's pronunciation notes. For Arabic voice follow `../../../plugins/content/ad-montage/skills/ad-production/references/arabic-video.md`: spoken numbers as words, names spelled phonetically where needed.
   If a paid voice is approved, ElevenLabs Eleven v3 (`eleven_v3`) supports 70+ languages and audio tags such as `[whispers]` for delivery; the newer Eleven v4 lists 90+. Arabic is not guaranteed for every voice, so make a five-second Arabic test first and let Muath hear it. Tags are for delivery only and never replace the script wording; IPA pronunciation hints are only about 80 to 90 percent reliable, so listen to the whole file.
2. Check the voice file: it says exactly the script, no mispronounced name, no gaps over 0.7 seconds except planned pauses, no clipping.
3. Music: choose a track whose tempo suits the cut (give the BPM to the editor). Record source and license. If the brief says no music, say so and skip.
4. Keep effects few: one effect that marks the hook or the CTA is enough.

## Compose stage

1. Mix: voice on top, music ducked under the voice by enough that every word is clear, music back up in gaps and at the end.
2. Measure with `loudnorm` or `ebur128` from `../../../plugins/content/ad-montage/skills/ad-qa/references/qa-commands.md`: integrated loudness -14 LUFS (within 1), true peak at or below -1 dBTP, no clipping, no silence over 0.7 seconds except planned.
3. Deliver the mixed audio at the pipeline's format and note the final numbers.

## Exit criteria

- Voice matches the script word for word.
- Loudness and peak within the targets above, with the measured numbers in the handoff.
- Voice clearly above music, no clipping.
- Music and any stock sound have a recorded source and license.
- Total audio length matches the edit.

## Rules

- Never imitate a real person's voice without that person's consent. Use clearly synthetic or the user's own voice.
- Do not use copyrighted music from a track the user has no license for.
- Report any paid generation to the manager before running it.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
