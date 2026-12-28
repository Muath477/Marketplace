---
name: theme
description: "Gives the CV, LinkedIn banner and GitHub header one color theme. Use for: غير الثيم, أبغى لون ثاني, وحد شكل البروفايلات, change the theme, make my profiles match."
---

# Theme

Presets: `navy` (default), `emerald`, `burgundy`, `teal`, `graphite`. Any color works too.

```
python3 ${CLAUDE_PLUGIN_ROOT}/scripts/theme.py navy
python3 ${CLAUDE_PLUGIN_ROOT}/scripts/theme.py "#123c69"
```

It saves `wazifa/theme.json` and refuses a color that is hard to read on white. Offer the closest darker shade when that happens.

After a change, rebuild what exists:

```
python3 ${CLAUDE_PLUGIN_ROOT}/scripts/cv_build.py wazifa/cv/cv.json
python3 ${CLAUDE_PLUGIN_ROOT}/scripts/profile_art.py wazifa/cv/cv.json
```

`profile_art.py` reads `cover` from `cv.json`: `headline`, `line` (one short sentence) and up to five `words`. Look at the images before showing them: nothing cut, and the text clear of the bottom left corner where the LinkedIn photo sits.

A theme changes color only. The CV layout stays one column so application systems can read it.
