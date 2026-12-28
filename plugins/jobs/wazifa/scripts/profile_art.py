import argparse
import json
from html import escape
from pathlib import Path

from browser import save_image
from theme import read_theme

FONT = "Inter, 'Segoe UI', Arial, sans-serif"
SHAPES = {
    "linkedin": {"width": 1584, "height": 396, "left": 560, "size": 62},
    "github": {"width": 1200, "height": 300, "left": 64, "size": 52},
}


def fit_size(text, width, largest):
    return min(largest, int(width / (max(len(text), 1) * 0.56)))


def text_tag(text, x, y, size, color, weight):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{color}">{escape(text)}</text>'


def cover_words(cv):
    cover = cv.get("cover", {})
    first_items = [group["items"][0] for group in cv.get("skills", [])]
    return {
        "headline": cover.get("headline", cv["title"].split("|")[0].strip()),
        "line": cover.get("line", ""),
        "words": cover.get("words", first_items)[:5],
    }


def cover_svg(cv, theme, kind):
    shape, words = SHAPES[kind], cover_words(cv)
    width, height, right_to_left = shape["width"], shape["height"], cv.get("lang") == "ar"
    room = width - shape["left"] - 64
    side = width - 64 if right_to_left else shape["left"]
    rule = side - 96 if right_to_left else side
    middle = height // 2
    size = fit_size(words["headline"], room, shape["size"])
    small = fit_size(words["line"], room, 28)
    parts = [
        f'<rect width="{width}" height="{height}" fill="{theme["accent"]}"/>',
        text_tag(words["headline"], side, middle - 40, size, "#ffffff", 800),
        f'<rect x="{rule}" y="{middle - 12}" width="96" height="5" fill="#ffffff"/>',
        text_tag(words["line"], side, middle + 40, small, "#ffffff", 500),
        text_tag("  ·  ".join(words["words"]), side, middle + 90, 24, theme["surface"], 400),
    ]
    direction = "rtl" if right_to_left else "ltr"
    size_text = f'width="{width}" height="{height}" viewBox="0 0 {width} {height}"'
    return f'<svg xmlns="http://www.w3.org/2000/svg" {size_text} font-family="{FONT}" direction="{direction}">{"".join(parts)}</svg>'


def main():
    parser = argparse.ArgumentParser(description="make the LinkedIn banner and the GitHub header in one theme")
    parser.add_argument("cv_file")
    parser.add_argument("--theme", default="wazifa/theme.json")
    parser.add_argument("--out", default="wazifa/profiles")
    arguments = parser.parse_args()
    cv = json.loads(Path(arguments.cv_file).read_text(encoding="utf-8"))
    theme = read_theme(arguments.theme)
    folder = Path(arguments.out)
    folder.mkdir(parents=True, exist_ok=True)
    (folder / "github-header.svg").write_text(cover_svg(cv, theme, "github"), encoding="utf-8")
    page = f"<meta charset='utf-8'><style>body{{margin:0}}svg{{display:block}}</style>{cover_svg(cv, theme, 'linkedin')}"
    banner = SHAPES["linkedin"]
    save_image(page, folder / "linkedin-banner.png", banner["width"], banner["height"])
    print(f"wrote {folder}/github-header.svg and {folder}/linkedin-banner.png")


if __name__ == "__main__":
    main()
