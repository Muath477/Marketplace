import argparse
import re
import sys
from pathlib import Path

from browser_page import browser, finding, open_page, page_script, save_report

CASES = {
    "long": "text twice as long",
    "unbroken": "one long word with no spaces, such as an email",
    "zoom": "text at 200 percent",
}
SIZES = {390: 844, 1440: 900}
WATCHED = {"wide-page", "cut-at-edge", "clipped-text", "controls-overlap", "text-overlap"}


def rules_now(page):
    return [item for item in page.evaluate(page_script("layout")) if item["rule"] in WATCHED]


def amounts(items):
    totals = dict.fromkeys(WATCHED, 0)
    for item in items:
        number = re.match(r"\d+", item["detail"])
        totals[item["rule"]] += int(number[0]) if number else 1
    totals["wide-page"] //= 20
    return totals


def one_case(opened, options, case, width):
    page = open_page(opened, options.page, width, SIZES[width], reduced_motion="reduce")
    before = amounts(rules_now(page))
    page.evaluate(page_script("stress"), case)
    page.wait_for_timeout(300)
    after = rules_now(page)
    page.screenshot(path=options.out / f"stress-{case}-{width}.jpg", type="jpeg", quality=70, full_page=True)
    page.context.close()
    grown = [item for item in after if amounts(after)[item["rule"]] > before[item["rule"]]]
    return [finding(f"{case}: {item['rule']}", "P1", item["where"][:120], f"with {CASES[case]}: {item['detail']}", width) for item in grown[:6]]


def main():
    parser = argparse.ArgumentParser(description="push long and unbroken text and 200 percent text through a page")
    parser.add_argument("page")
    parser.add_argument("--out", type=Path, default=Path("ui-reports/page"))
    options = parser.parse_args()
    options.out.mkdir(parents=True, exist_ok=True)
    with browser() as opened:
        rows = [row for case in CASES for width in SIZES for row in one_case(opened, options, case, width)]
    sys.exit(save_report(options.out, "stress", options.page, rows))


if __name__ == "__main__":
    main()
