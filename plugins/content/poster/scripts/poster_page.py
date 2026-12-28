import math
from pathlib import Path

from playwright.sync_api import sync_playwright


def open_poster(playwright, html_path, scale=1.0):
    if not Path(html_path).exists():
        raise SystemExit(f"{html_path} does not exist yet. Build it first: poster_build.py build poster.json")
    browser = playwright.chromium.launch()
    context = browser.new_context(device_scale_factor=scale, viewport={"width": 1200, "height": 900})
    page = context.new_page()
    page.goto(Path(html_path).resolve().as_uri())
    fit_viewport_to_poster(page)
    page.evaluate("document.fonts.ready")
    page.wait_for_load_state("load")
    page.evaluate("Promise.all(Array.from(document.images).map(image => image.decode().catch(() => null)))")
    return browser, page


def fit_viewport_to_poster(page):
    width, height = page.evaluate(
        "() => { const box = document.querySelector('.poster').getBoundingClientRect(); return [box.width, box.height]; }"
    )
    page.set_viewport_size({"width": math.ceil(width), "height": math.ceil(height)})


def poster_box(page):
    return page.evaluate(
        """() => {
            const poster = document.querySelector('.poster');
            const box = poster.getBoundingClientRect();
            return {
                width: box.width,
                height: box.height,
                trimWidthMm: Number(poster.dataset.trimW),
                trimHeightMm: Number(poster.dataset.trimH),
                bleedMm: Number(poster.dataset.bleed),
                safeMm: Number(poster.dataset.safe),
                distanceM: Number(poster.dataset.distance),
                medium: poster.dataset.medium,
                lang: document.documentElement.lang
            };
        }"""
    )


def with_page(html_path, work, scale=1.0):
    with sync_playwright() as playwright:
        browser, page = open_poster(playwright, html_path, scale)
        try:
            return work(page)
        finally:
            browser.close()
