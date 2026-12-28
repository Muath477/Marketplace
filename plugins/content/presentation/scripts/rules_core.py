import re

SLIDE_WIDTH = 1280
SLIDE_HEIGHT = 720
EDGE_MARGIN = 36
MIN_TITLE_PX = 36
MIN_BODY_PX = 24
MIN_FINE_PX = 16
MIN_CODE_PX = 20
MIN_CHART_TEXT_PX = 20
MIN_QR_PX = 180
WORDS_WARN = 45
WORDS_BLOCK = 70
MAX_POINTS = 6
MAX_POINT_WORDS = 18
MAX_TITLE_WORDS = 14
MAX_CODE_LINES = 12
SPOKEN_WORDS_PER_MINUTE = 120
ARABIC_LETTERS = re.compile(r"[؀-ۿ]")
ARABIC_INDIC_DIGITS = re.compile(r"[٠-٩]")
WESTERN_DIGITS = re.compile(r"[0-9]")
GENERIC_TITLES = {
    "مقدمة", "نظرة عامة", "ملخص", "الخلاصة", "خاتمة", "شكرا", "شكرًا", "شكرا لكم", "أسئلة", "أسئلة؟", "الأسئلة",
    "introduction", "overview", "summary", "conclusion", "background",
    "thank you", "thanks", "questions", "q&a", "agenda",
}
GENERIC_GRACE = {"title", "section", "agenda", "quote", "image", "closing", "statement"}
SOURCE_LAYOUTS = {"chart", "big-number", "table", "quote"}
SKIP_NOTES_LAYOUTS = {"title", "section", "agenda"}
SKIP_COUNT_LAYOUTS = {"title", "section", "agenda", "closing"}
BARE_LAYOUTS = ("title", "section", "statement", "quote", "closing", "image")


def finding(level, rule, message, slide=None):
    where = f"slide {slide}: " if slide else ""
    return {"level": level, "rule": rule, "message": where + message, "slide": slide}


def snippet(text):
    return text.strip().replace("\n", " ")[:28]


def word_count(text):
    return len(text.split())
