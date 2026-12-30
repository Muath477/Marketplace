import ast
from pathlib import Path

from gate_files import code_line_count, read_lines


def function_summary(path):
    if path.suffix != ".py":
        return ""
    tree = ast.parse(path.read_text(encoding="utf-8", errors="replace"))
    functions = [node for node in ast.walk(tree) if isinstance(node, ast.FunctionDef)]
    return ", ".join(f"{node.name} ({node.end_lineno - node.lineno + 1})" for node in functions)


def reason_for(path, scope, root):
    relative = Path(str(path.resolve().relative_to(root)))
    for pattern, reason in scope["allowed_files"].items():
        if relative.match(pattern):
            return reason
    return "not in the scope card"


def file_rows(files, scope, root):
    rows = ["| File | Code lines | Why it exists | Functions (lines) |", "|---|---|---|---|"]
    for path in files:
        lines = code_line_count(read_lines(path))
        reason = reason_for(path, scope, root)
        rows.append(f"| {path} | {lines} | {reason} | {function_summary(path)} |")
    return rows


def dependency_rows(scope):
    rows = [f"- {name}: {reason}" for name, reason in scope["allowed_dependencies"].items()]
    return rows or ["- none beyond the standard library"]


def packet_text(files, scope, root, findings):
    stuck = len([entry for entry in findings if entry["level"] == "BLOCKER"])
    not_doing = [f"- {entry}" for entry in scope["not_doing"]] or ["- nothing listed"]
    lines = ["# Review packet", "", "## What was asked", scope["task"], ""]
    lines += ["## What was not done on purpose"] + not_doing + ["", "## Files", ""]
    lines += file_rows(files, scope, root) + ["", "## Dependencies", ""] + dependency_rows(scope)
    lines += ["", "## Automatic check", f"- {stuck} blockers, {len(findings) - stuck} warnings"]
    return "\n".join(lines) + "\n"
