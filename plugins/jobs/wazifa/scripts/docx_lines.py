from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.opc.constants import RELATIONSHIP_TYPE
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor

from cv_words import full_link

FONT = "Arial"


def add_text(line, text, rtl, bold=False, italic=False, size=10, color=None):
    run = line.add_run(text)
    run.bold, run.italic = bold, italic
    run.font.size, run.font.name = Pt(size), FONT
    if color:
        run.font.color.rgb = RGBColor.from_string(color.lstrip("#").upper())
    properties = run._r.get_or_add_rPr()
    properties.rFonts.set(qn("w:cs"), FONT)
    if rtl:
        run.font.rtl, run.font.cs_bold = True, bold
        arabic_size = OxmlElement("w:szCs")
        arabic_size.set(qn("w:val"), str(int(size * 2)))
        properties.find(qn("w:sz")).addnext(arabic_size)
    return run


def add_link(line, text, link, rtl, size, color):
    run = add_text(line, text, rtl, bold=True, size=size, color=color)
    run.underline = True
    target = line.part.relate_to(full_link(link), RELATIONSHIP_TYPE.HYPERLINK, is_external=True)
    holder = OxmlElement("w:hyperlink")
    holder.set(qn("r:id"), target)
    run._r.addprevious(holder)
    holder.append(run._r)


def add_line(document, rtl, style=None, center=False):
    line = document.add_paragraph(style=style)
    line.paragraph_format.space_before = Pt(0)
    line.paragraph_format.space_after = Pt(1.5)
    if rtl:
        line._p.get_or_add_pPr().insert_element_before(OxmlElement("w:bidi"), "w:spacing", "w:ind", "w:jc")
    if center:
        line.alignment = WD_ALIGN_PARAGRAPH.CENTER
    return line


def add_rule(line, color, thickness="10"):
    borders, bottom = OxmlElement("w:pBdr"), OxmlElement("w:bottom")
    for name, value in {"val": "single", "sz": thickness, "space": "1", "color": color.lstrip("#")}.items():
        bottom.set(qn(f"w:{name}"), value)
    borders.append(bottom)
    line._p.get_or_add_pPr().insert_element_before(borders, "w:shd", "w:tabs", "w:bidi", "w:spacing", "w:ind", "w:jc")
