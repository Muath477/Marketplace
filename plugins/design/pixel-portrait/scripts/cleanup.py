from collections import Counter

import numpy as np

from palettes import brightness

NEIGHBORS = ((-1, 0), (1, 0), (0, -1), (0, 1))


def neighbor_values(grid, y, x):
    height, width = grid.shape[:2]
    values = []
    for step_y, step_x in NEIGHBORS:
        if 0 <= y + step_y < height and 0 <= x + step_x < width:
            values.append(grid[y + step_y, x + step_x])
    return values


def remove_orphans(indices, mask):
    cleaned = indices.copy()
    changed = 0
    for y, x in zip(*np.nonzero(mask)):
        around = neighbor_values(indices, y, x)
        common, count = Counter(around).most_common(1)[0]
        if indices[y, x] not in around and count >= 3:
            cleaned[y, x] = common
            changed += 1
    return cleaned, changed


def outline_cells(mask):
    cells = []
    for y, x in zip(*np.nonzero(~mask)):
        if any(neighbor_values(mask, y, x)):
            cells.append((y, x))
    return cells


def darker_index(index, colors):
    order = sorted(range(len(colors)), key=lambda position: brightness(colors[position]))
    rank = order.index(index)
    return order[max(0, rank - 2)]


def add_outline(indices, mask, colors, style="dark"):
    if style == "none":
        return indices, mask
    outlined = indices.copy()
    grown = mask.copy()
    darkest = min(range(len(colors)), key=lambda position: brightness(colors[position]))
    for y, x in outline_cells(mask):
        inside = [indices[y + dy, x + dx] for dy, dx in NEIGHBORS if in_subject(mask, y + dy, x + dx)]
        outlined[y, x] = darker_index(inside[0], colors) if style == "selout" else darkest
        grown[y, x] = True
    return outlined, grown


def in_subject(mask, y, x):
    height, width = mask.shape
    return 0 <= y < height and 0 <= x < width and bool(mask[y, x])
