import argparse
import json
import re
import sys
from pathlib import Path

FIXED_FIELDS = {
    "education": ["degree", "school", "start", "end"],
    "experience": ["role", "company", "start", "end"],
    "projects": ["name", "link", "note"],
}


def all_texts(value):
    if isinstance(value, dict):
        value = list(value.values())
    if isinstance(value, list):
        return [text for item in value for text in all_texts(item)]
    return [str(value)]


def number_set(cv):
    return set(re.findall(r"\d+(?:\.\d+)?", " ".join(all_texts(cv))))


def skill_set(cv):
    return {item for group in cv.get("skills", []) for item in group["items"]}


def fixed_rows(cv, section):
    fields = FIXED_FIELDS[section]
    return {tuple(entry.get(field, "") for field in fields) for entry in cv.get(section, [])}


def added_facts(full, job):
    added = [f"skill: {item}" for item in sorted(skill_set(job) - skill_set(full))]
    added += [f"number: {item}" for item in sorted(number_set(job) - number_set(full))]
    for section in FIXED_FIELDS:
        for row in fixed_rows(job, section) - fixed_rows(full, section):
            added.append(f"{section}: {' | '.join(part for part in row if part)}")
    if job["name"] != full["name"] or job["contact"] != full["contact"]:
        added.append("name or contact details changed")
    return added


def body_lines(cv):
    sections = ("summary", "education", "experience", "projects", "certifications", "awards", "languages")
    return [text for section in sections for text in all_texts(cv.get(section, "")) if text]


def main():
    parser = argparse.ArgumentParser(description="compare the CV for one job with the full CV")
    parser.add_argument("full_cv")
    parser.add_argument("job_cv")
    arguments = parser.parse_args()
    full = json.loads(Path(arguments.full_cv).read_text(encoding="utf-8"))
    job = json.loads(Path(arguments.job_cv).read_text(encoding="utf-8"))
    full_lines = body_lines(full)
    for line in body_lines(job):
        if line not in full_lines:
            print("REWORDED", line)
    added = added_facts(full, job)
    for fact in added:
        print("NOT IN FULL CV", fact)
    print("stop: remove or confirm the lines above" if added else "facts match")
    sys.exit(1 if added else 0)


if __name__ == "__main__":
    main()
