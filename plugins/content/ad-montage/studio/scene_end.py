import cv2
import numpy as np

from headline import draw_headline, prepare_headline
from motion import ease_back, progress
from paint import as_card, fit_image, paste_center, read_image

QR_SHARE = 0.4


def qr_picture(url, side):
    code = cv2.QRCodeEncoder_create().encode(url)
    code = cv2.copyMakeBorder(code, 3, 3, 3, 3, cv2.BORDER_CONSTANT, value=255)
    code = cv2.resize(code, (side, side), interpolation=cv2.INTER_NEAREST)
    return as_card(cv2.cvtColor(code, cv2.COLOR_GRAY2RGB), 22)


def with_alpha(image):
    if image.shape[2] == 4:
        return image
    return np.dstack([image, np.full(image.shape[:2], 255, np.uint8)])


def prepare_end(scene, slots, theme, project):
    x, y, width, height = slots["words"]
    at = scene["start"]
    logo_height = int(height * 0.16)
    line_box = [x, y + int(height * 0.18), width, int(height * 0.26)]
    url_box = [x, y + int(height * (0.9 if scene.get("qr") else 0.5)), width, int(height * 0.1)]
    qr_side = int(height * QR_SHARE)
    ready = {"center": x + width / 2, "top": y, "height": height, "logo": None, "qr": None}
    if scene.get("logo"):
        ready["logo"] = with_alpha(fit_image(read_image(project / scene["logo"]), width, logo_height))
    if scene.get("qr"):
        ready["qr"] = qr_picture(scene["qr"], qr_side)
    ready["line"] = prepare_headline({"text": scene["line"], "at": at + 0.15, "accent": scene.get("accent", "")}, line_box, theme, {})
    if scene.get("url"):
        ready["url"] = prepare_headline({"text": scene["url"], "at": at + 0.4}, url_box, theme, {}, 52)
    return ready


def draw_end(frame, scene, ready, now, theme):
    p = progress(now, scene["start"], 0.35)
    if ready["logo"] is not None:
        paste_center(frame, ready["logo"], ready["center"], ready["top"] + ready["height"] * 0.08, 0.9 + 0.1 * ease_back(p), p)
    draw_headline(frame, ready["line"], now)
    if ready["qr"] is not None:
        shown = progress(now, scene["start"] + 0.3, 0.35)
        paste_center(frame, ready["qr"], ready["center"], ready["top"] + ready["height"] * 0.67, 0.9 + 0.1 * ease_back(shown), shown)
    if ready.get("url"):
        draw_headline(frame, ready["url"], now)
