import docx
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.shared import Mm, Pt

from cv_words import contact_parts, date_text, filled_sections, label_rows, words_for
from docx_lines import add_line, add_link, add_rule, add_text

TEXT_WIDTH = Mm(185)


def write_top(document, cv, theme, rtl):
    contact = cv["contact"]
    add_text(add_line(document, rtl, center=True), cv["name"].upper(), rtl, True, size=18, color=theme["accent"])
    add_text(add_line(document, rtl, center=True), cv["title"], rtl, True, size=11)
    line = add_line(document, rtl, center=True)
    for index, part in enumerate(contact_parts(contact)):
        if index:
            add_text(line, " | ", rtl, color=theme["muted"])
        if part.get("link"):
            add_link(line, part["text"], part["link"], rtl, 10, theme["accent"])
        else:
            add_text(line, part["text"], rtl, color=theme["muted"])
    add_rule(line, theme["accent"], "12")


def write_dated(document, entry, names, words, theme, rtl):
    line = add_line(document, rtl)
    line.paragraph_format.keep_with_next = True
    line.paragraph_format.tab_stops.add_tab_stop(TEXT_WIDTH, WD_TAB_ALIGNMENT.RIGHT)
    add_text(line, entry[names[0]], rtl, bold=True)
    add_text(line, f" | {entry[names[1]]}", rtl, italic=True, color=theme["muted"])
    add_text(line, f"\t{date_text(entry, words)}", rtl, bold=True, color=theme["accent"])
    for bullet in entry.get("bullets", []):
        add_text(add_line(document, rtl, style="List Bullet"), bullet, rtl)


def write_row(document, row, theme, rtl):
    line = add_line(document, rtl)
    label = row.get("label") or row["name"]
    if row.get("link"):
        add_link(line, label, row["link"], rtl, 10, theme["accent"])
    else:
        add_text(line, label, rtl, bold=True)
    note = f" ({row['note']})" if row.get("note") else ""
    add_text(line, f"{note}: ", rtl, bold=True)
    add_text(line, row["text"], rtl)


def write_section(document, cv, section, words, theme, rtl):
    if section == "summary":
        add_text(add_line(document, rtl), cv["summary"], rtl)
        return
    if section in ("education", "experience"):
        names = ("degree", "school") if section == "education" else ("role", "company")
        for entry in cv[section]:
            write_dated(document, entry, names, words, theme, rtl)
        return
    for row in label_rows(cv, section):
        write_row(document, row, theme, rtl)


def cv_document(cv, theme):
    rtl, words = cv.get("lang") == "ar", words_for(cv)
    document = docx.Document()
    page = document.sections[0]
    page.page_width, page.page_height = Mm(210), Mm(297)
    page.left_margin = page.right_margin = Mm(12.5)
    page.top_margin = page.bottom_margin = Mm(11)
    document.core_properties.author = document.core_properties.title = cv["name"]
    document.core_properties.comments = ""
    write_top(document, cv, theme, rtl)
    for section in filled_sections(cv):
        line = add_line(document, rtl)
        line.paragraph_format.space_before = Pt(5)
        line.paragraph_format.keep_with_next = True
        add_text(line, words[section].upper(), rtl, True, size=10.5, color=theme["accent"])
        add_rule(line, theme["accent"])
        write_section(document, cv, section, words, theme, rtl)
    return document
