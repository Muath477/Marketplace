---
name: poster-poster-project-scan
description: "Reads your own project or platform for poster material. Use for: اقرأ مشروعي, شوف منصتي وسو لها بوستر, بوستر عن منصتي, scan my project, poster for my platform."
---

# Project scan

Stage 0. Output: `project_profile.md` in the poster folder `posters/<slug>/`. The poster is built from what the project really is, not from what the request guesses.

## Steps

1. **Pin the subject.** Take the name, URL, repo or folder from the request and read anything he attached first. If none is given, ask one short question: which project or platform.
2. **Reuse first.** Look in the working directory for a `project_profile.md` of the same subject (in `posters/`, `decks/`, `projects/`, `profiles/`). If one was read less than 14 days ago, copy it and refresh only the numbers and links.
3. **Read the product itself.** This is the main source.
   - Fetch the live site: the home page and two to four pages that show the product working. Use a browser for pages behind sign-in or built by script, and never type his password or any credential.
   - Read the repo or folder: README, docs, screenshots, logo and font files. Check image sizes with `poster_image.py info` before promising a print size.
4. **Look outside, one search per question.**
   - His own public accounts on X, Instagram, TikTok, Snapchat, LinkedIn, YouTube and any channel he names: handles, latest posts, how the product is described.
   - Three comparable products: how each presents itself in its headline and launch posters or posts. Record the pattern only; never copy wording, layout or visuals.
   - Where his audience is: current figures for the audience's country, with source and date, to decide print or which social size.
5. **Write `project_profile.md`** with the template below. Tag every line `[product]`, `[his material]`, `[online: source]` or `[assumed]`. An unknown stays under Gaps; do not fill it.
6. **Show him five lines in Arabic** (what it is, who it is for, the one action, where the poster will live, the gaps) and wait for his yes or corrections. Then hand off.

## Template

```markdown
# Project profile: <name>
Read on: <date>

## What it is (one sentence a stranger understands)
## Who it is for
## What the viewer gets (three at most, in the product's own words)
## Real numbers (value, source, date read)
## Proof moments (screens or flows worth showing)
## Brand (logo files, hex colours, fonts, tone)
## Language and terms
## Where it lives (URL, handles, store links: the QR and CTA candidates)
## Assets found (path, kind, pixel size)
## Comparable products (name, how it presents itself, the pattern worth noting)
## Audience channels (platform, why, current figure, source, date)
## Gaps (what he must supply)
```

## Hand-off

Run `$poster-poster-brief` with the profile as its main source:

- Classify the poster with `../../../plugins/content/poster/references/poster-types.md`; a product or platform is usually "Product or service promo" or "Course or workshop".
- "Must-have facts, verbatim" are the lines under "Real numbers" and "Where it lives", copied word for word.
- A QR code uses the URL under "Where it lives".
- Brand comes from the profile; images come only from "Assets found" and go through `poster-visual` for dpi and crop.
- Print or social size follows "Audience channels" and where he says the poster will be shown.

## Rules

- Read only public pages and his own material. Do not collect personal data of other people, and do not use photos of people from the web.
- Every number carries the date it was read. A number he did not give and the product does not show does not go on the poster.
- Never invent a feature, number, quote or logo.
- Add nothing the brief did not ask for; extra ideas go to him as questions.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
