---
name: check
description: "Checks any pixel-art PNG for blur, uneven scaling, half-transparent edges, too many colors and lonely pixels. Use for: افحص الصورة, الصورة مغبشة, check pixel art, QA pixel."
---

# Check a pixel image

1. Run `audit_pixel_image` with `image_path` (and `max_colors` if he set a palette limit).
2. Reply in Arabic: PASS or FAIL on line one, then the pixel block size, the color count, and each issue with its fix:
   - not pixel-perfect → scale by whole numbers with nearest neighbor;
   - half-transparent edges → make alpha only 0 or 255;
   - too many colors → lower the color count or pick a curated palette;
   - lonely pixels → use the `clean` style or re-render without dithering.
