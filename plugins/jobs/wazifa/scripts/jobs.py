import argparse
import csv
import sys
from collections import Counter
from datetime import date
from pathlib import Path

COLUMNS = ["id", "date", "company", "role", "city", "site", "link", "score", "status", "cv_file", "next_step", "notes"]
STATUSES = ["found", "ready", "applied", "draft", "skipped", "interview", "offer", "rejected"]


def read_rows(path):
    if not Path(path).exists():
        return []
    with open(path, newline="", encoding="utf-8-sig") as file:
        return list(csv.DictReader(file))


def write_rows(path, rows):
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", newline="", encoding="utf-8-sig") as file:
        writer = csv.DictWriter(file, fieldnames=COLUMNS)
        writer.writeheader()
        writer.writerows(rows)


def same_job(row, options):
    if options.link and options.link == row["link"]:
        return True
    return (row["company"].lower(), row["role"].lower()) == (options.company.lower(), options.role.lower())


def add_job(options):
    rows = read_rows(options.file)
    for row in rows:
        if same_job(row, options):
            sys.exit(f"already in the list: {row['id']} ({row['status']})")
    row = {name: str(getattr(options, name, "") or "") for name in COLUMNS}
    row.update(id=str(len(rows) + 1), date=str(date.today()))
    write_rows(options.file, rows + [row])
    print(f"added {row['id']}: {row['company']} - {row['role']}")


def update_job(options):
    rows = read_rows(options.file)
    row = next((row for row in rows if row["id"] == options.id), None)
    if row is None:
        sys.exit(f"no job with id {options.id}")
    for name in ("score", "status", "cv_file", "next_step", "notes"):
        if getattr(options, name) is not None:
            row[name] = getattr(options, name)
    write_rows(options.file, rows)
    print(f"updated {options.id}: {row['status']}")


def list_jobs(options):
    rows = [row for row in read_rows(options.file) if options.status in (None, row["status"])]
    for row in sorted(rows, key=lambda row: -int(row["score"] or 0)):
        print(f"{row['id']:>3} {row['score'] or '-':>3} {row['status']:<9} {row['company']} - {row['role']} ({row['site']}) {row['next_step']}")
    for status, count in Counter(row["status"] for row in rows).items():
        print(f"{status}: {count}")


def add_options(command, names):
    for name in names:
        command.add_argument(f"--{name.replace('_', '-')}")
    command.add_argument("--status", choices=STATUSES)


def main():
    parser = argparse.ArgumentParser(description="keep the list of jobs and applications")
    parser.add_argument("--file", default="wazifa/jobs.csv")
    commands = parser.add_subparsers(required=True)
    add = commands.add_parser("add")
    add.add_argument("company")
    add.add_argument("role")
    add_options(add, ["city", "site", "score", "notes"])
    add.add_argument("--link", default="")
    add.set_defaults(run=add_job, status="found")
    update = commands.add_parser("update")
    update.add_argument("id")
    add_options(update, ["score", "cv_file", "next_step", "notes"])
    update.set_defaults(run=update_job)
    show = commands.add_parser("list")
    add_options(show, [])
    show.set_defaults(run=list_jobs)
    options = parser.parse_args()
    options.run(options)


if __name__ == "__main__":
    main()
