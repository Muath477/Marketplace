import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import numpy

from poster_colors import contrast_ratio, luminance
from poster_qr import decode_image
from poster_sizes import (
    MIN_FINE_PRINT_PT,
    MM_PER_INCH,
    min_body_pt,
    min_headline_pt,
    min_qr_mm,
    required_dpi,
)

CSS_DPI = 96
ARABIC_LETTERS = re.compile(r"[؀-ۿ]")
ARABIC_INDIC_DIGITS = re.compile(r"[٠-٩]")
WESTERN_DIGITS = re.compile(r"[0-9]")
PLACEHOLDERS = re.compile(r"lorem|ipsum|todo|xxx|اكتب هنا|عنوان الملصق|نص تجريبي|placeholder", re.I)
GENERIC_FAMILIES = {"sans-serif", "serif", "monospace", "system-ui"}
MAX_HEADLINE_WORDS = 9
MAX_TOTAL_WORDS = 60
MIN_HEADLINE_TO_BODY_RATIO = 2.5
MAX_DISTINCT_SIZES = 6
SCREEN_MIN_QR_MM = 140 * MM_PER_INCH / CSS_DPI


def px_to_mm(pixels):
    return pixels * MM_PER_INCH / CSS_DPI


def px_to_pt(pixels):
    return pixels * 0.75


def snippet(text):
    return text.strip().replace("\n", " ")[:28]


def finding(level, rule, message):
    return {"level": level, "rule": rule, "message": message}


def check_geometry(data):
    poster = data["poster"]
    expected_width = poster["trimWidthMm"] + 2 * poster["bleedMm"]
    expected_height = poster["trimHeightMm"] + 2 * poster["bleedMm"]
    found = []
    if abs(px_to_mm(poster["width"]) - expected_width) > 0.5 or abs(px_to_mm(poster["height"]) - expected_height) > 0.5:
        found.append(finding("BLOCKER", "size", f"poster renders {px_to_mm(poster['width']):.1f} x {px_to_mm(poster['height']):.1f} mm, expected {expected_width:.1f} x {expected_height:.1f} mm"))
    if poster["medium"] == "print" and poster["bleedMm"] < 3:
        found.append(finding("warn", "bleed", f"bleed is {poster['bleedMm']} mm; printers usually ask for 3 mm"))
    return found


def check_safe_area(data):
    poster = data["poster"]
    bleed_px = poster["bleedMm"] * CSS_DPI / MM_PER_INCH
    safe_px = (poster["bleedMm"] + poster["safeMm"]) * CSS_DPI / MM_PER_INCH
    found = []
    boxes = [(item["text"], item["rect"]) for item in data["texts"]]
    boxes += [("QR code", qr["rect"]) for qr in data["qrs"]]
    boxes += [("logo", image["rect"]) for image in data["images"] if image["isLogo"]]
    for name, rect in boxes:
        outside_trim = rect["left"] < bleed_px - 0.5 or rect["top"] < bleed_px - 0.5 or rect["right"] > poster["width"] - bleed_px + 0.5 or rect["bottom"] > poster["height"] - bleed_px + 0.5
        outside_safe = rect["left"] < safe_px - 0.5 or rect["top"] < safe_px - 0.5 or rect["right"] > poster["width"] - safe_px + 0.5 or rect["bottom"] > poster["height"] - safe_px + 0.5
        if outside_trim:
            found.append(finding("BLOCKER", "safe-area", f"'{snippet(name)}' reaches past the trim line and will be cut"))
        elif outside_safe:
            found.append(finding("warn", "safe-area", f"'{snippet(name)}' sits inside the {poster['safeMm']} mm safe margin"))
    return found


def check_overflow(data):
    if data["safeAreaOverflow"]:
        return [finding("BLOCKER", "overflow", "content is taller or wider than the safe area; shorten the text or lower the headline scale")]
    return []


def overlap_area(first, second):
    width = min(first["right"], second["right"]) - max(first["left"], second["left"])
    height = min(first["bottom"], second["bottom"]) - max(first["top"], second["top"])
    if width <= 0 or height <= 0:
        return 0
    return width * height


def area(rect):
    return (rect["right"] - rect["left"]) * (rect["bottom"] - rect["top"])


def check_overlap(data):
    found = []
    items = [(item["text"], item["rect"]) for item in data["texts"] if not item["insideQr"]]
    items += [("QR code", qr["rect"]) for qr in data["qrs"]]
    for index, (first_name, first_rect) in enumerate(items):
        for second_name, second_rect in items[index + 1:]:
            smaller = min(area(first_rect), area(second_rect))
            if smaller > 0 and overlap_area(first_rect, second_rect) / smaller > 0.05:
                found.append(finding("BLOCKER", "overlap", f"'{snippet(first_name)}' overlaps '{snippet(second_name)}'"))
    return found


