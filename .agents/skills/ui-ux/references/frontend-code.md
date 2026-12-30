# Frontend code rules

Every line of UI code written by any stage or agent follows these rules. They apply on top of `rules.md`: the design rules decide what the UI looks like, these decide how its code reads.

## Level: weak-to-good at most

A developer who knows HTML, CSS and the basics of JavaScript (or the project's framework) reads each file once and can explain it.

| Use freely | Only when the plain way is wrong or far longer | Avoid |
|---|---|---|
| semantic HTML: `button`, `a`, `label`, `nav`, `main`, `dialog` | ARIA attributes, when no native element fits | `div` with click handlers, ARIA on native elements that already have the role |
| CSS custom properties from the token file | `color-mix()`, `clamp()`, container queries | CSS-in-JS gymnastics, `!important` outside the reduced-motion reset and the bare-structure script |
| flexbox and grid with named areas | `:has()`, subgrid | deep selector chains, styles keyed to DOM position (`div > div:nth-child(3)`) |
| logical properties (`margin-inline-start`) | | physical `left`/`right` in an RTL product |
| plain event listeners, small functions with clear names | one well-known library the project already uses | custom hooks or stores for state one page owns, global event buses |
| CSS transitions on `transform` and `opacity` | one animation library the project already uses | animation libraries added for a single effect |
| the framework's usual way (a Next.js page, a Vue SFC, a Flutter widget) | | higher-order components, render props and generic wrappers built for one use |

For native features such as `dialog`, `popover` and container queries, `current-web.md` says when to use them.

No comments in code. Names and structure explain intent; reasons go in the PR description.

## Organized: one file per page

- Each page or screen has its own file, named after it: `pages/booking.html` with `pages/booking.js` and `styles/booking.css`; `app/booking/page.tsx`; `lib/screens/booking_screen.dart`.
- A component gets its own file only when two or more pages use it; it lives in `components/` (or the framework's equivalent) and is named after what it shows: `appointment-card`, `price-tag`, `empty-state`.
- Styles are split by job: `styles/tokens.css` (the theme, the only place raw values live), `styles/base.css` (resets, typography, browser surfaces), one stylesheet per page when the project does not use utility classes.
- No `utils`, `helpers`, `common`, `misc` or `shared-stuff` files; a shared file is named after what it does: `format-date.js`, `api-client.js`.
- A newcomer understands the folder tree from the names alone.

A plain HTML product:

```
src/
  pages/
    home.html        home.js
    booking.html     booking.js
    account.html     account.js
  components/
    appointment-card.js
  styles/
    tokens.css
    base.css
    booking.css
  assets/
    fonts/  icons/  images/
```

A Next.js product:

```
app/
  layout.tsx
  page.tsx
  booking/page.tsx
  account/page.tsx
components/
  appointment-card.tsx
  empty-state.tsx
styles/
  tokens.css
  globals.css
```

## Names from the topic

Functions, components, classes and CSS class names say what they are in this product: `bookAppointment`, `AppointmentCard`, `.booking-summary`, `showSlotTaken`. Never `handleClick2`, `Wrapper`, `Container1`, `.box`, `.card-new`, `processData`, `EnhancedButton`, `SmartForm`.

## Before handing UI code over

1. It runs in the browser with no console errors at 390 and 1440 px.
2. `node ../../../../plugins/design/ui-ux/skills/ui-ux/scripts/slop-lint.mjs <src>` has zero P0.
3. In a locked theme, `node ../../../../plugins/design/ui-ux/skills/ui-ux/scripts/theme-lock-check.mjs` passes.
4. Every page has its own file; every component file is used by two or more pages.
5. A developer who knows the basics can explain each file after one read.


## Code gate

Code written under this skill is not handed over until it passes the `code-gate` skill: a scope card first (only what Muath asked for), the length, syntax and extra-file check, five independent reviewers who debate, and a review packet for the people who read it after. Muath's level is weak to good, so the code is short, plain and has nothing extra. An idea outside the request goes into the reply as a suggestion, never into the code.
