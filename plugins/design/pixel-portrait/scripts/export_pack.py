from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

from palettes import darkest_color, hex_to_rgb, lightest_color
from pixel_sizes import fit_pixel_perfect, save_platform_sizes


def latin_only(text):
    return text if text and text.isascii() else ""


def draw_swatches(draw, colors, left, top, ink):
    step = max(1, len(colors) // 8)
    for number, color in enumerate(colors[::step][:8]):
        x = left + number * 62
        draw.rectangle([x, top, x + 48, top + 36], fill=hex_to_rgb(color), outline=hex_to_rgb(ink), width=2)


def showcase_card(grid_image, colors, label):
    paper, ink = lightest_color(colors), darkest_color(colors)
    card = Image.new("RGBA", (720, 860), hex_to_rgb(paper) + (255,))
    draw = ImageDraw.Draw(card)
    draw.rectangle([24, 24, 696, 836], outline=hex_to_rgb(ink), width=6)
    art = fit_pixel_perfect(grid_image, 576)
    card.paste(art, (72, 72), art)
    draw.rectangle([68, 68, 652, 652], outline=hex_to_rgb(ink), width=4)
    draw_swatches(draw, colors, 72, 690, ink)
    font = ImageFont.load_default(size=30)
    draw.text((72, 760), latin_only(label), fill=hex_to_rgb(ink), font=font)
    return card


def social_card(grid_image, colors, name, role):
    paper, ink = lightest_color(colors), darkest_color(colors)
    card = Image.new("RGBA", (1200, 630), hex_to_rgb(ink) + (255,))
    art = fit_pixel_perfect(grid_image, 512)
    card.paste(art, (59, 59), art)
    draw = ImageDraw.Draw(card)
    draw.rectangle([55, 55, 575, 575], outline=hex_to_rgb(paper), width=4)
    draw.text((630, 230), latin_only(name), fill=hex_to_rgb(paper), font=ImageFont.load_default(size=56))
    draw.text((630, 320), latin_only(role), fill=hex_to_rgb(colors[len(colors) // 2]), font=ImageFont.load_default(size=32))
    return card


def export_avatar_pack(source_pixel_png, output_dir, colors, name="", role=""):
    folder = Path(output_dir)
    folder.mkdir(parents=True, exist_ok=True)
    grid_image = Image.open(source_pixel_png).convert("RGBA")
    exports = save_platform_sizes(grid_image, folder)
    for file_name, card in (
        ("showcase_card.png", showcase_card(grid_image, colors, name)),
        ("og_image_1200x630.png", social_card(grid_image, colors, name, role)),
    ):
        card.convert("RGB").save(folder / file_name)
        exports[file_name] = str((folder / file_name).resolve())
    skipped = [] if latin_only(name) or not name else ["Arabic text is left off the cards; put it in the page as real text"]
    return {"status": "ok", "exports": exports, "notes": skipped}
