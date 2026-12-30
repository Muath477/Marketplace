PATH = {"type": "string"}
FOLDER = {"type": "string", "description": "Folder to write into"}
BACKGROUND = {"type": "string", "enum": ["transparent", "solid", "dusk", "stars"], "default": "dusk"}
STYLE = {"type": "string", "enum": ["clean", "retro", "bold", "gameboy"], "default": "clean"}
FOCUS = {"type": "string", "enum": ["face", "portrait", "center"], "default": "face"}


def tool(name, description, properties, required):
    return {"name": name, "description": description,
            "inputSchema": {"type": "object", "properties": properties, "required": required}}


TOOLS = [
    tool("list_styles_and_palettes", "List the style presets (clean, retro, bold, gameboy) and the curated palettes with their colors.", {}, []),
    tool("convert_photo_to_pixel",
         "Turn a photo into a pixel portrait with a style preset: frames the face, cuts a plain background, quantizes, "
         "cleans lonely pixels, outlines, and writes subject_grid.png, grid.png, preview_512.png and pixel_spec.json.",
         {"input_path": PATH, "output_dir": FOLDER, "style": STYLE, "background": BACKGROUND, "focus": FOCUS},
         ["input_path", "output_dir"]),
    tool("make_variants",
         "Render several versions of one photo side by side for a blind pick. Each variant: grid_size, palette, background, options. "
         "Writes variant_A, variant_B... and variants_sheet.png.",
         {"input_path": PATH, "output_dir": FOLDER, "variants": {"type": "array", "items": {"type": "object"}}},
         ["input_path", "output_dir", "variants"]),
    tool("render_pixel_matrix",
         "Draw pixel art from a rectangle of hex colors ('.' for empty) and place it on a background.",
         {"matrix": {"type": "array", "items": {"type": "array", "items": {"type": "string"}}},
          "output_dir": FOLDER, "background": BACKGROUND},
         ["matrix", "output_dir"]),
    tool("animate_avatar",
         "Make a looping idle animation from subject_grid.png: a one-pixel bob, twinkling stars and an optional blink. "
         "Writes idle.gif, idle_sprite.png and idle_sprite.json for a web page.",
         {"subject_png": PATH, "output_dir": FOLDER, "background": BACKGROUND,
          "blink_cells": {"type": "array", "items": {"type": "array", "items": {"type": "integer"}}},
          "blink_color": {"type": "string"}},
         ["subject_png", "output_dir"]),
    tool("export_avatar_pack",
         "Export every platform size pixel-perfect (1024, 512, GitHub, LinkedIn, X, WhatsApp, Discord, Apple touch, favicons) "
         "plus a showcase card and a 1200x630 social card.",
         {"source_pixel_png": PATH, "output_dir": FOLDER, "name": {"type": "string"}, "role": {"type": "string"}},
         ["source_pixel_png", "output_dir"]),
    tool("make_contact_sheet",
         "Put several pixel images side by side with a label under each, for a team page or a comparison.",
         {"images": {"type": "array", "items": PATH}, "labels": {"type": "array", "items": {"type": "string"}},
          "output_path": PATH},
         ["images", "labels", "output_path"]),
    tool("audit_pixel_image",
         "Check a pixel PNG: whole-number pixel blocks, color count, half-transparent edges, lonely pixels, square size.",
         {"image_path": PATH, "max_colors": {"type": "integer", "default": 32}},
         ["image_path"]),
    tool("cut_plain_background", "Remove a plain background that touches the image edges, keeping dark details inside the figure.",
         {"image_path": PATH, "output_path": PATH, "tolerance": {"type": "integer", "default": 18}}, ["image_path", "output_path"]),
    tool("make_backdrops",
         "Put a cut-out avatar (pixel or illustrated) on designed backdrops from a palette: wash, pattern, blueprint, sky. "
         "Writes full size, a 500 px GitHub copy and a circle preview of each.",
         {"subject_path": PATH, "output_dir": FOLDER, "colors": {"type": "array", "items": {"type": "string"}, "minItems": 3},
          "styles": {"type": "array", "items": {"type": "string", "enum": ["wash", "pattern", "blueprint", "sky"]}}},
         ["subject_path", "output_dir"]),
    tool("thumb_check",
         "Small-size test: the avatar as a circle at 16, 20, 32, 48 and 96 px on GitHub light and dark and LinkedIn, "
         "plus face-to-background lightness gap and busy top corners.",
         {"image_path": PATH, "output_path": PATH, "pixel_art": {"type": "boolean"}}, ["image_path"]),
    tool("make_palette", "Make a comfortable five-hue palette in OKLCH with measured contrast and comfort notes.",
         {"base_hue": {"type": "number"}, "harmony": {"type": "string", "enum": ["spread", "analogous", "split"]},
          "mode": {"type": "string", "enum": ["light", "dark"]}}, []),
    tool("check_palette", "Check a palette (bg, surface, text, muted, hues) for contrast, glare and high chroma.",
         {"palette": {"type": "object"}}, ["palette"]),
]
