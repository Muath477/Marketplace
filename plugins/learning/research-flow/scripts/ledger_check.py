import argparse
import re
from datetime import date
from pathlib import Path

LINK = re.compile(r"https?://[^\s|)>\]]+")
DAY = re.compile(r"\b(20\d{2}-\d{2}-\d{2})\b")


def ledger_rows(path):
    rows = []
    for line in path.read_text(encoding="utf-8").splitlines():
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if line.strip().startswith("|") and len(cells) >= 3 and not set(line) <= set("|-: "):
            rows.append(cells)
    return rows[1:]


def row_problems(number, cells, longest):
    text = " | ".join(cells)
    problems = []
    if not LINK.search(text):
        problems.append(f"row {number}: no link: {cells[0][:60]}")
    day = DAY.search(text)
    if not day:
        problems.append(f"row {number}: no date read: {cells[0][:60]}")
    else:
        try:
            age = (date.today() - date.fromisoformat(day[1])).days
        except ValueError:
            return problems + [f"row {number}: {day[1]} is not a real date"]
        if age > longest:
            problems.append(f"row {number}: read {age} days ago, look again: {cells[0][:60]}")
    return problems


def report_links(report, rows):
    known = {link.rstrip(".,") for cells in rows for link in LINK.findall(" ".join(cells))}
    used = {link.rstrip(".,") for link in LINK.findall(report.read_text(encoding="utf-8"))}
    return [f"in the report but not in the ledger: {link}" for link in sorted(used - known)]


def main():
    parser = argparse.ArgumentParser(description="check a research ledger: every row has a link and a fresh date, and the report cites only what is in it")
    parser.add_argument("ledger", type=Path)
    parser.add_argument("--report", type=Path)
    parser.add_argument("--longest", type=int, default=90)
    args = parser.parse_args()
    rows = ledger_rows(args.ledger)
    if not rows:
        raise SystemExit("the ledger has no rows")
    problems = [problem for number, cells in enumerate(rows, 1) for problem in row_problems(number, cells, args.longest)]
    if args.report:
        problems += report_links(args.report, rows)
    print("\n".join(problems) or f"{len(rows)} rows, all with a link and a fresh date")
    raise SystemExit(1 if problems else 0)


if __name__ == "__main__":
    main()
