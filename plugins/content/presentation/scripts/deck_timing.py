import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from rules_core import SKIP_COUNT_LAYOUTS, SPOKEN_WORDS_PER_MINUTE, word_count

OVER_SHARE = 2.0
OVER_TOTAL = 1.15
UNDER_TOTAL = 0.4


def time_rows(slides):
    rows = []
    for number, slide in enumerate(slides, start=1):
        words = word_count(slide.get("notes", ""))
        rows.append({"slide": number, "title": slide.get("title", ""), "layout": slide.get("layout", ""), "words": words, "seconds": round(words * 60 / SPOKEN_WORDS_PER_MINUTE)})
    return rows


def heavy_slides(rows, minutes):
    content = [row for row in rows if row["layout"] not in SKIP_COUNT_LAYOUTS]
    if not content:
        return []
    fair_share = minutes * 60 / len(content)
    return [row["slide"] for row in content if row["seconds"] > fair_share * OVER_SHARE]


def timing_verdict(spoken_minutes, minutes):
    if spoken_minutes == 0:
        return "no notes"
    if spoken_minutes > minutes * OVER_TOTAL:
        return "over"
    if spoken_minutes < minutes * UNDER_TOTAL:
        return "under"
    return "fits"


def rehearsal_report(deck, minutes):
    rows = time_rows(deck.get("slides", []))
    spoken_minutes = round(sum(row["seconds"] for row in rows) / 60, 1)
    return {
        "minutes": minutes,
        "spoken_minutes": spoken_minutes,
        "words_target": minutes * SPOKEN_WORDS_PER_MINUTE,
        "verdict": timing_verdict(spoken_minutes, minutes),
        "heavy_slides": heavy_slides(rows, minutes),
        "slides": rows,
    }


def main():
    parser = argparse.ArgumentParser(description="time the speaker notes of a deck slide by slide")
    parser.add_argument("spec")
    parser.add_argument("--minutes", type=int)
    arguments = parser.parse_args()
    deck = json.loads(Path(arguments.spec).read_text(encoding="utf-8"))
    minutes = arguments.minutes or deck.get("minutes", 15)
    report = rehearsal_report(deck, minutes)
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
