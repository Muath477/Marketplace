import argparse
import json
import re
import sys
from pathlib import Path

import docx
from docx.opc.constants import RELATIONSHIP_TYPE

from cv_words import filled_sections, full_link, words_for
from pdf_reader import clean_text, pdf_links, pdf_pages, pdf_text, reads_arabic

MAX_PAGES = 2
OPEN_LINK = re.compile(r"https?://|www\.|linkedin\.com|github\.com")


def read_file(path):
    if Path(path).suffix.lower() == ".docx":
        return clean_text("\n".join(line.text for line in docx.Document(path).paragraphs))
    return clean_text(pdf_text(path))


def contact_problems(cv, text):
    wanted = [cv["name"], cv["contact"].get("email", ""), cv["contact"].get("phone", "")]
    return [f"cannot read: {value}" for value in wanted if value.lower() not in text]


def section_problems(cv, text):
    words, position, problems = words_for(cv), 0, []
    for section in filled_sections(cv):
        found = text.find(words[section].lower(), position)
        if found < 0:
            problems.append(f"section missing or out of order: {words[section]}")
        else:
            position = found
    return problems


def file_links(path):
    if Path(path).suffix.lower() == ".pdf":
        return pdf_links(path)
    relations = docx.Document(path).part.rels.values()
    return {item.target_ref.rstrip("/") for item in relations if item.reltype == RELATIONSHIP_TYPE.HYPERLINK}


def link_problems(path, cv, text):
    wanted = [link["url"] for link in cv["contact"].get("links", [])]
    wanted += [item["link"] for item in cv.get("projects", []) if item.get("link")]
    found = file_links(path)
    problems = [f"link does not open from its word: {link}" for link in wanted if full_link(link).rstrip("/") not in found]
    if OPEN_LINK.search(text):
        problems.append("a full link is written in the text, put it inside a word")
    return problems


def missing_words(text, wanted):
    return [word for word in wanted if not re.search(rf"(?<!\w){re.escape(word.lower())}(?!\w)", text)]


def check_file(path, cv):
    text = read_file(path)
    is_pdf, is_arabic = Path(path).suffix.lower() == ".pdf", cv.get("lang") == "ar"
    problems = [] if is_arabic else contact_problems(cv, text)
    if not (is_pdf and is_arabic and not reads_arabic()):
        problems += section_problems(cv, text)
    problems += link_problems(path, cv, text)
    if len(text) < 200:
        problems.append("almost no readable text")
    if is_pdf and pdf_pages(path) > MAX_PAGES:
        problems.append(f"more than {MAX_PAGES} pages")
    return text, problems


def main():
    parser = argparse.ArgumentParser(description="read a CV file the way an ATS does")
    parser.add_argument("file")
    parser.add_argument("cv_file", help="the cv.json it was built from")
    parser.add_argument("--keywords", help="json file with must and nice lists")
    arguments = parser.parse_args()
    cv = json.loads(Path(arguments.cv_file).read_text(encoding="utf-8"))
    text, problems = check_file(arguments.file, cv)
    for problem in problems:
        print("PROBLEM", problem)
    if arguments.keywords:
        keywords = json.loads(Path(arguments.keywords).read_text(encoding="utf-8"))
        for level in ("must", "nice"):
            missing = missing_words(text, keywords.get(level, []))
            print(f"missing {level}: {', '.join(missing) or 'none'}")
    print("not ready" if problems else "ready")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
