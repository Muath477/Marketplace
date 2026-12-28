import argparse
import sys

from crew_state import (
    DEFAULT_BUDGET,
    MAX_REVISIONS,
    SINGLE_ACTION_LIMIT,
    add_log,
    crew_dir,
    find_stage,
    handoff_path,
    load_state,
    missing_headings,
    new_state,
    previous_stage,
    save_state,
    state_path,
)


def init_project(args):
    if state_path(args.project).exists():
        sys.exit("crew state already exists for this project")
    state = new_state(args.project, args.budget)
    add_log(state, f"project opened, budget {args.budget:.2f}")
    save_state(args.project, state)
    (crew_dir(args.project) / "handoffs").mkdir(exist_ok=True)
    (crew_dir(args.project) / "task-cards").mkdir(exist_ok=True)
    print(f"crew ready in {crew_dir(args.project)}")
    return 0


def show_status(args):
    state = load_state(args.project)
    print(f"{'stage':<12}{'gate':<6}{'owners':<40}{'status':<20}revisions")
    for stage in state["stages"]:
        owners = ", ".join(stage["owners"])
        gate = "yes" if stage["gate"] else "-"
        print(f"{stage['name']:<12}{gate:<6}{owners:<40}{stage['status']:<20}{stage['revisions']}")
    print(f"budget: {state['spent']:.2f} / {state['budget']:.2f}")
    waiting = [stage for stage in state["stages"] if stage["status"] != "done"]
    if waiting:
        print(f"next: {waiting[0]['name']} ({waiting[0]['status']})")
    else:
        print("all stages done")
    return 0


def start_stage(args):
    state = load_state(args.project)
    stage = find_stage(state, args.stage)
    before = previous_stage(state, args.stage)
    if before and before["status"] != "done":
        sys.exit(f"{before['name']} is {before['status']}, finish it before starting {args.stage}")
    if stage["status"] not in ("pending", "working"):
        sys.exit(f"{args.stage} is already {stage['status']}")
    stage["status"] = "working"
    add_log(state, f"{args.stage} started")
    save_state(args.project, state)
    print(f"{args.stage} is working, owners: {', '.join(stage['owners'])}")
    return 0


def hand_off(args):
    state = load_state(args.project)
    stage = find_stage(state, args.stage)
    if stage["status"] != "working":
        sys.exit(f"{args.stage} is {stage['status']}, only a working stage takes a handoff")
    if args.role not in stage["owners"]:
        sys.exit(f"{args.role} does not own {args.stage}, owners: {', '.join(stage['owners'])}")
    path = handoff_path(args.project, args.stage, args.role)
    if not path.exists() or not path.read_text(encoding="utf-8").strip():
        sys.exit(f"missing or empty handoff file: {path}")
    missing = missing_headings(path.read_text(encoding="utf-8"))
    if missing:
        sys.exit(f"handoff is missing headings: {', '.join(missing)}")
    if args.role not in stage["handed_off"]:
        stage["handed_off"].append(args.role)
    if sorted(stage["handed_off"]) == sorted(stage["owners"]):
        stage["status"] = "review"
    add_log(state, f"{args.stage} handoff from {args.role}")
    save_state(args.project, state)
    print(f"{args.stage} is {stage['status']}")
    return 0


def accept_stage(args):
    state = load_state(args.project)
    stage = find_stage(state, args.stage)
    if stage["status"] != "review":
        sys.exit(f"{args.stage} is {stage['status']}, only a stage in review can be accepted")
    stage["status"] = "awaiting-approval" if stage["gate"] else "done"
    add_log(state, f"{args.stage} accepted by the manager, now {stage['status']}")
    save_state(args.project, state)
    print(f"{args.stage} is {stage['status']}")
    return 0


def reject_stage(args):
    state = load_state(args.project)
    stage = find_stage(state, args.stage)
    if stage["status"] != "review":
        sys.exit(f"{args.stage} is {stage['status']}, only a stage in review can be rejected")
    stage["revisions"] += 1
    stage["handed_off"] = []
    stage["status"] = "escalate" if stage["revisions"] > MAX_REVISIONS else "working"
    add_log(state, f"{args.stage} rejected ({stage['revisions']}): {args.reason}")
    save_state(args.project, state)
    if stage["status"] == "escalate":
        print(f"{args.stage} used all {MAX_REVISIONS} revisions, escalate to Muath with options")
    else:
        print(f"{args.stage} back to working, revision {stage['revisions']} of {MAX_REVISIONS}")
    return 0


