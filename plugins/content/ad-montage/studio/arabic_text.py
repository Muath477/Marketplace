import re
from functools import lru_cache

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ARABIC = re.compile(r"[\u0600-\u06FF]")
LINE_HEIGHT = 1.45
PADDING = 14


@lru_cache(maxsize=64)
def load_font(path, size):
    font = ImageFont.truetype(path, size, layout_engine=ImageFont.Layout.RAQM)
    if "NotoKufi" in path:
        font.set_variation_by_axes([800])
    return font


def is_arabic(text):
    return bool(ARABIC.search(text))


def word_width(word, path, size):
    return load_font(path, size).getlength(word)


@lru_cache(maxsize=2048)
def word_sprite(word, path, size, color):
    width = int(word_width(word, path, size)) + PADDING * 2
    height = int(size * LINE_HEIGHT) + PADDING * 2
    image = Image.new("RGBA", (width, height), (*color, 0))
    middle = (width / 2, height / 2)
    ImageDraw.Draw(image).text(middle, word, font=load_font(path, size), fill=(*color, 255), anchor="mm")
    return np.array(image)


def break_lines(words, path, size, width):
    space = size * 0.28
    lines, line, used = [], [], 0
    for index, word in enumerate(words):
        length = word_width(word, path, size)
        if line and used + space + length > width:
            lines.append(line)
            line, used = [], 0
        line.append(index)
        used += length + (space if len(line) > 1 else 0)
    return lines + [line]


def balance_lines(words, path, size, width):
    lines = break_lines(words, path, size, width)
    for tighter in range(int(width) - 20, int(width * 0.5), -20):
        tried = break_lines(words, path, size, tighter)
        if len(tried) > len(lines):
            break
        lines = tried
    return lines


def fit_size(words, path, box, largest, smallest=34):
    for size in range(largest, smallest, -2):
        lines = break_lines(words, path, size, box[2])
        widest = max(word_width(word, path, size) for word in words)
        if len(lines) * size * LINE_HEIGHT <= box[3] and widest <= box[2]:
            return size, balance_lines(words, path, size, box[2])
    return smallest, break_lines(words, path, smallest, box[2])


def right_to_left_order(line, words):
    ordered, latin_run = [], []
    for index in line:
        if is_arabic(words[index]):
            ordered += latin_run[::-1] + [index]
            latin_run = []
        else:
            latin_run.append(index)
    return ordered + latin_run[::-1]


def place_line(line, words, path, size, box, y):
    space = size * 0.28
    total = sum(word_width(words[i], path, size) for i in line) + space * (len(line) - 1)
    rtl = is_arabic(" ".join(words))
    order = right_to_left_order(line, words) if rtl else line
    cursor = box[0] + (box[2] - total) / 2
    places = {}
    for index in (order[::-1] if rtl else order):
        places[index] = (cursor, y)
        cursor += word_width(words[index], path, size) + space
    return places


def layout_text(text, path, box, largest=104):
    words = text.split()
    size, lines = fit_size(words, path, box, largest)
    top = box[1] + (box[3] - len(lines) * size * LINE_HEIGHT) / 2
    places = {}
    for row, line in enumerate(lines):
        places.update(place_line(line, words, path, size, box, top + row * size * LINE_HEIGHT))
    return {"words": words, "size": size, "places": [places[i] for i in range(len(words))]}
