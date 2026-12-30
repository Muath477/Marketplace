import json
from pathlib import Path

import numpy as np
from PIL import Image

from palettes import brightness, rgb_to_hex

SPEC_NAME = "pixel_spec.json"


def save_spec(output_dir, spec):
    path = Path(output_dir) / SPEC_NAME
    path.write_text(json.dumps(spec, ensure_ascii=False, indent=2), encoding="utf-8")
    return str(path.resolve())


def image_colors(image_path, limit=32):
    rgba = np.array(Image.open(image_path).convert("RGBA"))
    opaque = rgba[rgba[:, :, 3] > 0][:, :3]
    unique = np.unique(opaque.reshape(-1, 3), axis=0)[:limit]
    return sorted((rgb_to_hex(color) for color in unique), key=brightness)


def colors_for(image_path):
    spec_path = Path(image_path).parent / SPEC_NAME
    if spec_path.exists():
        return json.loads(spec_path.read_text(encoding="utf-8"))["colors"]
    return image_colors(image_path)
