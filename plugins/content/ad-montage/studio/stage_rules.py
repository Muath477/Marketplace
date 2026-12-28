import json
import re
from pathlib import Path

from evidence_age import age_problem

DATA = Path(__file__).resolve().parent / "data"


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def missing_work(folder, stage):
    missing = []
    for name in stage["needs"]:
        path = folder / name
        if not path.exists() or (path.is_dir() and not any(path.iterdir())):
            missing.append(name)
    return missing


def blocking_reason(folder, state, stage):
    position = state["stages"].index(stage)
    for before in state["stages"][:position]:
        if before["status"] not in ("done", "skipped"):
            return f"{before['name']} is {before['status']}, finish it first"
    missing = missing_work(folder, stage)
    if missing:
        return f"missing: {', '.join(missing)}"
    if stage["name"] == "market":
        return age_problem(folder / "market-intel.md")
    if stage["name"] == "check":
        if not read_json(folder / "check" / "report.json")["passed"]:
            return "check/report.json still has failures"
        if "Verdict: ship" not in (folder / "audit.md").read_text(encoding="utf-8"):
            return "audit.md does not say 'Verdict: ship'"
    return ""


def whole_word(word, text):
    return re.search(rf"(?<!\w)(?:و|ال|وال)?{re.escape(word)}(?!\w)", text.lower())


def matching_rule(text):
    for rule in read_json(DATA / "feedback.json"):
        if any(whole_word(word, text) for word in rule["words"]):
            return rule
    return None
