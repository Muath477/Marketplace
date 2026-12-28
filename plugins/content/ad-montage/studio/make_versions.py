import argparse
import subprocess
from pathlib import Path

from captions import caption_list, srt_text
from encode import render

WHATSAPP_MEGABYTES = 15
SOUND_KILOBITS = 128


def whatsapp_copy(master, out, seconds):
    room = WHATSAPP_MEGABYTES * 8000 / seconds - SOUND_KILOBITS
    speed = f"{int(min(2500, room))}k"
    command = ["ffmpeg", "-v", "error", "-y", "-i", str(master), "-vf", "scale=720:-2:flags=lanczos", "-c:v", "libx264",
               "-preset", "slow", "-b:v", speed, "-maxrate", speed, "-bufsize", "4M", "-pix_fmt", "yuv420p",
               "-c:a", "aac", "-b:a", f"{SOUND_KILOBITS}k", "-movflags", "+faststart", str(out)]
    subprocess.run(command, check=True)


def clean_copy(timeline, video, out):
    render(timeline, "9x16", out, captions_on=False)
    out.with_suffix(".srt").write_text(srt_text(caption_list(video["clock"])), encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description="render every delivery version from one timeline")
    parser.add_argument("timeline", type=Path)
    parser.add_argument("--name", required=True)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--paid", action="store_true", help="add a 9:16 version laid out for paid ad safe zones")
    parser.add_argument("--wide", action="store_true", help="add a 16:9 version")
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    master = args.out / f"{args.name}_9x16.mp4"
    video = render(args.timeline, "9x16", master)
    seconds = video["timeline"]["scenes"][-1]["end"]
    if video["captions"]:
        clean_copy(args.timeline, video, args.out / f"{args.name}_9x16_clean.mp4")
    for shape in ["4x5"] + ["9x16-ad"] * args.paid + ["16x9"] * args.wide:
        render(args.timeline, shape, args.out / f"{args.name}_{shape}.mp4")
    whatsapp_copy(master, args.out / f"{args.name}_whatsapp.mp4", seconds)
    for path in sorted(args.out.iterdir()):
        print(f"{path.name}  {path.stat().st_size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
