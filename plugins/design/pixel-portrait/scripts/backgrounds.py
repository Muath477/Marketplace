import numpy as np

from palettes import brightness, hex_to_rgb
from quantize import BAYER_4X4

BACKGROUND_STYLES = ["transparent", "solid", "dusk", "stars"]


def sorted_colors(colors):
    return sorted(colors, key=brightness)


def solid_layer(height, width, color):
    layer = np.zeros((height, width, 4), dtype=np.uint8)
    layer[:, :, :3] = hex_to_rgb(color)
    layer[:, :, 3] = 255
    return layer


def dusk_layer(height, width, colors):
    bands = sorted_colors(colors)[1:4]
    layer = solid_layer(height, width, bands[0])
    for y in range(height):
        position = y / max(1, height - 1) * (len(bands) - 1)
        for x in range(width):
            band = int(position + BAYER_4X4[y % 4, x % 4] + 0.5)
            layer[y, x, :3] = hex_to_rgb(bands[min(len(bands) - 1, max(0, band))])
    return layer


def stars_layer(height, width, colors, seed=7):
    ordered = sorted_colors(colors)
    layer = solid_layer(height, width, ordered[1])
    generator = np.random.default_rng(seed)
    for _ in range(max(6, height * width // 90)):
        y, x = generator.integers(0, height), generator.integers(0, width)
        layer[y, x, :3] = hex_to_rgb(ordered[-1] if generator.random() > 0.4 else ordered[-3])
    return layer


def background_layer(style, height, width, colors, seed=7):
    if style == "solid":
        return solid_layer(height, width, sorted_colors(colors)[-1])
    if style == "dusk":
        return dusk_layer(height, width, colors)
    if style == "stars":
        return stars_layer(height, width, colors, seed)
    return np.zeros((height, width, 4), dtype=np.uint8)


def place_on_background(subject_rgba, style, colors, seed=7):
    height, width = subject_rgba.shape[:2]
    combined = background_layer(style, height, width, colors, seed)
    subject = subject_rgba[:, :, 3] > 0
    combined[subject] = subject_rgba[subject]
    return combined
