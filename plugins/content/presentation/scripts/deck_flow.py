import argparse
import json
import sys
from datetime import datetime
from pathlib import Path

from flow_stages import STAGES, stage_problems


def state_path(folder):
    return Path(folder) / "flow.json"


def load_state(folder):
    path = state_path(folder)
    if not path.exists():
        sys.exit(f"no flow in {folder}, run: deck_flow.py init {folder}")
    return json.loads(path.read_text(encoding="utf-8"))


def save_state(folder, state):
    state_path(folder).write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def now():
    return datetime.now().strftime("%Y-%m-%d %H:%M")


def find_stage(state, name):
    for stage in state["stages"]:
        if stage["name"] == name:
            return stage
    names = ", ".join(stage["name"] for stage in state["stages"])
    sys.exit(f"unknown stage {name}, use one of: {names}")


def stage_is_closed(stage):
    return stage["status"] == "done" and (not stage["gate"] or stage["approved"])


def stage_before(state, name):
    names = [stage["name"] for stage in state["stages"]]
    index = names.index(name)
    return state["stages"][index - 1] if index > 0 else None


def record(state, folder, text):
    state["log"].append(f"{now()} {text}")
    save_state(folder, state)


def init_command(arguments):
    folder = Path(arguments.folder)
    if state_path(folder).exists():
        sys.exit(f"{state_path(folder)} already exists")
    folder.mkdir(parents=True, exist_ok=True)
    stages = [{**stage, "status": "pending", "approved": False} for stage in STAGES]
    save_state(folder, {"folder": str(folder), "created": now(), "stages": stages, "log": []})
    print(f"created {state_path(folder)}")


def gate_label(stage):
    if stage["approved"]:
        return "approved"
    return "needs approval" if stage["gate"] else ""


def status_command(arguments):
    state = load_state(arguments.folder)
    print(f"{'stage':<11}{'skill':<24}{'status':<10}gate")
    for stage in state["stages"]:
        print(f"{stage['name']:<11}{stage['skill']:<24}{stage['status']:<10}{gate_label(stage)}")
    waiting = [stage for stage in state["stages"] if not stage_is_closed(stage)]
    print(f"\nnext: {waiting[0]['name']} ({waiting[0]['skill']})" if waiting else "\nall stages closed")


def start_command(arguments):
    state = load_state(arguments.folder)
    stage = find_stage(state, arguments.stage)
    before = stage_before(state, arguments.stage)
    if before and not stage_is_closed(before):
        reason = "not approved yet" if before["status"] == "done" else f"is {before['status']}"
        sys.exit(f"cannot start {stage['name']}: {before['name']} {reason}")
    stage["status"] = "working"
    record(state, arguments.folder, f"start {stage['name']}")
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
    record(state, arguments.folder, f"done {stage['name']}")
    print(f"{stage['name']} done" + (", waiting for his approval" if stage["gate"] else ""))


def approve_command(arguments):
    state = load_state(arguments.folder)
    stage = find_stage(state, arguments.stage)
    if not stage["gate"]:
        sys.exit(f"{stage['name']} has no gate")
    if stage["status"] != "done":
        sys.exit(f"{stage['name']} is {stage['status']}, finish it first")
    stage["approved"] = True
    record(state, arguments.folder, f"approved {stage['name']}")
    print(f"{stage['name']} approved")


def reopen_command(arguments):
    state = load_state(arguments.folder)
    names = [stage["name"] for stage in state["stages"]]
    for stage in state["stages"][names.index(arguments.stage):]:
        stage["status"] = "pending"
        stage["approved"] = False
    record(state, arguments.folder, f"reopened from {arguments.stage}: {arguments.reason}")
    print(f"reopened {arguments.stage} and every stage after it")


def add_stage_command(commands, name, run):
    command = commands.add_parser(name)
    command.add_argument("folder")
    command.add_argument("stage")
    command.set_defaults(run=run)
    return command


def build_parser():
    parser = argparse.ArgumentParser(description="track the presentation workflow stages and gates")
    commands = parser.add_subparsers(dest="command", required=True)
    for name, run in [("init", init_command), ("status", status_command)]:
        command = commands.add_parser(name)
        command.add_argument("folder")
        command.set_defaults(run=run)
    for name, run in [("start", start_command), ("done", done_command), ("approve", approve_command)]:
        add_stage_command(commands, name, run)
    add_stage_command(commands, "reopen", reopen_command).add_argument("reason")
    return parser


def main():
    arguments = build_parser().parse_args()
    arguments.run(arguments)


if __name__ == "__main__":
    main()
