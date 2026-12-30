import argparse
import json

from color_math import contrast, hex_to_rgb, oklch_to_rgb, rgb_to_hex, rgb_to_oklch

HARMONIES = {"spread": [0, 72, 144, 216, 288], "analogous": [0, 25, 50, 75, 100], "split": [0, 150, 210, 30, 180]}
MODES = {"light": {"hue_l": 0.52, "bg": (0.965, 0.006), "surface": (0.985, 0.004), "text": (0.25, 0.012), "muted": (0.47, 0.012)},
         "dark": {"hue_l": 0.78, "bg": (0.20, 0.008), "surface": (0.235, 0.008), "text": (0.93, 0.006), "muted": (0.74, 0.008)}}


def lift_until_readable(lightness, chroma, hue, background, step):
    color = rgb_to_hex(oklch_to_rgb(lightness, chroma, hue))
    while contrast(color, background) < 4.5 and 0.05 < lightness < 0.95:
        lightness += step
        color = rgb_to_hex(oklch_to_rgb(lightness, chroma, hue))
    return color


def make_palette(base_hue=25, harmony="spread", mode="light", chroma=0.11):
    setting = MODES[mode]
    neutral = lambda pair: rgb_to_hex(oklch_to_rgb(pair[0], pair[1], base_hue))
    palette = {name: neutral(setting[name]) for name in ("bg", "surface", "text", "muted")}
    step = -0.01 if mode == "light" else 0.01
    palette["hues"] = [lift_until_readable(setting["hue_l"], chroma, (base_hue + turn) % 360, palette["surface"], step)
                       for turn in HARMONIES[harmony]]
    return {"mode": mode, "harmony": harmony, "palette": palette, "report": check_palette(palette)}


def comfort_notes(palette):
    notes = []
    background_l = rgb_to_oklch(hex_to_rgb(palette["bg"]))[0]
    text_l = rgb_to_oklch(hex_to_rgb(palette["text"]))[0]
    if background_l > 0.985 or background_l < 0.12:
        notes.append("Background is pure white or pure black; soften it a few steps to cut glare.")
    if background_l < 0.5 and text_l > 0.97:
        notes.append("Pure white text on a dark page halates; use about 0.93 OKLCH lightness.")
    for color in palette.get("hues", []):
        chroma = rgb_to_oklch(hex_to_rgb(color))[1]
        if chroma > 0.16:
            notes.append(f"{color} has chroma {chroma:.2f}; keep it to small areas or lower it under 0.14.")
    return notes


def check_palette(palette):
    pairs = {"text/bg": (palette["text"], palette["bg"]), "muted/bg": (palette["muted"], palette["bg"]),
             "text/surface": (palette["text"], palette["surface"])}
    pairs.update({f"{color}/surface": (color, palette["surface"]) for color in palette.get("hues", [])})
    ratios = {name: contrast(*pair) for name, pair in pairs.items()}
    failing = [name for name, ratio in ratios.items() if ratio < 4.5]
    return {"contrast": ratios, "failing": failing, "comfort": comfort_notes(palette), "ok": not failing}


def main():
    parser = argparse.ArgumentParser(description="Make or check a comfortable multi-color palette in OKLCH")
    parser.add_argument("--hue", type=float, default=25)
    parser.add_argument("--harmony", choices=list(HARMONIES), default="spread")
    parser.add_argument("--mode", choices=list(MODES), default="light")
    parser.add_argument("--check", help="JSON file with bg, surface, text, muted and hues to check instead")
    args = parser.parse_args()
    if args.check:
        print(json.dumps(check_palette(json.load(open(args.check, encoding="utf-8"))), indent=2))
        return
    print(json.dumps(make_palette(args.hue, args.harmony, args.mode), indent=2))


if __name__ == "__main__":
    main()
