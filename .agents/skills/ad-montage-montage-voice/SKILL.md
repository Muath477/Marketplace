---
name: ad-montage-montage-voice
description: "Syncs a video to a recorded voice or a music beat. Use for: ركب صوتي, وقت الكلام, قص على الإيقاع, sync to my voice, cut to the beat."
---

# Voice and beat

Set `STUDIO=../../../plugins/content/ad-montage/studio`. Work inside `projects/<slug>/sound/`. Never edit his original recordings.

## His voice leads

1. `python $STUDIO/voice_join.py part1.m4a part2.m4a --out sound/voice.wav`
2. `script.txt` holds exactly what he said, one sentence per line. Fix the text if he changed words while recording.
3. `python $STUDIO/voice_clock.py sound/voice.wav script.txt --out sound/clock.json`
4. Read the printed list. A row marked `REVIEW` is much shorter or longer than its text suggests: compare it with its neighbours, then try `--pause 0.14` for a fast speaker or `--pause 0.25` for long breaths.
5. If the sentences outnumber the pauses, join two short sentences into one line of the script.

Times are estimated from pauses and word length. Sentence starts are usually close, words inside a long sentence less so. Say this to him and ask for one look at the sync.

## Music leads, or sits under the voice

1. Record the track's source and licence in `notes.md`. No licence, no track.
2. `python $STUDIO/find_beats.py music.mp3 --out sound/beats.json`. Check the tempo against what the track feels like: if it is half or double, use every second beat.
3. `python $STUDIO/mix_sound.py --voice sound/voice.wav --music music.mp3 --effect click.wav@4.2 --out sound/mix.wav`. Without `--voice` the music plays alone. `--level -14` pushes it further down.

Point `sound` in the timeline at `mix.wav`, or at `voice.wav` when there is no music.

## Rules

- Voice and beat do not share the lead. With a voice, the beat only colours the gaps.
- Two or three effects in the whole film, each on a visible event.
- Never imitate a real person's voice without their consent.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
