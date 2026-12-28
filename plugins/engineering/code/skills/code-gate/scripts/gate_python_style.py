import ast

from gate_limits import CHAIN_WARN, VAGUE_VARIABLE_NAMES
from gate_report import finding

COMPREHENSIONS = (ast.ListComp, ast.SetComp, ast.DictComp, ast.GeneratorExp)


def call_chain_length(node):
    length = 0
    while isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute):
        length += 1
        node = node.func.value
    return length


def clever_problem(node):
    if isinstance(node, COMPREHENSIONS) and len(node.generators) > 1:
        return "BLOCKER", "nested comprehension; use a normal loop"
    if isinstance(node, ast.IfExp) and isinstance(node.orelse, ast.IfExp):
        return "BLOCKER", "nested conditional expression; use if/else"
    if isinstance(node, ast.Lambda) and isinstance(node.body, (ast.Lambda, ast.IfExp)):
        return "warn", "lambda doing too much; use a named function"
    if isinstance(node, ast.Call) and call_chain_length(node) > CHAIN_WARN:
        return "warn", "long chain of calls; use named steps"
    return None


def clever_findings(path, tree):
    found = []
    for node in ast.walk(tree):
        problem = clever_problem(node)
        if problem:
            found.append(finding(problem[0], "clever", f"{path}:{node.lineno}", problem[1]))
    return found


def vague_name_findings(path, tree):
    names = [node for node in ast.walk(tree) if isinstance(node, ast.Name)]
    stored = [node for node in names if isinstance(node.ctx, ast.Store)]
    message = "'{}' is vague; name it after what it holds"
    return [finding("warn", "name", f"{path}:{node.lineno}", message.format(node.id))
            for node in stored if node.id in VAGUE_VARIABLE_NAMES]


def imported_names(tree):
    names = {}
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                names[(alias.asname or alias.name).split(".")[0]] = node.lineno
        if isinstance(node, ast.ImportFrom):
            for alias in node.names:
                names[alias.asname or alias.name] = node.lineno
    return names


def used_names(tree):
    used = {node.id for node in ast.walk(tree) if isinstance(node, ast.Name)}
    return used | {node.value.id for node in ast.walk(tree)
                   if isinstance(node, ast.Attribute) and isinstance(node.value, ast.Name)}


def unused_import_findings(path, tree):
    if path.name == "__init__.py":
        return []
    used = used_names(tree)
    return [finding("BLOCKER", "extra-code", f"{path}:{line}", f"import '{name}' is never used")
            for name, line in imported_names(tree).items()
            if name not in used and name not in ("*", "annotations")]
