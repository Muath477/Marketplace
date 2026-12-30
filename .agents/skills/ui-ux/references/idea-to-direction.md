# From idea to direction (من الفكرة)

Build mode stage B0. Turns a project idea into a design direction that can be built, before any component code exists.
Strategy first, words second, pixels last. Every decision here must survive `rules.md`.

## 2.0 Gather the idea

Read, in this order, whatever exists: `project_profile.md` (run `project-scan` when it is his own project and none exists), the user's message, the repo README and existing UI, any `docs/design/` files,
and the project's file in memory (his projects: Darb, Athar, Sana, Camera, smart calendar, ...).
Infer first and write the inferences down so they are cheap to correct. Ask only what changes the design,
through the question tool, 2–4 options per question, at most one round. Unattended: take the most reasonable reading and say which.

## 2.1 Product brief → `docs/design/PRODUCT.md`

- **Artifact and mode per surface:** landing (Persuade), app/dashboard/admin (Operate), docs/guide (Read), showcase (Experience). A composite product is designed region by region.
- **Platform plan:** read `docs/design/PLATFORM-PLAN.md` when it exists; when it does not, run the `platform-design` skill first. Device, input, navigation model and layout per size class come from it.
- **Users and scene of use:** who, on what device, in what light, how often, in which language first, how technical.
- **Jobs:** the top three tasks; for each screen, the one primary action.
- **Content inventory:** the real data shapes and real copy (Arabic first when the audience is Arabic). Design cannot start from lorem.
- **Constraints:** stack, RTL/LTR, light/dark, accessibility bar, existing brand assets that must stay.
- **Anti-goals:** what this product must not feel like, and the competitors or category defaults it should not resemble. The in-category references on the profile's reference board are those defaults.

## 2.2 Commit to words

- 3–5 adjectives, each with its visual translation ("دقيق" → tight grid, tabular numerals, hairline rules; "دافئ" → humanist face, soft saturated accent, generous spacing).
- A 3-word essence ("هادئ، تقني، دقيق").
- One sentence: the single impression the UI must leave.

Nothing visual is chosen before these are written.

## 2.3 Three directions, chosen from what is live today

1. Read `docs/design/market.md`. When it is missing or older than 45 days, run `ui-ux:market-now` first. No direction is written before it.
2. Derive **three** candidates from its rows. Each one learns from live products, breaks one habit of the field, and can be built with the project's own stack. A look borrowed from old print or signs is allowed only when a live product shows that it works on a screen today.
3. Write each candidate as:
   - name, the two live products behind it, and the one thing taken from each
   - skeleton: the first-viewport composition in one line, and how it differs from the category template
   - type pairing: Arabic + Latin faces, ratio, base size
   - palette roles: dominant, accent, neutrals, semantic (60/30/10)
   - signature move: the one thing someone will remember. On a page made to persuade or show work, it is something the visitor can touch or drive
   - the default it refuses
   - cost: what it loads and what it does on a phone
   - risk: where it could hurt the main task
4. **The model does not pick.** Present the three with the question tool (a short preview each) and let the user choose or mix. Unattended: build candidate 2 by fixed rule and say so.
5. Commit to the chosen direction fully first. Check legibility, contrast and fit with the main task in a separate pass afterwards, never while choosing.

## 2.4 Design contract → `docs/design/DESIGN.md`

The contract every builder follows and every reviewer checks. Fields:

- essence, adjectives, proposition, mode per surface
- chosen direction, the live products behind it, the default it refuses, the signature move
- **type:** families (Arabic + Latin, self-hosted or Google Fonts), scale ratio, base size, Arabic size and line-height adjustments, numeral system
- **color (OKLCH):** bg, surface, fg, muted, border, accent, accent-fg, success, warning, error, with light and dark values; dark mode designed, not inverted (near-black, off-white, elevation by lightness)
- **space:** base unit, inside-group vs between-group steps, grid
- **shape:** at most two radius values, one elevation approach (edge or soft shadow, never both on one element)
- **motion:** duration and easing tokens, what is allowed to move and why
- **icons and imagery:** one icon set at one stroke and radius, mirrored rules for RTL, imagery source (real product shots, art-directed photos) and what is banned
- **constant vs variable:** what never changes across pages, what may flex per page

Then emit the tokens file in the project's syntax (CSS custom properties, Tailwind v4 `@theme`, or shadcn semantic tokens) before any component.
From this point the contract is the theme lock: builders use tokens only.

These two files are human design documents, not agent instruction files. Ask once before committing them; if the user prefers, keep them outside the repo.

## 2.5 UX structure

- Screen inventory and the main flows (a short numbered list or a mermaid flowchart); the `flows-and-ia` skill produces them, and `forms-and-input` and `data-interfaces` design the screens that are forms or data-heavy.
- Per screen: the primary action, the order of information, the states it needs (empty, loading, error, success, dense, first run), and which content is real.
- Low-fidelity wireframes first: gray blocks, real copy, real lengths, both 390px and 1440px.
- Run check C2 (bare structure) from `checks.md` on the wireframes. If a wireframe equals the category template, rework the layout before any styling.

## 2.6 Hand-off

Return to Build mode (`build-mode.md`): `PRODUCT.md`, `DESIGN.md`, the tokens file, the screen list with flows, and the wireframes.
Show the user the chosen direction and the wireframes before the build stage starts.
