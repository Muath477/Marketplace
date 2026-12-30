import ast
import json
import re
import sys

from gate_files import read_lines
from gate_report import finding

NODE_BUILTINS = {"fs", "path", "http", "https", "os", "url", "util", "crypto", "events",
                 "child_process", "readline", "stream", "assert", "buffer", "zlib"}


def python_imports(path):
    tree = ast.parse(path.read_text(encoding="utf-8", errors="replace"))
    names = []
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            names += [(alias.name.split(".")[0], node.lineno) for alias in node.names]
        if isinstance(node, ast.ImportFrom) and node.level == 0 and node.module:
            names.append((node.module.split(".")[0], node.lineno))
    return names


def javascript_imports(path):
    found = []
    for number, line in enumerate(read_lines(path), start=1):
        for match in re.finditer(r"(?:from\s+|require\()\s*['\"]([^'\"]+)['\"]", line):
            source = match.group(1)
            if not source.startswith((".", "/")):
                package = source.replace("node:", "")
                parts = package.split("/")
                found.append(
                    (
                        (parts[0] + "/" + parts[1]) if package.startswith("@") else parts[0],
                        number,
                        source.startswith("node:"),
                    )
                )
    return found


def unknown_dependency(path, line, name):
    return finding(
        "BLOCKER",
        "dependency",
        f"{path}:{line}",
        f"'{name}' is not in the scope card; add it with a reason or remove it",
    )


def python_dependency_findings(path, local, allowed):
    return [
        unknown_dependency(path, line, name)
        for name, line in python_imports(path)
        if name not in sys.stdlib_module_names and name not in local and name not in allowed
    ]


def javascript_dependency_findings(path, allowed):
    return [
        unknown_dependency(path, line, name)
        for name, line, builtin in javascript_imports(path)
        if not builtin and name not in NODE_BUILTINS and name not in allowed
    ]


def dependency_findings(files, scope):
    local = {path.stem for path in files} | {path.parent.name for path in files}
    allowed = set(scope["allowed_dependencies"])
    found = []
    for path in files:
        if path.suffix == ".py":
            found += python_dependency_findings(path, local, allowed)
        if path.suffix in (".js", ".mjs", ".jsx", ".ts", ".tsx"):
            found += javascript_dependency_findings(path, allowed)
    return found


def declared_dependencies(path):
    if path.name == "package.json":
        manifest = json.loads(path.read_text(encoding="utf-8"))
        return list(manifest.get("dependencies", {})) + list(manifest.get("devDependencies", {}))
    if path.name == "requirements.txt":
        names = [re.split(r"[=<>\[ ;~!]", line.strip())[0] for line in read_lines(path)]
        return [name for name in names if name]
    return []


def manifest_findings(files, scope):
    allowed = set(scope["allowed_dependencies"])
    found = []
    for path in files:
        for name in declared_dependencies(path):
            if name not in allowed:
                message = f"'{name}' is declared but not in the scope card"
                found.append(finding("BLOCKER", "dependency", str(path), message))
    return found
