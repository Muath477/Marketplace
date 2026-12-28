import argparse
import csv
from pathlib import Path

COLUMNS = ["video", "platform", "concept", "impressions", "views_3s", "views_15s", "clicks"]
USUAL_HOOK = 20.9
USUAL_HOLD = 4.6
ENOUGH_IMPRESSIONS = 1000


def percent(part, whole):
    return 100 * part / whole if whole else 0.0


def advice(hook, hold, usual_hook, usual_hold):
    if hook < usual_hook:
        return "change the first 3 seconds, keep the body"
    if hold < usual_hold:
        return "the opening works, the middle loses them: shorten it or show the product earlier"
    return "keep it, and build the next video on a different concept"


def own_usual(rows, key, fallback):
    values = sorted(row[key] for row in rows)
    return values[len(values) // 2] if len(values) >= 5 else fallback


def main():
    parser = argparse.ArgumentParser(description="read published numbers and say what to change first")
    parser.add_argument("csv", type=Path)
    parser.add_argument("--new", action="store_true", help="write an empty results file")
    args = parser.parse_args()
    if args.new:
        args.csv.write_text(",".join(COLUMNS) + "\n", encoding="utf-8")
        return
    with args.csv.open(encoding="utf-8-sig") as file:
        rows = list(csv.DictReader(file))
    for row in rows:
        shown = float(row["impressions"] or 0)
        row["hook"] = percent(float(row["views_3s"] or 0), shown)
        row["hold"] = percent(float(row["views_15s"] or 0), shown)
        row["few"] = shown < ENOUGH_IMPRESSIONS
    hook, hold = own_usual(rows, "hook", USUAL_HOOK), own_usual(rows, "hold", USUAL_HOLD)
    print(f"compared with hook {hook:.1f}% and hold {hold:.1f}% ({'your own middle' if len(rows) >= 5 else 'a 2026 sample of US Meta ads'})")
    for row in rows:
        word = "too few views to judge" if row["few"] else advice(row["hook"], row["hold"], hook, hold)
        print(f"{row['video']} ({row['platform']}): hook {row['hook']:.1f}%, hold {row['hold']:.1f}%: {word}")


if __name__ == "__main__":
    main()
