import json
from pathlib import Path

import numpy as np
from PIL import Image

from backgrounds import background_layer, place_on_background, sorted_colors
from palettes import hex_to_rgb
from pixel_sizes import fit_pixel_perfect

FRAME_OFFSETS = [0, 0, 1, 1]
FRAME_MILLISECONDS = 220


def shifted_subject(subject_rgba, offset):
    if offset == 0:
        return subject_rgba.copy()
    moved = np.zeros_like(subject_rgba)
    moved[offset:] = subject_rgba[:-offset]
    return moved


def paint_blink(subject_rgba, blink_cells, blink_color):
    painted = subject_rgba.copy()
    for y, x in blink_cells:
        painted[y, x, :3] = hex_to_rgb(blink_color)
        painted[y, x, 3] = 255
    return painted


def twinkle(frame, subject, colors, style, frame_number):
    if style != "stars" or frame_number % 2 == 0:
        return frame
    base = background_layer("stars", frame.shape[0], frame.shape[1], colors)
    sky = np.array(hex_to_rgb(sorted_colors(colors)[1]), dtype=np.uint8)
    stars = np.any(base[:, :, :3] != sky, axis=2) & ~subject
    picks = np.random.default_rng(frame_number).random(stars.shape) < 0.5
    dimmed = frame.copy()
    dimmed[stars & picks, :3] = sky
    return dimmed


def build_frames(subject_rgba, colors, style, blink=None):
    frames = []
    cut_out = bool(np.any(subject_rgba[:, :, 3] == 0))
    for number, offset in enumerate(FRAME_OFFSETS):
        subject = shifted_subject(subject_rgba, offset if cut_out else 0)
        if blink and number == 1:
            subject = paint_blink(subject, blink["cells"], blink["color"])
        frame = place_on_background(subject, style, colors)
        frames.append(twinkle(frame, subject[:, :, 3] > 0, colors, style, number))
    return frames


def save_animation(frames, output_dir, size=512):
    images = [fit_pixel_perfect(Image.fromarray(frame, "RGBA"), size) for frame in frames]
    gif_path = output_dir / "idle.gif"
    flat = [image.convert("RGB") for image in images]
    flat[0].save(gif_path, save_all=True, append_images=flat[1:], duration=FRAME_MILLISECONDS, loop=0)
    height, width = frames[0].shape[:2]
    sheet = Image.new("RGBA", (width * len(frames), height))
    for number, frame in enumerate(frames):
        sheet.paste(Image.fromarray(frame, "RGBA"), (number * width, 0))
    sheet_path = output_dir / "idle_sprite.png"
    sheet.save(sheet_path)
    info = {"frames": len(frames), "frame_width": width, "frame_height": height, "frame_ms": FRAME_MILLISECONDS}
    (output_dir / "idle_sprite.json").write_text(json.dumps(info, indent=2))
    return {"gif": str(gif_path.resolve()), "sprite": str(sheet_path.resolve()), "sprite_info": info}


def animate_avatar(subject_png, output_dir, colors, background="stars", blink=None):
    folder = Path(output_dir)
    folder.mkdir(parents=True, exist_ok=True)
    subject_rgba = np.array(Image.open(subject_png).convert("RGBA"))
    style = "solid" if background == "transparent" else background
    result = save_animation(build_frames(subject_rgba, colors, style, blink), folder)
    if not np.any(subject_rgba[:, :, 3] == 0):
        result["note"] = "The subject fills the frame, so it cannot bob. Use a plain-background photo or prompt mode, or pass blink cells."
    return result
