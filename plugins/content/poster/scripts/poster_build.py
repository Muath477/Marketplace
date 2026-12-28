import argparse
import html
import json
import math
import re
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from poster_colors import hex_to_rgb, readable_text_on
from poster_qr import qr_svg
from poster_sizes import default_distance_m, is_screen_size, min_qr_mm, natural_orientation, resolve_trim_mm

PLUGIN_ROOT = Path(__file__).resolve().parent.parent
ASSETS = PLUGIN_ROOT / "assets"
LAYOUTS = ["bold", "editorial", "event", "split", "spotlight", "type", "index", "micro"]
PATTERNS = ["grid", "dots", "rays", "diagonal", "frame", "grain", "none"]
ARABIC_INDIC = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")

DEFAULT_THEME = {"background": "#0F172A", "foreground": "#F8FAFC", "accent": "#F59E0B"}
DEFAULT_FONTS = {"display": "Noto Kufi Arabic", "body": "IBM Plex Sans Arabic"}
LATIN_FALLBACK = "Noto Kufi Arabic"

STARTER_SPEC = {
    "lang": "ar",
    "size": "A2",
    "orientation": "portrait",
    "layout": "bold",
    "pattern": "rays",
    "digits": "western",
    "theme": DEFAULT_THEME,
    "fonts": DEFAULT_FONTS,
    "scale": {"headline": 1.0, "body": 1.0},
    "content": {
        "kicker": "",
        "headline": "",
        "subhead": "",
        "body": "",
        "details": [],
        "cta": "",
        "qr": {"url": "", "caption": ""},
        "footer": "",
        "logo": "",
        "image": "",
        "image_alt": "",
    },
}


def mix_hex(first_hex, second_hex, weight_of_first):
    first, second = hex_to_rgb(first_hex), hex_to_rgb(second_hex)
    mixed = [round(a * weight_of_first + b * (1 - weight_of_first)) for a, b in zip(first, second)]
    return "#{:02X}{:02X}{:02X}".format(*mixed)


def rgb_text(hex_value):
    return ",".join(str(channel) for channel in hex_to_rgb(hex_value))


def number_text(value):
    return f"{value:.3f}".rstrip("0").rstrip(".")


def apply_digits(text, digits_mode):
    if digits_mode == "arabic-indic":
        return text.translate(ARABIC_INDIC)
    return text


def clean_text(text, digits_mode):
    escaped = html.escape(apply_digits(text, digits_mode).strip())
    return escaped.replace("\n", "<br>")


def font_face_css(families, target_dir):
    fonts_css = (ASSETS / "fonts" / "fonts.css").read_text(encoding="utf-8")
    target_fonts = target_dir / "fonts"
    target_fonts.mkdir(exist_ok=True)
    kept = []
    for block in fonts_css.splitlines():
        family = re.search(r"font-family:'([^']+)'", block)
        if not family or family.group(1) not in families:
            continue
        file_name = re.search(r"url\(([^)]+)\)", block).group(1)
        shutil.copy(ASSETS / "fonts" / file_name, target_fonts / file_name)
        kept.append(block.replace(f"url({file_name})", f"url(fonts/{file_name})"))
    return "\n".join(kept)


def check_spec(spec):
    problems = []
    content = spec.get("content", {})
    if not content.get("headline", "").strip():
        problems.append("content.headline is empty")
    if spec.get("layout") not in LAYOUTS:
        problems.append(f"layout must be one of {LAYOUTS}")
    if spec.get("pattern", "none") not in PATTERNS:
        problems.append(f"pattern must be one of {PATTERNS}")
    qr = content.get("qr") or {}
    if qr.get("url") and not re.match(r"^https?://", qr["url"]):
        problems.append("content.qr.url must start with http:// or https://")
    if problems:
        sys.exit("poster.json problems:\n- " + "\n- ".join(problems))


