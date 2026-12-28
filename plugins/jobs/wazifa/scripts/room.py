import argparse
import json
import random
import re
import sys
from pathlib import Path

HEADINGS = {
    "round1": ["## Position", "## Reasons", "## Risks"],
    "round2": ["## Strongest rival", "## Attack", "## Changed my mind", "## Revised position"],
    "round3": ["## Final position", "## Still disagree"],
}
DECISION_HEADINGS = ["## Decision", "## Scores", "## Dissent", "## Needs the person"]
LABELS = "ABCDEFGH"

FLATTERY_PHRASES = (
    "great point",
    "well reasoned",
    "excellent point",
    "no major flaws",
    "nothing wrong",
    "i agree with",
    "fully agree",
)


def state_path(folder):
    return Path(folder) / "state.json"


def load_state(folder):
    if not state_path(folder).exists():
        sys.exit(f"no room at {folder}, run: room.py init {folder} --question TEXT --members a,b,c")
    return json.loads(state_path(folder).read_text(encoding="utf-8"))


def save_state(folder, state):
    state_path(folder).write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8")


def missing_headings(path, headings):
    if not path.exists():
        return ["file missing"]
    text = path.read_text(encoding="utf-8")
    return [heading for heading in headings if heading not in text]


def extract_section(text, heading):
    pattern = rf"^{re.escape(heading)}\s*\n(.*?)(?=^##\s|\Z)"
    match = re.search(pattern, text, flags=re.MULTILINE | re.DOTALL)
    return match.group(1).strip() if match else ""


def round_problems(folder, state, name):
    problems = []
    for member in state["members"]:
        path = Path(folder) / name / f"{member}.md"
        for item in missing_headings(path, HEADINGS[name]):
            problems.append(f"{name}/{member}.md: {item}")
    return problems


def analyze_round2_convergence(folder, state):
    warnings = []
    changed_targets = []
    for member in state["members"]:
        text = (Path(folder) / "round2" / f"{member}.md").read_text(encoding="utf-8")
        attack = extract_section(text, "## Attack")
        changed = extract_section(text, "## Changed my mind")
        if len(attack) < 50:
            warnings.append(f"{member}: Attack section too brief ({len(attack)} chars)")
        lower_attack = attack.lower()
        for phrase in FLATTERY_PHRASES:
            if phrase in lower_attack and len(attack) < 180:
                warnings.append(f"{member}: Possible sycophancy phrase '{phrase}' in Attack")
                break
        if "nothing" not in changed.lower():
            refs = re.findall(r"\b(?:Member\s+)?([A-H])\b", changed)
            if refs:
                changed_targets.append(refs[0])
    if len(changed_targets) >= max(2, (len(state["members"]) + 1) // 2) and len(set(changed_targets)) == 1:
        warnings.append(
            f"Premature consensus: {len(changed_targets)}/{len(state['members'])} members pivoted to Member {changed_targets[0]}"
        )
    return warnings


def init_command(args):
    members = [m.strip() for m in args.members.split(",") if m.strip()]
    if len(members) < 3 or len(members) > len(LABELS):
        sys.exit(f"a room needs 3 to {len(LABELS)} members")
    for name in HEADINGS:
        (Path(args.folder) / name).mkdir(parents=True, exist_ok=True)
    save_state(
        args.folder,
        {
            "question": args.question,
            "members": members,
            "labels": {},
            "done": [],
            "convergence_warnings": [],
        },
    )
    print(f"room ready: {args.folder} with {len(members)} members")


def anonymize_command(args):
    state = load_state(args.folder)
    problems = round_problems(args.folder, state, args.round)
    if problems:
        sys.exit("cannot anonymize yet:\n" + "\n".join(problems))
    if not state["labels"]:
        shuffled = state["members"][:]
        random.shuffle(shuffled)
        state["labels"] = {member: LABELS[index] for index, member in enumerate(shuffled)}
        save_state(args.folder, state)
    parts = []
    for member, label in sorted(state["labels"].items(), key=lambda pair: pair[1]):
        text = (Path(args.folder) / args.round / f"{member}.md").read_text(encoding="utf-8")
        cleaned = re.sub(rf"\b{re.escape(member)}\b", "this member", text)
        parts.append(f"# Member {label}\n\n{cleaned}")
    out = Path(args.folder) / f"{args.round}-anon.md"
    out.write_text("\n\n---\n\n".join(parts), encoding="utf-8")
    print(f"wrote {out}")


def check_command(args):
    state = load_state(args.folder)
    if args.stage == "decision":
        problems = [f"decision.md: {item}" for item in missing_headings(Path(args.folder) / "decision.md", DECISION_HEADINGS)]
    else:
        problems = round_problems(args.folder, state, args.stage)
    if problems:
        sys.exit("not complete:\n" + "\n".join(problems))
    if args.stage == "round2":
        warnings = analyze_round2_convergence(args.folder, state)
        state["convergence_warnings"] = warnings
        for w in warnings:
            print(f"[CONVERGENCE WARNING] {w}")
    if args.stage not in state["done"]:
        state["done"].append(args.stage)
    save_state(args.folder, state)
    print(f"{args.stage} complete")


def status_command(args):
    state = load_state(args.folder)
    if args.json:
        print(json.dumps(state, ensure_ascii=False, indent=2))
        return
    print("question:", state["question"])
    print("members:", ", ".join(state["members"]))
    print("done:", ", ".join(state["done"]) or "nothing yet")
    print("labels:", state["labels"] or "not assigned")
    if state.get("convergence_warnings"):
        print("convergence_warnings:", "; ".join(state["convergence_warnings"]))


def letter_command(args):
    state = load_state(args.folder)
    if args.member not in state["labels"]:
        sys.exit("no letter yet, run: room.py anonymize FOLDER round1")
    print(state["labels"][args.member])


def main():
    parser = argparse.ArgumentParser(description="track a team discussion room")
    commands = parser.add_subparsers(dest="command", required=True)
    init = commands.add_parser("init")
    init.add_argument("folder")
    init.add_argument("--question", required=True)
    init.add_argument("--members", required=True)
    anonymize = commands.add_parser("anonymize")
    anonymize.add_argument("folder")
    anonymize.add_argument("round", choices=["round1", "round2", "round3"])
    check = commands.add_parser("check")
    check.add_argument("folder")
    check.add_argument("stage", choices=["round1", "round2", "round3", "decision"])
    status = commands.add_parser("status")
    status.add_argument("folder")
    status.add_argument("--json", action="store_true")
    letter = commands.add_parser("letter")
    letter.add_argument("folder")
    letter.add_argument("member")
    args = parser.parse_args()
    handlers = {
        "init": init_command,
        "anonymize": anonymize_command,
        "check": check_command,
        "status": status_command,
        "letter": letter_command,
    }
    handlers[args.command](args)


if __name__ == "__main__":
    main()
