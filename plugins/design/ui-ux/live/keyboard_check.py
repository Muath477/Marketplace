import argparse
import sys
from pathlib import Path

from browser_page import browser, finding, open_page, page_script, save_report

MOST_STEPS = 80
MOST_BUTTONS = 15


def walk(page):
    steps = []
    for _ in range(MOST_STEPS):
        page.keyboard.press("Tab")
        page.wait_for_timeout(60)
        step = page.evaluate("focusTools.readFocus()")
        if step is None or (steps and step["known"] == steps[0]["known"] and step["known"] >= 0 and len(steps) > 1):
            break
        steps.append(step)
        if [one["name"] for one in steps[-3:]] == [step["name"]] * 3 and len({one["known"] for one in steps[-3:]}) == 1:
            break
    return steps


def walk_findings(steps, count):
    rows = []
    for step in steps:
        if not step["seen"]:
            rows.append(finding("R1.3 focus not visible", "P0", step["name"], "nothing changes when the keyboard reaches it"))
        if step["covered"]:
            rows.append(finding("R3.8 focus covered", "P1", step["name"], f"hidden behind {step['cover']}"))
    last = [step["known"] for step in steps[-3:]]
    if len(last) == 3 and len(set(last)) == 1 and count > 1:
        rows.append(finding("keyboard trap", "P0", steps[-1]["name"], "Tab does not leave this control"))
    return rows


def press_findings(page):
    rows, quiet = [], []
    buttons = page.locator("button:visible:not([disabled]), a[href]:visible, div[role=button]:visible")
    total = min(buttons.count(), MOST_BUTTONS)
    for index in range(total):
        button = buttons.nth(index)
        try:
            before = button.evaluate("element => focusTools.look(element)")
            button.hover(timeout=1500)
            page.wait_for_timeout(260)
            if button.evaluate("element => focusTools.look(element)") == before:
                quiet.append(button.evaluate("element => pageTools.nameOf(element)"))
        except Exception:
            continue
    if quiet:
        rows.append(finding("R3.4 no hover state", "P1", ", ".join(quiet[:3]), f"{len(quiet)} of {total} controls look the same under the pointer"))
    return rows


def main():
    parser = argparse.ArgumentParser(description="walk a page with the keyboard and the pointer")
    parser.add_argument("page")
    parser.add_argument("--out", type=Path, default=Path("ui-reports/page"))
    options = parser.parse_args()
    with browser() as opened:
        page = open_page(opened, options.page)
        start = page.evaluate(page_script("focus"))
        steps = walk(page)
        rows = walk_findings(steps, start["count"])
        rows += [finding("mouse only", "P1", name, "looks pressable but the keyboard cannot reach it") for name in start["mouseOnly"]]
        rows += press_findings(page)
    if start["count"] and not steps:
        rows.append(finding("keyboard cannot enter", "P0", "page", "Tab reaches nothing"))
    sys.exit(save_report(options.out, "keyboard", options.page, rows, controls=start["count"], reached=len(steps)))


if __name__ == "__main__":
    main()
