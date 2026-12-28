import argparse
import re
from datetime import date
from pathlib import Path

LONGEST_DAYS = 45


def age_problem(path, longest=LONGEST_DAYS):
    found = re.search(r"Read on:\s*(\d{4}-\d{2}-\d{2})", path.read_text(encoding="utf-8"))
    if not found:
        return f"{path.name} needs a line 'Read on: YYYY-MM-DD' with the day the pages were opened"
    try:
        days = (date.today() - date.fromisoformat(found[1])).days
    except ValueError:
        return f"{path.name} has a date that does not exist: {found[1]}"
    if days < 0:
        return f"{path.name} is dated in the future: {found[1]}"
    if days > longest:
        return f"{path.name} was read {days} days ago, the limit is {longest}: open the products again first"
    return ""


def main():
    parser = argparse.ArgumentParser(description="say whether the market notes are still fresh")
    parser.add_argument("file", type=Path)
    parser.add_argument("--longest", type=int, default=LONGEST_DAYS)
    args = parser.parse_args()
    problem = age_problem(args.file, args.longest)
    print(problem or "fresh")
    raise SystemExit(1 if problem else 0)


if __name__ == "__main__":
    main()
