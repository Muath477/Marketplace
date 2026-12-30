THEMES = {
    "pixel-arcade": {
        "description": "Night arcade: deep navy, warm cream text, coral and mint accents, pixel headings, twinkling stars",
        "light": {"bg": "#F4EFE6", "surface": "#FFFBF4", "surface-alt": "#EAE2D3", "ink": "#1B1E2B",
                  "muted": "#545B6E", "accent": "#C2493D", "accent-2": "#1F7A63", "border": "#D9CFBD"},
        "dark": {"bg": "#12131F", "surface": "#1B1D2E", "surface-alt": "#252840", "ink": "#F4EFE6",
                 "muted": "#A9AEC4", "accent": "#FF8A70", "accent-2": "#5FD3AE", "border": "#2F3350"},
        "heading_font": "'Pixelify Sans', 'IBM Plex Sans Arabic', system-ui, sans-serif",
        "stars": True,
        "default_mode": "dark",
    },
    "morning-editorial": {
        "description": "Warm paper, calm ink, sage and terracotta; quiet and readable",
        "light": {"bg": "#F6F2EA", "surface": "#FFFDF9", "surface-alt": "#EFE9DC", "ink": "#1E272E",
                  "muted": "#52606D", "accent": "#B45F31", "accent-2": "#4C7360", "border": "#E2D9C8"},
        "dark": {"bg": "#151C22", "surface": "#1D262F", "surface-alt": "#24303B", "ink": "#F4EFE6",
                 "muted": "#A3B1BF", "accent": "#E5A577", "accent-2": "#8BB89C", "border": "#2E3B48"},
        "heading_font": "'IBM Plex Sans Arabic', system-ui, sans-serif",
        "stars": False,
        "default_mode": "light",
    },
    "matte-slate": {
        "description": "Matte dark slate with cream text and soft warm accents",
        "light": {"bg": "#EEF1F4", "surface": "#FFFFFF", "surface-alt": "#E3E8EE", "ink": "#151C22",
                  "muted": "#4B5866", "accent": "#B4572B", "accent-2": "#2F6E58", "border": "#D3DAE2"},
        "dark": {"bg": "#151C22", "surface": "#1D262F", "surface-alt": "#24303B", "ink": "#F4EFE6",
                 "muted": "#A3B1BF", "accent": "#E5A577", "accent-2": "#8BB89C", "border": "#2E3B48"},
        "heading_font": "'IBM Plex Sans Arabic', system-ui, sans-serif",
        "stars": False,
        "default_mode": "dark",
    },
    "swiss-minimal": {
        "description": "White, a strict grid, high contrast and bold type",
        "light": {"bg": "#FAFAFA", "surface": "#FFFFFF", "surface-alt": "#F1F5F9", "ink": "#0F172A",
                  "muted": "#475569", "accent": "#1D4ED8", "accent-2": "#0F766E", "border": "#E2E8F0"},
        "dark": {"bg": "#0B1020", "surface": "#121A2E", "surface-alt": "#1A2440", "ink": "#F1F5F9",
                 "muted": "#A5B4CB", "accent": "#7AA2FF", "accent-2": "#5EEAD4", "border": "#26324F"},
        "heading_font": "'IBM Plex Sans Arabic', system-ui, sans-serif",
        "stars": False,
        "default_mode": "light",
    },
}


def color_block(selector, colors):
    lines = [f"  --{name}: {value};" for name, value in colors.items()]
    return selector + " {\n" + "\n".join(lines) + "\n}\n"


def theme_css(name):
    theme = THEMES.get(name, THEMES["pixel-arcade"])
    light = color_block(':root, [data-theme="light"]', theme["light"])
    dark = color_block('[data-theme="dark"]', theme["dark"])
    fonts = f":root {{\n  --heading-font: {theme['heading_font']};\n}}\n"
    return light + dark + fonts


def theme_settings(name):
    theme = THEMES.get(name, THEMES["pixel-arcade"])
    return {"stars": theme["stars"], "default_mode": theme["default_mode"]}
