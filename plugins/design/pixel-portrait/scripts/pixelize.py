import argparse
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

from backgrounds import BACKGROUND_STYLES, place_on_background
from palettes import PHOTO_PALETTE
from photo_grid import photo_to_grid
from presets import STYLE_PRESETS, preset_settings
from pixel_sizes import fit_pixel_perfect
from spec_file import save_spec


def save_grid_files(result, folder, background):
    subject = Image.fromarray(result["rgba"], "RGBA")
    subject.save(folder / "subject_grid.png")
    grid = Image.fromarray(place_on_background(result["rgba"], background, result["colors"]), "RGBA")
    grid.save(folder / "grid.png")
    fit_pixel_perfect(grid, 512).save(folder / "preview_512.png")
    return {name: str((folder / name).resolve()) for name in ("subject_grid.png", "grid.png", "preview_512.png")}


def convert_photo(input_path, output_dir, grid_size=64, palette=PHOTO_PALETTE, background="dusk", options=None):
    folder = Path(output_dir)
    folder.mkdir(parents=True, exist_ok=True)
    result = photo_to_grid(input_path, grid_size, palette, options)
    files = save_grid_files(result, folder, background)
    spec = {"mode": "photo", "grid": grid_size, "palette": palette, "background": background,
            "options": options or {}, "colors": result["colors"]}
    save_spec(folder, spec)
    return {"status": "ok", "files": files, "colors": result["colors"],
            "orphans_fixed": result["orphans_fixed"], "subject_share": result["subject_share"]}


def contact_sheet(previews, labels, path):
    sheet = Image.new("RGB", (len(previews) * 272 + 16, 320), (24, 24, 28))
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.load_default(size=18)
    for number, (preview, label) in enumerate(zip(previews, labels)):
        tile = Image.open(preview).resize((256, 256), Image.Resampling.NEAREST)
        sheet.paste(tile, (16 + number * 272, 16))
        draw.text((16 + number * 272, 284), label, fill=(240, 240, 240), font=font)
    sheet.save(path)
    return str(Path(path).resolve())


def convert_with_style(input_path, output_dir, style="clean", background="dusk", focus="face"):
    grid_size, palette, options = preset_settings(style)
    options["focus"] = focus
    result = convert_photo(input_path, output_dir, grid_size, palette, background, options)
    result["style"] = style
    return result


def make_variants(input_path, output_dir, variants):
    results, previews, labels = [], [], []
    for number, variant in enumerate(variants, start=1):
        label = chr(64 + number)
        folder = Path(output_dir) / f"variant_{label}"
        result = convert_photo(input_path, folder, variant.get("grid_size", 64), variant.get("palette", PHOTO_PALETTE),
                               variant.get("background", "dusk"), variant.get("options"))
        results.append({"label": label, "spec": variant, "files": result["files"]})
        previews.append(result["files"]["preview_512.png"])
        labels.append(label)
    sheet = contact_sheet(previews, labels, Path(output_dir) / "variants_sheet.png")
    return {"status": "ok", "variants": results, "contact_sheet": sheet}


def main():
    parser = argparse.ArgumentParser(description="Turn a photo into a clean pixel portrait")
    parser.add_argument("input")
    parser.add_argument("output_dir")
    parser.add_argument("--style", default="clean", choices=list(STYLE_PRESETS))
    parser.add_argument("--background", default="dusk", choices=BACKGROUND_STYLES)
    parser.add_argument("--focus", default="face", choices=["face", "portrait", "center"])
    args = parser.parse_args()
    result = convert_with_style(args.input, args.output_dir, args.style, args.background, args.focus)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
