import re
import subprocess

from gate_limits import (
    CHAIN_WARN,
    FUNCTION_BLOCK,
    FUNCTION_WARN,
    GENERIC_FUNCTION_NAMES,
    NESTING_BLOCK,
    NESTING_WARN,
)
from gate_report import by_size, finding

FUNCTION_PATTERNS = [
    re.compile(r"\bfunction\s*\*?\s*(\w+)?\s*\([^)]*\)\s*\{"),
    re.compile(r"\b(\w+)\s*=\s*(?:async\s*)?\([^)]*\)\s*=>\s*\{"),
    re.compile(r"\b(\w+)\s*=\s*(?:async\s*)?\w+\s*=>\s*\{"),
]


def blank(chunk):
    return re.sub(r"[^\n]", " ", chunk)


def comment_end(text, index):
    closing = "\n" if text[index : index + 2] == "//" else "*/"
    end = text.find(closing, index)
    if end == -1:
        return len(text)
    return end if closing == "\n" else end + 2


def blank_strings_and_comments(text):
    output, comment_lines = [], []
    index, quote = 0, None
    while index < len(text):
        char = text[index]
        if quote:
            skip = 2 if char == "\\" else 1
            quote = None if char == quote else quote
            output.append(blank(text[index : index + skip]))
            index += skip
        elif text[index : index + 2] in ("//", "/*"):
            end = comment_end(text, index)
            comment_lines.append(text.count("\n", 0, index) + 1)
            output.append(blank(text[index:end]))
            index = end
        else:
            quote = char if char in "\"'`" else None
            output.append(" " if quote else char)
            index += 1
    return "".join(output), comment_lines


def matching_brace(code, start):
    depth = 0
    for index in range(start, len(code)):
        depth += code[index] == "{"
        depth -= code[index] == "}"
        if depth == 0:
            return index
    return len(code) - 1


def max_brace_depth(body):
    depth = deepest = 0
    for char in body:
        depth += char == "{"
        deepest = max(deepest, depth)
        depth -= char == "}"
    return deepest


def find_functions(code):
    found = []
    for pattern in FUNCTION_PATTERNS:
        for match in pattern.finditer(code):
            start = code.index("{", match.start())
            end = matching_brace(code, start)
            first = code.count("\n", 0, match.start()) + 1
            last = code.count("\n", 0, end) + 1
            found.append(
                (match.group(1) or "anonymous", first, last, max_brace_depth(code[start : end + 1]))
            )
    return found


def size_findings(path, function):
    name, first, last, depth = function
    where = f"{path}:{first}"
    length, nesting = last - first + 1, depth - 1
    found = by_size(length, (FUNCTION_WARN, FUNCTION_BLOCK), ("function-length", where),
                    f"{name} has {length} lines; split it, aim for {FUNCTION_WARN}")
    return found + by_size(nesting, (NESTING_WARN, NESTING_BLOCK), ("nesting", where),
                           f"{name} nests {nesting} levels deep; use early returns")


def function_findings(path, code):
    found = []
    for function in find_functions(code):
        found += size_findings(path, function)
        if function[0] in GENERIC_FUNCTION_NAMES:
            message = f"{function[0]} says nothing about the topic; name it after what it does"
            found.append(finding("BLOCKER", "name", f"{path}:{function[1]}", message))
    return found


def line_problem(line):
    if re.search(r"\?[^:?]*:[^;]*\?[^:]*:", line):
        return "BLOCKER", "nested ternary; use if/else"
    if ".reduce(" in line:
        return "warn", "reduce is hard to read; use a loop"
    if len(re.findall(r"\)\s*\.\w+\(", line)) >= CHAIN_WARN:
        return "warn", "long chain of calls; use named steps"
    return None


def clever_findings(path, code):
    found = []
    for number, line in enumerate(code.splitlines(), start=1):
        problem = line_problem(line)
        if problem:
            found.append(finding(problem[0], "clever", f"{path}:{number}", problem[1]))
    return found


def syntax_findings(path):
    if path.suffix not in (".js", ".mjs"):
        return []
    check = subprocess.run(["node", "--check", str(path)], capture_output=True, text=True)
    if check.returncode == 0:
        return []
    message = next((line for line in check.stderr.splitlines() if "Error" in line), "syntax error")
    return [finding("BLOCKER", "syntax", str(path), message.strip())]


def javascript_findings(path, text):
    found = syntax_findings(path)
    if found:
        return found
    code, comment_lines = blank_strings_and_comments(text)
    found += [
        finding("BLOCKER", "comment", f"{path}:{line}", "comments are not allowed; rename instead")
        for line in comment_lines
    ]
    return found + function_findings(path, code) + clever_findings(path, code)
