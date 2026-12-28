import argparse
import json
from pathlib import Path

VIDEO_TO_POSTER = {"background": "background", "foreground": "foreground", "accent": "accent"}
BUNDLED = ("Noto Kufi Arabic", "IBM Plex Sans Arabic", "Amiri")


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def poster_lock(video, layout, pattern):
    colors = video["palette"]
    chosen = video.get("fonts", {})
    fonts = {role: chosen.get(role) if chosen.get(role) in BUNDLED else BUNDLED[1] for role in ("display", "body")}
    lock = {"theme": {poster: colors[name] for poster, name in VIDEO_TO_POSTER.items()}, "fonts": fonts}
    if layout:
        lock["layout"] = layout
    if pattern:
        lock["pattern"] = pattern
    return lock


def main():
    parser = argparse.ArgumentParser(description="give a poster the same colours and fonts as a video")
    parser.add_argument("video_lock", type=Path)
    parser.add_argument("poster_folder", type=Path)
    parser.add_argument("--layout", default="")
    parser.add_argument("--pattern", default="")
    args = parser.parse_args()
    video = read(args.video_lock)
    out = args.poster_folder / "theme-lock.json"
    lock = poster_lock(video, args.layout, args.pattern)
    args.poster_folder.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(lock, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    missing = set(video.get("fonts", {}).values()) - set(BUNDLED)
    print(f"wrote {out}" + (f", not bundled here and replaced: {', '.join(missing)}" if missing else ""))


if __name__ == "__main__":
    main()
