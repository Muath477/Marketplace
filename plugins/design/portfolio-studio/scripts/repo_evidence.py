import argparse
import json
import re
from pathlib import Path

SKIP = {"node_modules", ".git", "dist", "build", ".next", "__pycache__", ".venv", "venv"}
TEST_LINE = re.compile(r"^\s*((async\s+)?def test_\w+|(it|test)\(['\"`])", re.MULTILINE)
MEDIA = {".gif", ".mp4", ".webm", ".png", ".jpg", ".jpeg", ".webp"}


def walk(root):
    for path in root.rglob("*"):
        if path.is_file() and not SKIP.intersection(path.parts):
            yield path


def count_tests(files):
    total = 0
    for path in files:
        if path.suffix in {".py", ".ts", ".tsx", ".js", ".mjs"} and "test" in path.name.lower():
            total += len(TEST_LINE.findall(path.read_text(encoding="utf-8", errors="ignore")))
    return total


def doc_files(root, words):
    return sorted(str(path.relative_to(root)) for path in walk(root)
                  if path.suffix == ".md" and any(word in str(path.relative_to(root)).lower() for word in words))


def media_files(root):
    found = [path for path in walk(root) if path.suffix.lower() in MEDIA and "docs" in path.parts]
    return sorted(str(path.relative_to(root)) for path in found)


def repo_evidence(repo_dir):
    root = Path(repo_dir)
    files = list(walk(root))
    decisions = [path for path in files if "adr" in path.parts and path.suffix == ".md" and path.name[:3].isdigit()]
    return {
        "repo": str(root.resolve()),
        "decision_records": len(decisions),
        "test_functions": count_tests(files),
        "architecture_docs": doc_files(root, ("architecture", "design", "adr/readme")),
        "media": media_files(root),
        "note": "Counts are a starting point. Quote a number on the site only after he confirms it, and add it to facts.md with its source.",
    }


def main():
    parser = argparse.ArgumentParser(description="Find proof in a repo: decision records, tests, architecture docs and demo media")
    parser.add_argument("repo_dir")
    print(json.dumps(repo_evidence(parser.parse_args().repo_dir), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
