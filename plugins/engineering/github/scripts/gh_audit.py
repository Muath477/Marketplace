import argparse
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

NAME_STYLE = re.compile(r"[a-z0-9]+(-[a-z0-9]+)*")

ADVICE = {
    "empty": "no commits yet: finish it, or hand it to him to remove",
    "no-description": "write a one-line description (github:repo-polish)",
    "no-topics": "add five to ten topics (github:repo-polish)",
    "no-license": "ask which license, then add the file (github:repo-polish)",
    "no-readme": "write a README (github:readme-writer)",
    "stale": "decide: keep, polish, or archive (github:repo-tidy)",
    "name-style": "the name is not lowercase with hyphens; rename only if it helps a visitor",
}


def run_gh(arguments):
    result = subprocess.run(["gh"] + arguments, capture_output=True, text=True)
    if result.returncode != 0:
        sys.exit("gh failed: " + result.stderr.strip())
    return result.stdout


def parse_pages(text):
    decoder = json.JSONDecoder()
    position = 0
    repos = []
    while position < len(text):
        page, position = decoder.raw_decode(text, position)
        repos += page
        while position < len(text) and text[position].isspace():
            position += 1
    return repos


def load_repos(arguments):
    if arguments.input:
        return json.loads(Path(arguments.input).read_text(encoding="utf-8"))
    path = f"users/{arguments.owner}/repos?per_page=100" if arguments.owner else "user/repos?affiliation=owner&per_page=100"
    return parse_pages(run_gh(["api", "--paginate", path]))


def days_since(timestamp):
    pushed = datetime.fromisoformat(timestamp.replace("Z", "+00:00"))
    return (datetime.now(timezone.utc) - pushed).days


def has_readme(repo, check_with_gh):
    if "hasReadme" in repo:
        return repo["hasReadme"]
    if not check_with_gh:
        return True
    result = subprocess.run(["gh", "api", f"repos/{repo['full_name']}/readme", "--silent"], capture_output=True)
    return result.returncode == 0


def find_flags(repo, stale_days, check_readme):
    if repo.get("archived"):
        return []
    flags = []
    empty = repo.get("size", 1) == 0
    if empty:
        flags.append("empty")
    if not repo.get("description"):
        flags.append("no-description")
    if not repo.get("private") and not repo.get("topics"):
        flags.append("no-topics")
    if not repo.get("private") and not repo.get("fork") and not repo.get("license"):
        flags.append("no-license")
    if not empty and not has_readme(repo, check_readme):
        flags.append("no-readme")
    if repo.get("pushed_at") and days_since(repo["pushed_at"]) > stale_days:
        flags.append("stale")
    if not NAME_STYLE.fullmatch(repo["name"]):
        flags.append("name-style")
    return flags


def describe_repo(repo, arguments):
    flags = find_flags(repo, arguments.days, arguments.readme)
    kind = "archived" if repo.get("archived") else "fork" if repo.get("fork") else "own"
    return {
        "repo": repo.get("full_name", repo["name"]),
        "url": repo.get("html_url", ""),
        "visibility": "private" if repo.get("private") else "public",
        "kind": kind,
        "pushed": (repo.get("pushed_at") or "")[:10],
        "stars": repo.get("stargazers_count", 0),
        "flags": flags,
    }


def write_markdown(rows, path):
    rows = sorted(rows, key=lambda row: len(row["flags"]), reverse=True)
    lines = ["# Repository audit", "", f"{len(rows)} repositories", "", "| Repository | Visibility | Kind | Last push | Flags |", "|---|---|---|---|---|"]
    for row in rows:
        lines.append(f"| {row['repo']} | {row['visibility']} | {row['kind']} | {row['pushed']} | {', '.join(row['flags']) or '-'} |")
    lines += ["", "## Flags", ""]
    for flag, advice in ADVICE.items():
        names = [row["repo"] for row in rows if flag in row["flags"]]
        if names:
            lines.append(f"- {flag} ({len(names)}): {advice}")
            lines.append(f"  - {', '.join(names)}")
    Path(path).write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description="audit the repositories of an account and flag what needs a decision")
    parser.add_argument("--owner", help="user or organization, default the signed-in user")
    parser.add_argument("--input", help="read repositories from a JSON file instead of calling gh")
    parser.add_argument("--out", default="/tmp/github-work/audit", help="folder for the report files")
    parser.add_argument("--prefix", default="audit", help="report file name without extension")
    parser.add_argument("--days", type=int, default=365, help="days without a push before a repository is stale")
    parser.add_argument("--readme", action="store_true", help="check each README with gh")
    arguments = parser.parse_args()

    rows = [describe_repo(repo, arguments) for repo in load_repos(arguments)]
    out = Path(arguments.out)
    out.mkdir(parents=True, exist_ok=True)
    (out / f"{arguments.prefix}.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    write_markdown(rows, out / f"{arguments.prefix}.md")
    flagged = sum(1 for row in rows if row["flags"])
    print(f"{len(rows)} repositories, {flagged} with flags, report in {out}")


if __name__ == "__main__":
    main()
