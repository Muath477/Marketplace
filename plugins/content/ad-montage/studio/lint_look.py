import json

from compose import DATA, scene_theme
from theme import contrast


def check_contrast(number, scene, theme):
    colors = scene_theme(scene, theme)["colors"]
    problems = []
    for name in ("foreground", "accent"):
        ratio = contrast(colors[name], colors["background"])
        if ratio < 4.5:
            level = "block" if name == "foreground" else "warn"
            problems.append((level, f"scene {number}: {name} on background is {ratio:.1f}:1, keep it at 4.5:1 or more"))
    return problems


def check_zones(slots, platforms, kind):
    zones = json.loads((DATA / "safe_zones.json").read_text(encoding="utf-8"))["platforms"]
    x, y, width, _ = slots["headline"]
    low = slots["caption_y"] + 60
    problems = []
    for name in platforms:
        zone = zones[name][kind]
        if y < zone["top"] or low > 1920 - zone["bottom"] or x < zone["left"] or x + width > 1080 - zone["right"]:
            problems.append(("warn", f"text area leaves the {kind} safe zone of {name}"))
    return problems
