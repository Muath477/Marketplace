---
name: ui-ux-project-scan
description: "Reads your own project, its interface and its theme before design work. Use for: اقرأ مشروعي, شوف منصتي وصمم لها واجهة, مراجع تصميم, scan my project, design references for my platform."
---

# Project scan

Stage 0 of the `ui-ux` skill. Output: `project_profile.md` in the working folder (not the repo). The interface is designed from what the product really is and who really uses it, not from the request's guess.

## Steps

1. **Pin the subject.** Take the name, URL, repo or folder from the request and read anything he attached first. If none is given, ask one short question: which project or platform.
2. **Reuse first.** Look in the working folder for a `project_profile.md` of the same subject (also in `decks/`, `posters/`, `projects/`, `profiles/`). If one was read less than 14 days ago, copy it and refresh only the numbers and links.
3. **Read the product itself.** This is the main source.
   - Fetch the live site: the home page and two to four pages that show the product working. Use a browser for pages behind sign-in or built by script, and never type his password or any credential.
   - Read the repo or folder: README, docs, stack, existing screens, logo and font files. If a UI already exists, note its theme (colours, fonts, radii, modes); in Polish mode that theme goes straight to `DESIGN-LOCK.md` and nothing below may change it.
4. **Look outside via `google-search` MCP (with `WebSearch` fallback), one search per question.**
   - Use `google_search` for his own public accounts on X, Instagram, TikTok, Snapchat, LinkedIn, YouTube and any channel he names: handles, how the product is described, what users complain about or praise.
   - Use `google_competitor_ui_search` for three comparable products: their first viewport, navigation, onboarding and pricing page. Record the pattern only.
   - Use `google_search` for where his audience is and on which devices: current figures for the audience's country, with source and date.
5. **Build the reference board** from `references/inspiration-sources.md` via `google_design_inspiration` (and browser/Playwright when available). Filter for the product's category and for motion, and pick three to five references. For each, record the link, the one pattern worth learning (a hierarchy, a transition, a type pairing, a section order) and what it would cost on his stack. References from the same field show its habits. The best made pages of any field show what to learn from. This board gives patterns; the count of live products comes from `$ui-ux-market-now`.
6. **Write `project_profile.md`** with the template below. Tag every line `[product]`, `[his material]`, `[online: source]` or `[assumed]`. An unknown stays under Gaps; do not fill it.
7. **Show him five lines in Arabic** (what it is, who uses it and on what, the strongest proof, the three references and what each teaches, the gaps) and wait for his yes or corrections. Then hand off.

## Template

```markdown
# Project profile: <name>
Read on: <date>

## What it is (one sentence a stranger understands)
## Who uses it, on which device, in which language
## What the user gets (three at most, in the product's own words)
## Real numbers (value, source, date read)
## Existing UI and theme (colours, fonts, radii, modes; empty in Build mode)
## Brand (logo files, hex colours, fonts, tone)
## Where it lives (URL, handles, store links)
## Comparable products (name, first viewport, navigation, the pattern worth noting)
## Audience channels (platform, device share, figure, source, date)
## Reference board (link, the one pattern, cost on his stack, same field or best made)
## Gaps (what he must supply)
```

## Hand-off

- Run `$ui-ux-platform-design` next; the profile answers its "read what exists" step, so it asks only about the Gaps.
- Build mode: the profile fills `PRODUCT.md` (users, jobs, content, anti-goals) in `../../../plugins/design/ui-ux/skills/ui-ux/references/idea-to-direction.md`. The habits of the field go to the anti-goals. The directions in step 2.3 are built on the live products in `market.md`, and he chooses.
- Polish mode: the existing theme goes to `DESIGN-LOCK.md`. References inform hierarchy, spacing, states and motion only, through `ui-critique`, `layout-and-responsive` and `motion-polish`.
- The reference board feeds `motion-polish` (study 60fps entries before inventing a transition) and `design-tokens` (check a font's licence before it enters the token file).

## Rules

- References are for patterns, never for copying: no pasted prompts, templates, code, layouts, copy, images or logos from any gallery or from the sites it shows. Rule R1 and check C2 still apply, and a result that matches a reference's skeleton fails C2.
- Read only public pages and his own material. Do not collect personal data of other people.
- Every number carries the date it was read. A number he did not give and the product does not show is not used.
- Most gallery entries are Latin and left-to-right: translate the pattern to Arabic and RTL, never mirror the entry.
- Add nothing the request did not ask for; extra ideas go to him as questions.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
