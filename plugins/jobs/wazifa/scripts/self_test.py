import copy
import json
import sys
import tempfile
from pathlib import Path
from types import SimpleNamespace

from browser import save_pdf
from cv_check import check_file
from cv_compare import added_facts
from cv_docx import cv_document
from cv_html import cv_page
from flow_checks import current_stage, cv_fingerprint, fingerprint
from hr_check import cv_problems, must_notes, plan_problems
from hr_order import first_plan
from pack_check import pack_problems
from theme import read_theme

SAMPLE = Path(__file__).resolve().parent.parent / "examples" / "sample-cv.json"
GOOD_PACK = {
    "company": "Example", "role": "Developer", "link": "https://example.com/job", "submit_by": "assistant", "waiting": [],
    "answers": [{"question": "Years of experience with Python", "answer": "0", "source": "answers"}],
}


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")


def changed_pack(**changes):
    return {**copy.deepcopy(GOOD_PACK), **changes}


def one_answer(question, answer, source="person"):
    return changed_pack(answers=[{"question": question, "answer": answer, "source": source}])


def sample_plan(cv):
    options = SimpleNamespace(years=0, employer="company", switching=False, role="Backend")
    plan = first_plan(cv, ["Python", "Docker", "Java"], options)
    for section in plan["sections"].values():
        section["write"] = ["the facts of this section"]
    return plan


def build_job(home, cv, plan):
    folder = home / "jobs" / "example"
    folder.mkdir(parents=True)
    (home / "cv").mkdir()
    write_json(home / "cv" / "cv.json", cv)
    write_json(folder / "cv.json", cv)
    write_json(folder / "keywords.json", {"must": [], "nice": []})
    write_json(folder / "hr-plan.json", plan)
    (folder / "job.md").write_text("Example post", encoding="utf-8")
    write_json(folder / "verify.json", {"source": "https://example.com/job", "open": True, "blockers": []})
    save_pdf(cv_page(cv, read_theme("")), folder / "cv.pdf")
    cv_document(cv, read_theme("")).save(str(folder / "cv.docx"))
    return folder


def flow_results(home, cv, plan):
    folder = build_job(home, cv, plan)
    results = {"PDF and Word can be read": all(not check_file(folder / name, cv)[1] for name in ("cv.pdf", "cv.docx"))}
    (folder / "hr-plan.json").unlink()
    results["stops without an HR plan"] = current_stage(folder, home)[0] == "planned"
    write_json(folder / "hr-plan.json", plan)
    results["stops without a review"] = current_stage(folder, home)[0] == "reviewed"
    write_json(folder / "review.json", {"verdict": "ship", "fixes": [], "cv": cv_fingerprint(folder)})
    write_json(folder / "pack.json", GOOD_PACK)
    results["stops without a yes"] = current_stage(folder, home)[0] == "approved"
    write_json(folder / "approval.json", {"files": fingerprint(folder)})
    results["moves on after a yes"] = current_stage(folder, home)[0] == "sent"
    write_json(folder / "pack.json", changed_pack(role="Another job"))
    results["an answer changed after the yes is caught"] = current_stage(folder, home)[0] == "approved"
    return results


def rule_results(cv):
    invented = copy.deepcopy(cv)
    invented["skills"][0]["items"].append("Invented Skill")
    return {
        "a good set of answers passes": not pack_problems(GOOD_PACK),
        "an invented skill is caught": bool(added_facts(cv, invented)),
        "invented years are caught": bool(pack_problems(one_answer("Years of experience with Java", "1-2 years"))),
        "a private question is left to the person": bool(pack_problems(one_answer("Date of birth", "1 Jan"))),
        "a declaration is left to the person": bool(pack_problems(one_answer("I agree to the privacy notice", "yes"))),
        "an answer with no source is caught": bool(pack_problems(one_answer("City", "Riyadh", ""))),
        "LinkedIn is left to the person": bool(pack_problems(changed_pack(link="https://www.linkedin.com/jobs/view/1"))),
    }


def hr_results(full, cv, plan):
    wrong_order = {**cv, "order": plan["order"][::-1]}
    weak = copy.deepcopy(cv)
    weak["experience"][0]["bullets"] = ["Responsible for tickets."]
    empty = {**plan, "sections": {}}
    return {
        "a CV that follows its plan passes": not cv_problems(plan, cv),
        "a CV in another order is caught": bool(cv_problems(plan, wrong_order)),
        "a weak line is caught": bool(cv_problems(plan, weak)),
        "a plan with nothing to write is caught": bool(plan_problems(empty, full)),
        "a missing skill stays a gap": plan["gaps"] == ["Java"] and "Java" not in " ".join(must_notes(plan, cv)),
    }


def main():
    full = json.loads(SAMPLE.read_text(encoding="utf-8"))
    plan = sample_plan(full)
    cv = {**full, "order": plan["order"]}
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
        results = {**rule_results(cv), **hr_results(full, cv, plan), **flow_results(Path(folder), cv, plan)}
    for name, passed in results.items():
        print("ok  " if passed else "FAIL", name)
    print(f"{sum(results.values())} of {len(results)} passed")
    sys.exit(0 if all(results.values()) else 1)


if __name__ == "__main__":
    main()
