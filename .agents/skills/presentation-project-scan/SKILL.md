---
name: presentation-project-scan
description: "Reads your own project or platform for presentation material. Use for: اقرأ مشروعي, شوف منصتي وسو لها عرض, عرض عن منصتي, scan my project, deck about my platform."
---

# Project scan

Stage 0. Output: `project_profile.md` in the deck folder `decks/<slug>/`. The deck is built from what the project really is, not from what the request guesses.

## Steps

1. **Pin the subject.** Take the name, URL, repo or folder from the request and read anything he attached first. If none is given, ask one short question: which project or platform.
2. **Reuse first.** Look in the working directory for a `project_profile.md` of the same subject (in `decks/`, `posters/`, `projects/`, `profiles/`). If one was read less than 14 days ago, copy it and refresh only the numbers and links.
3. **Read the product itself.** This is the main source.
   - Fetch the live site: the home page and two to four pages that show the product working. Use a browser for pages behind sign-in or built by script, and never type his password or any credential.
   - Read the repo or folder: README, docs, package manifest, screenshots, logo and font files.
4. **Look outside, one search per question.**
   - His own public accounts on X, Instagram, TikTok, Snapchat, LinkedIn, YouTube and any channel he names: handles, latest posts, how the product is described.
   - Three comparable products: how each presents itself in its headline and launch material. Record the pattern only; never copy wording, structure or visuals.
   - Where his audience is: current figures for the audience's country, with source and date.
5. **Write `project_profile.md`** with the template below. Tag every line `[product]`, `[his material]`, `[online: source]` or `[assumed]`. An unknown stays under Gaps; do not fill it.
6. **Show him five lines in Arabic** (what it is, who it is for, the strongest proof, the audience, the gaps) and wait for his yes or corrections. Then hand off.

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
## Where it lives (URL, handles, store links)
## Assets found (path, kind, size)
## Comparable products (name, how it presents itself, the pattern worth noting)
## Audience channels (platform, why, current figure, source, date)
## Gaps (what he must supply)
```

## Hand-off

Run `$presentation-presentation-brief` with the profile as its main source:

- Goal and audience come from "Who it is for" and the setting he names.
- "Facts that must appear exactly" are the lines under "Real numbers" and "Where it lives".
- "Sources allowed" are the profile's own sources; web research stays limited to the questions the storyline marks as `need`.
- Brand comes from the profile; screens listed under "Assets found" are the only images offered to `presentation-visuals`.
- For the storyline, offer "Present a project" or "Persuade or pitch" from `../../../plugins/content/presentation/references/storylines.md`.

## Rules

- Read only public pages and his own material. Do not collect personal data of other people.
- Every number carries the date it was read. A number he did not give and the product does not show does not go on a slide.
- Never invent a feature, number, quote or logo.
- Add nothing the brief did not ask for; extra ideas go to him as questions.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
