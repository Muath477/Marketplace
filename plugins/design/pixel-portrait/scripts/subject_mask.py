from collections import deque

import numpy as np


def border_color(rgb):
    edges = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    return np.median(edges, axis=0)


def background_seeds(height, width):
    seeds = [(0, x) for x in range(width)] + [(height - 1, x) for x in range(width)]
    seeds += [(y, 0) for y in range(height)] + [(y, width - 1) for y in range(height)]
    return seeds


def flood_background(close_to_background):
    height, width = close_to_background.shape
    background = np.zeros((height, width), dtype=bool)
    queue = deque(seed for seed in background_seeds(height, width) if close_to_background[seed])
    for seed in queue:
        background[seed] = True
    while queue:
        y, x = queue.popleft()
        for next_y, next_x in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            inside = 0 <= next_y < height and 0 <= next_x < width
            if inside and close_to_background[next_y, next_x] and not background[next_y, next_x]:
                background[next_y, next_x] = True
                queue.append((next_y, next_x))
    return background


def plain_border(rgb, limit=28):
    edges = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    return float(np.std(edges, axis=0).mean()) < limit


def subject_mask(rgba, tolerance=48, cutout="auto"):
    alpha = rgba[:, :, 3]
    if np.any(alpha < 128):
        return alpha >= 128
    rgb = rgba[:, :, :3].astype(np.float32)
    if cutout == "auto" and not plain_border(rgb):
        return np.ones(alpha.shape, dtype=bool)
    distance = np.sqrt(np.sum((rgb - border_color(rgb)) ** 2, axis=2))
    background = flood_background(distance < tolerance)
    if background.mean() > 0.9 or background.mean() < 0.05:
        return np.ones(alpha.shape, dtype=bool)
    return ~background
