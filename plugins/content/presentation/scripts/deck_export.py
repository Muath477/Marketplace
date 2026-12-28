import argparse
import json
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

from deck_page import SLIDE_HEIGHT, SLIDE_WIDTH, open_deck

PRINT_STYLE = f"@page {{ size: {SLIDE_WIDTH}px {SLIDE_HEIGHT}px; margin: 0 }} html, body {{ margin: 0 }}"


def export_folder(html_path):
    folder = Path(html_path).resolve().parent / "export"
    folder.mkdir(exist_ok=True)
    return folder


def slide_count(page):
    return page.evaluate("document.querySelectorAll('.slide').length")


def export_pdf(html_path):
    target = export_folder(html_path) / "deck.pdf"
    with sync_playwright() as playwright:
        browser, page = open_deck(playwright, html_path)
        page.add_style_tag(content=PRINT_STYLE)
        page.emulate_media(media="print")
        page.pdf(path=str(target), width=f"{SLIDE_WIDTH}px", height=f"{SLIDE_HEIGHT}px", print_background=True, prefer_css_page_size=True)
        browser.close()
    return target


def export_png(html_path, scale=2):
    folder = export_folder(html_path) / "slides"
    folder.mkdir(exist_ok=True)
    for old in folder.glob("slide-*.png"):
        old.unlink()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        context = browser.new_context(device_scale_factor=scale, viewport={"width": SLIDE_WIDTH, "height": SLIDE_HEIGHT})
        page = context.new_page()
        page.goto(Path(html_path).resolve().as_uri() + "?print")
        page.evaluate("document.fonts.ready")
        page.evaluate("Promise.all(Array.from(document.images).map(image => image.decode().catch(() => null)))")
        for index in range(slide_count(page)):
            slide = page.locator(".slide").nth(index)
            slide.scroll_into_view_if_needed()
            slide.screenshot(path=str(folder / f"slide-{index + 1:02d}.png"))
        browser.close()
    return sorted(folder.glob("slide-*.png"))


def export_contact_sheet(html_path, columns=4):
    shots = export_png(html_path, scale=1)
    thumb_width = 480
    thumb_height = round(thumb_width * SLIDE_HEIGHT / SLIDE_WIDTH)
    gap = 16
    rows = -(-len(shots) // columns)
    sheet = Image.new("RGB", (columns * thumb_width + (columns + 1) * gap, rows * thumb_height + (rows + 1) * gap), (24, 24, 27))
    for position, shot in enumerate(shots):
        column, row = position % columns, position // columns
        thumb = Image.open(shot).convert("RGB").resize((thumb_width, thumb_height), Image.LANCZOS)
        sheet.paste(thumb, (gap + column * (thumb_width + gap), gap + row * (thumb_height + gap)))
    target = export_folder(html_path) / "contact-sheet.png"
    sheet.save(target)
    return target


def export_notes(html_path, deck_json):
    deck = json.loads(Path(deck_json).read_text(encoding="utf-8"))
    lines = [f"# {deck['title']}", ""]
    for number, slide in enumerate(deck["slides"], start=1):
        heading = slide.get("title") or slide.get("quote") or slide.get("layout")
        lines += [f"## {number}. {heading}", "", slide.get("notes", "").strip() or "(no notes)", ""]
    target = export_folder(html_path) / "speaker-notes.md"
    target.write_text("\n".join(lines), encoding="utf-8")
    return target


def embedded_fonts(reader):
    names, loose = set(), set()
    for page in reader.pages:
        fonts = (page.get("/Resources") or {}).get("/Font") or {}
        for reference in fonts.values():
            font = reference.get_object()
            name = str(font.get("/BaseFont", "")).lstrip("/")
            descendants = font.get("/DescendantFonts")
            descriptor = (descendants[0].get_object() if descendants else font).get("/FontDescriptor")
            embedded = descriptor is not None and any(key in descriptor.get_object() for key in ("/FontFile", "/FontFile2", "/FontFile3"))
            (names if embedded else loose).add(name)
    return sorted(names), sorted(loose)


def verify_pdf(html_path):
    from pypdf import PdfReader

    reader = PdfReader(export_folder(html_path) / "deck.pdf")
    with sync_playwright() as playwright:
        browser, page = open_deck(playwright, html_path)
        count = slide_count(page)
        browser.close()
    problems = []
    if len(reader.pages) != count:
        problems.append(f"pdf has {len(reader.pages)} pages but the deck has {count} slides")
    for number, page in enumerate(reader.pages, start=1):
        width, height = float(page.mediabox.width), float(page.mediabox.height)
        if abs(width / height - SLIDE_WIDTH / SLIDE_HEIGHT) > 0.01:
            problems.append(f"page {number} is {width:.0f}x{height:.0f} pt, not 16:9")
    embedded, loose = embedded_fonts(reader)
    if loose:
        problems.append(f"fonts not embedded: {', '.join(loose)}")
    print(f"pdf pages: {len(reader.pages)}, embedded fonts: {', '.join(embedded) or 'none'}")
    for problem in problems:
        print(f"BLOCKER {problem}")
    if not problems:
        print("PASS: pdf matches the deck")
    return 1 if problems else 0


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=["pdf", "png", "sheet", "notes", "verify", "all"])
    parser.add_argument("deck_html")
    args = parser.parse_args()
    html_path = Path(args.deck_html)
    deck_json = html_path.parent / "deck.json"
    status = 0
    if args.command in ("pdf", "all"):
        print(export_pdf(html_path))
    if args.command in ("png", "all"):
        print(len(export_png(html_path)), "slide images in", export_folder(html_path) / "slides")
    if args.command in ("sheet", "all"):
        print(export_contact_sheet(html_path))
    if args.command in ("notes", "all"):
        print(export_notes(html_path, deck_json))
    if args.command in ("verify", "all"):
        status = verify_pdf(html_path)
    sys.exit(status)


if __name__ == "__main__":
    main()
