import argparse
import json
import subprocess
from pathlib import Path

import numpy as np

RATE = 22050
HOP = 220
DRUM_TOP = 160


def read_sound(path):
    command = ["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(RATE), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(command, capture_output=True, check=True).stdout, np.float32)


def loudness_steps(sound):
    usable = len(sound) // HOP * HOP
    energy = np.sqrt((sound[:usable].reshape(-1, HOP) ** 2).mean(axis=1))
    smooth = np.convolve(energy, np.ones(3) / 3, mode="same")
    rise = np.maximum(0, np.diff(smooth, prepend=0))
    return rise / (np.sort(rise)[-len(rise) // 100] + 1e-9)


def attack_curve(sound):
    spectrum = np.fft.rfft(sound)
    spectrum[int(DRUM_TOP * len(sound) / RATE):] = 0
    drums = np.fft.irfft(spectrum, len(sound))
    return loudness_steps(drums) + 0.4 * loudness_steps(sound)


def beat_gap(curve, slowest=70, fastest=170):
    per_minute = 60 * RATE / HOP
    gaps = np.arange(int(per_minute / fastest), int(per_minute / slowest) + 1)
    strength = [np.dot(curve[:-gap], curve[gap:]) / (len(curve) - gap) for gap in gaps]
    tempo = per_minute / gaps
    return int(gaps[np.argmax(strength * np.exp(-0.5 * (np.log2(tempo / 115) / 0.7) ** 2))])


def beat_frames(curve, gap):
    first = int(np.argmax([curve[start::gap].sum() for start in range(gap)]))
    beats, near = [], max(2, gap // 16)
    spot = first
    while spot < len(curve):
        low = max(0, spot - near)
        window = curve[low:spot + near + 1]
        if window.max() > 0:
            spot = low + int(np.argmax(window))
        beats.append(spot)
        spot += gap
    return beats


def main():
    parser = argparse.ArgumentParser(description="find the beats of a music file so cuts can land on them")
    parser.add_argument("music", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    curve = attack_curve(read_sound(args.music))
    gap = beat_gap(curve)
    beats = [round(frame * HOP / RATE, 3) for frame in beat_frames(curve, gap)]
    tempo = round(60 * RATE / HOP / gap, 1)
    args.out.write_text(json.dumps({"tempo": tempo, "beats": beats}), encoding="utf-8")
    print(f"{tempo} bpm, {len(beats)} beats, wrote {args.out}")


if __name__ == "__main__":
    main()
