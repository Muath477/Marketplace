import argparse
import json
from pathlib import Path

from cv_words import full_link

WORDS = {
    "en": {"projects": "Projects", "skills": "Skills", "contact": "Contact"},
    "ar": {"projects": "المشاريع", "skills": "المهارات", "contact": "التواصل"},
}


def project_line(item):
    name = f"[{item['name']}]({full_link(item['link'])})" if item.get("link") else item["name"]
    return f"- **{name}**: {item['text']}"


def contact_lines(contact):
    lines = [f"- [{link['label']}]({full_link(link['url'])})" for link in contact.get("links", [])]
    if contact.get("email"):
        lines.append(f"- [{contact['email']}](mailto:{contact['email']})")
    return lines


def readme_text(cv):
    words = WORDS[cv.get("lang", "en")]
    parts = [f"![{cv['name']}, {cv['title']}](header.svg)", "", cv.get("summary", ""), ""]
    if cv.get("projects"):
        parts += [f"## {words['projects']}", "", *[project_line(item) for item in cv["projects"]], ""]
    if cv.get("skills"):
        parts += [f"## {words['skills']}", ""]
        parts += [f"- **{group['group']}**: {', '.join(group['items'])}" for group in cv["skills"]] + [""]
    parts += [f"## {words['contact']}", "", *contact_lines(cv["contact"]), ""]
    return "\n".join(parts)


def main():
    parser = argparse.ArgumentParser(description="write the GitHub profile README from cv.json")
    parser.add_argument("cv_file")
    parser.add_argument("--out", default="wazifa/profiles/README.md")
    arguments = parser.parse_args()
    cv = json.loads(Path(arguments.cv_file).read_text(encoding="utf-8"))
    Path(arguments.out).parent.mkdir(parents=True, exist_ok=True)
    Path(arguments.out).write_text(readme_text(cv), encoding="utf-8")
    print(f"wrote {arguments.out}")


if __name__ == "__main__":
    main()
