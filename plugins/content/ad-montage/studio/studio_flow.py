import argparse
import json
from datetime import date
from pathlib import Path

from stage_rules import DATA, blocking_reason, matching_rule, read_json


def state_path(folder):
    return folder / "studio.json"


def load_state(folder):
    if not state_path(folder).exists():
        raise SystemExit(f"no studio project in {folder}, run: studio_flow.py init {folder}")
    return read_json(state_path(folder))


def save_state(folder, state, note):
    state["log"].append(f"{date.today()} {note}")
    state_path(folder).write_text(json.dumps(state, ensure_ascii=False, indent=1), encoding="utf-8")
    print(note)


def stage_named(state, name):
    for stage in state["stages"]:
        if stage["name"] == name:
            return stage
    raise SystemExit(f"unknown stage {name}, use: {', '.join(stage['name'] for stage in state['stages'])}")


def init(folder, args):
    if state_path(folder).exists():
        raise SystemExit("this project is already open")
    for name in ("sound", "shots", "samples", "versions", "check"):
        (folder / name).mkdir(parents=True, exist_ok=True)
    stages = [{**stage, "status": "open"} for stage in read_json(DATA / "stages.json")]
    save_state(folder, {"stages": stages, "log": []}, f"opened {folder}")


def status(folder, args):
    for stage in load_state(folder)["stages"]:
        print(f"{stage['name']:<10}{stage['status']:<10}{'gate  ' if stage['gate'] else '      '}ad-montage:{stage['skill']}")


def done(folder, args):
    state = load_state(folder)
    stage = stage_named(state, args.stage)
    reason = blocking_reason(folder, state, stage)
    if reason:
        raise SystemExit(reason)
    stage["status"] = "waiting" if stage["gate"] else "done"
    save_state(folder, state, f"{args.stage} is {stage['status']}")


def approve(folder, args):
    state = load_state(folder)
    stage = stage_named(state, args.stage)
    if stage["status"] != "waiting":
        raise SystemExit(f"{args.stage} is {stage['status']}, nothing to approve")
    stage["status"] = "done"
    save_state(folder, state, f"{args.stage} approved: {args.text}")


def skip(folder, args):
    state = load_state(folder)
    stage = stage_named(state, args.stage)
    if stage["gate"] or args.stage == "check":
        raise SystemExit(f"{args.stage} cannot be skipped")
    stage["status"] = "skipped"
    save_state(folder, state, f"{args.stage} skipped: {args.text}")


def feedback(folder, args):
    state = load_state(folder)
    rule = matching_rule(args.text)
    if rule is None:
        raise SystemExit("no rule matches these words, ask one question: which second, and what feels wrong there?")
    reached = False
    for stage in state["stages"]:
        reached = reached or stage["name"] == rule["back_to"]
        if reached and stage["name"] not in rule["keep"]:
            stage["status"] = "open"
    print(rule["meaning"])
    save_state(folder, state, f"back to {rule['back_to']} after: {args.text}")


COMMANDS = {"init": (init, []), "status": (status, []), "done": (done, ["stage"]), "approve": (approve, ["stage", "text"]),
            "skip": (skip, ["stage", "text"]), "feedback": (feedback, ["text"])}


def main():
    parser = argparse.ArgumentParser(description="walk a video through the thirteen studio stages")
    commands = parser.add_subparsers(dest="command", required=True)
    for name, (run, extras) in COMMANDS.items():
        command = commands.add_parser(name)
        command.add_argument("folder", type=Path)
        for extra in extras:
            command.add_argument(extra)
        command.set_defaults(run=run)
    args = parser.parse_args()
    args.run(args.folder, args)


if __name__ == "__main__":
    main()
