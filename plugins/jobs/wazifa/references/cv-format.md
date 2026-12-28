# CV format

`cv.json` is the only source. The PDF and Word files are built from it.

| Field | Shape |
|---|---|
| `lang` | `en` or `ar` |
| `name`, `title`, `summary` | text; the part of `title` before `|` is used in the file name |
| `contact` | `location`, `phone`, `email`, `links`: list of `label`, `url` |
| `education` | list of `degree`, `school`, `start`, `end`, `bullets` |
| `experience` | list of `role`, `company`, `start`, `end` (empty means present), `bullets` |
| `projects` | list of `name`, `link`, `note`, `text` |
| `certifications`, `awards`, `languages` | list of `label`, `text` |
| `skills` | list of `group`, `items` |
| `titles` | optional: other names for the sections |
| `order` | section names in the wanted order, copied from `hr-plan.json` |
| `cover` | for the banner and header: `headline`, `line`, `words` |

A full example is in `examples/sample-cv.json`.

## Links

Every link sits inside its word: `LinkedIn`, `GitHub`, the project name. A full address is never printed, in the PDF, the Word file, the README or the profile text. `label` is the word that shows and `url` is where it goes. The email stays readable, since people copy it. The check stops a file with a printed address or a word that does not open.

On an application form, the LinkedIn and GitHub boxes still get the full address, because some systems do not read a link inside a word.

## Why the layout looks like this

- One column, because side columns and tables can be read in the wrong order.
- Section names in plain words, contact details in the page body, text and not pictures.
- One date style through the whole file.
- One accent color. Color does not affect reading; layout does.
- No hidden words and no repeated keywords. A person reads the CV after the system does.

## What an ATS does

It stores the application, pulls out the fields and lets a recruiter search. The automatic filter is usually the form question (nationality, years, certificate). No tool can promise a score in a system it does not run, so never quote one.
