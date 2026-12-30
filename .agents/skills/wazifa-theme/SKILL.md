---
name: wazifa-theme
description: "Gives the CV, LinkedIn banner and GitHub header one color theme. Use for: غير الثيم, أبغى لون ثاني, وحد شكل البروفايلات, change the theme, make my profiles match."
---

# Theme

Presets: `navy` (default), `emerald`, `burgundy`, `teal`, `graphite`. Any color works too.

```
python3 ../../../plugins/jobs/wazifa/scripts/theme.py navy
python3 ../../../plugins/jobs/wazifa/scripts/theme.py "#123c69"
```

It saves `wazifa/theme.json` and refuses a color that is hard to read on white. Offer the closest darker shade when that happens.

After a change, rebuild what exists:

```
python3 ../../../plugins/jobs/wazifa/scripts/cv_build.py wazifa/cv/cv.json
python3 ../../../plugins/jobs/wazifa/scripts/profile_art.py wazifa/cv/cv.json
```

`profile_art.py` reads `cover` from `cv.json`: `headline`, `line` (one short sentence) and up to five `words`. Look at the images before showing them: nothing cut, and the text clear of the bottom left corner where the LinkedIn photo sits.

A theme changes color only. The CV layout stays one column so application systems can read it.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
