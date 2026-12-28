from arabic_text import layout_text, word_sprite, PADDING
from motion import ease_back, progress
from paint import paste_center

WORD_STEP = 0.07
WORD_SECONDS = 0.28


def spoken_words(headline, clock):
    sentence = clock["sentences"][headline["say"] - 1]
    return headline.get("text") or sentence["text"], sentence["words"]


def word_moments(headline, clock, count):
    if "say" in headline:
        times = [word["start"] for word in spoken_words(headline, clock)[1]]
        if len(times) == count:
            return times
        return [times[0] + index * WORD_STEP for index in range(count)]
    return [headline["at"] + index * WORD_STEP for index in range(count)]


def accent_words(accent):
    if isinstance(accent, str):
        return accent.split()
    return [word for phrase in accent for word in phrase.split()]


def prepare_headline(headline, box, theme, clock, largest=96):
    text = headline.get("text") or spoken_words(headline, clock)[0]
    layout = layout_text(text, theme["display"], box, largest)
    accents = set(accent_words(headline.get("accent", "")))
    colors = theme["colors"]
    layout["colors"] = [colors["accent"] if word.strip("،.؟!") in accents else colors["foreground"] for word in layout["words"]]
    layout["moments"] = word_moments(headline, clock, len(layout["words"]))
    layout["until"] = headline.get("until", float("inf"))
    layout["path"] = theme["display"]
    return layout


def draw_headline(frame, layout, now):
    if now >= layout["until"]:
        return
    rows = zip(layout["words"], layout["places"], layout["colors"], layout["moments"])
    for word, (x, y), color, moment in rows:
        p = progress(now, moment, WORD_SECONDS)
        if p <= 0:
            continue
        sprite = word_sprite(word, layout["path"], layout["size"], color)
        cx = x - PADDING + sprite.shape[1] / 2
        cy = y - PADDING + sprite.shape[0] / 2 + (1 - p) * 26
        paste_center(frame, sprite, cx, cy, 0.86 + 0.14 * ease_back(p), p)
