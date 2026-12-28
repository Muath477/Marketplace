# Print and screen specs

## Sizes

| Name | Trim (mm) | Typical use | Default viewing distance |
|---|---|---|---|
| A0 | 841 x 1189 | conference hall, exhibition | 3 m |
| A1 | 594 x 841 | stands, lobbies | 2 m |
| A2 | 420 x 594 | notice boards, shop windows | 1.5 m |
| A3 | 297 x 420 | corridors, classrooms | 1 m |
| A4 | 210 x 297 | handouts, desks, doors | 0.6 m |
| A5 | 148 x 210 | flyers | 0.4 m |
| 50x70, 70x100 | 500 x 700, 700 x 1000 | printers that sell by cm | 2 to 3 m |
| rollup | 850 x 2000 | roll-up banner | 3 m |
| instagram-post | 1080 x 1350 px | feed, portrait | 0.5 m |
| instagram-story | 1080 x 1920 px | story, reel cover | 0.5 m |
| square | 1080 x 1080 px | feed, WhatsApp | 0.5 m |
| x-post | 1600 x 900 px | X and LinkedIn link cards | 0.5 m |
| linkedin-post | 1200 x 1500 px | LinkedIn portrait | 0.5 m |
| screen-16x9 | 1920 x 1080 px | TV screens, projectors | 3 m |

A custom size is `{"width_mm": 500, "height_mm": 700}`.

## Bleed, trim and safe area

- Bleed: 3 mm of background past the trim on every side. Printers cut inside it. Screen sizes use 0.
- Trim: the finished size. `poster-trimmed.pdf` has exactly this size.
- Safe margin: text, logos and QR codes stay at least 4 percent of the short side inside the trim (never below 6 mm). The builder sets it; the checker enforces it.

## Type size by viewing distance

| Role | Minimum | At 1.5 m | At 3 m |
|---|---|---|---|
| Headline | 40 pt per metre, never below 24 pt | 60 pt | 120 pt |
| Body, labels, CTA | 14 pt per metre, never below 9 pt | 21 pt | 42 pt |
| Fine print (`data-role="fine"`) | 7 pt | 7 pt | 7 pt |

The headline should be at least 2.5 times the largest body text.

## Image resolution

| Viewing distance | Target dpi |
|---|---|
| up to 0.7 m | 300 |
| up to 1.5 m | 200 |
| up to 3 m | 150 |
| beyond | 100 |

Below 60 percent of the target the checker blocks; below the target it warns. Screen sizes need one image pixel per CSS pixel.

## QR codes

- Side: 50 mm or more for print (people scan from about 50 cm, rule of 1 to 10), 140 px or more on screen.
- Quiet zone: 4 modules of white around the code (the builder adds it).
- Dark modules on a light square only. Never invert, tint or put a logo over it.
- Use a short URL. Long URLs make dense codes that fail at small sizes.

## Files to send a printer

1. `poster-print-with-bleed.pdf` for most print shops.
2. `poster-trimmed.pdf` when the shop asks for the exact size.
3. The PDF is RGB. Presses that need CMYK convert it; saturated blues and neon accents shift when they do.
4. Fonts are embedded in the PDF; confirm with `pdffonts`.
