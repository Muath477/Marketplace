#!/usr/bin/env python3
import argparse
import ast
import io
import json
import os
import re
import subprocess
import sys
import tokenize
from pathlib import Path

AI_NAMES = r"claude|anthropic|chatgpt|openai|copilot|gemini|codex|cursor ai|devin"
BOT_IDENTITY = re.compile(rf"{AI_NAMES}|\bbot\b|\[bot\]|github-actions|noreply@anthropic", re.I)
NAME_MENTION = re.compile(rf"\b({AI_NAMES})\b|\bAI[- ]generated\b", re.I)

ATTRIBUTION = [
    ("Co-Authored-By trailer", re.compile(r"^\s*co-authored-by\s*:", re.I | re.M)),
    ("Generated-with line", re.compile(r"generated\s+(with|by|using)\s+[\[(]?\s*(" + AI_NAMES + r")", re.I)),
    ("robot emoji", re.compile("\U0001F916")),
    ("AI session link", re.compile(r"claude\.ai/(code|chat)/\S+|chatgpt\.com/(share|c)/\S+|chat\.openai\.com/(share|c)/\S+", re.I)),
    ("AI sign-off", re.compile(r"^\s*(signed-off-by|reviewed-by|assisted-by|authored-by)\s*:.*(" + AI_NAMES + r")", re.I | re.M)),
    ("AI badge or credit", re.compile(r"(built|written|made|created|assisted)\s+(with|by)\s+(" + AI_NAMES + r")|shields\.io/badge/[^\s)]*(" + AI_NAMES + r")", re.I)),
]

GENERATED_LINE = re.compile(r"^\W*generated\s+(with|by|using)\b", re.I)
INSTRUCTION_FILES = re.compile(r"(^|/)(AGENTS\.md|CLAUDE\.md|\.cursorrules|\.windsurfrules|copilot-instructions\.md)$|(^|/)\.claude/", re.I)
IGNORE_ENTRIES = ["AGENTS.md", "CLAUDE.md", ".cursorrules", ".windsurfrules", ".github/copilot-instructions.md", ".claude/"]

ENV_OVERRIDES = ["GIT_AUTHOR_NAME", "GIT_AUTHOR_EMAIL", "GIT_COMMITTER_NAME", "GIT_COMMITTER_EMAIL"]
CONFIG_OVERRIDES = ["author.name", "author.email", "committer.name", "committer.email"]

COMMENT_STYLES = {
    ".py": [r"^\s*#(?!!)", r'^\s*("""|\'\'\')'],
    ".sh": [r"^\s*#(?!!)"],
    ".rb": [r"^\s*#(?!!)"],
    ".yml": [r"^\s*#"],
    ".yaml": [r"^\s*#"],
    ".toml": [r"^\s*#"],
    ".js": [r"^\s*//", r"^\s*/\*"],
    ".jsx": [r"^\s*//", r"^\s*/\*"],
    ".ts": [r"^\s*//", r"^\s*/\*"],
    ".tsx": [r"^\s*//", r"^\s*/\*"],
    ".java": [r"^\s*//", r"^\s*/\*"],
    ".kt": [r"^\s*//", r"^\s*/\*"],
    ".c": [r"^\s*//", r"^\s*/\*"],
    ".cpp": [r"^\s*//", r"^\s*/\*"],
    ".cs": [r"^\s*//", r"^\s*/\*"],
    ".go": [r"^\s*//", r"^\s*/\*"],
    ".rs": [r"^\s*//"],
    ".swift": [r"^\s*//", r"^\s*/\*"],
    ".php": [r"^\s*//", r"^\s*#", r"^\s*/\*"],
    ".dart": [r"^\s*//", r"^\s*/\*"],
    ".sql": [r"^\s*--"],
    ".css": [r"^\s*/\*"],
    ".scss": [r"^\s*//", r"^\s*/\*"],
    ".html": [r"^\s*<!--"],
}
PRAGMA = re.compile(r"eslint-|@ts-|noqa|type:\s*ignore|pragma|prettier-ignore|istanbul|fmt:|nolint|#region|#endregion|<<<<<<<|>>>>>>>|=======", re.I)
EMOJI = re.compile("[\U0001F300-\U0001F915\U0001F917-\U0001FAFF\u2600-\u27BF]")


