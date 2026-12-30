---
name: ui-ux-layout-and-responsive
description: "Fixes hierarchy, spacing and layout on every screen size. Use for: الترتيب, المسافات, التخطيط, layout, responsive."
---

# Layout and responsive

Hierarchy and rhythm do more for a page than color. Method adapted from the layout, typeset and adapt commands in pbakaus/impeccable (Apache 2.0) and the `ui-ux` rules R3 and R4.

## 1. Hierarchy in grayscale

- Take a screenshot, turn it grayscale (or run `strip.mjs` from the `ui-ux` skill). The order of importance must still be obvious: one primary action, then headings, then content, then secondary actions.
- Display text at least 2.5 times the body size; a stated scale ratio (about 1.2 for dense tools, 1.25 or more elsewhere).
- More space above a heading than below it, so it belongs to what follows.

## 2. Spacing rhythm

- One base unit (4 or 8 px) and a short scale from the tokens; no one-off values.
- Tight inside a group, generous between groups. If everything has the same gap, nothing is grouped.
- At least two different section layouts on a page; never the same three-card row repeated.
- Remove wrappers that only add padding; no card inside a card.

## 3. Type and reading

- Body text 16 px or more on mobile (inputs too, or iOS zooms); Arabic about 1.1 times the Latin size in the same line, line height 1.7 to 1.9.
- Measure 60 to 75 characters for Latin, 50 to 70 for Arabic.
- Balanced headings (`text-wrap: balance`), no widows in short headings.
- Tabular numerals in tables and prices.

## 4. Grids that follow the content

Pick the layout from what the content is: a list for things read in order, a table for things compared, a grid only for things of equal weight. Use CSS grid with named areas for page structure and flexbox inside components.

```css
.booking-page {
  display: grid;
  grid-template-areas:
    "summary"
    "slots"
    "details";
  gap: var(--space-6);
}

@media (min-width: 960px) {
  .booking-page {
    grid-template-columns: 2fr 1fr;
    grid-template-areas:
      "slots summary"
      "details summary";
  }
}
```

Grid areas follow the document direction, so the same code mirrors correctly in RTL.

## 5. Responsive, mobile first

- Write the 390 px layout first, then add breakpoints where the content breaks (not at device widths by habit).
- Reflow at 320 px with no horizontal scroll, except tables (scroll inside their own container) and maps.
- Touch targets 44 px; at least 8 px between targets.
- Respect safe areas on phones: `padding-inline: max(var(--space-4), env(safe-area-inset-left))`.
- Hover-only features need a tap or focus alternative.
- Logical properties everywhere (`margin-inline-start`, `inset-inline-end`), so RTL needs no separate stylesheet.

## 6. Check

Screenshots at 320, 390, 768 and 1440 px in Arabic and English, light and dark (`capture.mjs` from the `ui-ux` skill, plus a 320 px run). For each page, list what moved, what broke, and the fix.

Code follows `ui-ux/references/frontend-code.md`: tokens only, one stylesheet or component per page, beginner-readable CSS, no comments.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
