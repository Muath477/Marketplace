import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

from cleanup import add_outline, remove_orphans
from face_crop import face_crop
from palettes import palette_colors
from quantize import indices_to_rgba, quantize
from subject_mask import subject_mask


def square_crop(image, focus="portrait"):
    width, height = image.size
    side = min(width, height)
    left = (width - side) // 2
    top = int((height - side) * 0.15) if focus == "portrait" else (height - side) // 2
    return image.crop((left, top, left + side, top + side))


def enhance(image, sharpen=True, contrast=1.15, saturation=1.1):
    alpha = image.getchannel("A")
    rgb = image.convert("RGB")
    if sharpen:
        rgb = rgb.filter(ImageFilter.UnsharpMask(radius=3, percent=160, threshold=2))
    rgb = ImageEnhance.Contrast(rgb).enhance(contrast)
    rgb = ImageEnhance.Color(rgb).enhance(saturation)
    enhanced = rgb.convert("RGBA")
    enhanced.putalpha(alpha)
    return enhanced


def grid_mask(image, grid_size, cutout, tolerance):
    if not cutout:
        return np.ones((grid_size, grid_size), dtype=bool)
    detail = np.array(image.resize((grid_size * 4, grid_size * 4), Image.Resampling.LANCZOS))
    detailed_mask = subject_mask(detail, tolerance, cutout).astype(np.float32)
    blocks = detailed_mask.reshape(grid_size, 4, grid_size, 4).mean(axis=(1, 3))
    return blocks >= 0.5


def frame_photo(image, focus):
    framed = face_crop(image) if focus == "face" else None
    return framed if framed is not None else square_crop(image, "portrait" if focus == "face" else focus)


def load_photo(input_path, focus, sharpen):
    image = ImageOps.exif_transpose(Image.open(input_path)).convert("RGBA")
    return enhance(frame_photo(image, focus), sharpen)


def photo_to_grid(input_path, grid_size=64, palette="photo", options=None):
    settings = {"dither": "none", "outline": "selout", "cutout": "auto", "tolerance": 48, "colors": 24,
                "focus": "face", "sharpen": True}
    settings.update(options or {})
    image = load_photo(input_path, settings["focus"], settings["sharpen"])
    mask = grid_mask(image, grid_size, settings["cutout"], settings["tolerance"])
    small = np.array(image.resize((grid_size, grid_size), Image.Resampling.BOX).convert("RGB"))
    colors = palette_colors(palette, image, settings["colors"])
    indices = quantize(small, colors, mask, settings["dither"])
    orphans_fixed = 0
    if settings["dither"] == "none":
        indices, orphans_fixed = remove_orphans(indices, mask)
    indices, mask = add_outline(indices, mask, colors, settings["outline"])
    return {
        "rgba": indices_to_rgba(indices, colors, mask),
        "colors": colors,
        "orphans_fixed": orphans_fixed,
        "subject_share": round(float(mask.mean()), 3),
    }
