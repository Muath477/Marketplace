import json
from pathlib import Path

STAGES = [
    {"name": "brief", "skill": "presentation-brief", "gate": True, "needs": ["brief.md"]},
    {"name": "storyline", "skill": "presentation-storyline", "gate": True, "needs": ["storyline.md"]},
    {"name": "content", "skill": "presentation-content", "gate": False, "needs": ["deck.json", "sources.md"]},
    {"name": "design", "skill": "presentation-design", "gate": False, "needs": ["deck.html"]},
    {"name": "check", "skill": "presentation-check", "gate": False, "needs": ["check-report.json"]},
    {"name": "review", "skill": "presentation-review", "gate": True, "needs": ["review.md", "export/contact-sheet.png"]},
    {"name": "export", "skill": "presentation-export", "gate": False, "needs": ["export/deck.pdf", "export/speaker-notes.md"]},
]


def modified(folder, name):
    return (Path(folder) / name).stat().st_mtime


def check_report_problems(folder):
    report = json.loads((Path(folder) / "check-report.json").read_text(encoding="utf-8"))
    blockers = [entry for entry in report if entry["level"] == "BLOCKER"]
    if blockers:
        return [f"check report still has {len(blockers)} blockers"]
    if modified(folder, "check-report.json") < max(modified(folder, "deck.html"), modified(folder, "deck.json")):
        return ["check report is older than the deck, run deck_check.py again"]
    return []


def review_problems(folder):
    text = (Path(folder) / "review.md").read_text(encoding="utf-8")
    if "Verdict: ship" not in text:
        return ["review.md does not say 'Verdict: ship'"]
    return []


def design_problems(folder):
    if modified(folder, "deck.html") < modified(folder, "deck.json"):
        return ["deck.html is older than deck.json, run deck_build.py build again"]
    return []


def export_problems(folder):
    if modified(folder, "export/deck.pdf") < modified(folder, "deck.html"):
        return ["export/deck.pdf is older than deck.html, export again"]
    return []


EXTRA_CHECKS = {
    "design": design_problems,
    "check": check_report_problems,
    "review": review_problems,
    "export": export_problems,
}


def missing_files(folder, names):
    return [f"missing {name}" for name in names if not (Path(folder) / name).exists()]


def stage_problems(folder, stage):
    problems = missing_files(folder, stage["needs"])
    if problems:
        return problems
    extra = EXTRA_CHECKS.get(stage["name"])
    return extra(folder) if extra else []
