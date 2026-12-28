from html import escape

from cv_words import contact_parts, date_text, filled_sections, full_link, label_rows, words_for

STYLE = """
@page { size: A4; margin: 11mm 12.5mm; }
* { box-sizing: border-box; margin: 0; }
body { font: 10pt/1.3 Inter, Arial, sans-serif; color: TEXT; }
h1 { font-size: 18pt; line-height: 1.15; text-align: center; color: ACCENT; text-transform: uppercase; }
.role { text-align: center; font-weight: 600; font-size: 11pt; }
.contact { text-align: center; color: MUTED; padding-bottom: 4pt; border-bottom: 1.2pt solid ACCENT; }
.contact a, .link { color: ACCENT; font-weight: 600; }
h2 { font-size: 10.5pt; letter-spacing: .5pt; text-transform: uppercase; color: ACCENT;
     border-bottom: 1.2pt solid ACCENT; margin: 6pt 0 3.5pt; padding-bottom: 1.5pt; break-after: avoid; }
.row { display: flex; justify-content: space-between; gap: 10pt; break-after: avoid; }
.place { font-style: italic; color: MUTED; }
.dates { color: ACCENT; font-weight: 600; white-space: nowrap; }
ul { margin: 0; padding-inline-start: 12pt; }
li, p { margin-bottom: 1.5pt; break-inside: avoid; }
"""


def link_tag(label, link, name=""):
    return f'<a class="{name}" href="{escape(full_link(link))}">{escape(label)}</a>'


def contact_html(contact):
    parts = contact_parts(contact)
    return " | ".join(link_tag(part["text"], part["link"]) if part.get("link") else escape(part["text"]) for part in parts)


def dated_row(title, place, dates):
    left = f"<b>{escape(title)}</b> <span class='place'>| {escape(place)}</span>"
    return f"<div class='row'><div>{left}</div><div class='dates'>{escape(dates)}</div></div>"


def bullets_html(bullets):
    if not bullets:
        return ""
    return "<ul>" + "".join(f"<li>{escape(bullet)}</li>" for bullet in bullets) + "</ul>"


def summary_html(cv, words):
    return f"<p>{escape(cv['summary'])}</p>"


def education_html(cv, words):
    return "".join(dated_row(item["degree"], item["school"], date_text(item, words)) + bullets_html(item.get("bullets"))
                   for item in cv["education"])


def experience_html(cv, words):
    return "".join(dated_row(item["role"], item["company"], date_text(item, words)) + bullets_html(item.get("bullets"))
                   for item in cv["experience"])


def projects_html(cv, words):
    lines = []
    for item in cv["projects"]:
        name = link_tag(item["name"], item["link"], "link") if item.get("link") else escape(item["name"])
        note = f" ({escape(item['note'])})" if item.get("note") else ""
        lines.append(f"<p><b>{name}{note}:</b> {escape(item['text'])}</p>")
    return "".join(lines)


def rows_html(section):
    def write(cv, words):
        return "".join(f"<p><b>{escape(row['label'])}:</b> {escape(row['text'])}</p>" for row in label_rows(cv, section))
    return write


WRITERS = {"summary": summary_html, "education": education_html, "experience": experience_html, "projects": projects_html}


def cv_page(cv, theme):
    words = words_for(cv)
    style = STYLE.replace("ACCENT", theme["accent"]).replace("TEXT", theme["text"]).replace("MUTED", theme["muted"])
    direction = "rtl" if cv.get("lang") == "ar" else "ltr"
    body = [f"<h1>{escape(cv['name'])}</h1>", f"<div class='role'>{escape(cv['title'])}</div>",
            f"<div class='contact'>{contact_html(cv['contact'])}</div>"]
    for section in filled_sections(cv):
        writer = WRITERS.get(section) or rows_html(section)
        body.append(f"<h2>{escape(words[section])}</h2>{writer(cv, words)}")
    head = f"<meta charset='utf-8'><title>{escape(cv['name'])} - CV</title><style>{style}</style>"
    return f"<!doctype html><html lang='{cv.get('lang', 'en')}' dir='{direction}'><head>{head}</head><body>{''.join(body)}</body></html>"
