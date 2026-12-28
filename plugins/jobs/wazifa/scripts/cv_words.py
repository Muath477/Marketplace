SECTION_ORDER = ["summary", "education", "experience", "projects", "certifications", "awards", "skills", "languages"]

TITLES = {
    "en": {
        "summary": "Career Objective",
        "education": "Education",
        "experience": "Work Experience",
        "projects": "Projects",
        "certifications": "Certifications",
        "awards": "Awards",
        "skills": "Technical Skills",
        "languages": "Languages",
        "present": "Present",
    },
    "ar": {
        "summary": "الهدف المهني",
        "education": "التعليم",
        "experience": "الخبرات العملية",
        "projects": "المشاريع",
        "certifications": "الشهادات",
        "awards": "الجوائز",
        "skills": "المهارات التقنية",
        "languages": "اللغات",
        "present": "الآن",
    },
}


def words_for(cv):
    words = dict(TITLES[cv.get("lang", "en")])
    words.update(cv.get("titles", {}))
    return words


def filled_sections(cv):
    order = cv.get("order", SECTION_ORDER)
    return [name for name in order if cv.get(name)]


def date_text(entry, words):
    if not entry.get("start"):
        return entry.get("end", "")
    return f"{entry['start']} - {entry.get('end') or words['present']}"


def label_rows(cv, section):
    if section == "skills":
        return [{"label": group["group"], "text": ", ".join(group["items"])} for group in cv["skills"]]
    return cv[section]


def full_link(link):
    if link.startswith(("http", "mailto:")):
        return link
    return f"https://{link}"


def contact_parts(contact):
    parts = [{"text": contact[key]} for key in ("location", "phone") if contact.get(key)]
    if contact.get("email"):
        parts.append({"text": contact["email"], "link": f"mailto:{contact['email']}"})
    return parts + [{"text": link["label"], "link": link["url"]} for link in contact.get("links", [])]
