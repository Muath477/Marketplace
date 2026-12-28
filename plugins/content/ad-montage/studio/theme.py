import colorsys
import json
from pathlib import Path

FONTS = Path(__file__).resolve().parent / "fonts"
DEFAULT_PALETTE = {
    "background": "#FFFFFF",
    "foreground": "#111111",
    "accent": "#1F6FEB",
    "caption_bg": "#111111",
    "caption_fg": "#FFFFFF",
}


def to_rgb(hex_color):
    clean = hex_color.lstrip("#")
    return tuple(int(clean[i:i + 2], 16) for i in (0, 2, 4))


def pick_font(name):
    if "kufi" in name.lower():
        return FONTS / "NotoKufiArabic.ttf"
    return FONTS / "IBMPlexSansArabic-Bold.ttf"


def font_path(name, project):
    own_font = Path(project) / name
    if name.lower().endswith((".ttf", ".otf")) and own_font.exists():
        return own_font
    return pick_font(name)


def load_theme(project):
    lock_path = Path(project) / "theme-lock.json"
    lock = json.loads(lock_path.read_text(encoding="utf-8")) if lock_path.exists() else {}
    palette = {**DEFAULT_PALETTE, **lock.get("palette", {})}
    fonts = lock.get("fonts", {})
    return {
        "colors": {name: to_rgb(value) for name, value in palette.items()},
        "display": str(font_path(fonts.get("display", "IBM Plex Sans Arabic"), project)),
        "body": str(font_path(fonts.get("body", "IBM Plex Sans Arabic"), project)),
    }


def brightness(color):
    parts = [value / 255 for value in color]
    linear = [value / 12.92 if value <= 0.04 else ((value + 0.055) / 1.055) ** 2.4 for value in parts]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def contrast(first, second):
    low, high = sorted((brightness(first), brightness(second)))
    return (high + 0.05) / (low + 0.05)


def readable_accent(colors):
    if "accent_inverse" in colors:
        return colors["accent_inverse"]
    back = colors["foreground"]
    hue, strength, light = colorsys.rgb_to_hsv(*(value / 255 for value in colors["accent"]))
    step = 0.04 if brightness(back) < 0.2 else -0.04
    tried = colors["accent"]
    while contrast(tried, back) < 5.5 and 0 < light + step and strength > 0.1:
        light, strength = (light + step, strength) if light + step <= 1 else (1.0, strength - 0.04)
        tried = tuple(round(value * 255) for value in colorsys.hsv_to_rgb(hue, strength, light))
    return tried
