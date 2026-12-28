import hashlib
import json
from pathlib import Path

from cv_check import check_file
from cv_compare import added_facts
from hr_check import cv_problems, plan_problems
from pack_check import pack_problems, saved_years_from


def read_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def missing_files(folder, names):
    return [f"missing {name}" for name in names if not (folder / name).exists()]


def cv_files(folder):
    return sorted(folder.glob("*.pdf")) + sorted(folder.glob("*.docx"))


def fingerprint(folder):
    digest = hashlib.sha256()
    for path in [folder / "pack.json", *cv_files(folder)]:
        digest.update(path.read_bytes())
    return digest.hexdigest()


def cv_fingerprint(folder):
    return hashlib.sha256((folder / "cv.json").read_bytes()).hexdigest()


def check_post(folder, home):
    return missing_files(folder, ["job.md"])


def check_verified(folder, home):
    problems = missing_files(folder, ["verify.json"])
    if problems:
        return problems
    result = read_json(folder / "verify.json")
    if not result.get("source", "").startswith("http"):
        problems.append("no link to the original post")
    if result.get("open") is not True:
        problems.append("the post is not confirmed open")
    return problems + [f"blocker: {item}" for item in result.get("blockers", [])]


def check_planned(folder, home):
    if (folder / "sent.json").exists():
        return []
    problems = missing_files(folder, ["keywords.json", "hr-plan.json"])
    return problems or plan_problems(read_json(folder / "hr-plan.json"), read_json(home / "cv" / "cv.json"))


def check_tailored(folder, home):
    problems = missing_files(folder, ["cv.json", "keywords.json"])
    if problems:
        return problems
    full, job = read_json(home / "cv" / "cv.json"), read_json(folder / "cv.json")
    problems = [f"not in the full CV: {fact}" for fact in added_facts(full, job)]
    if (folder / "sent.json").exists():
        return problems
    return problems + cv_problems(read_json(folder / "hr-plan.json"), job)


def check_built(folder, home):
    files = cv_files(folder)
    if [path.suffix for path in files] != [".pdf", ".docx"]:
        return ["there must be one PDF and one Word file"]
    source_time, problems = (folder / "cv.json").stat().st_mtime, []
    for path in files:
        if path.stat().st_mtime < source_time:
            problems.append(f"{path.name} is older than cv.json")
        problems += [f"{path.name}: {item}" for item in check_file(path, read_json(folder / "cv.json"))[1]]
    return problems


def check_reviewed(folder, home):
    problems = missing_files(folder, ["review.json"])
    if problems:
        return problems
    review = read_json(folder / "review.json")
    if review.get("cv") != cv_fingerprint(folder):
        return ["the CV changed after the review"]
    return [] if review.get("verdict") == "ship" else [f"fix: {item}" for item in review.get("fixes") or ["review is not ship"]]


def check_packed(folder, home):
    return missing_files(folder, ["pack.json"]) or pack_problems(read_json(folder / "pack.json"), saved_years_from(home / "answers.json"))


def check_approved(folder, home):
    problems = missing_files(folder, ["approval.json"])
    if problems:
        return ["waiting for the person's yes"]
    same = read_json(folder / "approval.json")["files"] == fingerprint(folder)
    return [] if same else ["the CV or the answers changed after the approval"]


def check_sent(folder, home):
    return ["not sent yet"] if missing_files(folder, ["sent.json"]) else []


STAGES = [("post", check_post), ("verified", check_verified), ("planned", check_planned), ("tailored", check_tailored), ("built", check_built),
          ("reviewed", check_reviewed), ("packed", check_packed), ("approved", check_approved), ("sent", check_sent)]


def current_stage(folder, home):
    for name, check in STAGES:
        problems = check(folder, home)
        if problems:
            return name, problems
    return "done", []
