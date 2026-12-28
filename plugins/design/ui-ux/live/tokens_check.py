import argparse
import re
import sys
from pathlib import Path

from browser_page import browser, finding, page_script, save_report

GROUNDS = r"(bg|background|surface|surface-raised|card|popover)"
TEXTS = r"(fg|foreground|text|fg-muted|muted-foreground|text-muted|link|error|success|warning|info)"
PARTS = r"(accent|primary|border-strong|ring|focus|focus-ring)"
MODES = {"light": "", "dark": "document.documentElement.classList.add('dark'); document.documentElement.dataset.theme = 'dark';"}


def luminance(color):
    parts = [value / 255 for value in color]
    red, green, blue = [part / 12.92 if part <= 0.04045 else ((part + 0.055) / 1.055) ** 2.4 for part in parts]
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue


def contrast(first, second):
    dark, light = sorted([luminance(first), luminance(second)])
    return (light + 0.05) / (dark + 0.05)


def role(name):
    return re.sub(r"^--(color-|clr-|c-)?", "", name)


def pairs(colors):
    by_role = {role(name): name for name in colors}
    grounds = [one for one in by_role if re.fullmatch(GROUNDS, one)]
    wanted = [(text, ground, 4.5) for text in by_role if re.fullmatch(TEXTS, text) for ground in grounds]
    wanted += [(part, ground, 3.0) for part in by_role if re.fullmatch(PARTS, part) for ground in grounds]
    for text in by_role:
        base = re.sub(r"^(?:fg|text)-on-(.+)$|^(.+?)-(?:fg|foreground)$", lambda found: found[1] or found[2], text)
        if base != text and base in by_role and base != "muted":
            wanted.append((text, base, 4.5))
    return [(by_role[text], by_role[ground], limit) for text, ground, limit in wanted]


def read_colors(opened, css, scheme):
    page = opened.new_page(color_scheme=scheme)
    page.set_content("<!doctype html><html><body></body></html>")
    page.add_style_tag(content=re.sub(r"@theme[^{]*\{", ":root {", re.sub(r"@import[^;]+;", "", css)))
    page.evaluate(MODES[scheme] or "0")
    colors = page.evaluate(page_script("tokens"))
    page.close()
    return colors


def main():
    parser = argparse.ArgumentParser(description="measure the contrast of every token pair, light and dark, in any color format")
    parser.add_argument("tokens", type=Path, help="tokens.css")
    parser.add_argument("--out", type=Path, default=Path("ui-reports/tokens"))
    options = parser.parse_args()
    css, rows, measured = options.tokens.read_text(encoding="utf-8"), [], {}
    with browser() as opened:
        for scheme in MODES:
            colors = read_colors(opened, css, scheme)
            for text, ground, limit in pairs(colors):
                ratio = contrast(colors[text], colors[ground])
                measured[f"{scheme} {text} on {ground}"] = round(ratio, 2)
                if ratio < limit:
                    rows.append(finding("R3.8 token contrast", "P0", f"{text} on {ground}", f"{ratio:.2f}:1, wanted {limit}:1", scheme))
    if not measured:
        raise SystemExit("no pair was measured: name tokens by role, such as --color-bg, --color-fg, --color-accent")
    print(f"{len(measured)} pairs measured")
    sys.exit(save_report(options.out, "tokens", str(options.tokens), rows, pairs=measured))


if __name__ == "__main__":
    main()
