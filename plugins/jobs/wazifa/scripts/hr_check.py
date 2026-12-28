import argparse
import sys

from cv_words import filled_sections, words_for
from hr_words import HEADINGS, date_style, has_word, month_number, read_json, sections_with

SUMMARY_WORDS = 60
BULLET_WORDS = 28
MOST_BULLETS = 5
WEAK_STARTS = ("responsible for", "worked on", "helped", "i ", "مسؤول عن", "ساعدت", "قمت ب")


def plan_problems(plan, cv):
    problems = [f"the plan has no '{name}'" for name in ("profile", "target", "order", "why", "sections") if not plan.get(name)]
    if problems:
        return problems
    if plan["order"][0] != "summary":
        problems.append("the summary comes first")
    empty = [name for name in plan["order"] if not plan["sections"].get(name, {}).get("write")]
    problems += [f"the plan does not say what to write in: {name}" for name in empty]
    dropped = [name for name in HEADINGS if cv.get(name) and name not in plan["order"] + plan.get("remove", [])]
    return problems + [f"the plan forgets a section: {name}" for name in dropped]


def order_problems(plan, cv):
    wanted = [name for name in plan["order"] if cv.get(name)]
    if filled_sections(cv) == wanted:
        return []
    return ["the order is not the planned one: " + " > ".join(wanted)]


def heading_problems(cv):
    titles = words_for(cv)
    return [f"a system may not know this heading: {titles[name]}" for name in filled_sections(cv)
            if not any(has_word(titles[name], word) for word in HEADINGS[name])]


def summary_problems(plan, cv):
    summary, problems = cv.get("summary", ""), []
    if len(summary.split()) > SUMMARY_WORDS:
        problems.append(f"the summary is longer than {SUMMARY_WORDS} words")
    if not has_word(f"{cv['title']} {summary}", plan["target"]):
        problems.append(f"the target role is not at the top: {plan['target']}")
    return problems


def bullet_problems(cv):
    problems = []
    for entry in cv.get("experience", []):
        bullets = entry.get("bullets", [])
        if not 1 <= len(bullets) <= MOST_BULLETS:
            problems.append(f"{entry['role']}: write 1 to {MOST_BULLETS} points")
        for bullet in bullets:
            if len(bullet.split()) > BULLET_WORDS:
                problems.append(f"too long: {bullet[:50]}")
            if bullet.lower().startswith(WEAK_STARTS):
                problems.append(f"start with what was done: {bullet[:50]}")
    return problems


def end_month(entry):
    return month_number(entry["end"]) if entry.get("end") else 99999


def date_problems(cv):
    problems, styles = [], set()
    for section in ("experience", "education"):
        entries = cv.get(section, [])
        styles |= {date_style(entry[key]) for entry in entries for key in ("start", "end") if entry.get(key)}
        ends = [end_month(entry) for entry in entries]
        if None in ends:
            problems.append(f"{section}: a date has no year, and a current job has an empty end")
        elif ends != sorted(ends, reverse=True):
            problems.append(f"{section}: the newest comes first")
    problems += [f"no start date: {entry['role']}" for entry in cv.get("experience", []) if not entry.get("start")]
    if len(styles) > 1:
        problems.append("dates are written in more than one style")
    return problems


def must_notes(plan, cv):
    notes = []
    for row in plan.get("must", []):
        found = sections_with(cv, row["word"])
        if not found:
            notes.append(f"required and true, but not written: {row['word']}")
        elif found == ["skills"]:
            notes.append(f"only in the skills list, with no proof: {row['word']}")
    return notes


def cv_problems(plan, cv):
    problems = plan_problems(plan, cv)
    if problems:
        return problems
    return order_problems(plan, cv) + heading_problems(cv) + summary_problems(plan, cv) + bullet_problems(cv) + date_problems(cv)


def main():
    parser = argparse.ArgumentParser(description="check that a CV follows its HR plan")
    parser.add_argument("plan")
    parser.add_argument("cv_file")
    parser.add_argument("--plan-only", action="store_true", help="check the plan before the CV is written")
    options = parser.parse_args()
    plan, cv = read_json(options.plan), read_json(options.cv_file)
    problems = plan_problems(plan, cv) if options.plan_only else cv_problems(plan, cv)
    for problem in problems:
        print("PROBLEM", problem)
    if not options.plan_only:
        for note in must_notes(plan, cv):
            print("NOTE", note)
    print("fix" if problems else "follows the HR order")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
