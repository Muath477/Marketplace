---
name: muath-toolkit-tarjuman-file-handling
description: "Translates Word, PowerPoint, Excel or PDF files and keeps their layout. Use for: ترجم الملف, ترجم البوربوينت بنفس التنسيق, translate this document."
---

# File Handling & Format Preservation

## Overview

This skill covers reading files, translating them without breaking anything, and exporting them in clean formats — tables, styles, layout, and RTL direction intact. It is the hardest and most important part of a translation tool: format preservation is the whole game.

**The one principle everything rests on:** never "convert" a file. Edit the text inside the original structure, in place. The bad approach — pull all text out, translate, paste into a fresh file — destroys tables, styles, images, and direction. Instead, open the file with its original structure, translate only the text in place, leave everything else untouched.

**The deeper rule that makes it work:** the model translates text only; code handles the file. The model receives sentences and returns translated sentences — it never sees the file structure. Code unzips the file, protects the formatting, restores it, flips RTL, and re-zips. Because the model never touches the structure, the structure can't break.

## Office files (Word / PowerPoint / Excel)

`.docx`, `.pptx`, and `.xlsx` are secretly ZIP archives containing XML. The text lives inside XML tags; formatting, tables, and images live in the same tree.

The pipeline: unzip → find the text segments in the XML → translate the text only → re-zip. The structure is never touched, so the file comes back looking exactly the same. These formats give excellent fidelity.

- `.docx` (Word): XML with paragraphs, runs, tables → very high fidelity.
- `.pptx` (PowerPoint): XML per slide, text boxes, shapes → very high fidelity.
- `.xlsx` (Excel): XML with cells and shared strings → high fidelity; translate cell text, keep formulas and layout.

Tooling: libraries that parse OOXML directly (`python-docx`, `python-pptx`, `openpyxl`, or raw XML manipulation) let you read and write segments without rebuilding the document.

## The hard trick: formatting inside a sentence

Sometimes formatting lives inside the sentence. For example, "the **first party** shall deliver" — "first party" is bold, and in the XML that sentence is split into runs with formatting tags. Translating naively loses or scatters the bold.

The solution: before translation, replace formatting tags with neutral placeholders.

```
Source with formatting  → "The {{b}}first party{{/b}} shall deliver"
Model translates        → "يلتزم {{b}}الطرف الأول{{/b}} بالتسليم"
Code restores formatting → "يلتزم [bold]الطرف الأول[/bold] بالتسليم"
```

The model carries the placeholders across untouched; code puts the real formatting back where the placeholders are. This is the single most important step, and it belongs to the deterministic QA/formatter code, never the model. The translator's rule: do not touch placeholders like `{{b}}` — carry them over exactly, in place.

## Arabic direction (RTL)

When translating into Arabic, direction must flip: paragraph alignment, table column order, text direction. This is not the model's job — it is a property in the XML set deterministically in code: set paragraph direction to RTL, reverse table column order where needed, set alignment to right. Done this way, letters don't reverse and tables don't flip incorrectly.

## PDF — the honest truth

A PDF is not a text format — it is a layout format: glyphs placed at fixed positions on a page, with no flowing text to edit easily. Two cases:

- **PDF exported from Word (has a text layer):** text can be extracted, but re-inserting a translation of a different length is hard — Arabic is often longer or shorter, so it overflows the original boxes.
- **Scanned PDF (an image):** needs OCR first, after which preserving the exact original layout is nearly impossible with full fidelity.

Honest policy:
- If the client has the original file (Word), always ask for it instead of the PDF — the result is dramatically better.
- If a PDF is unavoidable, extract → translate → generate a new PDF with an approximate layout (not a 100% match), and have the user review.
- Never promise perfect PDF fidelity. Even large tools struggle here. In the UI, when a user uploads a PDF, show a gentle note: "PDF layout can't be preserved perfectly — for best results, upload the original Word file if you have it."

## Export options

- **Same format** (docx → docx): highest fidelity, the default, always available.
- **Different format** (docx → pdf): lower fidelity via a converter, when the client needs a PDF.
- **Bilingual** (source + translation side by side): high fidelity, useful for review, a professional feature.
- **Translation only:** clean target file for final delivery.
- **Reviewed copy:** edits/changes shown, for QA and client review.

The default and highest-fidelity path is always same format in → same format out.

## Problem to solution reference

- Tables distort on export → never rebuild the file; edit text inside the original XML structure.
- Letters reverse in Arabic → set RTL direction as an XML property in code, not via the model.
- Bold/italic inside a sentence gets lost → replace formatting tags with placeholders before translation, restore after.
- The model corrupts the document structure → the model only ever sees text segments, never the file.
- Column order wrong in RTL tables → deterministic code reverses column order on RTL export.
- Different translation length overflows → fine in reflowable formats (docx/pptx); flagged as approximate for PDF.
- Scanned PDF has no text → OCR first, then translate, then generate an approximate new PDF.
- Formulas break in Excel → translate only cell text; leave formulas and structure untouched.
- Images/logos disappear → they are part of the untouched structure and stay in place automatically.

## Where this lives and what to build first

Two modules, neither of them AI:

- **ingestion:** opens the file, finds translatable segments, builds the structure_map (original skeleton), swaps inline formatting tags for placeholders. Produces the document object the model works from.
- **export:** takes translations back, restores placeholders to real formatting, applies RTL rules, re-zips into the final file.

The pipeline: ingestion (code) → model translates text → export (code). The model in between only ever sees plain text and returns plain text; it never opens the file.

**Build the empty round-trip first, before any translation.** Make a Word file go in and come out with formatting perfectly intact and no translation at all: unzip → find segments → put the same text back → re-zip → confirm it opens identically. If that works, translation is just swapping "same text" for "translated text" in the middle.

Build sequence:
1. Empty round-trip on .docx — file in, identical file out, no translation.
2. Add placeholder protection — inline bold/italic survives a round-trip.
3. Add RTL rebuild — an Arabic round-trip aligns right, tables correct.
4. Extend to .pptx and .xlsx.
5. Then insert real translation in the middle.
6. Handle PDF last, as approximate, with honest user messaging.

## The rule to remember

The model translates words; the code protects the document. Because the structure is never touched — only the words inside it — tables don't break, letters don't reverse, and logos don't disappear.

## On Codex and Gemini CLI

This skill comes from the `muath-toolkit` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/muath-toolkit/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/muath-toolkit/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
