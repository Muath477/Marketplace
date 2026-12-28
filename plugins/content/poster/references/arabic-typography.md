# Arabic poster typography

## Direction and structure

- The page is `lang="ar"` `dir="rtl"`. Layouts use logical properties, so the first column and the start of every line sit on the right.
- Do not flip a poster by mirroring an English one; rebuild the reading order from the right.
- Put Latin names, URLs and numbers inside the sentence where they belong; the browser handles direction. Check the result on the preview, not in the source.

## Letters

- Never use `letter-spacing` on Arabic. It cuts the joins between letters.
- Never use tatweel (ـ) to stretch a word. Resize or re-break the line.
- No italic, no faux bold. Use the real weights bundled with the plugin.
- Line height: 1.35 or more for body, 1.15 or more for headlines. Marks above and below letters need room.
- Diacritics only where a word would otherwise be read wrongly (for example a name). Do not decorate with them.

## Fonts bundled

| Font | Weights | Use |
|---|---|---|
| Noto Kufi Arabic | 700, 900 | display, headlines, CTA; strong at distance |
| IBM Plex Sans Arabic | 400, 600, 700 | body, labels, details; clean at small sizes |
| Amiri | 400, 700 | formal, literary, cultural and religious posters |

Pair one display font with one body font. Switch with `fonts.display` and `fonts.body` in `poster.json`.

## Numbers and punctuation

- Digits: `digits: "western"` (0 to 9) is the default for Saudi posters; `"arabic-indic"` converts every digit on the poster. Never mix both.
- Punctuation: use ؟ ، ؛ in Arabic text. Quotation marks: « » .
- Dates: write the month name, not a number pattern, so direction cannot flip it (for example 15 ديسمبر 2026). When the event is religious or governmental, give Hijri and Gregorian together.
- Times: 7:30 مساءً is clearer on a poster than 19:30.
- Phone numbers: write the full international form only when needed, with spaces, left to right, for example +966 5X XXX XXXX.
- Currency: ريال or SAR placed after the amount, consistently.

## Register

| Register | Use for | Sounds like |
|---|---|---|
| Plain Modern Standard | government, health, formal events, anything for all Arab readers | سجّل الآن |
| White Saudi dialect | youth events, cafes, offers, community | وش تنتظر؟ سجّل |
| English | international events, tech | Register now |

Pick one register for the whole poster. Mixing dialect words into a formal headline reads as a mistake.

## Headlines

- Three to seven words. Verb or promise first.
- Break lines at phrase boundaries, never between a preposition and its noun. Use `\n` in `headline`.
- Avoid word-for-word translations of English slogans. Write the idea the way a native speaker would say it.


## Print, Distance & Playwright Contrast Rules (2026)

- **Arabic Stroke Weight Margin**: Because Arabic letterforms have fine loops and thin strokes, leave generous headroom above WCAG AA (4.5:1 normal / 3:1 large) so colors never wash out under CMYK conversion or bright displays.
- **Viewing Distance Floor**: For physical print posters read at 1-2 meters, keep supporting body copy at >= 16-18pt equivalent; never hide venue/date details in low-contrast hairlines.
- **Browser Export Parity**: When rendering HTML posters with Chromium/Playwright, always pass `printBackground: true`, run automated contrast checks (`poster_check.py` / `@axe-core/playwright`), and inspect the exported PNG before print.