class Report:
    def __init__(self):
        self.blockers = []
        self.warnings = []
        self.info = []

    def block(self, text):
        self.blockers.append(text)

    def warn(self, text):
        self.warnings.append(text)

    def note(self, text):
        self.info.append(text)

    def merge(self, other):
        self.blockers += other.blockers
        self.warnings += other.warnings
        self.info += other.info

    def print_and_exit(self):
        for line in self.info:
            print(f"[info] {line}")
        for line in self.blockers:
            print(f"[BLOCKER] {line}")
        for line in self.warnings:
            print(f"[warn] {line}")
        verdict = "FAIL" if self.blockers else "PASS"
        print(f"{verdict}: {len(self.blockers)} blockers, {len(self.warnings)} warnings")
        return 1 if self.blockers else 0


def run_git(*args, cwd=None, check=False):
    result = subprocess.run(["git", *args], cwd=cwd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if check and result.returncode != 0:
        raise SystemExit(result.stderr.strip() or "git failed")
    return result.stdout


def repo_root():
    out = subprocess.run(["git", "rev-parse", "--show-toplevel"], capture_output=True, text=True)
    if out.returncode != 0:
        raise SystemExit("not inside a git repository")
    return Path(out.stdout.strip())


def local_settings(root):
    git_dir = Path(run_git("rev-parse", "--git-dir", cwd=root).strip())
    path = git_dir if git_dir.is_absolute() else root / git_dir
    path = path / "ai_guard.json"
    if path.is_file():
        return json.loads(path.read_text(encoding="utf-8"))
    return {}


def check_identity(expect_name=None, expect_email=None):
    report = Report()
    name = run_git("config", "user.name").strip()
    email = run_git("config", "user.email").strip()
    if not name or not email:
        report.block("git user.name or user.email is empty; stop and ask for the real values instead of inventing them")
    report.note(f"configured identity: {name or '(empty)'} <{email or '(empty)'}>")
    if BOT_IDENTITY.search(name) or BOT_IDENTITY.search(email):
        report.block(f"the configured identity looks like an AI or bot ({name} <{email}>); commits must be authored by the user's own configured name and email")
    configured = {"GIT_AUTHOR_NAME": name, "GIT_COMMITTER_NAME": name, "GIT_AUTHOR_EMAIL": email, "GIT_COMMITTER_EMAIL": email}
    for variable in ENV_OVERRIDES:
        value = os.environ.get(variable)
        if value and value != configured[variable]:
            report.block(f"{variable} is set to '{value}', which differs from the configured identity; unset it so git uses the configured identity")
    for key in CONFIG_OVERRIDES:
        value = run_git("config", "--get", key).strip()
        if value:
            report.block(f"git config {key} is set to '{value}'; remove it so the author is the configured identity")
    if expect_name and name != expect_name:
        report.block(f"user.name is '{name}', expected '{expect_name}'")
    if expect_email and email != expect_email:
        report.block(f"user.email is '{email}', expected '{expect_email}'")
    return report


def scan_text(text, label, strict_names=False):
    report = Report()
    for kind, pattern in ATTRIBUTION:
        for match in pattern.finditer(text):
            line_number = text.count("\n", 0, match.start()) + 1
            report.block(f"{label} line {line_number}: {kind}")
    blocked_lines = {int(finding.split(" line ")[1].split(":")[0]) for finding in report.blockers if " line " in finding}
    for line_number, line in enumerate(text.splitlines(), start=1):
        if line_number in blocked_lines:
            continue
        if GENERATED_LINE.match(line) and not NAME_MENTION.search(line):
            report.warn(f"{label} line {line_number}: starts with 'Generated with'; check that it is not an AI credit")
        if NAME_MENTION.search(line):
            message = f"{label} line {line_number}: mentions an AI name; fine inside real product code or a real integration, remove it if it is a credit or an authorship mention"
            if strict_names:
                report.block(message)
            else:
                report.warn(message)
    return report


def check_message(text):
    report = Report()
    body = "\n".join(line for line in text.splitlines() if not line.startswith("#"))
    report.merge(scan_text(body, "message"))
    if EMOJI.search(body):
        report.block("message contains an emoji; commit messages carry none")
    lines = [line for line in body.splitlines()]
    subject = next((line for line in lines if line.strip()), "")
    if not subject:
        report.block("message is empty")
        return report
    if len(subject) > 72:
        report.warn(f"subject is {len(subject)} characters; keep it short, about 50 and at most 72")
    if subject.rstrip().endswith("."):
        report.warn("subject ends with a period")
    first_word = subject.split()[0].lower()
    if first_word.endswith("ed") or first_word.endswith("ing") or first_word in {"added", "fixes", "adds", "updates"}:
        report.warn(f"subject starts with '{first_word}'; use the imperative: Add, Fix, Update, Remove")
    if re.search(r"^\s*[-*\u2022]\s", body, re.M) and len(lines) > 4:
        report.warn("message has a bullet list; keep it to one line when possible")
    if len([line for line in lines if line.strip()]) > 6:
        report.warn("message is long; short human commit messages are one line when possible")
    return report


def staged_files():
    out = run_git("diff", "--cached", "--name-only", "--diff-filter=ACMR")
    return [line for line in out.splitlines() if line]


def added_lines(path):
    diff = run_git("diff", "--cached", "-U0", "--", path)
    lines = []
    current = 0
    for raw in diff.splitlines():
        if raw.startswith("@@"):
            match = re.search(r"\+(\d+)", raw)
            current = int(match.group(1)) if match else 0
        elif raw.startswith("+") and not raw.startswith("+++"):
            lines.append((current, raw[1:]))
            current += 1
    return lines


def python_comment_lines(source):
    found = set()
    try:
        for token in tokenize.generate_tokens(io.StringIO(source).readline):
            if token.type == tokenize.COMMENT and not (token.start[0] == 1 and token.string.startswith("#!")) and not PRAGMA.search(token.string):
                found.add(token.start[0])
        tree = ast.parse(source)
    except (SyntaxError, tokenize.TokenError, IndentationError):
        return None
    for node in ast.walk(tree):
        if isinstance(node, (ast.Module, ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            body = node.body
            if body and isinstance(body[0], ast.Expr) and isinstance(body[0].value, ast.Constant) and isinstance(body[0].value.value, str):
                found.update(range(body[0].lineno, body[0].end_lineno + 1))
    return found


def comment_findings(path, lines):
    if Path(path).suffix.lower() == ".py":
        source = run_git("show", f":{path}")
        exact = python_comment_lines(source)
        if exact is not None:
            return [number for number, _ in lines if number in exact]
    styles = COMMENT_STYLES.get(Path(path).suffix.lower())
    if not styles:
        return []
    found = []
    for number, line in lines:
        if PRAGMA.search(line):
            continue
        if line.lstrip().startswith("//") and "://" in line and not re.match(r"^\s*//", line):
            continue
        if any(re.match(style, line) for style in styles):
            found.append(number)
    return found


def without_ignore_entries(name, text):
    if Path(name).name != ".gitignore":
        return text
    kept = [line for line in text.splitlines() if line.strip().lstrip("/") not in IGNORE_ENTRIES]
    return "\n".join(kept)


def check_staged():
    report = Report()
    names = staged_files()
    if not names:
        report.note("nothing is staged")
        return report
    report.note(f"{len(names)} staged files")
    for name in names:
        if INSTRUCTION_FILES.search(name):
            report.block(f"{name} is an AI instruction file; unstage it and keep it in .gitignore")
    for name in names:
        lines = added_lines(name)
        text = without_ignore_entries(name, "\n".join(line for _, line in lines))
        if text:
            report.merge(scan_text(text, name))
        numbers = comment_findings(name, lines)
        if numbers:
            shown = ", ".join(str(n) for n in numbers[:8])
            more = "" if len(numbers) <= 8 else f" and {len(numbers) - 8} more"
            report.warn(f"{name}: added comment lines at {shown}{more}; the rule is no comments in code")
    return report


def tracked_text_files(root):
    out = run_git("ls-files", cwd=root)
    suffixes = {".md", ".txt", ".json", ".toml", ".yml", ".yaml", ".html", ".rst"}
    return [name for name in out.splitlines() if Path(name).suffix.lower() in suffixes or Path(name).name in {"LICENSE", "README"}]


def check_tree():
    report = Report()
    root = repo_root()
    tracked = run_git("ls-files", cwd=root).splitlines()
    for name in tracked:
        if INSTRUCTION_FILES.search(name):
            report.block(f"{name} is tracked; run git rm --cached on it and list it in .gitignore")
    for name in tracked_text_files(root):
        try:
            text = (root / name).read_text(encoding="utf-8")
        except (OSError, UnicodeDecodeError):
            continue
        report.merge(scan_text(without_ignore_entries(name, text), name))
    report.note(f"scanned {len(tracked)} tracked files")
    return report


def commit_range(argument):
    if argument:
        return argument
    upstream = subprocess.run(["git", "rev-parse", "--abbrev-ref", "@{u}"], capture_output=True, text=True)
    if upstream.returncode == 0:
        return "@{u}..HEAD"
    return "-20"


def check_log(argument, expect_email=None):
    report = Report()
    spec = commit_range(argument)
    args = ["log", "--format=%H%x1f%an%x1f%ae%x1f%cn%x1f%ce%x1f%B%x1e"]
    args.append(spec)
    out = run_git(*args)
    configured_email = run_git("config", "user.email").strip()
    expected = expect_email or configured_email
    count = 0
    for record in out.split("\x1e"):
        record = record.strip("\n")
        if not record:
            continue
        sha, an, ae, cn, ce, message = record.split("\x1f", 5)
        count += 1
        short = sha[:8]
        for role, name, email in (("author", an, ae), ("committer", cn, ce)):
            if BOT_IDENTITY.search(name) or BOT_IDENTITY.search(email):
                report.block(f"{short}: {role} is an AI or bot identity ({name} <{email}>)")
            elif expected and email != expected:
                report.warn(f"{short}: {role} email is {email}, not {expected}")
        for finding in scan_text(message, short).blockers:
            report.block(finding)
        for finding in scan_text(message, short).warnings:
            report.warn(finding)
    report.note(f"checked {count} commits in {spec}")
    return report


def check_ignore(apply):
    report = Report()
    root = repo_root()
    path = root / ".gitignore"
    existing = path.read_text(encoding="utf-8").splitlines() if path.is_file() else []
    normalized = {line.strip().lstrip("/") for line in existing}
    missing = [entry for entry in IGNORE_ENTRIES if entry not in normalized]
    for entry in missing:
        report.warn(f".gitignore does not list {entry}")
    tracked = [name for name in run_git("ls-files", cwd=root).splitlines() if INSTRUCTION_FILES.search(name)]
    for name in tracked:
        report.block(f"{name} is tracked; run git rm --cached {name}")
    if apply and missing:
        text = "\n".join(existing).rstrip("\n")
        text = (text + "\n" if text else "") + "\n".join(missing) + "\n"
        path.write_text(text, encoding="utf-8")
        report.note(f"added {len(missing)} entries to .gitignore")
    return report


def read_input(argument):
    if argument == "-":
        return sys.stdin.read()
    return Path(argument).read_text(encoding="utf-8")


def build_parser():
    parser = argparse.ArgumentParser(description="Check git identity, staged changes, messages and history against the no-AI-attribution rules.")
    parser.add_argument("--expect-name")
    parser.add_argument("--expect-email")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("identity", help="check the configured author and committer identity")
    sub.add_parser("staged", help="identity plus a scan of everything staged")
    message = sub.add_parser("message", help="check a commit message file, or - for standard input")
    message.add_argument("file")
    text = sub.add_parser("text", help="check a PR title, a PR description, a README or any text")
    text.add_argument("file")
    log = sub.add_parser("log", help="check commits in a range, default the unpushed ones or the last 20")
    log.add_argument("range", nargs="?")
    sub.add_parser("tree", help="scan every tracked file for attribution and instruction files")
    ignore = sub.add_parser("ignore", help="check .gitignore for AI instruction files")
    ignore.add_argument("--apply", action="store_true")
    return parser


def main():
    args = build_parser().parse_args()
    settings = {}
    if args.command != "text" and args.command != "message":
        try:
            settings = local_settings(repo_root())
        except SystemExit:
            settings = {}
    expect_name = args.expect_name or settings.get("name")
    expect_email = args.expect_email or settings.get("email")
    if args.command == "identity":
        report = check_identity(expect_name, expect_email)
    elif args.command == "staged":
        report = check_identity(expect_name, expect_email)
        report.merge(check_staged())
    elif args.command == "message":
        report = check_message(read_input(args.file))
    elif args.command == "text":
        report = scan_text(read_input(args.file), "text")
    elif args.command == "log":
        report = check_log(args.range, expect_email)
    elif args.command == "tree":
        report = check_tree()
    else:
        report = check_ignore(args.apply)
    return report.print_and_exit()


if __name__ == "__main__":
    sys.exit(main())
