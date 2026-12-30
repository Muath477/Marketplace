import argparse
import json
import shutil
import subprocess
from pathlib import Path


def run(command):
    return subprocess.run(command, capture_output=True, text=True).returncode == 0


def save_poster(source, poster, frame):
    poster.unlink(missing_ok=True)
    for chosen in (frame, 0):
        run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(source), "-vf", f"select=eq(n\\,{chosen})",
             "-frames:v", "1", "-q:v", "4", str(poster)])
        if poster.exists():
            return True
    return False


def convert_clip(source, target_dir, name, poster_frame=20):
    target = Path(target_dir)
    target.mkdir(parents=True, exist_ok=True)
    video, poster = target / f"{name}.mp4", target / f"{name}.jpg"
    encode = ["ffmpeg", "-loglevel", "error", "-y", "-i", str(source), "-movflags", "+faststart", "-pix_fmt", "yuv420p",
              "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-an", str(video)]
    ok = run(encode) and save_poster(source, poster, poster_frame)
    return {"name": name, "ok": ok, "video": str(video), "poster": str(poster),
            "kb": round(video.stat().st_size / 1024) if video.exists() else 0}


def convert_media(clips, target_dir):
    if not shutil.which("ffmpeg"):
        return {"status": "error", "error": "ffmpeg is not installed"}
    results = [convert_clip(clip["source"], target_dir, clip["name"], clip.get("poster_frame", 20)) for clip in clips]
    return {"status": "ok" if all(item["ok"] for item in results) else "partial", "clips": results}


def main():
    parser = argparse.ArgumentParser(description="Turn demo GIFs or videos into small looping MP4s with a poster image")
    parser.add_argument("target_dir")
    parser.add_argument("sources", nargs="+", help="path=name pairs, for example docs/media/chat.gif=toyrag-chat")
    args = parser.parse_args()
    clips = []
    for item in args.sources:
        source, _, name = item.rpartition("=")
        if not source:
            parser.error(f"write each source as path=name, got {item}")
        clips.append({"source": source, "name": name})
    print(json.dumps(convert_media(clips, args.target_dir), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
