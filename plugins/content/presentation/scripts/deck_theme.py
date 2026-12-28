import sys

from deck_colors import contrast_ratio, hex_to_rgb, readable_text_on

THEMES = {
    "midnight-amber": ("#0F172A", "#F8FAFC", "#F59E0B"),
    "desert-sand": ("#F5EBDD", "#2B1D12", "#9A3F0E"),
    "palm-green": ("#0B3D2E", "#F4F1E8", "#E9C46A"),
    "ink-red": ("#FFFFFF", "#111827", "#C8102E"),
    "sky-clean": ("#EAF4FF", "#0B2545", "#0B6BCB"),
    "deep-teal": ("#073B4C", "#FDFDFB", "#FFD166"),
    "plum-night": ("#2A1033", "#FBF5FF", "#FF8FB1"),
    "charcoal-lime": ("#16181D", "#F2F4F7", "#B6F23A"),
    "warm-paper": ("#FFF8EC", "#1F2933", "#B93A4C"),
    "royal-gold": ("#14213D", "#FFFFFF", "#FCA311"),
}
DEFAULT_THEME = "sky-clean"
DEFAULT_FONTS = {"display": "Noto Kufi Arabic", "body": "IBM Plex Sans Arabic"}
LATIN_FALLBACK = "Noto Kufi Arabic"

def mix_hex(first_hex, second_hex, weight_of_first):
    first, second = hex_to_rgb(first_hex), hex_to_rgb(second_hex)
    mixed = [round(a * weight_of_first + b * (1 - weight_of_first)) for a, b in zip(first, second)]
    return "#{:02X}{:02X}{:02X}".format(*mixed)


def readable_mix(foreground, background, surface, minimum, start_weight):
    weight = start_weight
    while weight < 1:
        color = mix_hex(foreground, background, weight)
        worst = min(contrast_ratio(hex_to_rgb(color), hex_to_rgb(background)), contrast_ratio(hex_to_rgb(color), hex_to_rgb(surface)))
        if worst >= minimum:
            return color
        weight += 0.02
    return foreground


def rgb_text(hex_value):
    return ",".join(str(channel) for channel in hex_to_rgb(hex_value))


def resolve_theme(theme):
    if isinstance(theme, str):
        if theme not in THEMES:
            sys.exit(f"unknown theme {theme!r}, use one of: {', '.join(THEMES)} or an object with background, foreground, accent")
        background, foreground, accent = THEMES[theme]
    else:
        background, foreground, accent = theme["background"], theme["foreground"], theme["accent"]
    return {"background": background, "foreground": foreground, "accent": accent}


def css_variables(deck):
    theme = resolve_theme(deck.get("theme", DEFAULT_THEME))
    fonts = {**DEFAULT_FONTS, **deck.get("fonts", {})}
    background, foreground, accent = theme["background"], theme["foreground"], theme["accent"]
    surface = mix_hex(foreground, background, 0.08)
    values = {
        "--bg": background,
        "--bg-rgb": rgb_text(background),
        "--fg": foreground,
        "--accent": accent,
        "--on-accent": readable_text_on(accent),
        "--surface": surface,
        "--muted": readable_mix(foreground, background, surface, 4.6, 0.6),
        "--muted-on-bg": readable_mix(foreground, background, surface, 7, 0.78),
        "--line": f"rgba({rgb_text(foreground)},.16)",
        "--font-display": f"'{fonts['display']}','{LATIN_FALLBACK}'",
        "--font-body": f"'{fonts['body']}','{LATIN_FALLBACK}'",
    }
    return ";".join(f"{name}:{value}" for name, value in values.items()), fonts
