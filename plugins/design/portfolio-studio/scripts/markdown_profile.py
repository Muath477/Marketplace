import argparse
import json
from pathlib import Path

LIST_SECTIONS = {"projects", "experience"}
TEXT_SECTIONS = {"about", "now"}
LIST_KEYS = {"stack"}


def split_frontmatter(text):
    if not text.startswith("---"):
        return {}, text
    _, header, body = text.split("---", 2)
    fields = {}
    for line in header.strip().splitlines():
        if ":" in line:
            key, value = line.split(":", 1)
            fields[key.strip()] = value.strip()
    return fields, body


def split_title(title):
    english, _, arabic = title.partition("|")
    return {"title_en": english.strip(), "title_ar": arabic.strip() or english.strip()}


def read_bullet(item, line):
    key, _, value = line[2:].partition(":")
    key = key.strip()
    item[key] = [part.strip() for part in value.split(",") if part.strip()] if key in LIST_KEYS else value.strip()


def read_skill(line):
    group, _, items = line[2:].partition(":")
    names = split_title(group)
    return {"group_en": names["title_en"], "group_ar": names["title_ar"],
            "items": [item.strip() for item in items.split(",") if item.strip()]}


def add_text(data, section, language, line):
    key = f"{section}_{language}"
    data[key] = (data.get(key, "") + " " + line.strip()).strip()


def read_line(data, state, line):
    if line.startswith("## "):
        state.update(section=line[3:].strip().lower(), language=None)
    elif line.startswith("### ") and state["section"] in TEXT_SECTIONS:
        state["language"] = line[4:].strip().lower()
    elif line.startswith("### ") and state["section"] in LIST_SECTIONS:
        data.setdefault(state["section"], []).append(split_title(line[4:]))
    elif line.startswith("- ") and state["section"] in LIST_SECTIONS and data.get(state["section"]):
        read_bullet(data[state["section"]][-1], line)
    elif line.startswith("- ") and state["section"] == "skills":
        data.setdefault("skills", []).append(read_skill(line))
    elif line.strip() and state["section"] in TEXT_SECTIONS and state["language"]:
        add_text(data, state["section"], state["language"], line)


def parse_profile_markdown(markdown_path):
    text = Path(markdown_path).read_text(encoding="utf-8")
    fields, body = split_frontmatter(text)
    data = dict(fields)
    state = {"section": None, "language": None}
    for line in body.splitlines():
        read_line(data, state, line)
    data["source_text"] = text
    return data


def main():
    parser = argparse.ArgumentParser(description="Read a profile.md into portfolio data")
    parser.add_argument("markdown_path")
    parser.add_argument("--out", default="portfolio_data.json")
    args = parser.parse_args()
    data = parse_profile_markdown(args.markdown_path)
    Path(args.out).write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps({k: v for k, v in data.items() if k != "source_text"}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
