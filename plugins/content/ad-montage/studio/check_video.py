import argparse
import json
import re
import subprocess
from pathlib import Path

import cv2

SIZES = {"9x16": (1080, 1920), "4x5": (1080, 1350), "16x9": (1920, 1080), "whatsapp": (720, 1280)}


def probe(path):
    command = ["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)]
    return json.loads(subprocess.run(command, capture_output=True, text=True, check=True).stdout)


def filter_log(path, kind, name):
    command = ["ffmpeg", "-i", str(path), kind, name, "-f", "null", "-"]
    return subprocess.run(command, capture_output=True, text=True, check=True).stderr


def last_number(pattern, text):
    found = re.findall(pattern, text)
    return float(found[-1]) if found else None


def check_sound(path):
    log = filter_log(path, "-af", "ebur128=peak=true")
    loudness = last_number(r"I:\s+(-?[\d.]+) LUFS", log)
    peak = last_number(r"Peak:\s+(-?[\d.]+) dBFS", log)
    return [("loudness", abs(loudness + 14) <= 1, f"{loudness} LUFS"), ("true peak", peak <= -1, f"{peak} dBTP")]


def check_picture(path):
    black = re.findall(r"black_start:([\d.]+)", filter_log(path, "-vf", "blackdetect=d=0.2:pix_th=0.08"))
    frozen = re.findall(r"freeze_start: ([\d.]+)", filter_log(path, "-vf", "freezedetect=n=0.0004:d=3"))
    return [("no black frames", not black, ", ".join(black) or "none"), ("no frozen frames over 3s", not frozen, ", ".join(frozen) or "none")]


def frame_at(path, second):
    reader = cv2.VideoCapture(str(path))
    reader.set(cv2.CAP_PROP_POS_MSEC, second * 1000)
    ok, picture = reader.read()
    return picture if ok else None


def check_qr(path, seconds, expected):
    found, *_ = cv2.QRCodeDetector().detectAndDecode(frame_at(path, seconds - 0.4))
    return [("QR opens the right link", found == expected, found or "not readable")]


def contact_sheet(path, seconds, out):
    rate = min(4, 24 / seconds)
    command = ["ffmpeg", "-v", "error", "-y", "-i", str(path), "-vf", f"fps={rate:.4f},scale=270:-2,tile=8x3:padding=6",
               "-frames:v", "1", "-update", "1", str(out)]
    subprocess.run(command, check=True)


def check_file(path, args):
    data = probe(path)
    streams = {stream["codec_type"]: stream for stream in data["streams"]}
    seconds, picture = float(data["format"]["duration"]), streams["video"]
    shape = args.shape or next((name for name in SIZES if name in path.stem), "9x16")
    size = (picture["width"], picture["height"])
    rows = [("size", size == SIZES[shape], f"{size[0]}x{size[1]}"), ("codec", picture["codec_name"] == "h264", picture["codec_name"]),
            ("pixel format", picture["pix_fmt"] == "yuv420p", picture["pix_fmt"])]
    if args.seconds:
        rows.append(("length", abs(seconds - args.seconds) <= 0.5, f"{seconds:.2f}s"))
    if shape == "whatsapp":
        rows.append(("under 16 MB", path.stat().st_size < 16e6, f"{path.stat().st_size / 1e6:.1f} MB"))
    rows += check_picture(path)
    rows += check_sound(path) if "audio" in streams else [("sound", args.silent, "no audio track")]
    rows += check_qr(path, seconds, args.qr) if args.qr else []
    contact_sheet(path, seconds, args.out / f"{path.stem}-sheet.png")
    return rows


def main():
    parser = argparse.ArgumentParser(description="measure finished videos and make a contact sheet of each")
    parser.add_argument("videos", nargs="+", type=Path)
    parser.add_argument("--out", type=Path, default=Path("check"))
    parser.add_argument("--shape", choices=list(SIZES))
    parser.add_argument("--seconds", type=float)
    parser.add_argument("--qr", help="the link the end card must open")
    parser.add_argument("--silent", action="store_true", help="the video is meant to have no sound")
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    report = {}
    for path in args.videos:
        rows = check_file(path, args)
        report[path.name] = [{"check": name, "ok": bool(ok), "value": value} for name, ok, value in rows]
        print(f"\n{path.name}")
        for name, ok, value in rows:
            print(f"  {'ok  ' if ok else 'FAIL'} {name}: {value}")
    passed = all(row["ok"] for rows in report.values() for row in rows)
    (args.out / "report.json").write_text(json.dumps({"passed": passed, "files": report}, ensure_ascii=False, indent=1), encoding="utf-8")
    raise SystemExit(0 if passed else 1)


if __name__ == "__main__":
    main()
