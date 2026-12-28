# Cutdown Rules

## Length shapes

| From | To | Keep |
|---|---|---|
| 60s | 30s | Hook, problem, best 3 features or steps, proof, CTA |
| 30s | 15s | Hook, best 2 shots, proof, CTA |
| 15s | 6s | Product-in-frame hook, one message, logo + CTA |

## Ratio re-layout

| Target | Re-layout |
|---|---|
| 9:16 | Text inside the safe zone in `ad-production/references/platform-specs.md`; paid ads need about 35 percent clear at the bottom |
| 4:5 | Captions lower third, logo top corner, CTA bottom center |
| 1:1 | Tighter crops on UI; captions may move above the footage |
| 16:9 | Footage left or center, captions as a lower third, CTA end card full frame |

For screen footage going from 16:9 to 9:16, prefer stacking (footage centered with captions above and below) or zoom crops on the active element over a hard center crop.

## FFmpeg fallbacks

Use only when the master's runtime cannot re-compose, and only after checking frames.

Trim a segment without re-encoding drift:

```bash
ffmpeg -ss 00:00:02.000 -to 00:00:12.000 -i master.mp4 -c:v libx264 -preset veryfast -crf 18 -c:a aac -b:a 192k -movflags +faststart cut.mp4
```

Center crop 16:9 to 9:16 at 1080x1920:

```bash
ffmpeg -i master_16x9.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" -c:v libx264 -preset veryfast -crf 18 -c:a copy -movflags +faststart master_9x16.mp4
```

Pad 9:16 into a 1:1 frame with a blurred background:

```bash
ffmpeg -i master_9x16.mp4 -filter_complex "[0:v]scale=1080:1080:force_original_aspect_ratio=increase,crop=1080:1080,boxblur=20[bg];[0:v]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0" -c:v libx264 -preset veryfast -crf 18 -c:a copy -movflags +faststart master_1x1.mp4
```

Normalize loudness to -14 LUFS:

```bash
ffmpeg -i in.mp4 -c:v copy -af loudnorm=I=-14:TP=-1:LRA=11 -c:a aac -b:a 192k out.mp4
```
