import random

from PIL import Image, ImageDraw, ImageFilter

from color_math import hex_to_rgb


def rgb(color, alpha=255):
    return tuple(round(part * 255) for part in hex_to_rgb(color)) + (alpha,)


def layer(size):
    sheet = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    return sheet, ImageDraw.Draw(sheet)


def wash(size, colors):
    canvas = Image.new("RGBA", (size, size), rgb(colors[0]))
    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(glow)
    draw.ellipse((size * 0.12, size * 0.1, size * 0.88, size * 0.86), fill=rgb(colors[1], 150))
    draw.ellipse((size * 0.55, size * 0.0, size * 1.05, size * 0.5), fill=rgb(colors[2], 110))
    return Image.alpha_composite(canvas, glow.filter(ImageFilter.GaussianBlur(size * 0.09)))


def triangle_row(draw, top, height, size, color):
    for left in range(-height, size + height, height):
        draw.polygon([(left, top + height), (left + height / 2, top), (left + height, top + height)], fill=color)


def pattern(size, colors):
    sheet, draw = layer(size)
    band = size // 9
    for index, top in enumerate(range(band // 2, size, band * 2)):
        triangle_row(draw, top, band // 2, size, rgb(colors[1 + index % (len(colors) - 1)], 70))
        draw.line((0, top + band, size, top + band), fill=rgb(colors[1 + (index + 1) % (len(colors) - 1)], 90), width=max(2, size // 200))
    return Image.alpha_composite(Image.new("RGBA", (size, size), rgb(colors[0])), sheet)


def grid(draw, size, step, color):
    for line in range(0, size, step):
        draw.line((line, 0, line, size), fill=color)
        draw.line((0, line, size, line), fill=color)


def blueprint(size, colors):
    step, center, radius = size // 24, size / 2, size * 0.36
    box = (center - radius, center * 0.9 - radius, center + radius, center * 0.9 + radius)
    hatch, draw = layer(size)
    for offset in range(-size, size, step // 2):
        draw.line((center - radius + offset, box[1], center - radius + offset + 2 * radius, box[3]), fill=rgb(colors[1], 40))
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse(box, fill=255)
    lines, draw = layer(size)
    grid(draw, size, step, rgb(colors[3 % len(colors)], 28))
    lines.paste(hatch, (0, 0), Image.composite(hatch, Image.new("RGBA", (size, size)), mask).getchannel("A"))
    draw.ellipse(box, outline=rgb(colors[1]), width=max(2, size // 250))
    return Image.alpha_composite(Image.new("RGBA", (size, size), rgb(colors[0])), lines)


def sky(size, colors):
    canvas = Image.new("RGBA", (size, size))
    top, bottom = rgb(colors[0]), rgb(colors[3 % len(colors)])
    for row in range(size):
        mix = row / size
        canvas.paste(tuple(round(top[i] * (1 - mix) + bottom[i] * mix) for i in range(3)) + (255,), (0, row, size, row + 1))
    stars, draw = layer(size)
    chooser = random.Random(7)
    for _ in range(size // 6):
        x, y, r = chooser.random() * size, chooser.random() * size * 0.7, chooser.choice((1, 1, 2)) * size / 900
        draw.ellipse((x - r, y - r, x + r, y + r), fill=rgb(colors[2], chooser.randint(90, 220)))
    return Image.alpha_composite(canvas, stars)


STYLES = {"wash": wash, "pattern": pattern, "blueprint": blueprint, "sky": sky}