def geometry(spec):
    size = spec["size"]
    trim_width, trim_height = resolve_trim_mm(size, spec.get("orientation", "portrait"))
    default_bleed = 0 if is_screen_size(size) else 3
    bleed = spec.get("bleed_mm", default_bleed)
    safe = spec.get("safe_mm", round(max(6, min(trim_width, trim_height) * 0.04), 1))
    return {
        "trim_width": trim_width,
        "trim_height": trim_height,
        "bleed": bleed,
        "safe": safe,
        "width": trim_width + 2 * bleed,
        "height": trim_height + 2 * bleed,
        "unit": min(trim_width, trim_height) / 100,
    }


def default_qr_units(spec, box):
    if is_screen_size(spec["size"]):
        return 14
    distance = spec.get("viewing_distance_m", default_distance_m(spec["size"]))
    return max(14, math.ceil(min_qr_mm(distance) * 1.05 / box["unit"]))


def css_variables(spec, box):
    theme = {**DEFAULT_THEME, **spec.get("theme", {})}
    fonts = {**DEFAULT_FONTS, **spec.get("fonts", {})}
    scale = {"headline": 1.0, "body": 1.0, **spec.get("scale", {})}
    background, foreground, accent = theme["background"], theme["foreground"], theme["accent"]
    qr_size = spec.get("qr_size_units", default_qr_units(spec, box))
    values = {
        "--w": f"{number_text(box['width'])}mm",
        "--h": f"{number_text(box['height'])}mm",
        "--u": f"{number_text(box['unit'])}mm",
        "--bleed": f"{number_text(box['bleed'])}mm",
        "--safe": f"{number_text(box['safe'])}mm",
        "--bg": background,
        "--bg-rgb": rgb_text(background),
        "--fg": foreground,
        "--surface": theme.get("surface", mix_hex(foreground, background, 0.08)),
        "--accent": accent,
        "--accent-soft": f"rgba({rgb_text(accent)},.16)",
        "--radius": f"calc(var(--u)*{number_text(theme.get('radius_mm', 1.2))})",
        "--on-accent": readable_text_on(accent),
        "--muted-on-bg": mix_hex(foreground, background, 0.78),
        "--line": f"rgba({rgb_text(foreground)},.14)",
        "--font-display": f"'{fonts['display']}','{LATIN_FALLBACK}'",
        "--font-body": f"'{fonts['body']}','{LATIN_FALLBACK}'",
        "--headline-scale": number_text(scale["headline"]),
        "--body-scale": number_text(scale["body"]),
        "--qr-size": number_text(qr_size),
    }
    return ";".join(f"{name}:{value}" for name, value in values.items()), fonts


def background_html(spec, content):
    image = content.get("image", "").strip()
    if image:
        alt = html.escape(content.get("image_alt", ""), quote=True)
        return f'<div class="poster__bg" data-role="bg"><img src="{html.escape(image, quote=True)}" alt="{alt}"></div>'
    pattern = spec.get("pattern", "none")
    return f'<div class="poster__bg pattern-{pattern}" data-role="bg"></div>'


def top_html(content, digits_mode):
    logo = content.get("logo", "").strip()
    kicker = content.get("kicker", "").strip()
    logo_html = f'<div class="logo" data-role="logo"><img src="{html.escape(logo, quote=True)}" alt=""></div>' if logo else ""
    kicker_html = f'<p class="kicker" data-role="body">{clean_text(kicker, digits_mode)}</p>' if kicker else ""
    return f'<header class="top">{logo_html}{kicker_html}</header>'


def main_html(content, digits_mode):
    parts = [f'<h1 class="headline" data-role="headline">{clean_text(content["headline"], digits_mode)}</h1>']
    if content.get("subhead", "").strip():
        parts.append(f'<p class="subhead" data-role="body">{clean_text(content["subhead"], digits_mode)}</p>')
    if content.get("body", "").strip():
        parts.append(f'<p class="body" data-role="body">{clean_text(content["body"], digits_mode)}</p>')
    return '<main class="main">' + "".join(parts) + "</main>"


def details_html(content, digits_mode):
    details = content.get("details", [])
    if not details:
        return ""
    rows = []
    for detail in details:
        label = clean_text(detail.get("label", ""), digits_mode)
        value = clean_text(detail.get("value", ""), digits_mode)
        rows.append(f'<div class="detail"><dt class="detail__label" data-role="body">{label}</dt><dd class="detail__value" data-role="body">{value}</dd></div>')
    return '<dl class="details">' + "".join(rows) + "</dl>"


