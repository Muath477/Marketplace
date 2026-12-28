# OpenMontage Setup and Preflight

Project: https://github.com/calesthio/OpenMontage (AGPL-3.0). Needs Python 3.10+, Node.js 18+ and FFmpeg.

## Locate the install

Check, in order:

1. The current working directory (it contains `AGENT_GUIDE.md`, `pipeline_defs/`, `tools/tool_registry.py`).
2. The user's usual install path. On Windows that is `OpenMontage` in the user's home folder.
3. Ask the user where it is.

If it is missing, offer these steps for the user to run and wait:

```bash
git clone https://github.com/calesthio/OpenMontage.git
cd OpenMontage
make setup
```

On Windows without `make`, run the steps inside the `Makefile`'s `setup` target by hand, or use a `setup-windows.bat` if one exists in the folder.

## Where the work runs

| Situation | How to run |
|---|---|
| Coding agent opened in the OpenMontage folder | Run commands directly |
| Chat with a shell on the user's computer (device bash) and the folder connected | Run commands through that shell, from the OpenMontage folder |
| Chat with no shell on the user's computer | Write the production prompt for the user to paste into a coding agent opened in the OpenMontage folder; include the approved brief and the asset paths |

Never copy the user's footage into a cloud workspace just to render there when the install is on their machine.

## Preflight

```bash
python -c "from tools.tool_registry import registry; import json; registry.discover(); print(json.dumps(registry.provider_menu_summary(), indent=2))"
```

Translate the result for the user:

- `composition_runtimes`: which of FFmpeg, Remotion, HyperFrames are usable.
- `capabilities[]`: "N of M configured" per family (tts, music, image, video generation).
- `setup_offers[]`: quick unlocks, usually one environment variable.
- `runtime_warnings[]`: quote verbatim.

Deeper checks only when needed:

```bash
python -c "from tools.tool_registry import registry; import json; registry.discover(); print(json.dumps(registry.provider_menu(), indent=2))"
```

## Useful entry points

| Need | Where |
|---|---|
| Live storyboard and approval board | `python -m backlot open <project-id>` |
| Ad from a reference video the user likes | `skills/meta/video-reference-analyst.md` |
| Style playbooks | `styles/` (`clean-professional`, `flat-motion-graphics`, `premium-minimalist`, ...) |
| User music | `music_library/` drop folder |
| Platform render profiles | built in; 9:16, 1:1, 16:9, 21:9 |

## Providers and limits (checked 2026-11-25)

The OpenMontage README lists these; run the preflight above to see which are configured on this machine. Names and model versions change often, so trust the preflight over this table.

| Job | Free or local | Paid |
|---|---|---|
| Voice | Piper (`python -m pip install piper-tts`) | ElevenLabs, Google TTS, OpenAI TTS, Azure Speech |
| Music and effects | `music_library/` drop folder | ElevenLabs Music and SFX, Suno |
| Images | Pexels, Pixabay, Unsplash, local diffusion | Nano Banana 2, Imagen 4, FLUX and others |
| Video clips | Pexels, Pixabay, Wikimedia Commons, local GPU models (`make install-gpu`) | Google Veo 3.1, Kling, Runway Gen-4 and others |

- Budget defaults: total cap $10 and approval for any single action above $0.50, in the modes `observe`, `warn` and `cap`. Keep these defaults unless the brief sets other numbers, and tell Muath the numbers before the first paid call.
- Human gates: proposal, script, scene plan, generated assets, publish. Every gate waits for his reply in chat.
- Backlot: `python -m backlot open <project-id>` shows the storyboard, per-asset cost and the approval board.
- Self-review: after a render the pipeline checks the file with ffprobe, four extracted frames, audio levels, the delivery promise and the subtitles; a failed review means the video is not shown to him. Fix the cause and render again; the manager's revision limit still applies.
- HyperFrames needs Node 22 or newer; the base install needs Node 18.
- `pipeline_defs/` is the source of truth for the pipeline names; the README count differs from page to page.

## Google Flow (outside OpenMontage)

Whisk and ImageFX were merged into Google Flow in 2026. Flow makes images with Nano Banana and clips with Veo 3.1, and is used by hand in the browser, not as an OpenMontage provider. Use it only when the brief allows generated material: Muath makes the clip himself, downloads it, and gives the file to the crew as an asset with its source and license written in the manifest. Do not drive Flow with a browser tool or sign in for him.

## Free path (no paid keys)

Piper TTS for narration, Pexels/Pixabay/Unsplash and open archives for stock, Remotion or HyperFrames for composition, FFmpeg for post, built-in subtitles. Prefer the user's own recorded voiceover over any TTS for Arabic dialect ads.
