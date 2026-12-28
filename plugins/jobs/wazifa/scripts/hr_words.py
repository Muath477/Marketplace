import json
import re
from pathlib import Path

ORDERS = {
    "graduate": ["summary", "education", "skills", "projects", "experience", "certifications", "awards", "languages"],
    "program": ["summary", "education", "experience", "projects", "skills", "certifications", "awards", "languages"],
    "experienced": ["summary", "experience", "skills", "projects", "education", "certifications", "awards", "languages"],
    "switcher": ["summary", "skills", "projects", "experience", "education", "certifications", "awards", "languages"],
}

HEADINGS = {
    "summary": ["summary", "profile", "objective", "الملخص", "نبذة", "الهدف"],
    "education": ["education", "التعليم", "المؤهلات"],
    "experience": ["experience", "الخبرات", "الخبرة"],
    "projects": ["projects", "project", "المشاريع"],
    "certifications": ["certifications", "certificates", "الشهادات", "الدورات"],
    "awards": ["awards", "honors", "الجوائز", "الإنجازات"],
    "skills": ["skills", "المهارات"],
    "languages": ["languages", "اللغات"],
}

MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
ARABIC_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]


def read_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def text_of(value):
    if isinstance(value, dict):
        value = list(value.values())
    if isinstance(value, list):
        return " ".join(text_of(item) for item in value)
    return str(value)


def has_word(text, word):
    return re.search(rf"(?<!\w){re.escape(word.lower())}(?!\w)", text.lower()) is not None


def sections_with(cv, word):
    return [name for name in HEADINGS if cv.get(name) and has_word(text_of(cv[name]), word)]


def month_number(date):
    year = re.search(r"\d{4}", date)
    if not year:
        return None
    before = date[:year.start()].strip(" /-.").lower()
    if before.isdigit():
        return int(year.group()) * 12 + int(before)
    for months in (MONTHS, ARABIC_MONTHS):
        for number, name in enumerate(months, start=1):
            if before.startswith(name):
                return int(year.group()) * 12 + number
    return int(year.group()) * 12


def date_style(date):
    return re.sub(r"[^\W\d_]+", "word", re.sub(r"\d", "0", date.strip()))
