from typing import NamedTuple

from lxml import etree
from pptx.dml.color import RGBColor
from pptx.enum.text import MSO_ANCHOR
from pptx.oxml.ns import qn
from pptx.util import Emu

from deck_theme import DEFAULT_THEME, mix_hex, readable_mix, resolve_theme
from deck_colors import readable_text_on

PIXEL = 9525
WIDTH, HEIGHT = 1280, 720
MARGIN = 72
INNER = WIDTH - 2 * MARGIN
DEFAULT_FONT = "Arial"
CODE_FONT = "Courier New"


class Frame(NamedTuple):
    x: float
    y: float
    width: float
    height: float


class Look(NamedTuple):
    size: int
    color: str = None
    bold: bool = False
    align: object = None
    anchor: object = MSO_ANCHOR.TOP
    code: bool = False
    spacing: float = 1.15


def px(value):
    return Emu(int(value * PIXEL))


def rgb(hex_value):
    return RGBColor.from_string(hex_value.lstrip("#").upper())


class Palette:
    def __init__(self, deck):
        theme = resolve_theme(deck.get("theme", DEFAULT_THEME))
        self.background = theme["background"]
        self.foreground = theme["foreground"]
        self.accent = theme["accent"]
        self.on_accent = readable_text_on(self.accent)
        self.surface = mix_hex(self.foreground, self.background, 0.08)
        self.muted = readable_mix(self.foreground, self.background, self.surface, 4.6, 0.6)


def set_complex_script(run_properties, font):
    for old in run_properties.findall(qn("a:cs")):
        run_properties.remove(old)
    etree.SubElement(run_properties, qn("a:cs")).set("typeface", font)


def next_paragraph(text_frame, index):
    return text_frame.paragraphs[0] if index == 0 else text_frame.add_paragraph()


def zero_margins(text_frame):
    text_frame.margin_left = text_frame.margin_right = 0
    text_frame.margin_top = text_frame.margin_bottom = 0


def bullet_lines(points):
    lines = []
    for point in points:
        is_plain = isinstance(point, str)
        text, subs = (point, []) if is_plain else (point["text"], point.get("sub", []))
        lines.append((0, text))
        lines.extend((1, sub) for sub in subs)
    return lines
