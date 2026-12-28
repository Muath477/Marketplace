from pathlib import Path

from playwright.sync_api import sync_playwright

SLIDE_WIDTH = 1280
SLIDE_HEIGHT = 720


def open_deck(playwright, html_path):
    if not Path(html_path).exists():
        raise SystemExit(f"{html_path} does not exist yet. Build it first: deck_build.py build deck.json")
    browser = playwright.chromium.launch()
    context = browser.new_context(device_scale_factor=1, viewport={"width": SLIDE_WIDTH, "height": SLIDE_HEIGHT})
    page = context.new_page()
    page.goto(Path(html_path).resolve().as_uri() + "?print")
    page.evaluate("document.fonts.ready")
    page.wait_for_load_state("load")
    page.evaluate("Promise.all(Array.from(document.images).map(image => image.decode().catch(() => null)))")
    return browser, page


def deck_info(page):
    return page.evaluate(
        """() => {
            const body = document.body;
            return {
                lang: document.documentElement.lang,
                direction: document.documentElement.dir,
                minutes: Number(body.dataset.minutes),
                slideCount: document.querySelectorAll('.slide').length
            };
        }"""
    )


def with_deck(html_path, work):
    with sync_playwright() as playwright:
        browser, page = open_deck(playwright, html_path)
        try:
            return work(page)
        finally:
            browser.close()
