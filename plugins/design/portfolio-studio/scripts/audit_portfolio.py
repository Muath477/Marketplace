import argparse
import json
from pathlib import Path

from audit_checks import run_checks

PAGE_BUDGET_KB = 300


def folder_size_kb(site, extensions):
    return round(sum(path.stat().st_size for path in site.rglob("*") if path.suffix in extensions) / 1024, 1)


def audit_portfolio(html_path):
    page = Path(html_path)
    if not page.exists():
        return {"status": "FAIL", "score": 0, "issues": [f"File not found: {html_path}"]}
    html = page.read_text(encoding="utf-8")
    css = "".join(path.read_text(encoding="utf-8") for path in page.parent.glob("*.css"))
    checks, issues, score = run_checks(html, css)
    code_kb = folder_size_kb(page.parent, {".html", ".css", ".js"})
    if code_kb > PAGE_BUDGET_KB:
        issues.append(f"HTML, CSS and JS weigh {code_kb} KB; keep them under {PAGE_BUDGET_KB} KB")
    status = "PASS" if score >= 90 and checks["no_placeholders"] else "NEEDS_FIX"
    return {"status": status, "score": min(score, 100), "file": str(page.resolve()), "checks": checks,
            "code_kb": code_kb, "issues": issues}


def main():
    parser = argparse.ArgumentParser(description="Audit a built portfolio page")
    parser.add_argument("html_path")
    args = parser.parse_args()
    print(json.dumps(audit_portfolio(args.html_path), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
