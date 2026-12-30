---
name: poster-poster-arabic
description: "Arabic wording, line breaks and digits for posters. Use for: نص عربي للبوستر, لهجة سعودية بسيطة, فصحى, Arabic poster text, RTL poster."
---

# Poster Arabic

Load `../../../plugins/content/poster/references/arabic-typography.md` and apply it. This skill is the procedure; that file is the rulebook.

## Steps

1. Settle the register from the brief: plain Modern Standard (default, formal, health, government), white Saudi dialect (youth, cafes, offers, community) or English. One register for the whole poster.
2. Write or rewrite the Arabic. Test each line by reading it aloud: if it sounds translated, rewrite it from the idea.
3. Break headline lines at phrase boundaries with `\n`. Never separate a preposition from its noun or a name from its title.
4. Normalise:
   - Digits: one style for the whole poster, set by `digits` in `poster.json` (`western` or `arabic-indic`).
   - Punctuation: ؟ ، ؛ and « » in Arabic sentences.
   - Dates with the month written out; Hijri and Gregorian together when the occasion is religious or governmental.
   - Times as 7:30 مساءً. Phone numbers spaced and left to right. Currency after the amount, one form throughout.
5. Mixed text: keep Latin names and URLs inside the sentence; judge the result on the preview, not in the source.
6. Typography settings in `poster.json`: Noto Kufi Arabic for display, IBM Plex Sans Arabic for body, Amiri for formal or cultural posters. Never add letter-spacing, italic or tatweel.
7. Build and run `poster_check.py`; its Arabic rules must be clean.

## Never

- `letter-spacing` on Arabic text.
- Mixing Arabic-Indic and western digits.
- Latin `?` `,` `;` inside Arabic sentences.
- Dialect words inside a formal headline.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
