import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageOps

SIZES = (16, 20, 32, 48, 96)
SURFACES = {"github-light": "#ffffff", "github-dark": "#0d1117", "linkedin": "#f4f2ee"}


def circle(image, size, pixel_art):
    method = Image.NEAREST if pixel_art else Image.LANCZOS
    small = image.convert("RGB").resize((size, size), method)
    mask = Image.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size * 4 - 1, size * 4 - 1), fill=255)
    return small, mask.resize((size, size), Image.LANCZOS)


def contact_sheet(image, output, pixel_art):
    width = sum(SIZES) + 20 * (len(SIZES) + 1)
    sheet = Image.new("RGB", (width, len(SURFACES) * 120), "white")
    for row, color in enumerate(SURFACES.values()):
        sheet.paste(color, (0, row * 120, width, (row + 1) * 120))
        left = 20
        for size in SIZES:
            small, mask = circle(image, size, pixel_art)
            sheet.paste(small, (left, row * 120 + (120 - size) // 2), mask)
            left += size + 20
    sheet.save(output)
    return output


def luminance_gap(gray):
    pixels = np.asarray(gray, dtype=float) / 255
    size = pixels.shape[0]
    face = pixels[int(size * 0.22):int(size * 0.62), int(size * 0.3):int(size * 0.7)]
    ring = np.concatenate([pixels[: size // 8].ravel(), pixels[:, : size // 8].ravel(), pixels[:, -size // 8:].ravel()])
    return round(abs(float(face.mean()) - float(ring.mean())), 3)


def corner_detail(gray):
    pixels = np.asarray(gray.resize((96, 96)), dtype=float) / 255
    corners = [pixels[:14, :14], pixels[:14, -14:]]
    return round(max(float(corner.std()) for corner in corners), 3)


def thumb_check(image_path, output=None, pixel_art=False):
    image = Image.open(image_path).convert("RGB")
    gray = ImageOps.grayscale(image.resize((256, 256)))
    output = output or str(Path(image_path).with_name(Path(image_path).stem + "-thumbs.png"))
    gap, detail = luminance_gap(gray), corner_detail(gray)
    notes = []
    if gap < 0.08:
        notes.append("Face and background are too close in lightness; at 20 px the head melts into the backdrop.")
    if detail > 0.12:
        notes.append("Busy top corners: the circle crop cuts detail there; keep them calm.")
    return {"sheet": contact_sheet(image, output, pixel_art), "face_background_gap": gap,
            "corner_detail": detail, "notes": notes, "pass": not notes}


def main():
    parser = argparse.ArgumentParser(description="Small-size and circle-crop test for an avatar")
    parser.add_argument("image")
    parser.add_argument("--out")
    parser.add_argument("--pixel", action="store_true")
    args = parser.parse_args()
    print(json.dumps(thumb_check(args.image, args.out, args.pixel), indent=2))


if __name__ == "__main__":
    main()
