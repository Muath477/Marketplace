# UI/UX

Arabic first interface design, from reading the project to finished screens. Measured in a real browser and checked by people who did not build it.

Start with `/ui-ux` and write what you want: «صمم لي واجهة» or «حسّن التصميم بدون تغيير الثيم».

## What's new in 3.1.0

- `ui-ux-screen-forge`: one run from the idea to checked screens. It opens live products one by one, drafts three directions that do not see each other, a stranger ranks them and three checkers try to break their claims, then the screens are built and fixed in at most three rounds until contrast, RTL and accessibility pass. Ends with a verdict per page and a summary in Arabic.
- Two settings: reply language (`ar`, `en`, `both`) and default platform (`web`, `ios`, `android`, `all`).
- Two test cases in `evals/`.

## The path

```text
scan      read the project
market    open live products and count what they do
design    screens, three directions, you pick, tokens measured
build     wording, screens, measure, check, fix twice at most
forge     all of the above in one run, the judge picks the direction
polish    lock the theme, measure before, fix, measure after
review    measure, six checkers, a verifier, one verdict
```

## Skills you call by name

| For | Skills |
|---|---|
| One run | `ui-ux-screen-forge` |
| Checking | `live-check`, `auditors`, `ui-critique`, `accessibility-audit`, `web-interface-review`, `code-gate` |
| Direction | `project-scan`, `market-now`, `platform-design`, `direction-room`, `design-tokens` |
| Building | `flows-and-ia`, `forms-and-input`, `data-interfaces`, `layout-and-responsive`, `ux-writing`, `motion-polish`, `ui-hardening`, `ui-steer` |
| Rooms | `direction-room`, `ux-copy-room`, `screen-review-panel` |

`/ui-ux:auditors arabic` runs one checker. The words are `look`, `access`, `arabic`, `states`, `motion` and `contract`.

## Tools

| Server | What it does |
|---|---|
| `ui-ux-live` | opens the page and measures overflow, overlap, contrast, Arabic, keyboard, long text and motion, then gives the verdict |
| `ui-ux-tools` | signs in the code, contrast of a pair, theme lock, debate rooms |
| `google-search` | search with your own key, or `WebSearch` without one. See `.env.example` |
| `playwright`, `context7` | browser actions and library docs, optional |

## Needs

Python 3.10 with `playwright`, and Node 18. Run `python3 live/doctor.py`: it says what is missing, then tests the tools on three sample pages.

## Limits

- A clean report covers what a tool can measure. A real screen reader, smoothness and pages behind a sign-in still need a person.
- `ship` means nothing known is open. It does not promise that people will like the design.

## Rights

Author: Muath Al-Mutairi. License: MIT. `live/vendor/axe.min.js` is axe-core 4.14.1 by Deque Systems under MPL-2.0, unchanged, with its license beside it.

## التثبيت

```text
/plugin install ui-ux --marketplace Muath477/Marketplace
```
