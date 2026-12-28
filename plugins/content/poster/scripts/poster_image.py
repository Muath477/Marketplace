import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from PIL import Image, ImageOps

from poster_build import geometry
from poster_sizes import MM_PER_INCH, required_dpi, default_distance_m


def target_pixels(size, orientation, bleed_mm, dpi):
    spec = {"size": size, "orientation": orientation, "bleed_mm": bleed_mm}
    box = geometry(spec)
    return round(box["width"] / MM_PER_INCH * dpi), round(box["height"] / MM_PER_INCH * dpi)


def info_command(arguments):
    image = Image.open(arguments.image)
    spec = {"size": arguments.size, "orientation": arguments.orientation}
    box = geometry(spec)
    width_inches = box["trim_width"] / MM_PER_INCH
    height_inches = box["trim_height"] / MM_PER_INCH
    full_bleed_dpi = min(image.width / width_inches, image.height / height_inches)
    needed = required_dpi(default_distance_m(arguments.size))
    print(f"{arguments.image}: {image.width} x {image.height} px")
    print(f"as a full-poster image on {arguments.size}: {full_bleed_dpi:.0f} dpi, target {needed} dpi")
    print("enough" if full_bleed_dpi >= needed else "too small for a sharp print, use a larger source or a smaller poster size")


def fit_command(arguments):
    width, height = target_pixels(arguments.size, arguments.orientation, arguments.bleed, arguments.dpi)
    image = ImageOps.exif_transpose(Image.open(arguments.image)).convert("RGB")
    if image.width < width or image.height < height:
        print(f"warning: source is {image.width} x {image.height} px, target is {width} x {height} px; it will be upscaled and look soft")
    fitted = ImageOps.fit(image, (width, height), Image.LANCZOS, centering=(arguments.focus_x, arguments.focus_y))
    fitted.save(arguments.out, quality=92, dpi=(arguments.dpi, arguments.dpi))
    print(f"wrote {arguments.out} ({width} x {height} px)")


def main():
    parser = argparse.ArgumentParser(description="check or prepare a poster image")
    commands = parser.add_subparsers(dest="command", required=True)

    info = commands.add_parser("info")
    info.add_argument("image")
    info.add_argument("--size", default="A2")
    info.add_argument("--orientation", default="portrait")
    info.set_defaults(run=info_command)

    fit = commands.add_parser("fit")
    fit.add_argument("image")
    fit.add_argument("--out", required=True)
    fit.add_argument("--size", default="A2")
    fit.add_argument("--orientation", default="portrait")
    fit.add_argument("--bleed", type=float, default=3)
    fit.add_argument("--dpi", type=int, default=150)
    fit.add_argument("--focus-x", type=float, default=0.5)
    fit.add_argument("--focus-y", type=float, default=0.5)
    fit.set_defaults(run=fit_command)

    arguments = parser.parse_args()
    arguments.run(arguments)


if __name__ == "__main__":
    main()
