import ast
import io
import tokenize

from gate_limits import (FUNCTION_BLOCK, FUNCTION_WARN, GENERIC_FUNCTION_NAMES, NESTING_BLOCK,
                         NESTING_WARN, PARAMETERS_BLOCK, PARAMETERS_WARN)
from gate_python_style import clever_findings, unused_import_findings, vague_name_findings
from gate_report import by_size, finding

NESTING_NODES = (ast.If, ast.For, ast.While, ast.Try, ast.With)
DEFINITIONS = (ast.Module, ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)


def syntax_findings(path, text):
    try:
        compile(text, str(path), "exec")
    except SyntaxError as error:
        return [finding("BLOCKER", "syntax", f"{path}:{error.lineno}", error.msg)]
    return []


def comment_findings(path, text):
    found = []
    for token in tokenize.generate_tokens(io.StringIO(text).readline):
        line = token.start[0]
        if token.type == tokenize.COMMENT and not (line == 1 and token.string.startswith("#!")):
            message = "comments are not allowed; rename instead"
            found.append(finding("BLOCKER", "comment", f"{path}:{line}", message))
    return found


def docstring_findings(path, tree):
    message = "docstrings are not allowed; rename instead"
    return [finding("BLOCKER", "comment", f"{path}:{node.body[0].lineno}", message)
            for node in ast.walk(tree)
            if isinstance(node, DEFINITIONS) and ast.get_docstring(node)]


def nesting_depth(node, depth=0):
    deepest = depth
    for child in ast.iter_child_nodes(node):
        step = depth + 1 if isinstance(child, NESTING_NODES) else depth
        deepest = max(deepest, nesting_depth(child, step))
    return deepest


def size_findings(path, function):
    where = f"{path}:{function.lineno}"
    length = function.end_lineno - function.lineno + 1
    count = len(function.args.args) + len(function.args.kwonlyargs)
    depth = nesting_depth(function)
    name = function.name
    found = by_size(length, (FUNCTION_WARN, FUNCTION_BLOCK), ("function-length", where),
                    f"{name} has {length} lines; split it, aim for {FUNCTION_WARN}")
    found += by_size(depth, (NESTING_WARN, NESTING_BLOCK), ("nesting", where),
                     f"{name} nests {depth} levels deep; use early returns")
    return found + by_size(count, (PARAMETERS_WARN, PARAMETERS_BLOCK), ("parameters", where),
                           f"{name} takes {count} parameters; group them")


def override_names(tree):
    names = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.ClassDef) and node.bases:
            names |= {item.name for item in node.body if isinstance(item, ast.FunctionDef)}
    return names


def function_findings(path, function, overrides):
    found = size_findings(path, function)
    if function.name in GENERIC_FUNCTION_NAMES and function.name not in overrides:
        where = f"{path}:{function.lineno}"
        message = f"{function.name} says nothing about the topic; name it after what it does"
        found.append(finding("BLOCKER", "name", where, message))
    return found


def python_findings(path, text):
    found = syntax_findings(path, text)
    if found:
        return found
    tree = ast.parse(text)
    found += comment_findings(path, text) + docstring_findings(path, tree)
    overrides = override_names(tree)
    for node in ast.walk(tree):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            found += function_findings(path, node, overrides)
    found += clever_findings(path, tree) + vague_name_findings(path, tree)
    return found + unused_import_findings(path, tree)
