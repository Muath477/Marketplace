# Comfortable color with many hues

- **OKLCH** (Evil Martians, Sep 2025): L is perceived lightness, chroma under 0.37, hue anchors red 20, yellow 90, green 140, blue 220, purple 320. Keep L and C fixed and rotate H for a harmonious multi-color set. Ship sRGB with a P3 override in `@media (color-gamut: p3)`.
- **Scales** (Radix): steps 1-2 backgrounds, 3-5 component states, 6-8 borders, 9-10 solid fills, 11 low-contrast text, 12 high-contrast text.
- **Palette size** (Refactoring UI): 8-10 greys with the darkest not pure black; one or two primaries with shades; pick the 700 and 300 first.
- **Dark mode** (Material): surface #121212 not black; white text at 87%, 60%, 38% emphasis; saturated colors vibrate on dark, use lighter tones; elevation by light overlays.
- **Apple HIG**: at least 4.5:1, aim 7:1 for small custom-colored text; use color sparingly for actions; never rely on color alone; avoid a bright object on black.
- **Halation** (Superhuman, 2019, updated 2025): white on black at 21:1 tires the eye; no pure black or white, text near 90% white.

## Rules for this plugin (`palette_check.py` enforces them; for an avatar the background is one color, the accent and detail are two more)
1. Every hue has one job; a hue without a job is cut.
2. Saturated color only in small marks, lines, dots and 8-12% washes; no large saturated blocks.
3. Backgrounds between 0.93 and 0.98 OKLCH lightness in light mode and 0.15 and 0.24 in dark mode; dark text near 0.93 lightness.
4. Chroma above 0.16 is flagged; keep hues around 0.09-0.13 for comfort.
5. Every hue at least 4.5:1 on the surface it sits on, in both modes.
