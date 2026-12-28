import argparse
import json
import re
from pathlib import Path

from browser import save_pdf
from cv_docx import cv_document
from cv_html import cv_page
from theme import read_theme


def file_name(cv):
    role = cv["title"].split("|")[0]
    name = re.sub(r"[^A-Za-z0-9]+", "-", f"{cv['name']} {role}").strip("-")
    return f"{name}-CV" if name else "CV-Arabic"


def main():
    parser = argparse.ArgumentParser(description="build the CV as PDF and DOCX from cv.json")
    parser.add_argument("cv_file")
    parser.add_argument("--theme", default="wazifa/theme.json")
    parser.add_argument("--name", help="file name without the ending")
    arguments = parser.parse_args()
    source = Path(arguments.cv_file)
    cv = json.loads(source.read_text(encoding="utf-8"))
    theme = read_theme(arguments.theme)
    target = source.parent / (arguments.name or file_name(cv))
    save_pdf(cv_page(cv, theme), f"{target}.pdf")
    cv_document(cv, theme).save(f"{target}.docx")
    print(f"wrote {target}.pdf and {target}.docx")


if __name__ == "__main__":
    main()
