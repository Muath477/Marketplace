import argparse
import json
import re
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from deck_layouts import LAYOUT_FIELDS, slide_html
from deck_theme import DEFAULT_FONTS, DEFAULT_THEME, LATIN_FALLBACK, css_variables
from deck_text import clean

PLUGIN_ROOT = Path(__file__).resolve().parent.parent
ASSETS = PLUGIN_ROOT / "assets"

STARTER = {
    "title": "",
    "lang": "ar",
    "minutes": 15,
    "digits": "western",
    "theme": DEFAULT_THEME,
    "fonts": DEFAULT_FONTS,
    "slides": [],
}


def validate(deck):
    problems = []
    if not deck.get("title", "").strip():
        problems.append("deck title is empty")
    slides = deck.get("slides", [])
    if not slides:
        problems.append("there are no slides")
    for number, slide in enumerate(slides, start=1):
        layout = slide.get("layout")
        if layout not in LAYOUT_FIELDS:
            problems.append(f"slide {number}: layout must be one of {list(LAYOUT_FIELDS)}")
            continue
        for field in LAYOUT_FIELDS[layout]:
            if not slide.get(field):
                problems.append(f"slide {number} ({layout}): missing {field}")
        if layout == "chart":
            problems += chart_problems(number, slide)
    return problems


def chart_problems(number, slide):
    problems = []
    if slide.get("kind") not in ("bar", "line"):
        problems.append(f"slide {number}: chart kind must be bar or line")
    for item in slide.get("series", []):
        if len(item.get("values", [])) != len(slide.get("labels", [])):
            problems.append(f"slide {number}: series {item.get('name')!r} needs one value per label")
    return problems


def font_face_css(families, target_dir):
    fonts_css = (ASSETS / "fonts" / "fonts.css").read_text(encoding="utf-8")
    target_fonts = target_dir / "fonts"
    target_fonts.mkdir(exist_ok=True)
    kept = []
    for block in fonts_css.splitlines():
        family = re.search(r"font-family:'([^']+)'", block)
        if not family or family.group(1) not in families:
            continue
        file_name = re.search(r"url\(([^)]+)\)", block).group(1)
        shutil.copy(ASSETS / "fonts" / file_name, target_fonts / file_name)
        kept.append(block.replace(f"url({file_name})", f"url(fonts/{file_name})"))
    return "\n".join(kept)


def number_sections(slides):
    section_count = 0
    prepared = []
    for slide in slides:
        item = dict(slide)
        if item["layout"] == "section":
            section_count += 1
            item["section_number"] = item.get("section_number") or str(section_count).zfill(2)
        prepared.append(item)
    return prepared


def build_html(deck, target_dir):
    variables, fonts = css_variables(deck)
    digits_mode = deck.get("digits", "western")
    lang = deck.get("lang", "ar")
    direction = "rtl" if lang == "ar" else "ltr"
    families = {fonts["display"], fonts["body"], LATIN_FALLBACK}
    css = (ASSETS / "deck.css").read_text(encoding="utf-8")
    script = (ASSETS / "deck.js").read_text(encoding="utf-8")
    slides = number_sections(deck["slides"])
    sections = "\n".join(slide_html(index, index, slide, digits_mode) for index, slide in enumerate(slides, start=1))
    hud = '<div class="hud"><div class="hud__bar"></div><div class="hud__count"></div><div class="hud__notes"></div></div>'
    return (
        f'<!DOCTYPE html>\n<html lang="{lang}" dir="{direction}">\n<head>\n<meta charset="utf-8">\n'
        f'<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>{clean(deck["title"], "western")}</title>\n'
        f"<style>\n{font_face_css(families, target_dir)}\n:root{{{variables}}}\n{css}</style>\n</head>\n"
        f'<body data-minutes="{deck.get("minutes", 15)}">\n<main class="stage">\n{sections}\n</main>\n{hud}\n<script>\n{script}</script>\n</body>\n</html>\n'
    )


def load_deck(spec_path):
    deck = json.loads(Path(spec_path).read_text(encoding="utf-8"))
    problems = validate(deck)
    if problems:
        sys.exit("deck.json problems:\n- " + "\n- ".join(problems))
    return deck


def init_command(arguments):
    target_dir = Path(arguments.folder)
    spec_path = target_dir / "deck.json"
    if spec_path.exists():
        sys.exit(f"{spec_path} already exists")
    target_dir.mkdir(parents=True, exist_ok=True)
    deck = json.loads(json.dumps(STARTER))
    deck["lang"] = arguments.lang
    deck["minutes"] = arguments.minutes
    deck["theme"] = arguments.theme
    spec_path.write_text(json.dumps(deck, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"created {spec_path}")


def build_command(arguments):
    spec_path = Path(arguments.spec)
    deck = load_deck(spec_path)
    output_path = spec_path.parent / "deck.html"
    output_path.write_text(build_html(deck, spec_path.parent), encoding="utf-8")
    print(f"wrote {output_path} ({len(deck['slides'])} slides)")


def validate_command(arguments):
    problems = validate(json.loads(Path(arguments.spec).read_text(encoding="utf-8")))
    if problems:
        sys.exit("\n".join(problems))
    print("deck.json is valid")


def main():
    parser = argparse.ArgumentParser(description="build a slide deck page from deck.json")
    commands = parser.add_subparsers(dest="command", required=True)

    init = commands.add_parser("init")
    init.add_argument("folder")
    init.add_argument("--lang", default="ar", choices=["ar", "en"])
    init.add_argument("--minutes", type=int, default=15)
    init.add_argument("--theme", default=DEFAULT_THEME)
    init.set_defaults(run=init_command)

    build = commands.add_parser("build")
    build.add_argument("spec")
    build.set_defaults(run=build_command)

    check = commands.add_parser("validate")
    check.add_argument("spec")
    check.set_defaults(run=validate_command)

    arguments = parser.parse_args()
    arguments.run(arguments)


if __name__ == "__main__":
    main()
