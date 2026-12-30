import argparse
import json
import sys
from pathlib import Path

from gate_files import collect_files, language_of
from gate_dependencies import manifest_findings
from gate_general import general_findings
from gate_javascript import javascript_findings
from gate_limits import (
    FILE_BLOCK,
    FILE_WARN,
    FUNCTION_BLOCK,
    FUNCTION_WARN,
    NESTING_BLOCK,
    PARAMETERS_BLOCK,
)
from gate_other import json_findings, markup_findings, shell_findings, style_findings
from gate_packet import packet_text
from gate_python import python_findings
from gate_report import blockers, finding, print_report
from gate_scope import load_scope, scope_findings

SCOPE_TEMPLATE = {
    "task": "one or two sentences: what Muath asked for, in his words",
    "allowed_files": {"src/pages/example.py": "the page the task asked for"},
    "allowed_dependencies": {},
    "max_code_lines": 150,
    "not_doing": ["anything the task did not ask for"],
}


def check_one_file(path, language):
    text = path.read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()
    found = general_findings(path, lines)
    if language == "python":
        return found + python_findings(path, text)
    if language == "javascript":
        return found + javascript_findings(path, text)
    if language == "shell":
        return found + shell_findings(path, lines)
    if language == "style":
        return found + style_findings(path, text)
    if language == "markup":
        return found + markup_findings(path, text)
    return found + json_findings(path, text)


def scope_result(files, code_files, languages, scope_path):
    if not scope_path:
        message = "no scope card given; run 'scope-template' and fill it before writing code"
        return [finding("warn", "scope", "-", message)]
    scope = load_scope(scope_path)
    root = Path(scope_path).resolve().parent
    return scope_findings(code_files, scope, root, languages) + manifest_findings(files, scope)


def run_checks(paths, scope_path):
    files = collect_files(paths)
    languages = {path: language_of(path) for path in files}
    code_files = [path for path in files if languages[path]]
    found = []
    for path in code_files:
        found += check_one_file(path, languages[path])
    return code_files, found + scope_result(files, code_files, languages, scope_path)


def check_command(arguments):
    code_files, found = run_checks(arguments.paths, arguments.scope)
    print_report(found, arguments.json)
    sys.exit(1 if blockers(found) else 0)


def packet_command(arguments):
    code_files, found = run_checks(arguments.paths, arguments.scope)
    scope = load_scope(arguments.scope)
    root = Path(arguments.scope).resolve().parent
    Path(arguments.out).write_text(packet_text(code_files, scope, root, found), encoding="utf-8")
    print(f"wrote {arguments.out}")


def template_command(arguments):
    target = Path(arguments.out)
    if target.exists():
        sys.exit(f"{target} already exists")
    target.write_text(json.dumps(SCOPE_TEMPLATE, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {target}")


def limits_command(arguments):
    print(f"function: warn over {FUNCTION_WARN} lines, blocker over {FUNCTION_BLOCK}")
    print(f"file: warn over {FILE_WARN} code lines, blocker over {FILE_BLOCK}")
    print(f"nesting: blocker over {NESTING_BLOCK}; parameters: blocker over {PARAMETERS_BLOCK}")
    print("comments, unused imports, files or dependencies outside the scope card: blockers")


def main():
    parser = argparse.ArgumentParser(description="check code length, syntax, style and scope")
    commands = parser.add_subparsers(dest="command", required=True)
    check = commands.add_parser("check")
    check.add_argument("paths", nargs="+")
    check.add_argument("--scope")
    check.add_argument("--json", action="store_true")
    check.set_defaults(run=check_command)
    packet = commands.add_parser("packet")
    packet.add_argument("paths", nargs="+")
    packet.add_argument("--scope", required=True)
    packet.add_argument("--out", default="review-packet.md")
    packet.set_defaults(run=packet_command)
    template = commands.add_parser("scope-template")
    template.add_argument("--out", default="scope.json")
    template.set_defaults(run=template_command)
    limits = commands.add_parser("limits")
    limits.set_defaults(run=limits_command)
    arguments = parser.parse_args()
    arguments.run(arguments)


if __name__ == "__main__":
    main()
