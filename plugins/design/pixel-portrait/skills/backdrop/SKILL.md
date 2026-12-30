---
name: backdrop
description: "Changes the background of an existing avatar, pixel or illustrated: cuts the subject out of a plain background, builds a comfortable palette, renders wash, pattern, blueprint or sky backdrops in light and dark, and exports a 500 px GitHub copy and a circle preview. Use for: غير خلفية الصورة, خلفية الأفاتار, خلفية جيت هاب, change avatar background, GitHub avatar."
---

# Backdrop

1. Cut out the subject: `cut_plain_background` (or `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/cutout.py <image> <out.png>`). Look at the edges around dark details before going on.
2. Colors: `make_palette` in light and dark, or his site's colors when he has a site. Read `${CLAUDE_PLUGIN_ROOT}/references/color-comfort.md`.
3. Render: `make_backdrops` with the colors (background first) and the styles to try.
4. Test every result with `thumb_check`; drop any that fails at 20 px.
5. Show him the circle previews side by side with the question tool and recommend one. For new ideas beyond the four styles, run `backdrop-lab`.
