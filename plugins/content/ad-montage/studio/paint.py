import cv2
import numpy as np

EDGE = 4


def rounded_mask(width, height, radius):
    mask = np.zeros((height, width), np.uint8)
    r = int(min(radius, width // 2, height // 2))
    cv2.rectangle(mask, (r, 0), (width - r - 1, height - 1), 255, -1)
    cv2.rectangle(mask, (0, r), (width - 1, height - r - 1), 255, -1)
    for x in (r, width - r - 1):
        for y in (r, height - r - 1):
            cv2.circle(mask, (x, y), r, 255, -1, cv2.LINE_AA)
    return mask


def visible_part(frame, sprite, x, y):
    left, top = max(0, x), max(0, y)
    right = min(frame.shape[1], x + sprite.shape[1])
    bottom = min(frame.shape[0], y + sprite.shape[0])
    if right <= left or bottom <= top:
        return None
    return (slice(top, bottom), slice(left, right)), (slice(top - y, bottom - y), slice(left - x, right - x))


def paste(frame, sprite, x, y, alpha=1.0):
    parts = visible_part(frame, sprite, int(round(x)), int(round(y)))
    if parts is None or alpha <= 0.004:
        return
    target, source = parts
    patch = sprite[source]
    weight = patch[:, :, 3].astype(np.float32) * (alpha / 255)
    color = np.ascontiguousarray(patch[:, :, :3])
    under = np.ascontiguousarray(frame[target])
    frame[target] = cv2.blendLinear(color, under, weight, 1 - weight)


def scaled(sprite, scale):
    if abs(scale - 1) < 0.003:
        return sprite
    size = (max(1, int(sprite.shape[1] * scale)), max(1, int(sprite.shape[0] * scale)))
    return cv2.resize(sprite, size, interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_LINEAR)


def paste_center(frame, sprite, cx, cy, scale=1.0, alpha=1.0):
    image = scaled(sprite, scale)
    paste(frame, image, cx - image.shape[1] / 2, cy - image.shape[0] / 2, alpha)


def fit_image(image, width, height):
    scale = min(width / image.shape[1], height / image.shape[0])
    size = (int(image.shape[1] * scale), int(image.shape[0] * scale))
    method = cv2.INTER_AREA if scale < 1 else cv2.INTER_CUBIC
    return cv2.resize(image, size, interpolation=method)


def as_card(image, radius, edge=None):
    height, width = image.shape[:2]
    mask, picture = rounded_mask(width, height, radius), image[:, :, :3].copy()
    if edge is not None:
        inside = np.zeros_like(mask)
        inside[EDGE:-EDGE, EDGE:-EDGE] = rounded_mask(width - EDGE * 2, height - EDGE * 2, radius - EDGE)
        picture[inside < 128] = edge
    return np.dstack([picture, mask])


def read_image(path):
    image = cv2.imread(str(path), cv2.IMREAD_UNCHANGED)
    if image is None:
        raise SystemExit(f"cannot read image {path}")
    if image.ndim == 2:
        image = cv2.cvtColor(image, cv2.COLOR_GRAY2BGR)
    if image.shape[2] == 4:
        return cv2.cvtColor(image, cv2.COLOR_BGRA2RGBA)
    return cv2.cvtColor(image, cv2.COLOR_BGR2RGB)


def dim(frame, color, amount):
    veil = np.full_like(frame, color)
    return cv2.addWeighted(veil, amount, frame, 1 - amount, 0)
