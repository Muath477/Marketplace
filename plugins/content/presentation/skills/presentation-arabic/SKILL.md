---
name: presentation-arabic
description: "Arabic wording, direction and typography for slides. Use for: نص عربي للشرائح, لهجة سعودية بسيطة, فصحى, Arabic slides, RTL deck."
---

# Presentation Arabic

Used by the content stage for every Arabic deck, and on its own for Arabic fixes. The full rules are in `${CLAUDE_PLUGIN_ROOT}/references/arabic-slides.md`; read it before writing.

## Steps

1. Confirm the register from the brief and use it in every slide; never mix dialect and formal wording in one slide.
2. Write each title as a short claim with a verb. Keep it to one or two lines.
3. Use Arabic punctuation (، ؛ ؟ « ») and no full stop after titles and short bullets.
4. Keep one digit style for the whole deck, set by `digits` in `deck.json`.
5. Keep English names and terms short and written the same way each time.
6. Build and run the checker. Fix every `arabic` finding by rewording, not by changing sizes.

## Rules

- Do not mirror anything by hand; `lang: ar` already sets the page and columns right to left.
- Do not add kashida, letter spacing or italics.
- Technical English inside an Arabic line stays left to right; if it makes the line jump, move it to its own bullet.
- Dialect belongs in notes, not on slides, unless the brief asks for it.
