---
name: poster-poster-copy
description: "Step 3: the words of the poster: headline, details, one action. Use for: اكتب نص البوستر, عنوان للبوستر, poster copy, headline for the poster."
---

# Poster copy

Posters are read in seconds from a distance. The copy is the product.

## Steps

1. Read `brief.md` and `concept.md`. For Arabic, also load `$poster-poster-arabic` and follow it for register, punctuation, digits and line breaks.
2. Write three headline options using different formulas: promise (what changes for the reader), number or date first, question, command, name plus one claim. Three to seven words each.
3. Pick the strongest by this test: could a stranger four metres away say what this is for and what to do? Keep the other two in `copy.md`.
4. Write the rest:
   - `kicker`: organiser, category or season, optional.
   - `subhead`: one sentence that completes the headline.
   - `details`: label and value pairs for date, time, place, price, phone. Values copied verbatim from the brief.
   - `cta`: one verb-first action. Only one.
   - `footer`: URL, organiser, licence or ID number if the brief has one.
   - `qr.caption`: what scanning does, in three words.
5. Hold the budget: 40 words or fewer in total, 60 at the very most. Cut adjectives first, then repeated ideas, then the body paragraph.
6. Write `posters/<slug>/copy.md` with the chosen text, the two spare headlines and a fact table (fact, where it appears, line in `brief.md` it came from). Update `content` in `poster.json` to match.
7. Run `poster_flow.py done`.

## Rules

- Every date, price, place, name, number and URL appears exactly as in the brief. If a fact is missing, leave it out and tell him.
- No claims you cannot support ("the best", "number one") unless the brief supplies proof.
- No more than one call to action.
- Write the idea the way a native speaker would say it; do not translate an English slogan word for word.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
