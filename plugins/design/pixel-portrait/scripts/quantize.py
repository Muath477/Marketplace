import numpy as np

from palettes import hex_to_rgb

BAYER_4X4 = np.array(
    [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], dtype=np.float32
) / 16.0 - 0.5
COLOR_WEIGHTS = np.array([0.299, 0.587, 0.114], dtype=np.float32)


def nearest_index(rgb, palette_rgb):
    difference = rgb[..., None, :] - palette_rgb
    distance = np.sum((difference ** 2) * COLOR_WEIGHTS, axis=-1)
    return np.argmin(distance, axis=-1)


def spread_error(rgb, y, x, error):
    height, width, _ = rgb.shape
    for step_y, step_x, share in ((0, 1, 7), (1, -1, 3), (1, 0, 5), (1, 1, 1)):
        target_y, target_x = y + step_y, x + step_x
        if 0 <= target_y < height and 0 <= target_x < width:
            rgb[target_y, target_x] = np.clip(rgb[target_y, target_x] + error * share / 16, 0, 255)


def floyd_indices(rgb, palette_rgb, mask):
    working = rgb.copy()
    indices = np.zeros(mask.shape, dtype=np.int32)
    for y in range(working.shape[0]):
        for x in range(working.shape[1]):
            if not mask[y, x]:
                continue
            indices[y, x] = nearest_index(working[y, x], palette_rgb)
            spread_error(working, y, x, working[y, x] - palette_rgb[indices[y, x]])
    return indices


def quantize(rgb, colors, mask, dither="bayer", strength=22.0):
    palette_rgb = np.array([hex_to_rgb(color) for color in colors], dtype=np.float32)
    working = rgb.astype(np.float32)
    if dither == "floyd":
        return floyd_indices(working, palette_rgb, mask)
    if dither == "bayer":
        height, width, _ = working.shape
        pattern = np.tile(BAYER_4X4, (height // 4 + 1, width // 4 + 1))[:height, :width]
        working = np.clip(working + pattern[:, :, None] * strength, 0, 255)
    return nearest_index(working, palette_rgb)


def indices_to_rgba(indices, colors, mask):
    palette_rgb = np.array([hex_to_rgb(color) for color in colors], dtype=np.uint8)
    rgba = np.zeros(indices.shape + (4,), dtype=np.uint8)
    rgba[:, :, :3] = palette_rgb[indices]
    rgba[:, :, 3] = np.where(mask, 255, 0)
    return rgba
