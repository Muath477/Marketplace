from pathlib import Path

from gate_limits import CODE_EXTENSIONS, SKIPPED_FILES, SKIPPED_FOLDERS


def is_skipped(path):
    return path.name in SKIPPED_FILES or any(part in SKIPPED_FOLDERS for part in path.parts)


def collect_files(paths):
    found = []
    for raw in paths:
        path = Path(raw)
        candidates = sorted(path.rglob("*")) if path.is_dir() else [path]
        for candidate in candidates:
            if candidate.is_file() and not is_skipped(candidate):
                found.append(candidate)
    return found


def language_of(path):
    return CODE_EXTENSIONS.get(path.suffix.lower())


def read_lines(path):
    return path.read_text(encoding="utf-8", errors="replace").splitlines()


def code_line_count(lines):
    return sum(1 for line in lines if line.strip())
