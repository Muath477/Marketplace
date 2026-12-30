# QA Commands

One command measures size, codec, black and frozen frames, loudness, peak and the QR code, and makes a contact sheet:

```bash
python3 ../../../../plugins/content/ad-montage/studio/check_video.py ad.mp4 --out check --seconds 30 --qr https://example.com
```

The single commands below are for a closer look. Replace `ad.mp4` with the rendered file. Write outputs to a `qa/` folder inside the project. Commands are for bash (Git Bash on Windows).

## Spec

```bash
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels -show_entries format=duration,bit_rate -of json ad.mp4
```

## Frames at key times

```bash
mkdir -p qa
for t in 0 0.5 2 ; do ffmpeg -v error -ss $t -i ad.mp4 -frames:v 1 qa/frame_$t.png -y ; done
```

Midpoint and end:

```bash
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 ad.mp4)
ffmpeg -v error -ss $(echo "$d/2" | bc -l) -i ad.mp4 -frames:v 1 qa/frame_mid.png -y
ffmpeg -v error -sseof -2 -i ad.mp4 -frames:v 1 qa/frame_end.png -y
```

Contact sheet, one frame per second (up to 24s per sheet):

```bash
ffmpeg -v error -i ad.mp4 -vf "fps=1,scale=270:-1,tile=6x4" -frames:v 1 qa/contact_sheet.png -y
```

## Black and frozen frames

```bash
ffmpeg -v info -i ad.mp4 -vf blackdetect=d=0.2:pix_th=0.10 -an -f null - 2>&1 | grep black_start
ffmpeg -v info -i ad.mp4 -vf freezedetect=n=0.003:d=1.5 -an -f null - 2>&1 | grep freeze_start
```

## Safe-zone overlay (9:16 TikTok paid ad values)

```bash
ffmpeg -v error -i qa/frame_2.png -vf "drawbox=x=0:y=0:w=iw:h=240:color=red@0.35:t=fill,drawbox=x=0:y=ih-660:w=iw:h=660:color=red@0.35:t=fill,drawbox=x=iw-120:y=0:w=120:h=ih:color=red@0.35:t=fill" qa/frame_2_safe.png -y
```

Swap the numbers for the placement from `ad-production/references/platform-specs.md`.

## Loudness and silence

```bash
ffmpeg -v info -i ad.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -12
ffmpeg -v info -i ad.mp4 -af silencedetect=n=-45dB:d=0.7 -f null - 2>&1 | grep silence_start
```

## Captions against audio

Transcribe the final audio with the configured STT tool in OpenMontage (WhisperX by default) and diff the transcript against the caption file. Proofread Arabic by hand.
