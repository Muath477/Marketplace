import argparse
import sys
from pathlib import Path

from browser_page import browser, finding, open_page, page_address, page_script, save_report, scroll_through, settle

WIDTHS = {320: 640, 390: 844, 768: 1024, 1440: 900}
AXE = Path(__file__).parent / "vendor" / "axe.min.js"
AXE_LEVELS = {"critical": "P0", "serious": "P1", "moderate": "P2", "minor": "P2"}
SYSTEM_FONTS = {"system-ui", "sans-serif", "serif", "monospace", "ui-sans-serif", "ui-serif", "-apple-system"}
MARK_LONGEST = """() => {
  const texts = pageTools.textElements().sort((first, second) => pageTools.ownText(second).length - pageTools.ownText(first).length);
  (texts[0] ?? document.body).dataset.longest = "";
}"""
AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]


def axe_findings(page, size):
    page.evaluate(AXE.read_text(encoding="utf-8"))
    results = page.evaluate("tags => axe.run(document, { runOnly: tags, resultTypes: ['violations'] })", AXE_TAGS)
    rows = []
    for rule in results["violations"]:
        if rule["id"] == "color-contrast":
            continue
        places = [" ".join(map(str, node["target"])) for node in rule["nodes"]]
        detail = f"{rule['help']} ({len(places)} places)"
        rows.append(finding(f"access {rule['id']}", AXE_LEVELS[rule["impact"] or "minor"], ", ".join(places[:3]), detail, size))
    return rows


def with_size(items, size):
    return [{**item, "size": size} for item in items]


def drawn_fonts(page):
    page.evaluate(MARK_LONGEST)
    session = page.context.new_cdp_session(page)
    session.send("DOM.enable")
    session.send("CSS.enable")
    root = session.send("DOM.getDocument")["root"]["nodeId"]
    node = session.send("DOM.querySelector", {"nodeId": root, "selector": "[data-longest]"})["nodeId"]
    fonts = session.send("CSS.getPlatformFontsForNode", {"nodeId": node})["fonts"]
    session.detach()
    return sorted(fonts, key=lambda font: -font["glyphCount"])


def font_findings(page, facts):
    failed = page.evaluate("[...document.fonts].filter(font => font.status === 'error').map(font => font.family)")
    drawn = [font["familyName"] for font in drawn_fonts(page)][:4]
    wanted = page.evaluate("getComputedStyle(document.querySelector('[data-longest]')).fontFamily.split(',')[0].replace(/[\"']/g, '').trim()")
    facts["wanted_font"], facts["drawn_fonts"] = wanted, drawn
    rows = [finding("font failed", "P1", name, "the font file did not load, so another font is shown") for name in set(failed)]
    if wanted not in SYSTEM_FONTS and drawn and not any(wanted.lower() in name.lower() for name in drawn):
        rows.append(finding("R4.3 font not shown", "P1", wanted, f"the page asks for it and shows {', '.join(drawn)}"))
    return rows


def one_size(opened, options, width, scheme, facts):
    page = open_page(opened, options.page, width, WIDTHS[width], color_scheme=scheme, reduced_motion="reduce")
    size = f"{width} {scheme}"
    scroll_through(page)
    rows = with_size(page.evaluate(page_script("layout")), size) if scheme == "light" else []
    look = page.evaluate(page_script("look"), options.surface)
    if scheme == "light":
        rows += with_size(look["found"] + page.evaluate(page_script("arabic")), size)
        facts[str(width)] = look["facts"]
    rows += with_size(page.evaluate(page_script("contrast")), size) if width in (390, 1440) else []
    if width == 1440 and scheme == "light":
        rows += font_findings(page, facts)
    page.screenshot(path=options.out / f"{scheme}-{width}.jpg", type="jpeg", quality=80, full_page=True)
    rows += axe_findings(page, size) if width in (390, 1440) else []
    page.context.close()
    return rows


def console_findings(opened, options):
    problems = []
    page = opened.new_page()
    page.on("pageerror", lambda error: problems.append(finding("script error", "P1", "page", str(error).splitlines()[0][:140])))
    page.on("requestfailed", lambda request: problems.append(finding("missing file", "P1", request.url[:120], "the request failed")))
    page.on("response", lambda reply: reply.status >= 400 and problems.append(finding("missing file", "P1", reply.url[:120], str(reply.status))))
    page.goto(page_address(options.page), wait_until="load")
    settle(page)
    page.close()
    return problems


def main():
    parser = argparse.ArgumentParser(description="open a page in a real browser and measure it at four widths, light and dark")
    parser.add_argument("page", help="an address or an html file")
    parser.add_argument("--out", type=Path, default=Path("ui-reports/page"))
    parser.add_argument("--surface", choices=["persuade", "operate", "read", "experience"], default="persuade")
    parser.add_argument("--light-only", action="store_true")
    options = parser.parse_args()
    options.out.mkdir(parents=True, exist_ok=True)
    facts, rows = {}, []
    with browser() as opened:
        rows += console_findings(opened, options)
        for scheme in ["light"] if options.light_only else ["light", "dark"]:
            for width in WIDTHS:
                rows += one_size(opened, options, width, scheme, facts)
    sys.exit(save_report(options.out, "live", options.page, rows, surface=options.surface, facts=facts))


if __name__ == "__main__":
    main()
