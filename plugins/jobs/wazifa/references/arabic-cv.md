# Arabic CV

Rules for CVs in Arabic, in English, and for both.

## Which language

1. The language of the job posting wins.
2. Government and semi-government employers and some local companies expect Arabic or both. Technology and international companies usually expect English. When the posting does not say, ask him once.
3. Two languages means two separate files, one per language. Never mix both in one file.

## Arabic file

- `"lang": "ar"` in `cv.json`. `cv_build.py` sets right-to-left paragraphs and Arabic headings: الهدف المهني، التعليم، الخبرات العملية، المشاريع، الشهادات، الجوائز، المهارات التقنية، اللغات.
- Western digits everywhere, one style.
- English terms (Python, REST API, PostgreSQL) stay in English and are written the same way each time.
- Names of the person: Arabic in the Arabic file; in the English file the same spelling as his passport or official documents.
- No kashida, no decorative fonts, no diacritics.
- Short sentences, verbs first: "بناء", "تطوير", "تحسين".

## Checks specific to Arabic

- Extract text from the DOCX file for keyword matching. The PDF text of some Arabic letter pairs (such as lam with alef) can come out in a different order, which is an extraction quirk and not an error in the file.
- Look at the rendered page. Direction, bullets and mixed Arabic with English must read correctly.
- How well a given employer's system parses Arabic is not known in advance. Keep the structure simple, and also keep an English file ready.

## The Saudi portal

Jadarat is the government's unified employment platform for Saudi nationals. It keeps a CV profile that employers read, so a clean, complete profile matters there as much as the uploaded file.
