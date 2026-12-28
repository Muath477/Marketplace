---
name: presentation-visuals
description: "Chooses the right chart, photo or number for a slide. Use for: صورة للشريحة, رسم بياني, الشعار, QR, chart for the deck."
---

# Presentation visuals

Used by the design stage when the storyline includes evidence that is a picture, a chart or a QR code.

## Choosing

| The slide needs | Use |
|---|---|
| One number to remember | `big-number` |
| A trend or a comparison across a few labels | `chart` with `bar` or `line`; the title states the finding, `takeaway` repeats it |
| Many exact values | `table`, highlight the column that matters |
| A product or a screen | `image` layout with his real screenshot |
| An idea with no evidence | `statement`, no picture |
| A link to follow | `closing` with `qr` |

## Charts

- Data comes from `deck.json` (`labels`, `series`, `unit`). The builder draws the SVG; it never needs an image file.
- At most 6 labels and 3 series. More than that is a table.
- Never cut the axis to exaggerate a change. The chart starts at zero for bars.
- Every chart has a `source` line.

## Images

1. Only images he gave you or that he approved. No stock photo, no photo of a real person, no logo he did not supply.
2. Put the file inside the deck folder and use a relative path in `image`. Provide `alt` in the deck language; it says what the image shows, not "image of".
3. Width at least 1600px for a full-slide image. A smaller file blurs on a projector; tell him instead of upscaling.
4. Screenshots: crop to the part that matters; remove private data (emails, tokens, names) before use.
5. A missing or unloadable file is a blocker in the checker.

## QR codes

`closing.qr.url` makes a code the builder draws itself. The checker decodes it from the rendered slide and fails if it does not return the same URL.
