import re
from pathlib import Path

import numpy

from deck_colors import contrast_ratio
from rules_core import ARABIC_LETTERS, MIN_QR_PX, finding, snippet

PLACEHOLDERS = re.compile(r"lorem|ipsum|todo|xxx|اكتب هنا|عنوان الشريحة|نص تجريبي|placeholder|click to add", re.I)


def image_size_problem(image, label, number):
    width, shown = image["naturalWidth"], image["displayWidth"]
    if width and width < shown * 0.6:
        message = f"image {label} is {width}px wide shown at {shown:.0f}px; it will look soft"
        return finding("BLOCKER", "image-resolution", message, number)
    if width and width < shown:
        return finding("warn", "image-resolution", f"image {label} is smaller than the space it fills", number)
    return None


def check_image(image, number):
    label = Path(image["src"]).name
    if not image["loaded"]:
        return [finding("BLOCKER", "image-missing", f"image {label} did not load; check the path", number)]
    if image["decorative"]:
        return []
    found = []
    if not image["alt"].strip():
        found.append(finding("BLOCKER", "alt-text", f"image {label} has no alt text", number))
    size_problem = image_size_problem(image, label, number)
    return found + [size_problem] if size_problem else found


def check_images(slide):
    found = []
    for image in slide["images"]:
        found += check_image(image, slide["index"])
    return found


def worst_contrast(text_rgb, region):
    pixels = region.reshape(-1, 3)
    lows, highs = numpy.percentile(pixels, [2, 98], axis=0)
    inside = pixels[numpy.all((pixels >= lows) & (pixels <= highs), axis=1)]
    candidates = inside if len(inside) else pixels
    sample = candidates[:: max(1, len(candidates) // 400)]
    return min(contrast_ratio(text_rgb, tuple(int(channel) for channel in pixel)) for pixel in sample)


def text_region(rect, backdrop):
    height, width = backdrop.shape[:2]
    left, top = max(0, int(rect["left"])), max(0, int(rect["top"]))
    right, bottom = min(width, int(rect["right"]) + 1), min(height, int(rect["bottom"]) + 1)
    if right - left < 2 or bottom - top < 2:
        return None
    return backdrop[top:bottom, left:right]


def needed_contrast(entry):
    large = entry["fontPx"] >= 24 or (entry["fontPx"] >= 18.66 and entry["weight"] >= 700)
    return 3.0 if large else 4.5


def check_contrast(slide, backdrop):
    found = []
    for entry in slide["texts"]:
        region = text_region(entry["rect"], backdrop)
        if region is None:
            continue
        ratio = worst_contrast(entry["color"], region)
        needed = needed_contrast(entry)
        if ratio < needed:
            message = f"'{snippet(entry['text'])}' has contrast {ratio:.2f}:1, needs {needed}:1"
            found.append(finding("BLOCKER", "contrast", message, slide["index"]))
    return found


def arabic_style_problems(entry, number):
    found = []
    name = snippet(entry["text"])
    if entry["letterSpacingPx"] != 0:
        found.append(finding("BLOCKER", "arabic", f"letter-spacing on Arabic text '{name}' breaks letter joining", number))
    if entry["fontStyle"] == "italic":
        found.append(finding("warn", "arabic", f"italic on Arabic text '{name}' is a fake slant", number))
    floor = 1.15 if entry["role"] == "title" else 1.35
    if entry["lineHeightRatio"] < floor:
        message = f"line height {entry['lineHeightRatio']:.2f} on '{name}' is tight for Arabic marks"
        found.append(finding("warn", "arabic", message, number))
    return found


def arabic_text_problems(text, number):
    found = []
    name = snippet(text)
    if "ـ" in text:
        found.append(finding("warn", "arabic", f"tatweel stretching in '{name}'", number))
    if re.search(r"[?,;]", text):
        found.append(finding("warn", "arabic", f"Latin punctuation in Arabic text '{name}'; use ؟ ، ؛", number))
    return found


def check_arabic(slide):
    found = []
    for entry in slide["texts"]:
        if not ARABIC_LETTERS.search(entry["text"]) or entry["role"] == "code":
            continue
        found += arabic_style_problems(entry, slide["index"])
        found += arabic_text_problems(entry["text"], slide["index"])
    return found


def check_qr(slide, decoded):
    found = []
    for index, qr in enumerate(slide["qrs"]):
        size = qr["rect"]["right"] - qr["rect"]["left"]
        if size < MIN_QR_PX:
            found.append(finding("BLOCKER", "qr", f"QR code is {size:.0f}px wide, needs {MIN_QR_PX}px or more", slide["index"]))
        result = decoded[index] if index < len(decoded) else ""
        if result != qr["url"]:
            message = f"QR code decodes to '{result or 'nothing'}', expected {qr['url']}"
            found.append(finding("BLOCKER", "qr", message, slide["index"]))
    return found


def check_placeholders(slide):
    return [
        finding("BLOCKER", "content", f"placeholder text left in '{snippet(entry['text'])}'", slide["index"])
        for entry in slide["texts"]
        if PLACEHOLDERS.search(entry["text"])
    ]
