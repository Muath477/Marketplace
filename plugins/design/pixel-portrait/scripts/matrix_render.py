from pathlib import Path

import numpy as np
from PIL import Image

from backgrounds import place_on_background
from palettes import brightness, hex_to_rgb
from pixel_sizes import fit_pixel_perfect
from spec_file import save_spec

EMPTY_CELLS = (".", "", "transparent", None)


def matrix_to_rgba(matrix):
    height, width = len(matrix), len(matrix[0]) if matrix else 0
    if height == 0 or width == 0 or any(len(row) != width for row in matrix):
        raise ValueError("The matrix must be a non-empty rectangle of hex colors or '.' for empty cells.")
    rgba = np.zeros((height, width, 4), dtype=np.uint8)
    for y, row in enumerate(matrix):
        for x, cell in enumerate(row):
            if cell not in EMPTY_CELLS:
                rgba[y, x] = hex_to_rgb(cell) + (255,)
    return rgba


def used_colors(matrix):
    found = {cell.upper() for row in matrix for cell in row if cell not in EMPTY_CELLS}
    return sorted(found, key=brightness)


def render_pixel_matrix(matrix, output_dir, background="transparent", target_size=512):
    folder = Path(output_dir)
    folder.mkdir(parents=True, exist_ok=True)
    subject = matrix_to_rgba(matrix)
    colors = used_colors(matrix)
    Image.fromarray(subject, "RGBA").save(folder / "subject_grid.png")
    grid = Image.fromarray(place_on_background(subject, background, colors), "RGBA")
    grid.save(folder / "grid.png")
    fit_pixel_perfect(grid, target_size).save(folder / f"preview_{target_size}.png")
    spec = {"mode": "prompt", "grid": f"{subject.shape[1]}x{subject.shape[0]}", "colors": colors, "background": background}
    save_spec(folder, spec)
    return {
        "status": "ok",
        "grid": spec["grid"],
        "subject_grid_path": str((folder / "subject_grid.png").resolve()),
        "grid_path": str((folder / "grid.png").resolve()),
        "preview_path": str((folder / f"preview_{target_size}.png").resolve()),
    }
