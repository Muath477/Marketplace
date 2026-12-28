import argparse
import json
import sys
from pathlib import Path

NEEDED = {"lint": "code signs", "live": "real browser", "keyboard": "keyboard and pointer", "stress": "hard text", "motion": "motion"}
ADVICE = {"auditors": "auditors"}
SKIPPED = {"node_modules", ".git", ".next", "dist", "build", "ui-reports"}
UI_FILES = {".html", ".css", ".scss", ".jsx", ".tsx", ".vue", ".svelte", ".astro", ".js", ".ts"}


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def last_edit(source):
    files = [path for path in source.rglob("*") if path.suffix in UI_FILES and not SKIPPED & set(path.parts)]
    return max((path.stat().st_mtime for path in files), default=0)


def is_kept(item, kept):
    return any(one["rule"] == item["rule"] and one["where"] in item["where"] and one.get("why", "").strip() for one in kept)


def judge(name, folder, kept, edited):
    path = folder / f"{name}.json"
    if not path.exists():
        return {"check": name, "state": "missing", "open": []}
    if path.stat().st_mtime < edited:
        return {"check": name, "state": "old", "open": []}
    findings = read(path)["findings"]
    blocking = [item for item in findings if item["level"] == "P0"]
    open_items = [item for item in findings if item["level"] == "P1" and not is_kept(item, kept)]
    return {"check": name, "state": "pass" if not blocking + open_items else "fix", "open": blocking + open_items}


def show(row, title):
    notes = {"missing": "was not run", "old": "was run before the last edit", "pass": "nothing open"}
    detail = notes.get(row["state"]) or f"{len(row['open'])} open, first: {row['open'][0]['rule']} at {row['open'][0]['where'][:80]}"
    print(f"{row['state']:8}{title:24}{detail}")


def main():
    parser = argparse.ArgumentParser(description="read the reports of one page and say ship or fix")
    parser.add_argument("folder", type=Path, help="ui-reports/<page>")
    parser.add_argument("--source", type=Path, help="the code folder, to catch reports older than the last edit")
    options = parser.parse_args()
    kept = read(options.folder / "kept.json") if (options.folder / "kept.json").exists() else []
    edited = last_edit(options.source) if options.source else 0
    titles = {**NEEDED, **ADVICE}
    rows = [judge(name, options.folder, kept, edited) for name in titles]
    for row in rows:
        show(row, titles[row["check"]])
    ready = all(row["state"] == "pass" for row in rows)
    print("verdict: ship" if ready else "verdict: fix")
    result = {"verdict": "ship" if ready else "fix", "rows": rows, "kept": kept}
    (options.folder / "verdict.json").write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    sys.exit(0 if ready else 1)


if __name__ == "__main__":
    main()
