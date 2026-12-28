# deck.json reference

One file describes the whole deck. `deck_build.py build deck.json` turns it into `deck.html`. Every slide needs a `layout`; the fields below are the required ones, the rest are optional. Add nothing the brief did not ask for.

## Deck level

| Field | Meaning |
|---|---|
| `title` | Deck title, required |
| `lang` | `ar` or `en`. Arabic sets the page right to left |
| `minutes` | Talk length. The checker compares it with the slide count and the speaker notes |
| `digits` | `western` (0-9, default) or `arabic-indic` (٠-٩) |
| `theme` | One of the ten names in `themes.md` |
| `fonts` | `display` and `body` family names; the defaults are bundled |
| `slides` | The list of slides |

## Layouts

| Layout | Required | Optional |
|---|---|---|
| `title` | `title` | `kicker`, `subtitle`, `meta`, `notes` |
| `section` | `title` | `subtitle` |
| `statement` | `title` | `support`, `notes` |
| `bullets` | `title`, `points` | `source`, `notes`. A point is a string or `{"text", "sub": []}` |
| `two-column` | `title`, `left`, `right` | A column is `{"heading", "points"}` or `{"heading", "image", "alt"}` |
| `compare` | `title`, `left`, `right` | `verdict`. Columns as above |
| `big-number` | `title`, `number`, `caption` | `support`, `source` |
| `quote` | `quote` | `by`, `role`, `source` |
| `image` | `image`, `alt` | `title`, `caption` |
| `table` | `title`, `columns`, `rows` | `highlight_column` (0-based), `source` |
| `timeline` | `title`, `steps` | A step is `{"label", "text"}` |
| `chart` | `title`, `kind`, `labels`, `series` | `unit`, `takeaway`, `source`. `kind` is `bar` or `line`; a series is `{"name", "values"}` with one value per label |
| `agenda` | `title`, `items` | |
| `code` | `title`, `code` | `caption` |
| `closing` | `title` | `subtitle`, `contacts` (`{"label", "value"}`), `qr` (`{"url", "caption"}`) |

Every slide may carry `notes`: the words the speaker says. Image paths are relative to the deck folder.

## Files in a deck folder

| File | Made by |
|---|---|
| `brief.md`, `storyline.md`, `sources.md`, `review.md` | the stage skills |
| `deck.json` | content stage |
| `deck.html` | `deck_build.py build` |
| `check-report.json` | `deck_check.py` |
| `export/deck.pdf`, `slide-NN.png`, `contact-sheet.png`, `speaker-notes.md`, `deck.pptx` | `deck_export.py`, `deck_pptx.py` |
| `flow.json` | `deck_flow.py` |
