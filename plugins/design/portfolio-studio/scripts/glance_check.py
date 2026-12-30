import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

COLUMNS, ROWS = 6, 4
ROW_NAMES = ("top", "upper middle", "lower middle", "bottom")


def cell_name(row, column):
    side = "right" if column >= COLUMNS * 2 / 3 else "left" if column < COLUMNS / 3 else "center"
    return f"{ROW_NAMES[row]} {side}"


def contrast_grid(gray):
    pixels = np.asarray(gray, dtype=float) / 255
    height, width = pixels.shape
    scores = []
    for row in range(ROWS):
        for column in range(COLUMNS):
            block = pixels[row * height // ROWS:(row + 1) * height // ROWS, column * width // COLUMNS:(column + 1) * width // COLUMNS]
            scores.append({"cell": cell_name(row, column), "row": row, "column": column, "score": round(float(block.std()), 3)})
    return sorted(scores, key=lambda item: item["score"], reverse=True)


def glance_check(image_path, viewport_height=900):
    source = Image.open(image_path).convert("RGB")
    first_screen = source.crop((0, 0, source.width, min(source.height, viewport_height)))
    folder = Path(image_path).with_suffix("")
    folder.mkdir(exist_ok=True)
    copies = {}
    for radius in (5, 10, 20):
        target = folder / f"blur-{radius}.png"
        first_screen.filter(ImageFilter.GaussianBlur(radius)).save(target)
        copies[f"blur_{radius}"] = str(target)
    gray = ImageOps.grayscale(first_screen)
    gray.save(folder / "gray.png")
    copies["gray"] = str(folder / "gray.png")
    ranked = contrast_grid(gray.filter(ImageFilter.GaussianBlur(10)))
    return {"copies": copies, "likely_first_looks": ranked[:3], "quietest": ranked[-3:],
            "note": "Look at blur_10 first. The message from the brief should sit in one of the first three cells."}


def main():
    parser = argparse.ArgumentParser(description="Blur, grayscale and contrast grid for the eye-before-reading test")
    parser.add_argument("image")
    parser.add_argument("--height", type=int, default=900)
    args = parser.parse_args()
    print(json.dumps(glance_check(args.image, args.height), indent=2))


if __name__ == "__main__":
    main()
