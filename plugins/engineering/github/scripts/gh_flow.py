import argparse
import json
import sys
from datetime import datetime
from pathlib import Path

STAGES = [
    {"name": "audit", "skill": "repo-tidy", "gate": False, "needs": ["audit.json", "audit.md"]},
    {"name": "plan", "skill": "repo-tidy", "gate": True, "needs": ["plan.md"]},
    {"name": "apply", "skill": "repo-tidy", "gate": False, "needs": ["applied.md"]},
    {"name": "verify", "skill": "repo-tidy", "gate": False, "needs": ["audit-after.json", "verify.md"]},
]


def state_path(folder):
    return Path(folder) / "flow.json"


def load_state(folder):
    path = state_path(folder)
    if not path.exists():
        sys.exit(f"no flow in {folder}, run: gh_flow.py init {folder}")
    return json.loads(path.read_text(encoding="utf-8"))


def save_state(folder, state):
    state_path(folder).write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def now():
    return datetime.now().strftime("%Y-%m-%d %H:%M")


def find_stage(state, name):
    for stage in state["stages"]:
        if stage["name"] == name:
            return stage
    names = ", ".join(item["name"] for item in state["stages"])
    sys.exit(f"unknown stage {name}, use one of: {names}")


def previous_stage(state, name):
    names = [stage["name"] for stage in state["stages"]]
    index = names.index(name)
    return state["stages"][index - 1] if index > 0 else None


def stage_is_closed(stage):
    if stage["status"] != "done":
        return False
    return not stage["gate"] or stage["approved"]


def missing_files(folder, names):
    return [f"missing {name}" for name in names if not (Path(folder) / name).exists()]


def verify_problems(folder):
    after = Path(folder) / "audit-after.json"
    applied = Path(folder) / "applied.md"
    if after.stat().st_mtime < applied.stat().st_mtime:
        return ["audit-after.json is older than applied.md, run gh_audit.py again with --prefix audit-after"]
    return []


def stage_problems(folder, stage):
    problems = missing_files(folder, stage["needs"])
    if problems:
        return problems
    if stage["name"] == "verify":
        return verify_problems(folder)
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
    print(f"{'stage':<9}{'skill':<12}{'status':<10}gate")
    for stage in state["stages"]:
        gate = "approved" if stage["approved"] else ("needs approval" if stage["gate"] else "")
        print(f"{stage['name']:<9}{stage['skill']:<12}{stage['status']:<10}{gate}")
    open_stage = next((stage for stage in state["stages"] if not stage_is_closed(stage)), None)
    print(f"\nnext: {open_stage['name']}" if open_stage else "\nall stages closed")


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
    print(f"{stage['name']} started")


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
    first = names.index(find_stage(state, arguments.stage)["name"])
    for stage in state["stages"][first:]:
        stage["status"] = "pending"
        stage["approved"] = False
    state["log"].append(f"{now()} reopened from {arguments.stage}: {arguments.reason}")
    save_state(arguments.folder, state)
    print(f"reopened {arguments.stage} and every stage after it")


def main():
    parser = argparse.ArgumentParser(description="track the repository tidy stages and gates")
    commands = parser.add_subparsers(dest="command", required=True)

    for name, run in [("init", init_command), ("status", status_command)]:
        command = commands.add_parser(name)
        command.add_argument("folder")
        command.set_defaults(run=run)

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
