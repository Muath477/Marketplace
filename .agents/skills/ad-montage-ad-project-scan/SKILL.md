---
name: ad-montage-ad-project-scan
description: "Reads your own project or platform and pulls out what an ad can show. Use for: اقرأ مشروعي, شوف منصتي وسو لها إعلان, إعلان تشويقي لمنصتي, teaser for my platform, scan my project."
---

# Project scan

Stage 0. Output: `project_profile.md` in the project folder (`projects/<name>/` inside OpenMontage, otherwise `profiles/<slug>/`). The ad is built from what the product really is, not from what the request guesses.

## Steps

1. **Pin the subject.** Take the name, URL, repo or folder from the request and read anything he attached first. If none is given, ask one short question: which project or platform.
2. **Reuse first.** Look in the working directory for a `project_profile.md` of the same subject (in `projects/`, `profiles/`, `decks/`, `posters/`). If one was read less than 14 days ago, copy it and refresh only the numbers and links.
3. **Read the product itself.** This is the main source.
   - Fetch the live site: the home page and two to four pages that show the product working. Use a browser for pages behind sign-in or built by script, and never type his password or any credential.
   - Read the repo or folder: README, docs, package manifest, existing screenshots, screen recordings, logo and font files. Probe videos with `ffprobe`.
4. **Look outside, one search per question.**
   - His own public accounts on X, Instagram, TikTok, Snapchat, LinkedIn, YouTube and any channel he names: handles, latest posts, how the product is described.
   - Three comparable products: how each presents itself in its headline, launch posts and ads. Record the pattern only; never copy wording, structure or visuals.
   - Where his audience is: current figures for the audience's country, with source and date. Use `$ad-montage-ad-brief` file `../../../plugins/content/ad-montage/skills/ad-brief/references/placement-specs.md` for the spec side and search for the audience side.
5. **Write `project_profile.md`** with the template below. Tag every line `[product]`, `[his material]`, `[online: source]` or `[assumed]`. An unknown stays under Gaps; do not fill it.
6. **Show him five lines in Arabic** (what it is, who it is for, the strongest proof, the best channels, the gaps) and wait for his yes or corrections. Then hand off.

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
## Where it lives (URL, handles, store links: the CTA candidates)
## Assets found (path, kind, duration or size)
## Comparable products (name, how it presents itself, the pattern worth noting)
## Audience channels (platform, why, current figure, source, date)
## Gaps (what he must supply)
```

## Hand-off

1. Run `$ad-montage-ad-brief` with the profile as its source. Product, proof, CTA, brand kit and assets come from the profile. Ask him to pick the single message from "What the viewer gets" and the hook from "Proof moments".
2. Unless he says otherwise, propose a 15-second 9:16 teaser (the Teaser / Launch shape in `ad-brief/references/ad-structures.md`) plus a 6-second bumper cutdown. Choose placements from "Audience channels" and `ad-brief/references/placement-specs.md`.
3. For a website or app, continue with `$ad-montage-platform-promo`; otherwise with `$ad-montage-montage-manager`. Their gates still apply.

## Rules

- Read only public pages and his own material. Do not collect personal data of other people, and do not download photos of people.
- Every number carries the date it was read. A number he did not give and the product does not show is not used in the ad.
- Never invent a feature, number, testimonial or review.
- Add nothing the brief did not ask for; extra ideas go to him as questions.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
