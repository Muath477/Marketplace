import argparse
import json
from datetime import date
from pathlib import Path

STATES = ["raw", "thinking", "testing", "building", "dropped"]
REST_DAYS = 30


def load_ideas(bank):
    return json.loads(bank.read_text(encoding="utf-8")) if bank.exists() else []


def save_ideas(bank, ideas):
    bank.parent.mkdir(parents=True, exist_ok=True)
    bank.write_text(json.dumps(ideas, ensure_ascii=False, indent=1), encoding="utf-8")


def show_idea(idea):
    waiting = f" | waiting for: {idea['waiting_for']}" if idea["waiting_for"] else ""
    print(f"{idea['number']}. [{idea['state']}] {idea['title']} | for: {idea['who']}{waiting}")


def add_idea(args):
    ideas = load_ideas(args.bank)
    if any(idea["title"].strip() == args.title.strip() for idea in ideas):
        raise SystemExit("an idea with this title is already in the bank")
    today = str(date.today())
    idea = {"number": len(ideas) + 1, "title": args.title, "who": args.who, "pain": args.pain,
            "waiting_for": args.waiting_for, "state": "raw", "added": today, "looked_at": today, "notes": []}
    save_ideas(args.bank, ideas + [idea])
    show_idea(idea)


def list_ideas(args):
    ideas = [idea for idea in load_ideas(args.bank) if args.state in ("", idea["state"])]
    for idea in ideas:
        show_idea(idea)
        for note in idea["notes"]:
            print(f"   {note}")
    if not ideas:
        print("no ideas here yet")


def move_idea(args):
    ideas = load_ideas(args.bank)
    idea = next((one for one in ideas if one["number"] == args.number), None)
    if idea is None:
        raise SystemExit(f"no idea number {args.number}")
    if args.state == "dropped" and not args.note:
        raise SystemExit("a dropped idea needs --note with the reason")
    idea["state"] = args.state
    idea["looked_at"] = str(date.today())
    if args.note:
        idea["notes"].append(f"{idea['looked_at']} {args.note}")
    save_ideas(args.bank, ideas)
    show_idea(idea)


def due_ideas(args):
    due = []
    for idea in load_ideas(args.bank):
        rested = (date.today() - date.fromisoformat(idea["looked_at"])).days
        if idea["state"] in ("raw", "thinking") and rested >= args.days:
            due.append(idea)
    for idea in due:
        show_idea(idea)
    if not due:
        print("nothing is due")


def main():
    parser = argparse.ArgumentParser(description="keep ideas in one file")
    parser.add_argument("--bank", type=Path, default=Path("ideas/bank.json"))
    commands = parser.add_subparsers(required=True)
    add = commands.add_parser("add")
    for name in ("--title", "--who", "--pain"):
        add.add_argument(name, required=True)
    add.add_argument("--waiting-for", default="")
    add.set_defaults(run=add_idea)
    show = commands.add_parser("list")
    show.add_argument("--state", default="", choices=["", *STATES])
    show.set_defaults(run=list_ideas)
    move = commands.add_parser("move")
    move.add_argument("number", type=int)
    move.add_argument("state", choices=STATES)
    move.add_argument("--note", default="")
    move.set_defaults(run=move_idea)
    due = commands.add_parser("due")
    due.add_argument("--days", type=int, default=REST_DAYS)
    due.set_defaults(run=due_ideas)
    args = parser.parse_args()
    args.run(args)


if __name__ == "__main__":
    main()
