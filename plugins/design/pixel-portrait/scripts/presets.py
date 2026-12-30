STYLE_PRESETS = {
    "clean": {
        "description": "Readable modern portrait: 64 grid, colors taken from the photo, no dithering, soft outline",
        "grid_size": 64,
        "palette": "photo",
        "options": {"dither": "none", "colors": 24, "outline": "selout", "sharpen": True},
    },
    "retro": {
        "description": "16-bit game look: 48 grid, a curated palette, ordered dithering",
        "grid_size": 48,
        "palette": "sweetie16",
        "options": {"dither": "bayer", "colors": 16, "outline": "dark", "sharpen": True},
    },
    "bold": {
        "description": "Icon-like and loud: 32 grid, 12 photo colors, dark outline",
        "grid_size": 32,
        "palette": "photo",
        "options": {"dither": "none", "colors": 12, "outline": "dark", "sharpen": True},
    },
    "gameboy": {
        "description": "Four greens of the classic handheld at 48 grid",
        "grid_size": 48,
        "palette": "gameboy",
        "options": {"dither": "bayer", "colors": 4, "outline": "none", "sharpen": True},
    },
}


def preset_settings(style):
    if style not in STYLE_PRESETS:
        raise ValueError(f"Unknown style '{style}'. Available: {list(STYLE_PRESETS)}")
    chosen = STYLE_PRESETS[style]
    return chosen["grid_size"], chosen["palette"], dict(chosen["options"])
