import cv2
import numpy as np

from motion import camera_at, ease_back, ease_in_out, progress
from paint import as_card, dim, paste, paste_center, read_image, rounded_mask

CURSOR = np.array([[0, 0], [0, 46], [11, 36], [19, 54], [28, 50], [20, 33], [35, 32]], np.int32)


def half_sizes(image):
    levels = [image]
    while levels[-1].shape[1] > 900 and len(levels) < 3:
        levels.append(cv2.resize(levels[-1], None, fx=0.5, fy=0.5, interpolation=cv2.INTER_AREA))
    return levels


def prepare_screen(scene, slots, theme, project):
    image = read_image(project / scene["image"])[:, :, :3]
    x, y, width, height = scene.get("stage", slots["stage"])
    default_camera = [{"at": scene["start"], "x": image.shape[1] / 2, "y": 0, "zoom": 1}]
    return {
        "levels": half_sizes(image),
        "size": (image.shape[1], image.shape[0]),
        "stage": (x, y, width, height),
        "focus": (width / 2, slots["focus_y"] - y),
        "mask": rounded_mask(width, height + 80, 36)[:height] if y > 0 else None,
        "camera": scene.get("camera", default_camera),
    }


def keep_covered(offset, length, window):
    if length <= window:
        return (window - length) / 2
    return max(window - length, min(0, offset))


def view_of(ready, now):
    camera = camera_at(ready["camera"], now)
    image_width, image_height = ready["size"]
    _, _, width, height = ready["stage"]
    scale = width / image_width * camera["zoom"]
    left = keep_covered(ready["focus"][0] - camera["x"] * scale, image_width * scale, width)
    top = ready["focus"][1] - camera["y"] * scale
    top = min(0, max(height - image_height * scale, top)) if image_height * scale > height else 0
    return scale, left, top


def draw_page(ready, view, background):
    scale, left, top = view
    level = 0
    while level + 1 < len(ready["levels"]) and scale * 2 ** (level + 1) <= 1.15:
        level += 1
    factor = 2 ** level
    matrix = np.float32([[scale * factor, 0, left], [0, scale * factor, top]])
    size = (ready["stage"][2], ready["stage"][3])
    return cv2.warpAffine(ready["levels"][level], matrix, size, flags=cv2.INTER_LINEAR, borderValue=background)


def lift_part(page, ready, view, lift, now, colors):
    grow = progress(now, lift["at"], 0.35) * (1 - progress(now, lift["until"], 0.25))
    if grow <= 0:
        return page
    scale, left, top = view
    x, y, width, height = lift["box"]
    crop = ready["levels"][0][int(y):int(y + height), int(x):int(x + width)]
    size = (max(2, int(width * scale)), max(2, int(height * scale)))
    card = as_card(cv2.resize(crop, size, interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_LINEAR), 18, colors["accent"])
    room = ready["stage"][2] * 0.96 / size[0]
    bigger = 1 + max(0, min(0.1, room - 1)) * ease_back(grow)
    page = dim(page, colors["foreground"], 0.42 * grow)
    paste_center(page, card, left + (x + width / 2) * scale, top + (y + height / 2) * scale, bigger)
    return page


def cursor_place(moves, now):
    previous = moves[0]
    place = (previous["x"], previous["y"])
    for move in moves[1:]:
        p = ease_in_out(progress(now, move["at"] - 0.55, 0.5))
        place = (place[0] + (move["x"] - place[0]) * p, place[1] + (move["y"] - place[1]) * p)
    return place


def draw_cursor(page, view, moves, now, accent):
    scale, left, top = view
    x, y = cursor_place(moves, now)
    tip = (int(left + x * scale), int(top + y * scale))
    press = 0
    for move in moves:
        ring = progress(now, move["at"], 0.45) if move.get("click") else 0
        if 0 < ring < 1:
            press = max(press, 1 - ring)
            cv2.circle(page, tip, int(16 + 60 * ring), accent, max(2, int(9 * (1 - ring))), cv2.LINE_AA)
    shape = (CURSOR * (1.25 - 0.25 * press)).astype(np.int32) + tip
    cv2.fillPoly(page, [shape], (20, 20, 20), cv2.LINE_AA)
    cv2.polylines(page, [shape], True, (255, 255, 255), 4, cv2.LINE_AA)


def draw_screen(frame, scene, ready, now, theme):
    colors = theme["colors"]
    view = view_of(ready, now)
    page = draw_page(ready, view, colors["background"])
    for lift in scene.get("lift", []):
        page = lift_part(page, ready, view, lift, now, colors)
    if scene.get("cursor") and now >= scene["cursor"][0]["at"]:
        draw_cursor(page, view, scene["cursor"], now, colors["accent"])
    x, y, _, _ = ready["stage"]
    if ready["mask"] is None:
        frame[y:y + page.shape[0], x:x + page.shape[1]] = page
    else:
        paste(frame, np.dstack([page, ready["mask"]]), x, y)
