import argparse
import json
import re
import sys
from pathlib import Path

PRIVATE = re.compile(
    r"birth|passport|national id|iqama number|criminal|disab|vaccin|marital|religio|bank account|iban"
    r"|ميلاد|جواز|رقم الهوية|سجل جنائي|إعاقة|لقاح|الحالة الاجتماعية|الآيبان", re.I)
PROMISE = re.compile(r"i (have read|agree|consent|declare)|privacy notice|أقر|أوافق على", re.I)
YEARS = re.compile(r"years.*experience|experience.*years|سنوات.*خبرة|خبرة.*سنوات", re.I)
SOURCES = {"cv", "answers", "person", "document"}
PERSON_ONLY_SITES = ("linkedin.com",)


def answer_problems(item, saved_years):
    question, answer = item.get("question", ""), str(item.get("answer", "")).strip()
    problems = []
    if not answer:
        problems.append(f"no answer: {question}")
    if item.get("source") not in SOURCES:
        problems.append(f"no source for the answer: {question}")
    if PRIVATE.search(question) or PROMISE.search(question):
        problems.append(f"only the person answers this: {question}")
    first_number = re.search(r"\d+", answer)
    if YEARS.search(question) and first_number and int(first_number.group()) > saved_years:
        if "less than" not in answer.lower():
            problems.append(f"more years than the saved {saved_years}: {question}")
    return problems


def pack_problems(pack, saved_years=0):
    problems = [f"missing: {name}" for name in ("company", "role", "link", "submit_by") if not pack.get(name)]
    for item in pack.get("answers", []):
        problems += answer_problems(item, saved_years)
    if pack.get("submit_by") == "assistant":
        if any(site in pack.get("link", "") for site in PERSON_ONLY_SITES):
            problems.append("this site bars automated tools, so submit_by must be person")
        problems += [f"still waiting for the person: {question}" for question in pack.get("waiting", [])]
    return problems


def saved_years_from(path):
    if not Path(path).exists():
        return 0
    for item in json.loads(Path(path).read_text(encoding="utf-8")):
        if item["question"] == "years_full_time":
            return int(item["answer"])
    return 0


def main():
    parser = argparse.ArgumentParser(description="check the answers of one application before approval")
    parser.add_argument("pack")
    parser.add_argument("--answers", default="wazifa/answers.json")
    arguments = parser.parse_args()
    pack = json.loads(Path(arguments.pack).read_text(encoding="utf-8"))
    problems = pack_problems(pack, saved_years_from(arguments.answers))
    for problem in problems:
        print("PROBLEM", problem)
    print("not ready" if problems else "ready")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
