import argparse
import json
from pathlib import Path

from hr_words import ORDERS, read_json, sections_with


def pick_profile(years, employer, switching):
    if switching:
        return "switcher"
    if years >= 2:
        return "experienced"
    return "program" if employer == "program" else "graduate"


def proof_count(cv, section, must):
    return len([word for word in must if section in sections_with(cv, word)])


def put_stronger_first(order, cv, must):
    projects, experience = proof_count(cv, "projects", must), proof_count(cv, "experience", must)
    if projects == experience:
        return order, "projects and experience prove the same number of required words, so the usual order stays"
    first, second = ("projects", "experience") if projects > experience else ("experience", "projects")
    spots = sorted([order.index("projects"), order.index("experience")])
    order[spots[0]], order[spots[1]] = first, second
    return order, f"{first} proves {max(projects, experience)} required words and {second} proves {min(projects, experience)}"


def required_rows(cv, must):
    rows = [{"word": word, "where": sections_with(cv, word)} for word in must]
    known = [row for row in rows if row["where"]]
    return known, [row["word"] for row in rows if not row["where"]]


def first_plan(cv, must, options):
    profile = pick_profile(options.years, options.employer, options.switching)
    order, reason = list(ORDERS[profile]), f"the usual order for this profile: {profile}"
    if must and profile != "experienced":
        order, reason = put_stronger_first(order, cv, must)
    known, gaps = required_rows(cv, must)
    order = [section for section in order if cv.get(section)]
    return {"profile": profile, "target": options.role, "order": order, "why": [reason], "must": known, "gaps": gaps,
            "sections": {section: {"write": [], "leave_out": []} for section in order}, "remove": [], "ask": []}


def main():
    parser = argparse.ArgumentParser(description="write the first HR plan for a CV, before the CV is written")
    parser.add_argument("cv_file", help="the full cv.json")
    parser.add_argument("--role", required=True, help="the job title aimed at")
    parser.add_argument("--years", type=float, required=True, help="years of full-time work, without internships")
    parser.add_argument("--employer", choices=["company", "program"], default="company", help="program: graduate program, co-op or government")
    parser.add_argument("--switching", action="store_true", help="moving to a new field")
    parser.add_argument("--keywords", help="keywords.json with must and nice")
    parser.add_argument("--out", required=True)
    options = parser.parse_args()
    must = read_json(options.keywords).get("must", []) if options.keywords else []
    plan = first_plan(read_json(options.cv_file), must, options)
    Path(options.out).write_text(json.dumps(plan, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"profile: {plan['profile']}")
    print("order: " + " > ".join(plan["order"]))
    print("why: " + plan["why"][0])
    print("not in the CV: " + (", ".join(plan["gaps"]) or "none"))


if __name__ == "__main__":
    main()