def approve_stage(args):
    state = load_state(args.project)
    stage = find_stage(state, args.stage)
    if stage["status"] != "awaiting-approval":
        sys.exit(f"{args.stage} is {stage['status']}, nothing to approve")
    stage["status"] = "done"
    stage["approval"] = args.note
    add_log(state, f"{args.stage} approved by Muath: {args.note}")
    save_state(args.project, state)
    print(f"{args.stage} is done")
    return 0


def reopen_stage(args):
    state = load_state(args.project)
    stage = find_stage(state, args.stage)
    if stage["status"] != "done":
        sys.exit(f"{args.stage} is {stage['status']}, only a finished stage can be reopened")
    reopened = False
    for item in state["stages"]:
        if item["name"] == args.stage:
            reopened = True
            item["status"] = "working"
            item["revisions"] += 1
            item["handed_off"] = []
            item["approval"] = ""
        elif reopened:
            item["status"] = "pending"
            item["handed_off"] = []
            item["approval"] = ""
    add_log(state, f"{args.stage} reopened: {args.reason}")
    save_state(args.project, state)
    print(f"{args.stage} is working again, every later stage is pending")
    return 0


def record_spend(args):
    state = load_state(args.project)
    if args.amount > SINGLE_ACTION_LIMIT and not args.approved:
        sys.exit(f"{args.amount:.2f} is above {SINGLE_ACTION_LIMIT:.2f}, ask Muath first and add --approved")
    if state["spent"] + args.amount > state["budget"]:
        sys.exit(f"this would pass the budget of {state['budget']:.2f}, stop and ask Muath")
    state["spent"] = round(state["spent"] + args.amount, 4)
    add_log(state, f"spent {args.amount:.2f}: {args.note}")
    save_state(args.project, state)
    print(f"spent {state['spent']:.2f} of {state['budget']:.2f}")
    return 0


def add_note(args):
    state = load_state(args.project)
    add_log(state, args.text)
    save_state(args.project, state)
    return 0


def show_log(args):
    for entry in load_state(args.project)["log"]:
        print(f"{entry['time']}  {entry['text']}")
    return 0


def build_parser():
    parser = argparse.ArgumentParser(description="Track an ad production crew: stages, handoffs, gates, revisions and budget.")
    commands = parser.add_subparsers(dest="command", required=True)

    def command(name, run, help_text):
        sub = commands.add_parser(name, help=help_text)
        sub.add_argument("project")
        sub.set_defaults(run=run)
        return sub

    init = command("init", init_project, "open the crew state for a project")
    init.add_argument("--budget", type=float, default=DEFAULT_BUDGET)

    command("status", show_status, "show every stage and the budget")

    start = command("start", start_stage, "begin a stage after the previous one is done")
    start.add_argument("stage")

    hand = command("handoff", hand_off, "register a role's handoff file")
    hand.add_argument("stage")
    hand.add_argument("role")

    accept = command("accept", accept_stage, "the manager accepts a stage in review")
    accept.add_argument("stage")

    reject = command("reject", reject_stage, "the manager sends a stage back")
    reject.add_argument("stage")
    reject.add_argument("--reason", required=True)

    approve = command("approve", approve_stage, "record Muath's approval of a gate")
    approve.add_argument("stage")
    approve.add_argument("--note", required=True, help="what Muath said, in a few words")

    reopen = command("reopen", reopen_stage, "send a finished stage back after a failed audit")
    reopen.add_argument("stage")
    reopen.add_argument("--reason", required=True)

    spend = command("spend", record_spend, "record money spent on a paid action")
    spend.add_argument("amount", type=float)
    spend.add_argument("--note", required=True)
    spend.add_argument("--approved", action="store_true")

    note = command("note", add_note, "add a line to the decision log")
    note.add_argument("text")

    command("log", show_log, "print the decision log")
    return parser


def main():
    args = build_parser().parse_args()
    sys.exit(args.run(args))


if __name__ == "__main__":
    main()
