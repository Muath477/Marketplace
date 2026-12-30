import argparse
import json
from math import gcd
from pathlib import Path

import numpy as np
from PIL import Image

from spec_file import SPEC_NAME


def inner_runs(row):
    changes = np.nonzero(np.any(row[1:] != row[:-1], axis=1))[0] + 1
    edges = np.concatenate([[0], changes, [len(row)]])
    lengths = np.diff(edges)
    return lengths[1:-1].tolist()


def block_size(rgba):
    found = 0
    for row in rgba[:: max(1, rgba.shape[0] // 64)]:
        for length in inner_runs(row):
            found = gcd(found, int(length))
    return found or 1


def orphan_count(grid):
    height, width = grid.shape[:2]
    orphans = 0
    for y in range(1, height - 1):
        for x in range(1, width - 1):
            around = [tuple(grid[y - 1, x]), tuple(grid[y + 1, x]), tuple(grid[y, x - 1]), tuple(grid[y, x + 1])]
            most_common = max(around, key=around.count)
            if tuple(grid[y, x]) not in around and around.count(most_common) >= 3:
                orphans += 1
    return orphans


def uses_dither(path):
    spec_path = path.parent / SPEC_NAME
    if not spec_path.exists():
        return False
    options = json.loads(spec_path.read_text(encoding="utf-8")).get("options", {})
    return options.get("dither", "none") != "none"


def find_issues(facts, path):
    issues = []
    if facts["unique_colors"] > facts["max_colors"]:
        issues.append(f"{facts['unique_colors']} colors, above the limit of {facts['max_colors']}")
    if facts["partial_alpha"]:
        issues.append("Half-transparent edge pixels: edges must be fully on or off")
    if facts["width"] >= 128 and facts["block"] == 1:
        issues.append("Not pixel-perfect: blocks are uneven or blurred; scale by whole numbers with nearest neighbor")
    if facts["orphans"] > facts["grid_cells"] * 0.04 and not uses_dither(path):
        issues.append(f"{facts['orphans']} lonely pixels: clean them so the face reads clearly")
    if facts["width"] != facts["height"]:
        issues.append(f"Not square ({facts['width']}x{facts['height']})")
    return issues


def measure(rgba, max_colors):
    height, width = rgba.shape[:2]
    opaque = rgba[rgba[:, :, 3] > 0][:, :3]
    block = block_size(rgba) if width >= 128 else 1
    grid = rgba[::block, ::block] if block > 1 else rgba
    return {"width": width, "height": height, "block": block, "max_colors": max_colors,
            "unique_colors": int(len(np.unique(opaque.reshape(-1, 3), axis=0))) if len(opaque) else 0,
            "partial_alpha": bool(np.any((rgba[:, :, 3] > 0) & (rgba[:, :, 3] < 255))),
            "orphans": orphan_count(grid) if grid.shape[0] <= 256 else 0, "grid_cells": grid.shape[0] * grid.shape[1]}


def audit_pixel_image(image_path, max_colors=32):
    path = Path(image_path)
    if not path.exists():
        return {"status": "FAIL", "issues": [f"File not found: {image_path}"]}
    facts = measure(np.array(Image.open(path).convert("RGBA")), max_colors)
    issues = find_issues(facts, path)
    return {"status": "PASS" if not issues else "FAIL", "file": str(path.resolve()),
            "size": f"{facts['width']}x{facts['height']}", "pixel_block": facts["block"],
            "unique_colors": facts["unique_colors"], "orphans": facts["orphans"], "issues": issues}


def main():
    parser = argparse.ArgumentParser(description="Check a pixel-art PNG")
    parser.add_argument("image")
    parser.add_argument("--max-colors", type=int, default=32)
    args = parser.parse_args()
    print(json.dumps(audit_pixel_image(args.image, args.max_colors), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
