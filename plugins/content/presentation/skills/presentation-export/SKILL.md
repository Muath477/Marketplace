---
name: presentation-export
description: "Step 7: exports the deck to PDF, PowerPoint and notes. Use for: صدّر العرض, PDF للعرض, ملف PowerPoint, pptx, export deck."
---

# Presentation export

Stage 7. Input: an approved deck. Output: `export/deck.pdf` and `export/speaker-notes.md`, plus anything he asked for.

## Steps

1. PDF, slide images, contact sheet and notes together: `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/deck_export.py all decks/<slug>/deck.html`.
2. Verify: `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/deck_export.py verify decks/<slug>/deck.html`. It checks the page count against the slide count, the 16:9 page size and that the fonts are embedded.
3. PowerPoint, only when he asked for it: `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/deck_pptx.py build decks/<slug>/deck.json`, then `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/deck_pptx.py verify decks/<slug>/deck.json`.
4. Send the files with SendUserFile: the PDF first, the PPTX if made, the notes file last. Use display attach.
5. Run `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/deck_flow.py done decks/<slug> export`.

## Say to him, in Arabic, in a few lines

- The PDF is the master copy: it looks the same on every computer because the fonts are inside it.
- The PowerPoint opens anywhere and is editable, but it uses system fonts (Arial), so letter shapes and line breaks differ slightly from the PDF.
- To present from the browser, open `deck.html`; arrow keys move, `F` goes full screen, `N` shows the notes. Check the projector connection and bring the PDF as a backup.

## Rules

- Export only what he asked for. No extra formats, no zip of everything.
- If verification fails, fix the cause (usually a font or a page count) before sending anything.