def qr_html(content, digits_mode, spec):
    qr = content.get("qr") or {}
    url = qr.get("url", "").strip()
    if not url:
        return ""
    dark = spec.get("qr_dark", "#000000")
    caption = qr.get("caption", "").strip()
    caption_html = f'<p class="qr__caption" data-role="body">{clean_text(caption, digits_mode)}</p>' if caption else ""
    code = f'<div class="qr__code" data-role="qr-code" data-url="{html.escape(url, quote=True)}">{qr_svg(url, dark=dark)}</div>'
    return f'<div class="qr" data-role="qr">{code}{caption_html}</div>'


def bottom_html(content, digits_mode, spec):
    text_parts = [details_html(content, digits_mode)]
    if content.get("cta", "").strip():
        text_parts.append(f'<p class="cta" data-role="cta">{clean_text(content["cta"], digits_mode)}</p>')
    if content.get("footer", "").strip():
        text_parts.append(f'<p class="fine" data-role="fine">{clean_text(content["footer"], digits_mode)}</p>')
    text = "".join(part for part in text_parts if part)
    qr = qr_html(content, digits_mode, spec)
    return f'<footer class="bottom"><div class="bottom__text">{text}</div>{qr}</footer>'


def read_custom_css(spec, target_dir):
    name = spec.get("custom_css", "").strip()
    if not name:
        return ""
    path = target_dir / name
    if not path.exists():
        sys.exit(f"custom_css file not found: {path}")
    return path.read_text(encoding="utf-8")


def build_html(spec, target_dir):
    box = geometry(spec)
    variables, fonts = css_variables(spec, box)
    content = spec["content"]
    digits_mode = spec.get("digits", "western")
    lang = spec.get("lang", "ar")
    direction = "rtl" if lang == "ar" else "ltr"
    layout = spec["layout"]
    families = {fonts["display"], fonts["body"], LATIN_FALLBACK}
    base_css = (ASSETS / "base.css").read_text(encoding="utf-8")
    layout_css = (ASSETS / "layouts" / f"{layout}.css").read_text(encoding="utf-8")
    custom_css = read_custom_css(spec, target_dir)
    page_css = f"@page{{size:{number_text(box['width'])}mm {number_text(box['height'])}mm;margin:0}}"
    title = html.escape(content["headline"].replace("\n", " "))
    safe_area = (
        '<div class="poster__safe">'
        + top_html(content, digits_mode)
        + main_html(content, digits_mode)
        + bottom_html(content, digits_mode, spec)
        + "</div>"
    )
    poster_attributes = (
        f'class="poster layout-{layout}" '
        f'data-trim-w="{number_text(box["trim_width"])}" data-trim-h="{number_text(box["trim_height"])}" '
        f'data-bleed="{number_text(box["bleed"])}" data-safe="{number_text(box["safe"])}" '
        f'data-distance="{number_text(spec.get("viewing_distance_m", default_distance_m(spec["size"])))}" '
        f'data-medium="{"screen" if is_screen_size(spec["size"]) else "print"}"'
    )
    return (
        f'<!DOCTYPE html>\n<html lang="{lang}" dir="{direction}">\n<head>\n<meta charset="utf-8">\n'
        f"<title>{title}</title>\n"
        f"<style>\n{font_face_css(families, target_dir)}\n{page_css}\n:root{{{variables}}}\n{base_css}\n{layout_css}\n{custom_css}</style>\n"
        f"</head>\n<body>\n<div {poster_attributes}>\n{background_html(spec, content)}\n"
        f'<div class="poster__scrim"></div>\n{safe_area}\n</div>\n</body>\n</html>\n'
    )


