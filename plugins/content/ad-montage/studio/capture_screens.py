import argparse
import json
from io import BytesIO
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

TILE = 1500
LONGEST = 12000
FIND_PARTS = """
(selector) => Array.from(document.querySelectorAll(selector)).map(node => {
  const box = node.getBoundingClientRect();
  return {tag: node.tagName.toLowerCase(), text: node.innerText.trim().slice(0, 60),
          box: [box.x + scrollX, box.y + scrollY, box.width, box.height]};
}).filter(part => part.box[2] > 8 && part.box[3] > 8)
"""
SCROLL_THROUGH = """
async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 600) {
    scrollTo(0, y); await new Promise(done => setTimeout(done, 120));
  }
  scrollTo(0, 0); await new Promise(done => setTimeout(done, 300));
}
"""


def page_picture(page, width, height, scale):
    whole = Image.new("RGB", (width * scale, height * scale))
    for top in range(0, height, TILE):
        clip = {"x": 0, "y": top, "width": width, "height": min(TILE, height - top)}
        tile = Image.open(BytesIO(page.screenshot(clip=clip, full_page=True)))
        whole.paste(tile, (0, top * scale))
    return whole


def element_map(page, selector, scale):
    parts = page.evaluate(FIND_PARTS, selector)
    for part in parts:
        part["box"] = [round(value * scale) for value in part["box"]]
    return parts


def capture(browser, url, out, args):
    page = browser.new_page(viewport={"width": args.width, "height": args.height}, device_scale_factor=args.scale, locale=args.locale)
    page.goto(url, wait_until="networkidle")
    page.evaluate(SCROLL_THROUGH)
    page.evaluate("document.fonts.ready")
    height = min(page.evaluate("document.documentElement.scrollHeight"), LONGEST)
    page_picture(page, args.width, height, args.scale).save(out)
    parts = element_map(page, args.select, args.scale)
    record = {"url": url, "scale": args.scale, "parts": parts}
    out.with_suffix(".json").write_text(json.dumps(record, ensure_ascii=False, indent=1), encoding="utf-8")
    page.close()
    print(f"wrote {out}, {len(parts)} parts located")


def main():
    parser = argparse.ArgumentParser(description="photograph public pages at double resolution and locate every element")
    parser.add_argument("pages", nargs="+", help="name=url")
    parser.add_argument("--out", type=Path, default=Path("screens"))
    parser.add_argument("--width", type=int, default=540)
    parser.add_argument("--height", type=int, default=960)
    parser.add_argument("--scale", type=int, default=2)
    parser.add_argument("--locale", default="ar-SA")
    parser.add_argument("--select", default="a,button,input,h1,h2,h3,li,article,img,svg,[role=button]")
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        for item in args.pages:
            name, url = item.split("=", 1)
            capture(browser, url, args.out / f"{name}.png", args)
        browser.close()


if __name__ == "__main__":
    main()
