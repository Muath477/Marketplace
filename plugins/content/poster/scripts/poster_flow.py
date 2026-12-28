import argparse
import json
import sys
from datetime import datetime
from pathlib import Path

from evidence_age import age_problem

STAGES = [
    {"name": "mood", "skill": "poster-mood", "gate": True, "needs": ["mood.md"]},
    {"name": "brief", "skill": "poster-brief", "gate": True, "needs": ["brief.md"]},
    {"name": "look", "skill": "poster-market-intel", "gate": False, "needs": ["market-intel.md"]},
    {"name": "concept", "skill": "poster-concept", "gate": True, "needs": ["concept.md", "poster.json"]},
    {"name": "copy", "skill": "poster-copy", "gate": False, "needs": ["copy.md"]},
    {"name": "build", "skill": "poster-layout", "gate": False, "needs": ["poster.html"]},
    {"name": "check", "skill": "poster-check", "gate": False, "needs": ["check-report.json"]},
    {"name": "review", "skill": "poster-review", "gate": True, "needs": ["review.md", "export/preview.png"]},
    {"name": "export", "skill": "poster-export", "gate": False, "needs": ["export/poster-print-with-bleed.pdf"]},
]


def state_path(folder):
    return Path(folder) / "flow.json"


def load_state(folder):
    path = state_path(folder)
    if not path.exists():
        sys.exit(f"no flow in {folder}, run: poster_flow.py init {folder}")
    return json.loads(path.read_text(encoding="utf-8"))


def save_state(folder, state):
    state_path(folder).write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def now():
    return datetime.now().strftime("%Y-%m-%d %H:%M")


def find_stage(state, name):
    for stage in state["stages"]:
        if stage["name"] == name:
            return stage
    sys.exit(f"unknown stage {name}, use one of: {', '.join(item['name'] for item in state['stages'])}")


def previous_stage(state, name):
    names = [stage["name"] for stage in state["stages"]]
    index = names.index(name)
    return state["stages"][index - 1] if index > 0 else None


def stage_is_closed(stage):
    if stage["status"] != "done":
        return False
    return not stage["gate"] or stage["approved"]


def check_report_problems(folder):
    report = json.loads((Path(folder) / "check-report.json").read_text(encoding="utf-8"))
    blockers = [item for item in report if item["level"] == "BLOCKER"]
    if blockers:
        return [f"check report still has {len(blockers)} blockers"]
    poster_time = (Path(folder) / "poster.html").stat().st_mtime
    if (Path(folder) / "check-report.json").stat().st_mtime < poster_time:
        return ["check report is older than poster.html, run poster_check.py again"]
    return []


def review_problems(folder):
    text = (Path(folder) / "review.md").read_text(encoding="utf-8")
    if "Verdict: ship" not in text:
        return ["review.md does not say 'Verdict: ship'"]
    return []


def missing_files(folder, names):
    return [f"missing {name}" for name in names if not (Path(folder) / name).exists()]


def stage_problems(folder, stage):
    problems = missing_files(folder, stage["needs"])
    if problems:
        return problems
    if stage["name"] == "look":
        problem = age_problem(Path(folder) / "market-intel.md")
        return [problem] if problem else []
    if stage["name"] == "check":
        return check_report_problems(folder)
    if stage["name"] == "review":
        return review_problems(folder)
    return []


def init_command(arguments):
    folder = Path(arguments.folder)
    if state_path(folder).exists():
        sys.exit(f"{state_path(folder)} already exists")
    folder.mkdir(parents=True, exist_ok=True)
    stages = [{**stage, "status": "pending", "approved": False} for stage in STAGES]
    save_state(folder, {"folder": str(folder), "created": now(), "stages": stages, "log": []})
    print(f"created {state_path(folder)}")


def status_command(arguments):
    state = load_state(arguments.folder)
    print(f"{'stage':<9}{'skill':<21}{'status':<13}gate")
    for stage in state["stages"]:
        gate = "approved" if stage["approved"] else ("needs approval" if stage["gate"] else "")
        print(f"{stage['name']:<9}{stage['skill']:<21}{stage['status']:<13}{gate}")
    open_stage = next((stage for stage in state["stages"] if not stage_is_closed(stage)), None)
    print(f"\nnext: {open_stage['name']} ({open_stage['skill']})" if open_stage else "\nall stages closed")


def start_command(arguments):
    state = load_state(arguments.folder)
    stage = find_stage(state, arguments.stage)
    before = previous_stage(state, arguments.stage)
    if before and not stage_is_closed(before):
        reason = "not approved yet" if before["status"] == "done" else f"is {before['status']}"
        sys.exit(f"cannot start {stage['name']}: {before['name']} {reason}")
    stage["status"] = "working"
    state["log"].append(f"{now()} start {stage['name']}")
    save_state(arguments.folder, state)
    print(f"{stage['name']} started, owner skill: {stage['skill']}")


def done_command(arguments):
    state = load_state(arguments.folder)
    stage = find_stage(state, arguments.stage)
    if stage["status"] != "working":
        sys.exit(f"{stage['name']} is {stage['status']}, start it first")
    problems = stage_problems(arguments.folder, stage)
    if problems:
        sys.exit(f"cannot close {stage['name']}:\n- " + "\n- ".join(problems))
    stage["status"] = "done"
    state["log"].append(f"{now()} done {stage['name']}")
    save_state(arguments.folder, state)
    print(f"{stage['name']} done" + (", waiting for his approval" if stage["gate"] else ""))


def approve_command(arguments):
    state = load_state(arguments.folder)
    stage = find_stage(state, arguments.stage)
    if not stage["gate"]:
        sys.exit(f"{stage['name']} has no gate")
    if stage["status"] != "done":
        sys.exit(f"{stage['name']} is {stage['status']}, finish it first")
    stage["approved"] = True
    state["log"].append(f"{now()} approved {stage['name']}")
    save_state(arguments.folder, state)
    print(f"{stage['name']} approved")


def reopen_command(arguments):
    state = load_state(arguments.folder)
    names = [stage["name"] for stage in state["stages"]]
    first = names.index(arguments.stage)
    for stage in state["stages"][first:]:
        stage["status"] = "pending"
        stage["approved"] = False
    state["log"].append(f"{now()} reopened from {arguments.stage}: {arguments.reason}")
    save_state(arguments.folder, state)
    print(f"reopened {arguments.stage} and every stage after it")


def main():
    parser = argparse.ArgumentParser(description="track the poster workflow stages and gates")
    commands = parser.add_subparsers(dest="command", required=True)

    init = commands.add_parser("init")
    init.add_argument("folder")
    init.set_defaults(run=init_command)

    status = commands.add_parser("status")
    status.add_argument("folder")
    status.set_defaults(run=status_command)

    for name, run in [("start", start_command), ("done", done_command), ("approve", approve_command)]:
        command = commands.add_parser(name)
        command.add_argument("folder")
        command.add_argument("stage")
        command.set_defaults(run=run)

    reopen = commands.add_parser("reopen")
    reopen.add_argument("folder")
    reopen.add_argument("stage")
    reopen.add_argument("reason")
    reopen.set_defaults(run=reopen_command)

    arguments = parser.parse_args()
    arguments.run(arguments)


if __name__ == "__main__":
    main()
