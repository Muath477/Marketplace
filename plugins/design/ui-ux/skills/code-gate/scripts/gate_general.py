from gate_files import code_line_count
from gate_limits import (AI_INSTRUCTION_FILES, FILE_BLOCK, FILE_WARN, GENERIC_FILE_NAMES,
                         LINE_WIDTH_WARN, PLACEHOLDER_WORDS)
from gate_report import by_size, finding


def name_findings(path):
    found = []
    if path.name in AI_INSTRUCTION_FILES:
        message = "AI instruction files are not part of the project; remove it or ignore it"
        found.append(finding("BLOCKER", "scope", str(path), message))
    if path.stem.lower() in GENERIC_FILE_NAMES:
        message = "file name says nothing about the topic; name it after what it does"
        found.append(finding("BLOCKER", "name", str(path), message))
    return found


def length_findings(path, lines):
    count = code_line_count(lines)
    return by_size(count, (FILE_WARN, FILE_BLOCK), ("file-length", str(path)),
                   f"{count} code lines; split the page, aim for {FILE_WARN}")


CHECKER_WORDS = ("gate", "check", "rules", "lint")


def is_gate_file(path):
    return any(word in path.stem for word in CHECKER_WORDS)


def placeholder_findings(path, number, line):
    if is_gate_file(path):
        return []
    message = "'{}' left in the code; finish it or remove it"
    return [finding("BLOCKER", "placeholder", f"{path}:{number}", message.format(word))
            for word in PLACEHOLDER_WORDS if word.lower() in line.lower()]


def line_findings(path, lines):
    found = []
    for number, line in enumerate(lines, start=1):
        if len(line) > LINE_WIDTH_WARN:
            message = f"{len(line)} characters; break the line"
            found.append(finding("warn", "line-width", f"{path}:{number}", message))
        found += placeholder_findings(path, number, line)
    return found


def general_findings(path, lines):
    return name_findings(path) + length_findings(path, lines) + line_findings(path, lines)
