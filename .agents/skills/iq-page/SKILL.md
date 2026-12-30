---
name: iq-page
description: "Builds the study page from the written sections and publishes it, with the resources last. Use for: سو لي الصفحة, ابني الدليل, انشر الصفحة, build the page, publish the guide."
---

# page

Join the sections into one page and publish it. The shell is tested; do not rebuild it.

## Steps

1. Copy `../../../plugins/learning/iq/references/page-template.html` to `iq-notes/<slug>/index.html`.
2. Fill the head: `<title>`, the `claude:search` tag, the h1, the one-line promise under it, and the date the research was done.
3. Replace the demo section with the real sections from `iq-notes/<slug>/parts/`, in order. Keep the markup shape: `<section class="s">` holding `<h2>`, `<p class="zbd">`, the figure, the body, and the «ليش يهمّك» line.
4. Build the table of contents from the section titles. One line per section, no nesting.
5. **The resources section is always last**, built from `sources.json`. Read `../../../plugins/learning/iq/references/sources.md` for its exact shape.
6. Run `$iq-check`. Fix what it reports.
7. Publish with the Artifact tool from the same file path every time, so the address stays the same when he asks for a change. If there is no Artifact tool, send `index.html` with SendUserFile.
8. Tell him in one line what the page covers, and that sharing it is his step.

## The shell already does these, so do not undo them

- Right to left, Arabic line height 1.85, no letter spacing on Arabic, logical properties throughout.
- Light and dark by `prefers-color-scheme`, with text contrast above 4.5:1 in both.
- Latin digits. Tables, code and wide drawings scroll inside their own wrapper; the page never scrolls sideways.
- A visible focus ring on every link, and 44px touch targets on a phone.
- `prefers-reduced-motion` honoured.

## Rules

- Everything in one file: the styles, the drawings and the little script. No build step, no external script, no remote image.
- The page opens with the answer, not with a welcome.
- No invented count: if the hero says six sections, there are six.
- Write it top to bottom, and keep each section's styles beside its markup, so a later change is local.

## On Codex and Gemini CLI

This skill comes from the `iq` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/iq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/iq/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
