# poster.json reference

Create with `poster_build.py init <folder> --size A2 --lang ar --layout bold`, edit, then `poster_build.py build <folder>/poster.json`.

| Field | Values | Notes |
|---|---|---|
| `lang` | `ar`, `en` | `ar` sets rtl |
| `size` | name from print-specs.md or `{"width_mm","height_mm"}` | |
| `orientation` | `portrait`, `landscape` | |
| `layout` | `bold`, `editorial`, `event`, `split`, `spotlight`, `type`, `index`, `micro` | bold: big headline, details at the foot; editorial: text panel beside the visual; event: headline block, details as a list; split: picture on top; spotlight: centred launch; type: the headline is the picture; index: details in a numbered grid; micro: corner marks, ruler and fine lines |
| `pattern` | `grid`, `dots`, `rays`, `diagonal`, `frame`, `grain`, `none` | used when there is no image |
| `digits` | `western`, `arabic-indic` | converts every digit |
| `theme` | `background`, `foreground`, `accent` | hex; see palettes.md |
| `fonts` | `display`, `body` | Noto Kufi Arabic, IBM Plex Sans Arabic, Amiri |
| `scale` | `headline`, `body` multipliers | the main knob when text does not fit |
| `bleed_mm`, `safe_mm` | numbers | defaults 3 mm and 4 percent of the short side; 0 bleed for screen sizes |
| `viewing_distance_m` | number | defaults from the size |
| `qr_size_units` | number | default 14 units (about 14 percent of the short side) |
| `qr_dark` | hex | dark module colour, keep it dark |
| `custom_css` | relative path | extra CSS appended last; use sparingly |

## content

| Field | Notes |
|---|---|
| `kicker` | small line above the headline: organiser, category, season |
| `headline` | required; `\n` for a line break |
| `subhead` | one sentence |
| `body` | optional short paragraph; prefer none |
| `details` | list of `{label, value}`: date, time, place, price, phone |
| `cta` | one verb-first action |
| `qr` | `{url, caption}`; url must start with http |
| `footer` | fine print: URL, organiser, licence number |
| `logo` | relative path to an SVG or PNG |
| `image`, `image_alt` | relative path; cover-fitted; prepare with `poster_image.py fit` |

Roles in the generated HTML: `data-role` is `headline`, `body`, `cta`, `fine`, `qr`, `logo`, `bg`. The checker applies size rules by role.
