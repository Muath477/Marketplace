import argparse
import json
import re
import subprocess
from pathlib import Path

TARGET = "I=-14:TP=-2:LRA=11"
TRIM = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08"
CLEAN = f"aformat=sample_rates=48000:channel_layouts=mono,{TRIM},areverse,{TRIM},areverse"
ROOM_TONE = "anoisesrc=color=pink:amplitude=0.0012:sample_rate=48000"


def run(command):
    return subprocess.run(command, capture_output=True, text=True, check=True)


def joined_filter(count, breath):
    parts = [f"[{i}:a]{CLEAN},apad=pad_dur={breath if i < count - 1 else 0.4}[v{i}]" for i in range(count)]
    names = "".join(f"[v{i}]" for i in range(count))
    parts.append(f"{names}concat=n={count}:v=0:a=1[voice]")
    parts.append(f"[voice][{count}:a]amix=inputs=2:duration=first:normalize=0[out]")
    return ";".join(parts)


def join_files(files, breath, out):
    command = ["ffmpeg", "-y"]
    for name in files:
        command += ["-i", str(name)]
    command += ["-f", "lavfi", "-i", ROOM_TONE, "-filter_complex", joined_filter(len(files), breath), "-map", "[out]", str(out)]
    run(command)


def measure(path):
    text = run(["ffmpeg", "-i", str(path), "-af", f"loudnorm={TARGET}:print_format=json", "-f", "null", "-"]).stderr
    return json.loads(re.findall(r"\{[^{}]+\}", text)[-1])


def set_loudness(path, out, codec=()):
    found = measure(path)
    known = (f"measured_I={found['input_i']}:measured_TP={found['input_tp']}:"
             f"measured_LRA={found['input_lra']}:measured_thresh={found['input_thresh']}:offset={found['target_offset']}")
    run(["ffmpeg", "-y", "-i", str(path), "-af", f"loudnorm={TARGET}:{known}:linear=true", "-ar", "48000", *codec, str(out)])


def main():
    parser = argparse.ArgumentParser(description="join voice recordings in order, with short breaths, at -14 LUFS")
    parser.add_argument("files", nargs="+", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--breath", type=float, default=0.35)
    args = parser.parse_args()
    args.out.parent.mkdir(parents=True, exist_ok=True)
    raw = args.out.with_name("joined-raw.wav")
    join_files(args.files, args.breath, raw)
    set_loudness(raw, args.out)
    raw.unlink()
    print(f"wrote {args.out}")


if __name__ == "__main__":
    main()
