import argparse
import json
from collections import deque

import numpy as np
from PIL import Image, ImageFilter


def border_seeds(mask):
    height, width = mask.shape
    seeds = [(row, col) for col in range(width) for row in (0, height - 1) if mask[row, col]]
    return seeds + [(row, col) for row in range(height) for col in (0, width - 1) if mask[row, col]]


def flood(mask):
    height, width = mask.shape
    reached = np.zeros_like(mask)
    queue = deque(border_seeds(mask))
    for row, col in queue:
        reached[row, col] = True
    while queue:
        row, col = queue.popleft()
        for next_row, next_col in ((row + 1, col), (row - 1, col), (row, col + 1), (row, col - 1)):
            if 0 <= next_row < height and 0 <= next_col < width and mask[next_row, next_col] and not reached[next_row, next_col]:
                reached[next_row, next_col] = True
                queue.append((next_row, next_col))
    return reached


def cut_plain_background(image_path, output_path, tolerance=18):
    image = Image.open(image_path).convert("RGBA")
    pixels = np.asarray(image.convert("RGB")).astype(int)
    corner = pixels[0, 0]
    background_like = np.abs(pixels - corner).max(axis=2) <= tolerance
    removed = flood(background_like)
    hard = Image.fromarray(np.where(removed, 0, 255).astype("uint8")).filter(ImageFilter.MinFilter(3))
    alpha = hard.filter(ImageFilter.GaussianBlur(1.2))
    image.putalpha(alpha)
    image.save(output_path)
    return {"output": output_path, "removed_percent": round(float(removed.mean()) * 100, 1), "box": alpha.getbbox()}


def main():
    parser = argparse.ArgumentParser(description="Remove a plain background that touches the image edges")
    parser.add_argument("image")
    parser.add_argument("output")
    parser.add_argument("--tolerance", type=int, default=18)
    args = parser.parse_args()
    print(json.dumps(cut_plain_background(args.image, args.output, args.tolerance), indent=2))


if __name__ == "__main__":
    main()
