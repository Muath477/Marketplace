# Placement Specs

Platforms change their UI overlays often. Treat these as starting values and confirm against the platform's current ad specs before a paid launch.

## Resolutions

| Placement | Resolution | Ratio |
|---|---|---|
| TikTok, Reels, Shorts, Snapchat, Stories | 1080x1920 | 9:16 |
| Instagram / Facebook feed | 1080x1350 or 1080x1080 | 4:5 or 1:1 |
| X feed | 1080x1080 or 1920x1080 | 1:1 or 16:9 |
| YouTube in-stream, LinkedIn, website hero | 1920x1080 | 16:9 |

## Vertical safe zones (1080x1920)

Pixels to keep clear, checked 2026-12-17. The single source is `../../../../plugins/content/ad-montage/studio/data/safe_zones.json`, which `montage_safe_zone_check` reads too.

| Paid ads | Top | Bottom | Left | Right |
|---|---|---|---|---|
| TikTok | 240 | 660 | 120 | 120 |
| Reels | 269 | 672 | 65 | 65 |
| Shorts | 288 | 672 | 48 | 192 |
| Snapchat | 192 | 672 | 65 | 65 |

- TikTok's buttons also cover 300 px of one side below y 840. The side mirrors for right-to-left ads and no pixel figure is published for them, so keep both lower sides free of text.
- A longer TikTok caption or an anchor covers up to 1014 px at the bottom.
- No platform publishes numbers for normal posts. The file holds working estimates under `organic`, with about 330 to 420 px clear at the bottom.

## Lengths

| Length | Use |
|---|---|
| 6s | Bumper, retargeting |
| 15s | Default for paid social; highest completion |
| 30s | One concept with proof |
| 60s | Only with a strong retention structure |

## Pacing and text

- Hook and on-screen text visible within the first 0.5s; brand or product inside 2s.
- Visual change every 1-3s in short-form. No static hold over 3s.
- On-screen text: 3-5 words per block, 2-4s each. Captions: max 2 lines.
- Captions are mandatory; most mobile viewers watch muted.

## Audio

- Integrated loudness -14 LUFS, true peak -1 dBTP.
- Voice on top; music ducked well under the voice (about 10-12 dB lower).
- Music starts at frame 1. No silent intros.

## Export

- H.264 High profile, yuv420p, 30 fps (or the source fps), AAC 48 kHz stereo.
- 8-15 Mbps for 1080p vertical. MP4 with `+faststart`.


## KSA Short-Form & OpenMontage Notes (2026)

- **Platform Differences in Saudi Arabia**:
  - **Snapchat & Reels**: Fast vertical 9:16 pacing, high-contrast native Arabic overlay text within the first 0.5s, cultural sensitivity on dress/setting, and clear local CTA.
  - **TikTok**: Native UGC / creator-style framing and kinetic word-level Arabic captions perform stronger than polished corporate TVC edits.
- **Reference-Based Cloning & Pipeline Alignment**: When cloning a reference ad's pacing/hook structure in OpenMontage (`pipeline_defs/` + Remotion/FFmpeg + Veo/Kling/FLUX + Khaleeji/MSA TTS), keep every factual product claim strictly verified against `brief.md`.
