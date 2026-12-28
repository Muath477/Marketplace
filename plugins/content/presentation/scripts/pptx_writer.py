import tempfile
from pathlib import Path

from lxml import etree
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Pt

from deck_text import apply_digits
from pptx_parts import (
    CODE_FONT,
    DEFAULT_FONT,
    HEIGHT,
    INNER,
    MARGIN,
    PIXEL,
    WIDTH,
    Frame,
    Look,
    Palette,
    bullet_lines,
    next_paragraph,
    px,
    rgb,
    set_complex_script,
    zero_margins,
)


class Writer:
    def __init__(self, deck, base):
        self.deck = deck
        self.base = Path(base)
        self.rtl = deck.get("lang", "ar") == "ar"
        self.digits = deck.get("digits", "western")
        self.font = deck.get("pptx_font", DEFAULT_FONT)
        self.palette = Palette(deck)
        self.presentation = Presentation()
        self.presentation.slide_width = px(WIDTH)
        self.presentation.slide_height = px(HEIGHT)
        self.blank = self.presentation.slide_layouts[6]
        self.temp = Path(tempfile.mkdtemp())

    def text(self, value):
        return apply_digits(str(value), self.digits)

    def left(self, frame):
        return WIDTH - frame.x - frame.width if self.rtl else frame.x

    def start_alignment(self):
        return self.start_alignment_for(self.rtl)

    def new_slide(self, notes):
        slide = self.presentation.slides.add_slide(self.blank)
        fill = slide.background.fill
        fill.solid()
        fill.fore_color.rgb = rgb(self.palette.background)
        if notes:
            slide.notes_slide.notes_text_frame.text = notes
        return slide

    def box(self, slide, frame, fill=None, shape=MSO_SHAPE.RECTANGLE):
        left, top = px(self.left(frame)), px(frame.y)
        item = slide.shapes.add_shape(shape, left, top, px(frame.width), px(frame.height))
        item.line.fill.background()
        if fill:
            item.fill.solid()
            item.fill.fore_color.rgb = rgb(fill)
        else:
            item.fill.background()
        item.shadow.inherit = False
        return item

    def textbox(self, slide, frame):
        left, top = px(self.left(frame)), px(frame.y)
        shape = slide.shapes.add_textbox(left, top, px(frame.width), px(frame.height))
        text_frame = shape.text_frame
        text_frame.word_wrap = True
        zero_margins(text_frame)
        return shape

    def style_paragraph(self, paragraph, look, rtl, font):
        paragraph.alignment = look.align
        paragraph._p.get_or_add_pPr().set("rtl", "1" if rtl else "0")
        run = paragraph.runs[0] if paragraph.runs else paragraph.add_run()
        run.font.size = Pt(look.size * 0.75)
        run.font.bold = look.bold
        run.font.color.rgb = rgb(look.color)
        run.font.name = font
        run_properties = run._r.get_or_add_rPr()
        run_properties.set("lang", "ar-SA" if rtl else "en-US")
        set_complex_script(run_properties, font)

    def label(self, slide, value, frame, look):
        shape = self.textbox(slide, frame)
        shape.text_frame.vertical_anchor = look.anchor
        rtl = self.rtl and not look.code
        color = look.color or self.palette.foreground
        align = look.align or self.start_alignment_for(rtl)
        look = look._replace(color=color, align=align)
        font = CODE_FONT if look.code else self.font
        for index, line in enumerate(self.text(value).split("\n")):
            paragraph = next_paragraph(shape.text_frame, index)
            paragraph.add_run().text = line
            paragraph.line_spacing = look.spacing
            self.style_paragraph(paragraph, look, rtl, font)
        return shape

    def start_alignment_for(self, rtl):
        return PP_ALIGN.RIGHT if rtl else PP_ALIGN.LEFT

    def add_marker(self, paragraph, level):
        properties = paragraph._p.get_or_add_pPr()
        properties.set("marL", str(int((32 + level * 32) * PIXEL)))
        properties.set("indent", str(int(-28 * PIXEL)))
        colour = etree.SubElement(properties, qn("a:buClr"))
        accent = self.palette.accent.lstrip("#").upper()
        etree.SubElement(colour, qn("a:srgbClr")).set("val", accent)
        etree.SubElement(properties, qn("a:buChar")).set("char", "•" if level == 0 else "–")

    def fill_bullet(self, paragraph, level, value, size):
        paragraph.add_run().text = self.text(value)
        paragraph.space_after = Pt(10 if level == 0 else 6)
        paragraph.line_spacing = 1.1
        color = self.palette.foreground if level == 0 else self.palette.muted
        look = Look(size if level == 0 else size - 4, color, False, self.start_alignment())
        self.style_paragraph(paragraph, look, self.rtl, self.font)
        self.add_marker(paragraph, level)

    def bullets(self, slide, points, frame, size):
        shape = self.textbox(slide, frame)
        for index, (level, value) in enumerate(bullet_lines(points)):
            paragraph = next_paragraph(shape.text_frame, index)
            self.fill_bullet(paragraph, level, value, size)
        return shape

    def foot(self, slide, spec, number):
        align = PP_ALIGN.LEFT if self.rtl else PP_ALIGN.RIGHT
        muted = self.palette.muted
        self.label(slide, str(number), Frame(MARGIN, 668, 80, 24), Look(16, muted, align=align))
        if spec.get("source"):
            source_frame = Frame(MARGIN + 100, 668, INNER - 200, 24)
            self.label(slide, spec["source"], source_frame, Look(16, muted))

    def head(self, slide, spec, number):
        self.box(slide, Frame(0, 0, 12, HEIGHT), self.palette.accent)
        look = Look(38, bold=True, anchor=MSO_ANCHOR.MIDDLE, spacing=1.05)
        self.label(slide, spec["title"], Frame(MARGIN, 40, INNER, 110), look)
        self.foot(slide, spec, number)

    def column(self, slide, column, frame, filled):
        if filled:
            self.box(slide, Frame(frame.x, 170, frame.width, 400), self.palette.surface)
        heading = Look(26, self.palette.accent, bold=True)
        heading_frame = Frame(frame.x + 28, 194, frame.width - 56, 40)
        self.label(slide, column["heading"], heading_frame, heading)
        self.bullets(slide, column["points"], Frame(frame.x + 28, 254, frame.width - 56, 290), 24)
