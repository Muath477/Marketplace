---
name: poster-poster-export
description: "Step 7: exports the poster for print and social media. Use for: صدّر البوستر, ملف للطباعة, PDF للمطبعة, export poster, print ready file."
---

# Poster export

Export only after the review stage is approved.

## Steps

1. Export the PDFs and verify their size:
   `python3 ../../../plugins/content/poster/scripts/poster_export.py pdf posters/<slug>/poster.html`
   `python3 ../../../plugins/content/poster/scripts/poster_export.py verify posters/<slug>/poster.html`
   Every line must say `ok`: one page, correct millimetres.
2. Export the PNG. Print sizes use 150 dpi (300 for A4 and smaller); screen sizes use 96:
   `python3 ../../../plugins/content/poster/scripts/poster_export.py png posters/<slug>/poster.html --dpi 150`
3. Confirm the fonts are embedded: `pdffonts posters/<slug>/export/poster-print-with-bleed.pdf` (every row `emb yes`).
4. Decode the QR once more from the PNG: `python3 ../../../plugins/content/poster/scripts/poster_qr.py decode posters/<slug>/export/poster-<dpi>dpi.png --expect <url>`. This works when the QR is large enough in the PNG; if it fails at low dpi, decode the preview instead.
5. Run `poster_flow.py done`.
6. Send the print PDF and the PNG with SendUserFile (display attach for the PDF, render for the PNG).
7. Tell him in Arabic which file goes where: `poster-print-with-bleed.pdf` to the printer, `poster-trimmed.pdf` when the shop wants the exact size, the PNG for WhatsApp and social. Mention once that the PDF is RGB and that saturated blues and neon accents can shift if the press converts to CMYK.

## Rules

- Never send a file that failed `verify`.
- Do not rename files to include tool or session names.
- If he later changes anything, reopen from the stage the change belongs to and export again; never patch an exported file.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
