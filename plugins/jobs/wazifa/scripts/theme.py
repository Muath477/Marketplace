import argparse
import json
import re
import sys
from pathlib import Path

PRESETS_FILE = Path(__file__).resolve().parent.parent / "colors" / "presets.json"
MIN_CONTRAST = 4.5


def load_presets():
    return json.loads(PRESETS_FILE.read_text(encoding="utf-8"))


def channel_light(value):
    part = value / 255
    if part <= 0.03928:
        return part / 12.92
    return ((part + 0.055) / 1.055) ** 2.4


def brightness(color):
    red, green, blue = [int(color[start:start + 2], 16) for start in (1, 3, 5)]
    return 0.2126 * channel_light(red) + 0.7152 * channel_light(green) + 0.0722 * channel_light(blue)


def contrast(first, second):
    values = sorted([brightness(first), brightness(second)])
    return (values[1] + 0.05) / (values[0] + 0.05)


def custom_theme(accent):
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", accent):
        sys.exit("write the color like #16325c")
    theme = dict(load_presets()["navy"])
    theme["accent"] = accent.lower()
    theme["surface"] = "#f3f4f6"
    return theme


def check_theme(theme):
    ratio = contrast(theme["accent"], "#ffffff")
    if ratio < MIN_CONTRAST:
        sys.exit(f"{theme['accent']} is too light on white ({ratio:.1f}), pick a darker shade")
    return ratio


def read_theme(path):
    if path and Path(path).exists():
        return json.loads(Path(path).read_text(encoding="utf-8"))
    return load_presets()["navy"]


def main():
    parser = argparse.ArgumentParser(description="save one theme for the CV, LinkedIn and GitHub")
    parser.add_argument("choice", help="a preset name or a color like #16325c")
    parser.add_argument("--out", default="wazifa/theme.json")
    arguments = parser.parse_args()
    presets = load_presets()
    if arguments.choice.startswith("#"):
        theme = custom_theme(arguments.choice)
    elif arguments.choice in presets:
        theme = presets[arguments.choice]
    else:
        sys.exit("presets: " + ", ".join(presets))
    ratio = check_theme(theme)
    Path(arguments.out).parent.mkdir(parents=True, exist_ok=True)
    Path(arguments.out).write_text(json.dumps(theme, indent=2) + "\n", encoding="utf-8")
    print(f"saved {arguments.out}, contrast on white {ratio:.1f}")


if __name__ == "__main__":
    main()
