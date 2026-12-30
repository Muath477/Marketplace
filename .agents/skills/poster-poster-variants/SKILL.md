---
name: poster-poster-variants
description: "Makes other sizes, languages or palettes of a finished poster. Use for: مقاسات ثانية, نسخة للسناب والانستقرام, نسخة انجليزي, poster variants, resize the poster."
---

# Poster variants

A variant is a new build of the same poster, not a stretched copy. Each one gets its own folder, its own check and its own preview.

## Steps

1. Confirm the master is approved (`poster_flow.py status`). Variants come from the master `poster.json`.
2. Size, orientation, layout or pattern changes:
   `python3 ../../../plugins/content/poster/scripts/poster_build.py variant posters/<slug>/poster.json --name <name> --size <size> [--orientation landscape] [--layout bold]`
   This copies the spec and its assets to `posters/<slug>/variants/<name>/`, resets bleed and viewing distance for the new size, and builds it.
3. Language, wording or palette changes: after the command above, edit `variants/<name>/poster.json`. A new language is a rewrite with `$poster-poster-copy` and `$poster-poster-arabic`, not a translation of strings; switch `lang`, `fonts` and `digits` with it.
4. Run `poster_check.py` on each `variants/<name>/poster.html` and fix blockers with `$poster-poster-check`. A smaller or wider canvas often needs `scale` changes and fewer words.
5. Preview each with `poster_export.py preview`, look at it, and send the set with SendUserFile (display render), one Arabic line each.
6. Export the ones he wants with `$poster-poster-export` pointed at the variant's `poster.html`.

## Common sets

| Need | Sizes |
|---|---|
| Print pack | A2, A3, A4 |
| Social pack | `instagram-post`, `instagram-story`, `square`, `x-post` |
| Presentation screen | `screen-16x9` |

## Rules

- Headline test variants change only the headline and are named `a` and `b`.
- Keep every fact identical across variants. If a variant needs a fact cut for space, cut the least important and tell him.
- A story format (9:16) for paid ads keeps text out of the top 14 to 15 percent and the bottom 35 percent (checked 2026-12-17: TikTok 240 and 660 px, Reels 269 and 672, Shorts 288 and 672). For a normal story the bottom 20 percent is enough. Put the action above that line with `custom_css`, the safe margin alone is even on all sides.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
