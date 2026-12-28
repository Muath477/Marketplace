import argparse
import json
import re
import subprocess
from pathlib import Path

LOOSE_MATCH = 0.4


def read_sentences(path):
    text = path.read_text(encoding="utf-8")
    pieces = re.split(r"(?<=[.؟?!])\s+|\n+", text)
    return [piece.strip() for piece in pieces if piece.strip()]


def sound_length(path):
    command = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)]
    return float(subprocess.run(command, capture_output=True, text=True, check=True).stdout)


def spoken_parts(path, level, pause):
    command = ["ffmpeg", "-i", str(path), "-af", f"silencedetect=noise={level}dB:d={pause}", "-f", "null", "-"]
    log = subprocess.run(command, capture_output=True, text=True, check=True).stderr
    starts = [float(value) for value in re.findall(r"silence_start: (-?[\d.]+)", log)]
    ends = [float(value) for value in re.findall(r"silence_end: ([\d.]+)", log)]
    edges = [0.0] + ends if not starts or starts[0] > 0.05 else ends
    stops = [start for start in starts if start > 0.05] + [sound_length(path)]
    return [(a, b) for a, b in zip(edges, stops) if b - a > 0.08]


def letters(text):
    return len(re.sub(r"[^\w]", "", text))


def best_groups(parts, sentences):
    total_time = sum(end - start for start, end in parts)
    total_letters = sum(letters(sentence) for sentence in sentences)
    expected = [letters(sentence) / total_letters * total_time for sentence in sentences]
    best = {0: (0.0, [])}
    for wanted in expected:
        following = {}
        for first, (cost, cuts) in best.items():
            spoken = 0.0
            for last in range(first, len(parts)):
                spoken += parts[last][1] - parts[last][0]
                price = cost + (spoken - wanted) ** 2
                if last + 1 not in following or price < following[last + 1][0]:
                    following[last + 1] = (price, cuts + [(first, last)])
        best = following
    return best[len(parts)][1], expected


def time_words(sentence, parts):
    words = sentence.split()
    weights = [max(1, letters(word)) for word in words]
    speech = sum(end - start for start, end in parts)
    done, timed = 0.0, []
    for word, weight in zip(words, weights):
        length = speech * weight / sum(weights)
        timed.append({"text": word, "start": place(done, parts), "end": place(done + length, parts, True)})
        done += length
    return timed


def place(spoken, parts, at_end=False):
    for start, end in parts:
        length = end - start
        if spoken < length - 1e-6 or (at_end and spoken <= length + 1e-6):
            return round(start + spoken, 3)
        spoken -= length
    return round(parts[-1][1], 3)


def build_clock(sentences, parts):
    groups, expected = best_groups(parts, sentences)
    rows = []
    for sentence, (first, last), wanted in zip(sentences, groups, expected):
        own = parts[first:last + 1]
        spoken = sum(end - start for start, end in own)
        rows.append({"text": sentence, "start": round(own[0][0], 3), "end": round(own[-1][1], 3),
                     "review": abs(spoken - wanted) / wanted > LOOSE_MATCH, "words": time_words(sentence, own)})
    return rows


def main():
    parser = argparse.ArgumentParser(description="time every sentence and word of the script on the voice")
    parser.add_argument("voice", type=Path)
    parser.add_argument("script", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--level", type=int, default=-38)
    parser.add_argument("--pause", type=float, default=0.18)
    args = parser.parse_args()
    sentences = read_sentences(args.script)
    parts = spoken_parts(args.voice, args.level, args.pause)
    if len(parts) < len(sentences):
        raise SystemExit(f"{len(sentences)} sentences but only {len(parts)} spoken parts, lower --pause or raise --level")
    rows = build_clock(sentences, parts)
    clock = {"duration": sound_length(args.voice), "method": "estimated from pauses and word length", "sentences": rows}
    args.out.write_text(json.dumps(clock, ensure_ascii=False, indent=1), encoding="utf-8")
    for number, row in enumerate(rows, 1):
        print(f"s{number:<3}{row['start']:7.2f} {row['end']:7.2f} {'REVIEW ' if row['review'] else ''}{row['text']}")


if __name__ == "__main__":
    main()
