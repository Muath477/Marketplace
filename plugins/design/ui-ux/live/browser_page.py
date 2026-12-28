import json
from contextlib import contextmanager
from pathlib import Path

from playwright.sync_api import Error, sync_playwright

PAGE_FOLDER = Path(__file__).parent / "page"
LEVELS = ["P0", "P1", "P2"]


def page_script(name):
    return (PAGE_FOLDER / f"{name}.js").read_text(encoding="utf-8")


def page_address(target):
    if "://" in target:
        return target
    path = Path(target).resolve()
    if not path.exists():
        raise SystemExit(f"{target} is neither an address nor a file")
    return path.as_uri()


def start_browser(playwright):
    try:
        return playwright.chromium.launch()
    except Error:
        return playwright.chromium.launch(channel="chrome")


@contextmanager
def browser():
    with sync_playwright() as playwright:
        opened = start_browser(playwright)
        try:
            yield opened
        finally:
            opened.close()


def open_page(opened, target, width=1440, height=900, **settings):
    context = opened.new_context(viewport={"width": width, "height": height}, bypass_csp=True, **settings)
    page = context.new_page()
    try:
        page.goto(page_address(target), wait_until="load", timeout=45000)
    except Error as problem:
        raise SystemExit(f"the page did not open: {problem.message.splitlines()[0]}")
    settle(page)
    return page


def settle(page):
    try:
        page.wait_for_load_state("networkidle", timeout=5000)
    except Error:
        pass
    if page.context.pages and page.evaluate("typeof document.fonts") == "object":
        page.evaluate("Promise.race([document.fonts.ready.then(() => 1), new Promise(done => setTimeout(done, 3000))])")
    page.wait_for_timeout(600)
    page.evaluate(page_script("tools"))


def scroll_through(page):
    height = page.evaluate("document.documentElement.scrollHeight")
    for top in range(0, min(height, 20000), 600):
        page.evaluate(f"scrollTo({{ top: {top}, behavior: 'instant' }})")
        page.wait_for_timeout(120)
    page.evaluate("scrollTo({ top: 0, behavior: 'instant' })")
    page.wait_for_timeout(500)


def finding(rule, level, where, detail, size=""):
    return {"rule": rule, "level": level, "where": where, "detail": detail, "size": str(size)}


def merge(findings):
    merged = {}
    for item in findings:
        kept = merged.setdefault((item["rule"], item["where"]), {**item, "sizes": []})
        if item.get("size") and item["size"] not in kept["sizes"]:
            kept["sizes"].append(item["size"])
        kept.pop("size", None)
    return sorted(merged.values(), key=lambda item: LEVELS.index(item["level"]))


def save_report(folder, name, target, findings, **more):
    folder.mkdir(parents=True, exist_ok=True)
    findings = merge(findings)
    counts = {level: sum(item["level"] == level for item in findings) for level in LEVELS}
    report = {"check": name, "page": target, "counts": counts, "findings": findings, **more}
    (folder / f"{name}.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for item in findings:
        sizes = f" [{', '.join(item['sizes'])}]" if item["sizes"] else ""
        print(f"{item['level']} {item['rule']}{sizes}: {item['where']} | {item['detail']}")
    print(f"{name}: P0={counts['P0']} P1={counts['P1']} P2={counts['P2']}  report: {folder / name}.json")
    return 1 if counts["P0"] else 0