def init_command(arguments):
    target_dir = Path(arguments.folder)
    spec_path = target_dir / "poster.json"
    if spec_path.exists():
        sys.exit(f"{spec_path} already exists")
    target_dir.mkdir(parents=True, exist_ok=True)
    spec = json.loads(json.dumps(STARTER_SPEC))
    spec["size"] = arguments.size
    spec["lang"] = arguments.lang
    spec["layout"] = arguments.layout
    spec_path.write_text(json.dumps(spec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"created {spec_path}")


def apply_theme_lock(spec, target_dir, lock_arg=""):
    lock_path = Path(lock_arg) if lock_arg else (target_dir / "theme-lock.json")
    should_apply = bool(lock_arg) or (spec.get("use_theme_lock") and lock_path.exists())
    if not should_apply:
        return spec
    if not lock_path.exists():
        sys.exit(f"theme-lock.json not found: {lock_path}")
    locked = json.loads(lock_path.read_text(encoding="utf-8"))
    if locked.get("theme"):
        spec["theme"] = {**spec.get("theme", {}), **locked["theme"]}
    if locked.get("fonts"):
        spec["fonts"] = {**spec.get("fonts", {}), **locked["fonts"]}
    if locked.get("layout"):
        spec["layout"] = locked["layout"]
    if locked.get("pattern"):
        spec["pattern"] = locked["pattern"]
    return spec


def build_command(arguments):
    spec_path = Path(arguments.spec)
    spec = json.loads(spec_path.read_text(encoding="utf-8"))
    target_dir = spec_path.parent
    spec = apply_theme_lock(spec, target_dir, getattr(arguments, "theme_lock", ""))
    check_spec(spec)
    output_path = target_dir / "poster.html"
    output_path.write_text(build_html(spec, target_dir), encoding="utf-8")
    box = geometry(spec)
    print(f"wrote {output_path}")
    print(f"trim {number_text(box['trim_width'])} x {number_text(box['trim_height'])} mm, bleed {number_text(box['bleed'])} mm, safe {number_text(box['safe'])} mm")


def referenced_files(spec):
    content = spec["content"]
    names = [content.get("logo", ""), content.get("image", ""), spec.get("custom_css", "")]
    return [name for name in names if name]


def variant_command(arguments):
    source_path = Path(arguments.spec)
    spec = json.loads(source_path.read_text(encoding="utf-8"))
    for key in ["size", "orientation", "layout", "pattern"]:
        value = getattr(arguments, key)
        if value:
            spec[key] = value
    for key in ["viewing_distance_m", "bleed_mm", "safe_mm"]:
        spec.pop(key, None)
    if arguments.size and not arguments.orientation:
        spec["orientation"] = natural_orientation(arguments.size)
    if arguments.size and is_screen_size(arguments.size):
        spec["bleed_mm"] = 0
    target_dir = source_path.parent / "variants" / arguments.name
    target_dir.mkdir(parents=True, exist_ok=True)
    for name in referenced_files(spec):
        destination = target_dir / name
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy(source_path.parent / name, destination)
    variant_path = target_dir / "poster.json"
    variant_path.write_text(json.dumps(spec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    arguments.spec = str(variant_path)
    build_command(arguments)


def main():
    parser = argparse.ArgumentParser(description="build a poster page from poster.json")
    commands = parser.add_subparsers(dest="command", required=True)

    init = commands.add_parser("init")
    init.add_argument("folder")
    init.add_argument("--size", default="A2")
    init.add_argument("--lang", default="ar", choices=["ar", "en"])
    init.add_argument("--layout", default="bold", choices=LAYOUTS)
    init.set_defaults(run=init_command)

    build = commands.add_parser("build")
    build.add_argument("spec")
    build.add_argument("--theme-lock", default="")
    build.set_defaults(run=build_command)

    variant = commands.add_parser("variant")
    variant.add_argument("spec")
    variant.add_argument("--name", required=True)
    variant.add_argument("--size", default="")
    variant.add_argument("--orientation", default="", choices=["", "portrait", "landscape"])
    variant.add_argument("--layout", default="", choices=[""] + LAYOUTS)
    variant.add_argument("--pattern", default="", choices=[""] + PATTERNS)
    variant.set_defaults(run=variant_command)

    arguments = parser.parse_args()
    arguments.run(arguments)


if __name__ == "__main__":
    main()
