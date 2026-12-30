---
name: ui-ux-live-check
description: "Opens a page in a real browser and measures it: overflow, contrast, Arabic, keyboard, long text, motion. Use for: افحص الصفحة, قيس الواجهة, شغل الفحص الحي, الصفحة جاهزة؟, live check, measure my page."
---

# Live check

It opens the page and measures what a person will meet. It needs an address that works or an html file.

## Run

One folder for each page, `ui-reports/<page>/`, outside the repository or in `.gitignore`:

```
node ../../../plugins/design/ui-ux/skills/ui-ux/scripts/slop-lint.mjs <source> --out ui-reports/<page>
python3 ../../../plugins/design/ui-ux/live/live_check.py <address> --out ui-reports/<page> --surface persuade
python3 ../../../plugins/design/ui-ux/live/keyboard_check.py <address> --out ui-reports/<page>
python3 ../../../plugins/design/ui-ux/live/stress_check.py <address> --out ui-reports/<page>
python3 ../../../plugins/design/ui-ux/live/motion_check.py <address> --out ui-reports/<page>
```

`--surface` is `persuade` for a landing page, `operate` for an app or dashboard, `read` for docs, `experience` for a portfolio. On Windows use `python` or `py` when `python3` is not found.

The tokens file has its own check, in any color format:

```
python3 ../../../plugins/design/ui-ux/live/tokens_check.py <tokens.css> --out ui-reports/tokens
```

| Check | What it measures |
|---|---|
| live | overflow, text cut or overlapping, touch size, contrast, Arabic, accessibility rules, template signs, at 320, 390, 768 and 1440, light and dark |
| keyboard | focus you cannot see or that is covered, traps, parts only a mouse reaches, missing hover states |
| stress | text twice as long, a long word with no spaces, text at 200 percent |
| motion | text that waits for motion, page jumps, heavy or endless motion, reduced motion |

## Read the result

- `P0` stops the page. `P1` is fixed or kept with a reason. `P2` is polish.
- A finding is a lead. Open the place before changing it.
- Look at `light-390.jpg` and `light-1440.jpg` yourself. A clean report does not mean a good design.
- To keep a `P1`, add it to `ui-reports/<page>/kept.json`: `[{"rule": "", "where": "", "why": ""}]`. `where` is part of the place in the report. A `P0` cannot be kept.

## Verdict

```
python3 ../../../plugins/design/ui-ux/live/verdict.py ui-reports/<page> --source <source>
```

It says `ship` only when all reports exist, are newer than the last edit and have nothing open, and the auditors have looked, since the one who builds never judges. For the last part run `$ui-ux-auditors`.

## When something fails

Run `python3 ../../../plugins/design/ui-ux/live/doctor.py`. A `FIX` line is something to install: say it in plain words and ask first. It then tests the tools on three sample pages.

Pages behind a sign-in are not reached. Say which pages were not measured.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
