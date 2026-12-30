---
name: poster-poster-series-studio
description: "Makes many posters, each with its own look. Use for: سو لي 20 بوستر, 30 بوستر كل واحد يختلف, سلسلة بوسترات, poster series, batch of posters."
---

# Poster series studio 🏭

For a request like "30 posters, every one different". One poster is one workflow; a series needs a plan that stops repeats, parallel builders, and checks that look at the whole set.

Read `../../../plugins/content/poster/references/team-protocol.md` first. Fixed facts come from one approved `brief.md` in `posters/<slug>/`, so every poster says the same true things.

## The team

| Seat | Job |
|---|---|
| 🗺️ ideas room | three idea members plus a judge debate the identity map (below) |
| 🏗️ builders | sub-agents that each build a block of posters from the identity map |
| 🔎 distinctness auditor | a fresh sub-agent that sees only the contact sheets and flags look-alikes |
| 👁️ legibility checker | a fresh sub-agent that checks thumbnails and sizes |
| 📦 packager | the moderator, using `series_pack.py` |

## Step 1: identity map (a room)

Members, each proposing N divided by three identities blind:

- 🧸 `object-world`: identities built from a physical object (a ticket, a tape, a sign, a box)
- 🖥️ `interface-world`: identities built from a screen or document (a chat, a report, a menu, a form)
- 🎬 `scene-world`: identities built from a scene or a place (a stage, a road, a room, a shop)

Judge: 🎯 `series-editor`. Criteria: different silhouette, different palette family, different type treatment, different layout skeleton, still carries the same facts. In round 2 members hunt for duplicates in each other's lists. The decision is a numbered identity map of exactly N lines, each with: name, the object or scene, background color, type style, the headline in the poster's register, and which earlier identities it is least like. Muath approves the map at the gate. A batch he already has (earlier series) goes into `previous-directions.md` so nothing repeats.

## Step 2: build

Split the map into blocks of about five. Spawn at most three builder sub-agents at once; if one fails with a rate limit, run the rest one after another rather than retrying in parallel. Each builder writes one standalone page per identity as `posters/<slug>/series/html/NN-name.html`, exactly 1200 by 1500 px (a `.page` element), linking `../../../plugins/content/poster/assets/fonts/fonts.css` for the three bundled families, and renders it with `poster_export.py preview` or a small Playwright screenshot at device scale 2, downsampled to 1200 by 1500 into `series/png/NN-name.png`.

## Step 3: checks on the whole set

1. `python3 ../../../plugins/content/poster/scripts/series_pack.py sheet posters/<slug>/series/png posters/<slug>/series/sheet.png --per 10` for the whole-set view, and `--per 4 --cell 600 750` for detail.
2. Distinctness auditor gets the 10-per-sheet images only and lists every pair that would be confused at thumbnail size.
3. Legibility checker gets the 4-per-sheet images and the brief and lists: text under the size floor, overlaps, an empty frame, Latin words in a fallback font, emoji shown as empty boxes, facts that differ from the brief.
4. Send each failing page back to its builder with the exact finding. Two revisions, then show Muath.

## Known traps (learned the hard way)

- On a 1200 by 1500 poster the floor is about 64 px for the headline, 28 px for details and nothing under 20 px, or the text vanishes in a 360 px thumbnail.
- A poster that fills a third of the frame looks empty. Scale the object up until it owns the frame.
- Latin words (Prompt, Plugin) render in a serif fallback unless the Latin-range font faces are loaded; the bundled `fonts.css` already loads them.
- Headless Chromium needs a color emoji font installed, or emoji print as empty boxes.
- A title that is taller than its box overlaps the next element; check headline line height at 1.4 or more for Arabic.
- Keep each poster to one object and one idea. If a page has three competing focal points, simplify it.

## Step 4: deliver

1. `python3 ../../../plugins/content/poster/scripts/series_pack.py pack posters/<slug>/series/png /home/claude/gallery --title "TITLE"` writes `index.html`, `posters/NN.png` and `posters-N.zip`. Put the gallery folder under `/home/claude`, not `/tmp`, or publishing refuses it.
2. Publish `index.html` with its `posters/` folder as an artifact. The gallery page uses a CSS `:target` lightbox because the artifact viewer does not allow download links.
3. Send the ZIP separately with SendUserFile (attach), because downloads do not work inside the artifact.
4. Tell Muath in Arabic: how many posters, anything he must still decide, any poster the checks flagged and what was done about it.

## Rules

- N identities means N different identities. A color swap is not a new identity.
- No poster carries a name, place or price the brief does not name.
- One shared brief means one set of facts. A builder never edits the brief.
- The packager never edits a builder's page; it sends it back.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
