import json
import re
import sys
from pathlib import Path

ARABIC = re.compile(r"[\u0600-\u06FF]")
LAYOUT_PROPS = r"(?<![\w-])(width|height|top|left|right|bottom|margin[\w-]*|padding[\w-]*)(?![\w-])"
LONG_TIME = r"(?<![\d.])(([7-9]\d\d|[1-9]\d{3,})ms|(0?\.[7-9]\d*|[1-9]\d*(\.\d+)?)s)\b"
MOVES = r"transition\s*:|animation\s*:|@keyframes|gsap\.|animate\("
CHECKS = [
    ("transition-all", r"transition\s*:\s*all\b", "Name the properties; `all` also animates layout."),
    ("layout-transition", rf"transition(-property)?\s*:[^;}}]*{LAYOUT_PROPS}", "Move with transform instead of layout properties."),
    ("scale-zero", r"scale\(\s*0\s*\)|scale\s*:\s*0\s*[;,}]", "Start from scale(0.95) with opacity 0."),
    ("split-chars", r"type\s*:\s*[\"'][^\"']*chars", "Arabic letters join; split Arabic by words or lines."),
    ("long-ui", rf"transition[^;}}]*{LONG_TIME}", "UI transitions stay under 300 ms; reveals under 600 ms."),
]


def file_issues(path, text):
    found = []
    for number, line in enumerate(text.splitlines(), 1):
        for name, pattern, fix in CHECKS:
            if re.search(pattern, line, re.I):
                found.append({"file": str(path), "line": number, "rule": name, "fix": fix})
    return found


def scroll_triggered_unguarded(text):
    return bool(re.search(r"(animation|timeline)-trigger", text)) and "@supports" not in text


def scan(folder):
    files = [p for p in Path(folder).rglob("*") if p.is_file() and p.suffix in {".css", ".html", ".js", ".mjs", ".jsx", ".tsx"}
             and "node_modules" not in p.parts]
    issues, moves, reduced, arabic = [], False, False, False
    for path in files:
        text = path.read_text(encoding="utf-8", errors="ignore")
        issues += file_issues(path, text)
        moves = moves or bool(re.search(MOVES, text))
        reduced = reduced or "prefers-reduced-motion" in text or "useReducedMotion" in text
        arabic = arabic or bool(ARABIC.search(text))
        if scroll_triggered_unguarded(text):
            issues.append({"file": str(path), "line": 0, "rule": "unguarded-trigger", "fix": "Wrap scroll-triggered animation in @supports."})
    if moves and not reduced:
        issues.append({"file": str(folder), "line": 0, "rule": "no-reduced-motion", "fix": "Add a prefers-reduced-motion version."})
    if not arabic:
        issues = [issue for issue in issues if issue["rule"] != "split-chars"]
    return {"files": len(files), "moves": moves, "issues": issues, "verdict": "pass" if not issues else "fix"}


if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "."
    if not Path(target).is_dir():
        sys.exit(f"Not a folder: {target}")
    report = scan(target)
    print(json.dumps(report, indent=2, ensure_ascii=False))
    sys.exit(0 if report["verdict"] == "pass" else 1)
