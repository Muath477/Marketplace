import argparse
import json
import re
from pathlib import Path

ARABIC_DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")
NUMBER = re.compile(r"\d+(?:[.,]\d+)?")
SKIPPED_KEYS = {"source_text", "period", "link", "repo", "email", "github", "linkedin", "x", "site_url", "resume"}


def numbers_in(text):
    return set(NUMBER.findall(str(text).translate(ARABIC_DIGITS)))


def text_fields(value, path=""):
    if isinstance(value, dict):
        for key, item in value.items():
            if key not in SKIPPED_KEYS:
                yield from text_fields(item, f"{path}.{key}" if path else key)
    elif isinstance(value, list):
        for index, item in enumerate(value):
            yield from text_fields(item, f"{path}[{index}]")
    elif isinstance(value, str):
        yield path, value


def check_facts(data, facts_text):
    known = numbers_in(facts_text)
    unsupported = []
    for path, text in text_fields(data):
        for number in numbers_in(text) - known:
            unsupported.append({"field": path, "number": number, "text": text[:120]})
    return {"ok": not unsupported, "unsupported_numbers": unsupported,
            "rule": "Every number on the site must appear in what the person wrote. Ask, or remove it."}


def main():
    parser = argparse.ArgumentParser(description="Find numbers in portfolio copy that the facts do not contain")
    parser.add_argument("data_json")
    parser.add_argument("facts_file")
    args = parser.parse_args()
    data = json.loads(Path(args.data_json).read_text(encoding="utf-8"))
    facts = Path(args.facts_file).read_text(encoding="utf-8")
    print(json.dumps(check_facts(data, facts), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
