---
name: poster-visual
description: "Chooses and checks the picture or logo on a poster. Use for: صورة للبوستر, الشعار, الصورة مو واضحة, poster image, logo on poster."
---

# Poster visual

Decide what the poster shows, then make it print sharp.

## Decide

| Situation | Do |
|---|---|
| He supplied a photo of the place, product or people | Use it as the background image with the built-in scrim. |
| He supplied a logo | Use SVG when possible. Put it in `content.logo`. Never recolour or stretch it. |
| No image | Stay typographic with a `pattern`. This always prints sharp and is often the strongest option. |
| An image would help and he has none | Ask him for one. Otherwise offer a connected service from `${CLAUDE_PLUGIN_ROOT}/references/connected-services.md` and use it only on his yes. Otherwise stay typographic. |

## Prepare an image

1. Check resolution against the poster size:
   `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/poster_image.py info <image> --size <size>`
2. Crop to the full poster area including bleed, keeping the subject away from text zones with `--focus-x` and `--focus-y` (0 to 1):
   `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/poster_image.py fit <image> --out posters/<slug>/hero.jpg --size <size> --dpi 150`
3. Set `content.image` to `hero.jpg` and `content.image_alt` to a short description. Rebuild and check.
4. If the source is too small, say so in Arabic and offer: a larger original, a smaller print size, or a typographic poster. Do not upscale and hope.

## Rights and safety

- Use only images he owns or has the right to use. Do not download photos of public figures or copy logos, characters or artwork from the web into the poster.
- Photos of identifiable people need their permission; ask once if the brief does not say.
- Do not put a photo behind the QR code.

## Rules

- Text sits on a quiet part of the image. The scrim helps; it does not rescue a busy photo.
- One image idea per poster.
- Keep asset paths relative to the poster folder.
