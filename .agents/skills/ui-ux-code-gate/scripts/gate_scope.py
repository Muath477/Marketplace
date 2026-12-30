import fnmatch
import json
import sys
from pathlib import Path

from gate_files import code_line_count, read_lines
from gate_dependencies import dependency_findings
from gate_report import finding

SCOPE_FIELDS = ("task", "allowed_files", "allowed_dependencies", "max_code_lines", "not_doing")


def load_scope(scope_path):
    scope = json.loads(Path(scope_path).read_text(encoding="utf-8"))
    problems = [f"scope.json is missing '{field}'" for field in SCOPE_FIELDS if field not in scope]
    for field in ("allowed_files", "allowed_dependencies"):
        for name, reason in scope.get(field, {}).items():
            if not str(reason).strip():
                problems.append(f"{field}: '{name}' has no reason; say which requirement needs it")
    if problems:
        sys.exit("\n".join(problems))
    return scope


def is_allowed_file(path, scope, root):
    relative = str(path.resolve().relative_to(root))
    return any(fnmatch.fnmatch(relative, pattern) for pattern in scope["allowed_files"])


def file_findings(files, scope, root):
    return [
        finding(
            "BLOCKER",
            "scope",
            str(path),
            "this file is not in the scope card; remove it or add it with a reason",
        )
        for path in files
        if not is_allowed_file(path, scope, root)
    ]


def budget_findings(files, scope, languages):
    total = sum(code_line_count(read_lines(path)) for path in files if languages.get(path))
    limit = scope["max_code_lines"]
    message = f"{total} code lines but the scope card allows {limit}; cut what the task did not ask for"
    if total > limit:
        return [finding("BLOCKER", "budget", "all files", message)]
    if total > limit * 0.8:
        return [finding("warn", "budget", "all files", f"{total} of {limit} allowed code lines used")]
    return []


def scope_findings(files, scope, root, languages):
    found = file_findings(files, scope, root) + budget_findings(files, scope, languages)
    return found + dependency_findings(files, scope)
