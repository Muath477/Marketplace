import math

from motion import blend, ease_in_out, progress
from paint import as_card, fit_image, paste_center, read_image

PEEK = 34
SWAP_SECONDS = 0.45


def prepare_cards(scene, slots, theme, project):
    _, _, width, height = scene.get("zone", slots["zone"])
    images = [fit_image(read_image(project / card["image"]), width, height) for card in scene["cards"]]
    return {"zone": scene.get("zone", slots["zone"]), "images": [as_card(image, 26, theme["colors"]["accent"]) for image in images]}


def deck_place(index, step, zone):
    x, y, width, height = zone
    depth = step - index
    center = (x + width / 2, y + height / 2)
    if depth < 0:
        return center[0], center[1] + height * 1.3, 1.0, 0.0
    if depth > 3:
        return center[0], center[1] - PEEK * 3, 0.82, 0.0
    return center[0], center[1] - PEEK * depth, 1 - 0.06 * depth, 1 - 0.18 * depth


def grid_place(index, count, zone, image):
    x, y, width, height = zone
    columns = 1 if count < 3 else 2
    rows = math.ceil(count / columns)
    cell_width, cell_height = width / columns, height / rows
    column = columns - 1 - index % columns
    scale = min(cell_width * 0.95 / image.shape[1], cell_height * 0.93 / image.shape[0])
    pitch = min(cell_height, image.shape[0] * scale * 1.1)
    return x + cell_width * (column + 0.5), y + height / 2 + pitch * (index // columns - (rows - 1) / 2), scale, 1.0


def mix(first, second, p):
    return tuple(blend(a, b, p) for a, b in zip(first, second))


def card_place(index, scene, ready, now):
    cards, zone = scene["cards"], ready["zone"]
    place = deck_place(index, -1, zone)
    for step, card in enumerate(cards):
        p = ease_in_out(progress(now, card["at"], SWAP_SECONDS))
        place = mix(place, deck_place(index, step, zone), p)
    if "gather" in scene:
        p = ease_in_out(progress(now, scene["gather"], 0.6))
        place = mix(place, grid_place(index, len(cards), zone, ready["images"][index]), p)
    return place


def draw_cards(frame, scene, ready, now, theme):
    for index, image in enumerate(ready["images"]):
        x, y, scale, alpha = card_place(index, scene, ready, now)
        paste_center(frame, image, x, y, scale, alpha)
