---
name: photo
description: "One quick photo-to-pixel render with a style preset, then the export pack and a QA check. Use for: حول الصورة بسرعة, بكسل سريع, quick pixel, photo to pixel."
---

# Quick photo to pixel

1. Run `convert_photo_to_pixel` with `input_path`, `output_dir`, `style` (default `clean`), `background` (default `dusk`) and `focus` (`face` frames the head and shoulders).
2. Run `export_avatar_pack` on `<output_dir>/grid.png` with `name` and `role` if he gave them.
3. Run `audit_pixel_image` on `<output_dir>/pack/avatar_512.png`. On FAIL, try once more with the next style down the list `clean → retro → bold`, and say why.
4. Show `preview_512.png` and list the files.