def check_type_sizes(data):
    distance = data["poster"]["distanceM"]
    found = []
    headline_sizes, body_sizes, all_sizes = [], [], set()
    for item in data["texts"]:
        size_pt = px_to_pt(item["fontPx"])
        all_sizes.add(round(size_pt))
        if item["role"] == "headline":
            headline_sizes.append(size_pt)
            if size_pt < min_headline_pt(distance):
                found.append(finding("BLOCKER", "type-size", f"headline is {size_pt:.0f} pt, needs {min_headline_pt(distance):.0f} pt or more at {distance} m"))
        elif item["role"] == "fine":
            if size_pt < MIN_FINE_PRINT_PT:
                found.append(finding("BLOCKER", "type-size", f"fine print '{snippet(item['text'])}' is {size_pt:.1f} pt, needs {MIN_FINE_PRINT_PT} pt or more"))
        else:
            body_sizes.append(size_pt)
            if size_pt < min_body_pt(distance):
                found.append(finding("BLOCKER", "type-size", f"'{snippet(item['text'])}' is {size_pt:.0f} pt, needs {min_body_pt(distance):.0f} pt or more at {distance} m"))
    if headline_sizes and body_sizes and max(headline_sizes) / max(body_sizes) < MIN_HEADLINE_TO_BODY_RATIO:
        found.append(finding("warn", "hierarchy", f"headline is only {max(headline_sizes) / max(body_sizes):.1f}x the largest body text; aim for {MIN_HEADLINE_TO_BODY_RATIO}x or more"))
    if len(all_sizes) > MAX_DISTINCT_SIZES:
        found.append(finding("warn", "hierarchy", f"{len(all_sizes)} different type sizes; keep it to {MAX_DISTINCT_SIZES} or fewer"))
    return found


