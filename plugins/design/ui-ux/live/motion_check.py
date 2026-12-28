import argparse
import sys
from pathlib import Path

from browser_page import browser, finding, open_page, page_script, save_report, scroll_through

HEAVY = {"width", "height", "top", "left", "right", "bottom", "marginTop", "marginLeft", "insetInlineStart", "padding"}
WATCH_SHIFT = """
window.shiftTotal = 0;
new PerformanceObserver(list => list.getEntries().forEach(one => { if (!one.hadRecentInput) window.shiftTotal += one.value; }))
  .observe({ type: 'layout-shift', buffered: true });
"""


def short(names):
    return ", ".join(names[:3])


def hidden_findings(page):
    before = page.evaluate(page_script("motion"))["hidden"]
    scroll_through(page)
    after = page.evaluate(page_script("motion"))["hidden"]
    if after:
        return [finding("R1.7 text never appears", "P0", short(after), f"{len(after)} texts are still invisible after scrolling the page")]
    if before:
        return [finding("R1.7 text waits for motion", "P1", short(before), f"{len(before)} texts are invisible until they are scrolled to")]
    return []


def running_findings(running):
    rows = []
    heavy = [one["name"] for one in running if HEAVY & set(one["moved"])]
    endless = [one["name"] for one in running if one["endless"]]
    if heavy:
        rows.append(finding("R3.9 heavy motion", "P1", short(heavy), "it moves size or position, use transform and opacity"))
    if len(endless) > 2:
        rows.append(finding("R2 endless motion", "P1", short(endless), f"{len(endless)} things never stop moving"))
    return rows


def style_findings(measured):
    rows = []
    everything = [one["name"] for one in measured["transitions"] if one["everything"]]
    slow = [one["name"] for one in measured["transitions"] if one["longest"] > 0.6]
    repeated = [f"{name} x{count}" for name, count in measured["entrances"].items() if count > 5]
    if everything:
        rows.append(finding("R2 transition all", "P1", short(everything), f"{len(everything)} elements animate every property"))
    if slow:
        rows.append(finding("R3.9 slow reply", "P2", short(slow), f"{len(slow)} transitions are longer than 0.6s"))
    if repeated:
        rows.append(finding("R2 same entrance everywhere", "P1", short(repeated), "one entrance is repeated on many elements"))
    return rows


def calm_findings(opened, options):
    page = open_page(opened, options.page, reduced_motion="reduce")
    moving = [one["name"] for one in page.evaluate(page_script("motion"))["running"] if one["duration"] > 100]
    page.context.close()
    return [finding("R3.8 ignores reduced motion", "P1", short(moving), f"{len(moving)} things still move for people who asked for less motion")] if moving else []


def shift_findings(page):
    total = page.evaluate("window.shiftTotal ?? 0")
    if total <= 0.1:
        return []
    return [finding("page jumps", "P0" if total > 0.25 else "P1", "page", f"layout shift {total:.2f}, the limit is 0.10")]


def save_frames(page, folder):
    height = page.evaluate("document.documentElement.scrollHeight")
    for number in range(6):
        page.evaluate(f"scrollTo({{ top: {int(max(0, height - 900) * number / 5)}, behavior: 'instant' }})")
        page.wait_for_timeout(180)
        page.screenshot(path=folder / f"motion-{number + 1}.jpg", type="jpeg", quality=70)


def main():
    parser = argparse.ArgumentParser(description="measure what moves, what waits for motion and what jumps")
    parser.add_argument("page")
    parser.add_argument("--out", type=Path, default=Path("ui-reports/page"))
    options = parser.parse_args()
    options.out.mkdir(parents=True, exist_ok=True)
    with browser() as opened:
        page = open_page(opened, options.page)
        page.evaluate(WATCH_SHIFT)
        measured = page.evaluate(page_script("motion"))
        rows = hidden_findings(page) + running_findings(measured["running"]) + style_findings(measured)
        rows += shift_findings(page) + calm_findings(opened, options)
        save_frames(page, options.out)
    counts = {"running": len(measured["running"]), "transitions": len(measured["transitions"])}
    sys.exit(save_report(options.out, "motion", options.page, rows, facts=counts))


if __name__ == "__main__":
    main()
