import argparse
import json
import sys
from datetime import datetime
from pathlib import Path

from flow_checks import STAGES, current_stage, cv_fingerprint, fingerprint


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def show_status(options):
    folders = [Path(options.folder)] if options.folder else sorted((options.home / "jobs").glob("*/"))
    names = [name for name, check in STAGES]
    for folder in folders:
        stage, problems = current_stage(folder, options.home)
        number = len(names) if stage == "done" else names.index(stage)
        print(f"{folder.name}: {number}/{len(names)} next: {stage}")
        for problem in problems:
            print(f"   {problem}")


def require_stage(options, wanted):
    folder = Path(options.folder)
    stage, problems = current_stage(folder, options.home)
    if stage != wanted:
        sys.exit(f"stopped at {stage}: " + "; ".join(problems))
    return folder


def save_review(options):
    folder = Path(options.folder)
    review = {"verdict": options.verdict, "fixes": options.fix, "cv": cv_fingerprint(folder)}
    write_json(folder / "review.json", review)
    print(f"review saved: {options.verdict}")


def approve(options):
    folder = require_stage(options, "approved")
    write_json(folder / "approval.json", {"words": options.words, "time": str(datetime.now()), "files": fingerprint(folder)})
    print("approval saved for these exact files and answers")


def mark_sent(options):
    folder = require_stage(options, "sent")
    write_json(folder / "sent.json", {"proof": options.proof, "time": str(datetime.now())})
    print("marked as sent")


def add_command(commands, name, action, folder_needed=True):
    command = commands.add_parser(name)
    command.add_argument("folder", nargs=None if folder_needed else "?")
    command.set_defaults(run=action)
    return command


def main():
    parser = argparse.ArgumentParser(description="move one application through its stages, each with a check")
    parser.add_argument("--home", type=Path, default=Path("wazifa"))
    commands = parser.add_subparsers(required=True)
    add_command(commands, "status", show_status, folder_needed=False)
    review = add_command(commands, "review", save_review)
    review.add_argument("verdict", choices=["ship", "fix"])
    review.add_argument("--fix", action="append", default=[])
    add_command(commands, "approve", approve).add_argument("--words", required=True, help="what the person wrote")
    add_command(commands, "sent", mark_sent).add_argument("--proof", required=True, help="the confirmation the site showed")
    options = parser.parse_args()
    options.run(options)


if __name__ == "__main__":
    main()
