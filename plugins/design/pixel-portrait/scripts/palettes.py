from PIL import Image

PALETTES = {
    "morning-cream": {
        "description": "Warm and easy on the eyes: cream, sage, terracotta and calm navy",
        "colors": [
            "#F5F1E8", "#E6DFD1", "#D4C5B0", "#C8703E", "#E5A577", "#8BB89C", "#5A826F", "#8BA8C7",
            "#4F7294", "#334155", "#1E272E", "#7C4D3A", "#A66E4E", "#D9B99B", "#6B5B53", "#2A363B",
        ],
    },
    "pico8": {
        "description": "The classic PICO-8 sixteen colors, bright and playful",
        "colors": [
            "#000000", "#1D2B53", "#7E2553", "#008751", "#AB5236", "#5F574F", "#C2C3C7", "#FFF1E8",
            "#FF004D", "#FFA300", "#FFEC27", "#00E436", "#29ADFF", "#83769C", "#FF77A8", "#FFCCAA",
        ],
    },
    "sweetie16": {
        "description": "Sweetie 16: soft pastels that suit characters",
        "colors": [
            "#1A1C2C", "#5D275D", "#B13E53", "#EF7D57", "#FFCD75", "#A7F070", "#38B764", "#257179",
            "#29366F", "#3B5DC9", "#41A6F6", "#73EFF7", "#F4F4F4", "#94B0C2", "#566C86", "#333C57",
        ],
    },
    "gameboy": {
        "description": "The original handheld: four olive greens",
        "colors": ["#0F380F", "#306230", "#8BAC0F", "#9BBC0F"],
    },
    "cyber-slate": {
        "description": "Calm dark tech without harsh neon",
        "colors": [
            "#141B22", "#1E293B", "#2D3B4E", "#475569", "#94A3B8", "#E2E8F0", "#38BDF8", "#818CF8",
            "#34D399", "#F59E0B", "#FB7185", "#C084FC", "#F8FAFC", "#0F172A", "#64748B", "#CBD5E1",
        ],
    },
    "desert-coffee": {
        "description": "Specialty coffee and warm sand",
        "colors": [
            "#FAF3E8", "#EADBC8", "#D4B896", "#B68D5E", "#8C5E3C", "#5C3A21", "#3B2314", "#23170F",
            "#6B8E6B", "#45644A", "#C97A4B", "#E2A679", "#7D6B5D", "#A8998A", "#4A3F35", "#F2E4D0",
        ],
    },
}

PHOTO_PALETTE = "photo"


def hex_to_rgb(hex_color):
    clean = hex_color.lstrip("#")
    return int(clean[0:2], 16), int(clean[2:4], 16), int(clean[4:6], 16)


def rgb_to_hex(rgb):
    return "#{:02X}{:02X}{:02X}".format(*[int(value) for value in rgb[:3]])


def brightness(hex_color):
    red, green, blue = hex_to_rgb(hex_color)
    return 0.299 * red + 0.587 * green + 0.114 * blue


def extract_photo_palette(image, color_count=16):
    small = image.convert("RGB").resize((96, 96), Image.Resampling.BOX)
    reduced = small.quantize(colors=color_count, method=Image.Quantize.MEDIANCUT)
    flat = reduced.getpalette()[: color_count * 3]
    colors = [rgb_to_hex(flat[index:index + 3]) for index in range(0, len(flat), 3)]
    return sorted(set(colors), key=brightness)


def palette_colors(name, image=None, color_count=16):
    if name == PHOTO_PALETTE:
        return extract_photo_palette(image, color_count)
    if name not in PALETTES:
        raise ValueError(f"Unknown palette '{name}'. Available: {list(PALETTES) + [PHOTO_PALETTE]}")
    return list(PALETTES[name]["colors"])


def darkest_color(colors):
    return min(colors, key=brightness)


def lightest_color(colors):
    return max(colors, key=brightness)
