---
name: data-clean
description: "Cleans a copy of the data and logs every change: types, dates, duplicates, spelling of Arabic categories. Use for: نظف البيانات, رتب الملف, clean data."
---

# Data clean

## Steps

1. Read `profile.md`; run `bayan:data-intake` first if it is missing.
2. Write the plan before changing anything: each fix, the rows it touches, why. Show it and wait for his yes.
3. Clean with a short Python script into `clean.csv`. Typical fixes: numbers stored as text, Arabic-Indic digits, mixed date formats, trailing spaces, the same category spelled several ways (أ/ا/إ, ة/ه, ى/ي).
4. Flag outliers with `bayan_outliers`; never delete them without his word.
5. Write `clean-log.md`: each fix, rows changed, before and after examples. Run `bayan_profile` on `clean.csv` and compare.

## Rules

- Never overwrite the original file.
- Duplicates are removed only when every column matches, unless he says otherwise.