def worst_contrast(text_rgb, region):
    pixels = region.reshape(-1, 3)
    lows, highs = numpy.percentile(pixels, [2, 98], axis=0)
    inside = pixels[numpy.all((pixels >= lows) & (pixels <= highs), axis=1)]
    candidates = inside if len(inside) else pixels
    sample = candidates[:: max(1, len(candidates) // 400)]
    return min(contrast_ratio(text_rgb, tuple(int(channel) for channel in pixel)) for pixel in sample)


def check_contrast(data, backdrop):
    found = []
    height, width = backdrop.shape[:2]
    for item in data["texts"]:
        rect = item["rect"]
        left, top = max(0, int(rect["left"])), max(0, int(rect["top"]))
        right, bottom = min(width, int(rect["right"]) + 1), min(height, int(rect["bottom"]) + 1)
        if right - left < 2 or bottom - top < 2:
            continue
        ratio = worst_contrast(item["color"], backdrop[top:bottom, left:right])
        size_pt = px_to_pt(item["fontPx"])
        large = size_pt >= 18 or (size_pt >= 14 and item["weight"] >= 700)
        needed = 3.0 if large else 4.5
        if ratio < needed:
            found.append(finding("BLOCKER", "contrast", f"'{snippet(item['text'])}' has contrast {ratio:.2f}:1 on its background, needs {needed}:1"))
    return found


def check_images(data):
    poster = data["poster"]
    needed = 96 if poster["medium"] == "screen" else required_dpi(poster["distanceM"])
    found = []
    for image in data["images"]:
        if image["isSvg"] or image["naturalWidth"] == 0:
            continue
        rect = image["rect"]
        width_px, height_px = rect["right"] - rect["left"], rect["bottom"] - rect["top"]
        if image["isLogo"]:
            scale = width_px / image["naturalWidth"]
        else:
            scale = max(width_px / image["naturalWidth"], height_px / image["naturalHeight"])
        dpi = CSS_DPI / scale
        label = Path(image["src"]).name
        if dpi < needed * 0.6:
            found.append(finding("BLOCKER", "image-resolution", f"{label} prints at {dpi:.0f} dpi, needs about {needed} dpi at {poster['distanceM']} m; it will look soft"))
        elif dpi < needed:
            found.append(finding("warn", "image-resolution", f"{label} prints at {dpi:.0f} dpi, target is {needed} dpi"))
    return found


def check_fonts(data):
    loaded = set(data["fontsLoaded"])
    missing = {item["family"] for item in data["texts"]} - loaded - GENERIC_FAMILIES
    return [finding("warn", "fonts", f"font '{family}' is not bundled with the poster page; the PDF will use a substitute") for family in sorted(missing)]


def check_arabic(data):
    poster = data["poster"]
    found = []
    if poster["lang"] == "ar" and data["docDir"] != "rtl":
        found.append(finding("BLOCKER", "arabic", "page language is Arabic but direction is not rtl"))
    all_text = " ".join(item["text"] for item in data["texts"])
    if ARABIC_INDIC_DIGITS.search(all_text) and WESTERN_DIGITS.search(all_text):
        found.append(finding("warn", "arabic", "both Arabic-Indic and Western digits appear; pick one style"))
    for item in data["texts"]:
        text = item["text"]
        if not ARABIC_LETTERS.search(text):
            continue
        name = snippet(text)
        if item["letterSpacingPx"] != 0:
            found.append(finding("BLOCKER", "arabic", f"letter-spacing on Arabic text '{name}' breaks letter joining"))
        if item["fontStyle"] == "italic":
            found.append(finding("warn", "arabic", f"italic on Arabic text '{name}' is a fake slant; use weight instead"))
        floor = 1.15 if item["role"] == "headline" else 1.35
        if item["lineHeightRatio"] < floor:
            found.append(finding("warn", "arabic", f"line height {item['lineHeightRatio']:.2f} on '{name}' is tight for Arabic marks; use {floor} or more"))
        if "ـ" in text:
            found.append(finding("warn", "arabic", f"tatweel stretching in '{name}'; justify with layout instead"))
        if re.search(r"[?,;]", text):
            found.append(finding("warn", "arabic", f"Latin punctuation in Arabic text '{name}'; use ؟ ، ؛"))
    return found


def check_qr(data, qr_images):
    poster = data["poster"]
    needed = SCREEN_MIN_QR_MM if poster["medium"] == "screen" else min_qr_mm(poster["distanceM"])
    found = []
    for index, qr in enumerate(data["qrs"]):
        size_mm = px_to_mm(qr["rect"]["right"] - qr["rect"]["left"])
        if size_mm < needed:
            found.append(finding("BLOCKER", "qr", f"QR code is {size_mm:.0f} mm wide, needs {needed:.0f} mm or more at {poster['distanceM']} m"))
        decoded = qr_images[index] if index < len(qr_images) else ""
        if decoded != qr["url"]:
            found.append(finding("BLOCKER", "qr", f"QR code decodes to '{decoded or 'nothing'}', expected {qr['url']}"))
    return found


def check_content(data):
    texts = data["texts"]
    found = []
    headline = next((item for item in texts if item["role"] == "headline"), None)
    if headline is None:
        found.append(finding("BLOCKER", "content", "no headline found"))
    elif len(headline["text"].split()) > MAX_HEADLINE_WORDS:
        found.append(finding("warn", "content", f"headline has {len(headline['text'].split())} words; keep it to {MAX_HEADLINE_WORDS} or fewer"))
    for item in texts:
        if PLACEHOLDERS.search(item["text"]):
            found.append(finding("BLOCKER", "content", f"placeholder text left in '{snippet(item['text'])}'"))
    total_words = sum(len(item["text"].split()) for item in texts)
    if total_words > MAX_TOTAL_WORDS:
        found.append(finding("warn", "content", f"{total_words} words on the poster; people read posters in seconds, aim for {MAX_TOTAL_WORDS} or fewer"))
    ctas = [item for item in texts if item["role"] == "cta"]
    if not ctas:
        found.append(finding("warn", "content", "no call to action"))
    if len(ctas) > 1:
        found.append(finding("warn", "content", "more than one call to action; keep one"))
    return found


def check_background_coverage(data):
    poster = data["poster"]
    backdrop = data["backgroundRect"]
    if backdrop is None:
        return [finding("warn", "bleed", "no background layer found; the bleed area may print white")]
    reaches_vertically = backdrop["top"] <= 0.5 and backdrop["bottom"] >= poster["height"] - 0.5
    reaches_a_side = backdrop["left"] <= 0.5 or backdrop["right"] >= poster["width"] - 0.5
    if reaches_vertically and reaches_a_side:
        return []
    return [finding("warn", "bleed", "the background layer does not reach the poster edges; the bleed area may print white")]


def decode_qr_images(qr_paths):
    return [decode_image(path) for path in qr_paths]


def run_all(data, backdrop, qr_images):
    findings = []
    findings += check_geometry(data)
    findings += check_safe_area(data)
    findings += check_overflow(data)
    findings += check_overlap(data)
    findings += check_type_sizes(data)
    findings += check_contrast(data, backdrop)
    findings += check_images(data)
    findings += check_fonts(data)
    findings += check_arabic(data)
    findings += check_qr(data, qr_images)
    findings += check_content(data)
    findings += check_background_coverage(data)
    return findings
