import numpy as np

from arabic_text import layout_text, word_sprite, PADDING
from paint import paste, rounded_mask

LETTERS_PER_CAPTION = 30
CAPTION_SIZE = 50


def split_sentence(sentence):
    groups, group, letters = [], [], 0
    for word in sentence["words"]:
        if group and letters + len(word["text"]) > LETTERS_PER_CAPTION:
            groups.append(group)
            group, letters = [], 0
        group.append(word)
        letters += len(word["text"]) + 1
    return groups + [group]


def caption_list(clock, hidden=()):
    captions = []
    for number, sentence in enumerate(clock.get("sentences", []), 1):
        if number in hidden:
            continue
        groups = split_sentence(sentence)
        for index, group in enumerate(groups):
            end = groups[index + 1][0]["start"] if index + 1 < len(groups) else sentence["end"] + 0.15
            captions.append({"text": " ".join(word["text"] for word in group), "start": group[0]["start"], "end": end})
    return captions


def caption_picture(text, theme, width):
    colors = theme["colors"]
    layout = layout_text(text, theme["body"], [0, 0, width, 200], CAPTION_SIZE)
    left = min(x for x, _ in layout["places"])
    top = min(y for _, y in layout["places"])
    height = int(200 - top * 2) + 36
    pill_width = int(width - left * 2) + 64
    pill = np.dstack([np.full((height, pill_width, 3), colors["caption_bg"], np.uint8), rounded_mask(pill_width, height, 26)])
    canvas = pill[:, :, :3].copy()
    for word, (x, y) in zip(layout["words"], layout["places"]):
        sprite = word_sprite(word, theme["body"], layout["size"], colors["caption_fg"])
        paste(canvas, sprite, x - left + 32 - PADDING, y - top + 18 - PADDING)
    return np.dstack([canvas, pill[:, :, 3]])


def draw_caption(frame, captions, now, theme, slots):
    for caption in captions:
        if caption["start"] <= now < caption["end"]:
            if "picture" not in caption:
                caption["picture"] = caption_picture(caption["text"], theme, slots["headline"][2])
            picture = caption["picture"]
            x = (frame.shape[1] - picture.shape[1]) / 2
            paste(frame, picture, x, slots["caption_y"] - picture.shape[0] / 2)


def srt_time(seconds):
    total = round(seconds * 1000)
    return f"{total // 3600000:02}:{total // 60000 % 60:02}:{total // 1000 % 60:02},{total % 1000:03}"


def srt_text(captions):
    rows = []
    for number, caption in enumerate(captions, 1):
        rows.append(f"{number}\n{srt_time(caption['start'])} --> {srt_time(caption['end'])}\n{caption['text']}\n")
    return "\n".join(rows)
