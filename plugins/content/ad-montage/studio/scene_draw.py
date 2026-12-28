import math

import cv2
import numpy as np

from arabic_text import word_sprite
from motion import ease_back, ease_in_out, progress
from paint import paste_center

VIRTUAL_WIDTH = 1000
SHIFT = 4


def prepare_draw(scene, slots, theme, project):
    zone = scene.get("zone", slots["zone"])
    return {"zone": zone, "scale": zone[2] / VIRTUAL_WIDTH}


def on_frame(point, ready):
    x, y = ready["zone"][:2]
    return np.array([x + point[0] * ready["scale"], y + point[1] * ready["scale"]])


def cut_path(points, p):
    lengths = [np.linalg.norm(b - a) for a, b in zip(points, points[1:])]
    left = sum(lengths) * p
    kept = [points[0]]
    for start, end, length in zip(points, points[1:], lengths):
        if left <= 0:
            break
        kept.append(start + (end - start) * min(1, left / length))
        left -= length
    return kept


def draw_line(frame, step, ready, p, theme):
    points = cut_path([on_frame(point, ready) for point in step["points"]], ease_in_out(p))
    fixed = [(np.array(points) * 2 ** SHIFT).astype(np.int32)]
    color = theme["colors"][step.get("color", "foreground")]
    cv2.polylines(frame, fixed, False, color, step.get("width", 7), cv2.LINE_AA, SHIFT)


def draw_star(frame, step, ready, p, theme):
    center = on_frame(step["pos"], ready)
    size = step.get("size", 34) * ready["scale"] * ease_back(p)
    corners = []
    for index in range(8):
        reach = size if index % 2 == 0 else size * 0.36
        angle = math.pi / 4 * index
        corners.append(center + reach * np.array([math.sin(angle), -math.cos(angle)]))
    fixed = (np.array(corners) * 2 ** SHIFT).astype(np.int32)
    cv2.fillPoly(frame, [fixed], theme["colors"][step.get("color", "accent")], cv2.LINE_AA, SHIFT)
    if p < 1:
        glow = int(size * (1 + 1.4 * p))
        cv2.circle(frame, tuple(int(v) for v in center), glow, theme["colors"]["accent"], max(1, int(6 * (1 - p))), cv2.LINE_AA)


def draw_label(frame, step, ready, p, theme, text=None):
    size = int(step.get("size", 44) * ready["scale"])
    color = theme["colors"][step.get("color", "foreground")]
    sprite = word_sprite(text or step["text"], theme["display"], size, color)
    center = on_frame(step["pos"], ready)
    paste_center(frame, sprite, center[0], center[1], 0.9 + 0.1 * ease_back(p), min(1, p * 2))


def draw_count(frame, step, ready, p, theme):
    first, last = step.get("from", 0), step["to"]
    value = round(first + (last - first) * ease_in_out(p))
    text = step.get("text", "{n}").replace("{n}", str(value))
    draw_label(frame, step, ready, 1, theme, text)


SHAPES = {"line": draw_line, "star": draw_star, "label": draw_label, "count": draw_count}
SECONDS = {"line": 0.6, "star": 0.4, "label": 0.3, "count": 1.0}


def draw_drawing(frame, scene, ready, now, theme):
    for step in scene["steps"]:
        p = progress(now, step["at"], step.get("for", SECONDS[step["shape"]]))
        if p > 0:
            SHAPES[step["shape"]](frame, step, ready, p, theme)
