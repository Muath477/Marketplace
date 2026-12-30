from PIL import Image

PLATFORM_SIZES = {
    "avatar_1024.png": 1024,
    "avatar_512.png": 512,
    "github_460.png": 460,
    "linkedin_400.png": 400,
    "x_400.png": 400,
    "whatsapp_640.png": 640,
    "discord_256.png": 256,
    "apple_touch_180.png": 180,
    "favicon_32.png": 32,
}


def edge_fill(image):
    return image.getpixel((0, 0))


def fit_pixel_perfect(image, size):
    width, height = image.size
    scale = max(1, size // max(width, height))
    if size < max(width, height):
        return image.resize((size, size), Image.Resampling.NEAREST)
    enlarged = image.resize((width * scale, height * scale), Image.Resampling.NEAREST)
    canvas = Image.new("RGBA", (size, size), edge_fill(image))
    canvas.paste(enlarged, ((size - enlarged.width) // 2, (size - enlarged.height) // 2))
    return canvas


def save_platform_sizes(grid_image, output_dir):
    saved = {}
    for file_name, size in PLATFORM_SIZES.items():
        path = output_dir / file_name
        fit_pixel_perfect(grid_image, size).save(path)
        saved[file_name] = str(path.resolve())
    icon_path = output_dir / "favicon.ico"
    grid_image.resize((48, 48), Image.Resampling.NEAREST).save(icon_path, sizes=[(16, 16), (32, 32), (48, 48)])
    saved["favicon.ico"] = str(icon_path.resolve())
    return saved
