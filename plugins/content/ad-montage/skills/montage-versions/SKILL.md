---
name: montage-versions
description: "Renders every delivery size from one timeline, with and without captions. Use for: طلع كل المقاسات, نسخة واتساب, نسخة لنكدإن, export all sizes, platform versions."
---

# Versions

1. `python3 ${CLAUDE_PLUGIN_ROOT}/studio/make_versions.py timeline.json --name <slug> --out versions --paid --wide`
   Use `--paid` only when money will be spent on the video, and `--wide` only for YouTube or a website.
2. `python3 ${CLAUDE_PLUGIN_ROOT}/studio/check_video.py versions/*.mp4 --out check --seconds <length> --qr <link>`
   Add `--silent` for a film with no sound. Leave out `--qr` when there is no code on the end card.
3. Open each contact sheet in `check/` and look at it.

| File | For |
|---|---|
| `_9x16` | normal posts on TikTok, Reels, Shorts, Snapchat |
| `_9x16_clean` + `.srt` | platforms with their own captions, translation |
| `_4x5` | LinkedIn and Instagram feeds |
| `_9x16-ad` | paid vertical ads, text kept above the buttons |
| `_16x9` | YouTube, website, screens |
| `_whatsapp` | under 16 MB |

Each shape is laid out again from the timeline, not cropped. Shorter cuts are new timelines with scenes removed: keep the opening, the strongest proof and the end card, and never speed up the film. For hook tests, change only the first scene.

A published post with a caption longer than one line covers more of the lower part. If the text matters, look at it inside the platform's own preview.
