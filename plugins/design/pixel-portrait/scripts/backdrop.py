import argparse
import json
from pathlib import Path

from PIL import Image, ImageDraw

from backdrop_styles import STYLES

DEFAULT_LIGHT = ["#f2f3ef", "#b4383a", "#2e7472", "#4f6788", "#8a6118"]
DEFAULT_DARK = ["#151719", "#ee8478", "#6fbdb5", "#22303f", "#d9ae62"]


def place_subject(canvas, subject_path, fill=0.92):
    subject = Image.open(subject_path).convert("RGBA")
    subject = subject.crop(subject.getbbox())
    size = canvas.width
    scale = min(size * fill / subject.width, size * fill / subject.height)
    subject = subject.resize((round(subject.width * scale), round(subject.height * scale)), Image.LANCZOS)
    canvas.alpha_composite(subject, ((size - subject.width) // 2, size - subject.height))
    return canvas


def circle_preview(image):
    mask = Image.new("L", image.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, image.width - 1, image.height - 1), fill=255)
    preview = Image.new("RGBA", image.size, (0, 0, 0, 0))
    preview.paste(image, (0, 0), mask)
    return preview


def make_backdrops(subject_path, output_dir, colors=None, styles=None, size=1024):
    colors = colors or DEFAULT_LIGHT
    if len(colors) < 3:
        raise ValueError("Give at least three colors: background, accent and detail.")
    folder = Path(output_dir)
    folder.mkdir(parents=True, exist_ok=True)
    made = []
    for name in styles or list(STYLES):
        image = place_subject(STYLES[name](size, colors), subject_path)
        image.convert("RGB").save(folder / f"avatar-{name}.png")
        image.convert("RGB").resize((500, 500), Image.LANCZOS).save(folder / f"avatar-{name}-500.png")
        circle_preview(image.resize((256, 256), Image.LANCZOS)).save(folder / f"avatar-{name}-circle.png")
        made.append({"style": name, "full": str(folder / f"avatar-{name}.png"), "github": str(folder / f"avatar-{name}-500.png")})
    return {"made": made, "colors": colors, "note": "Run thumb_check.py on each before choosing."}


def main():
    parser = argparse.ArgumentParser(description="Put a cut-out avatar on designed backdrops from a palette")
    parser.add_argument("subject")
    parser.add_argument("output_dir")
    parser.add_argument("--colors", nargs="*", help="background first, then accents")
    parser.add_argument("--styles", nargs="*", choices=list(STYLES))
    parser.add_argument("--dark", action="store_true")
    args = parser.parse_args()
    colors = args.colors or (DEFAULT_DARK if args.dark else DEFAULT_LIGHT)
    print(json.dumps(make_backdrops(args.subject, args.output_dir, colors, args.styles), indent=2))


if __name__ == "__main__":
    main()
