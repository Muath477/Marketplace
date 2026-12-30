import argparse
import re
from pathlib import Path

VAGUE_PEOPLE = ["الكل", "الجميع", "أي شخص", "اي شخص", "الناس", "everyone", "anyone", "people"]
QUESTIONS = [
    ("المستخدم", "مين الشخص بالضبط؟ عمره، شغله، ووش يسوي في يومه."),
    ("المشكلة", "متى آخر مرة صارت له المشكلة، ووش سوى وقتها؟"),
    ("الدليل", "مين شفته بعينك يعاني منها، أو وين كلامه مكتوب؟"),
    ("الفكرة", "قلها في جملة وحدة يفهمها أخوك الصغير."),
    ("أضعف افتراض", "وش الشي اللي لو طلع غلط تطيح الفكرة كلها؟"),
    ("أصغر نسخة", "وش تقدر تسوي منها في سبعة أيام؟"),
    ("أكبر خطر", "بعد ستة شهور فشلت، ليش؟"),
]


def read_card(path):
    fields = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        found = re.match(r"\s*[-*#]*\s*\**([^:*]+?)\**\s*:\**\s*(.*)", line)
        if found:
            fields[found[1].strip()] = found[2].strip()
    return fields


def weakness(name, answer):
    if not answer or answer in ("...", "؟", "?"):
        return "empty"
    if name == "المستخدم" and any(word in answer.split() or answer == word for word in VAGUE_PEOPLE):
        return "too wide, name one person"
    if name == "الدليل" and not re.search(r"\d|https?://|[\"«“]", answer):
        return "no number, link or quote"
    if name == "الفكرة" and len(answer.split()) > 25:
        return "longer than one sentence"
    return ""


def main():
    parser = argparse.ArgumentParser(description="find what is missing in an idea card and the next question to ask")
    parser.add_argument("card", type=Path)
    fields = read_card(parser.parse_args().card)
    gaps = [(name, weakness(name, fields.get(name, "")), question) for name, question in QUESTIONS]
    gaps = [gap for gap in gaps if gap[1]]
    for name, problem, _ in gaps:
        print(f"{name}: {problem}")
    if gaps:
        print(f"ask next: {gaps[0][2]}")
    else:
        print("the card is full, go to research-prompt")


if __name__ == "__main__":
    main()
