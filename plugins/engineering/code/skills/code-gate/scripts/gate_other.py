import json
import re
import subprocess

from gate_limits import STYLE_FILE_WARN
from gate_report import finding


def shell_findings(path, lines):
    found = []
    check = subprocess.run(["bash", "-n", str(path)], capture_output=True, text=True)
    if check.returncode != 0:
        found.append(finding("BLOCKER", "syntax", str(path), check.stderr.strip().splitlines()[0]))
    for number, line in enumerate(lines, start=1):
        if line.lstrip().startswith("#") and not (number == 1 and line.startswith("#!")):
            found.append(
                finding(
                    "BLOCKER",
                    "comment",
                    f"{path}:{number}",
                    "comments are not allowed; rename instead",
                )
            )
    return found


def style_findings(path, text):
    found = [
        finding(
            "BLOCKER",
            "comment",
            f"{path}:{text[:match.start()].count(chr(10)) + 1}",
            "comments are not allowed",
        )
        for match in re.finditer(r"/\*.*?\*/", text, re.S)
    ]
    if len(text.splitlines()) > STYLE_FILE_WARN:
        found.append(
            finding(
                "warn",
                "file-length",
                str(path),
                f"style file is over {STYLE_FILE_WARN} lines; split it by page",
            )
        )
    return found


def markup_findings(path, text):
    return [
        finding(
            "BLOCKER",
            "comment",
            f"{path}:{text[:match.start()].count(chr(10)) + 1}",
            "comments are not allowed",
        )
        for match in re.finditer(r"<!--.*?-->", text, re.S)
    ]


def json_findings(path, text):
    try:
        json.loads(text)
    except ValueError as error:
        return [finding("BLOCKER", "syntax", str(path), str(error))]
    return []
