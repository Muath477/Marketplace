---
name: ui-ux-design-tokens
description: "Builds the colors, type, spacing and component states of an interface. Use for: التوكنز, نظام التصميم, ألوان الواجهة, design tokens, design system."
---

# Design Tokens

Tokens are the design contract in code. Every raw value lives in one file; everything else uses names. This is how a theme stays locked and how dark mode, rebranding and audits stay cheap.

This skill implements section 2.4 of `../../../plugins/design/ui-ux/skills/ui-ux/references/idea-to-direction.md` (the design contract) and supports `theme-lock.md`. Code follows `frontend-code.md`: tokens in `styles/tokens.css`, no comments, names from the topic.

## Process

1. **Read the contract** (`docs/design/DESIGN.md`) or, in Polish mode, `DESIGN-LOCK.md`. If neither exists, write the contract first with `ui-ux`; never invent tokens without one.
2. **List the roles** the interface needs (table below), then assign a value per role for light and dark.
3. **Name by role**, never by value: `--color-accent`, not `--color-blue-500`.
4. **Write the token file** in the project's syntax: CSS custom properties, Tailwind v4 `@theme`, or the framework's theme object.
5. **Check contrast** of every text and interface pairing in both modes with `python3 ../../../plugins/design/ui-ux/live/tokens_check.py <tokens.css>`. It reads OKLCH and every other color format.
6. **Define the state matrix** for each component family (below) using tokens only.
7. **Audit** for hard-coded values and report each with file and line.
8. **Verify** with `node ../../../plugins/design/ui-ux/skills/ui-ux/scripts/theme-lock-check.mjs` after every implementation step.

## Roles

| Group | Tokens |
|---|---|
| Color, surface | `bg`, `surface`, `surface-raised`, `border`, `border-strong` |
| Color, content | `fg`, `fg-muted`, `fg-on-accent`, `link` |
| Color, accent | `accent`, `accent-hover`, `accent-subtle` |
| Color, feedback | `success`, `warning`, `error`, `info`, each with a `-subtle` background |
| Type | families (Arabic and Latin), scale steps, weights, line heights, Arabic size and line-height adjustments |
| Space | one base unit and a short scale, with separate steps for inside a group and between groups |
| Shape | at most two radii; one elevation approach per element |
| Motion | duration and easing tokens: `fast`, `base`, `slow`, `ease-out` |
| Layout | content widths, gutter, breakpoints, sidebar width, touch target |
| Focus | ring color, width and offset |

## Rules

- Raw values (hex, px for type and space, ms, cubic-bezier) appear only in the token file (R3, theme lock).
- Define colors in OKLCH when the stack supports it, so lightness steps are predictable; provide the fallback the browsers need.
- Design dark mode, do not invert: near-black background instead of pure black, off-white text, elevation shown by lightness, accent adjusted for contrast, shadows reduced (R2 surface).
- One accent used with restraint; feedback colors are not decoration and never carry meaning alone (R3.8).
- Scale ratio stated: about 1.2 for dense tools, 1.25 or more elsewhere (R3.2).
- Arabic adjustments are tokens: body line height 1.7 to 1.9, Arabic about 1.1 times the Latin size in the same line (R4.2).
- Spacing tokens separate the tight step inside groups from the generous step between groups (R3.3).
- At most two radius tokens; one elevation approach (R2 surface).
- Motion tokens stay in the 150 to 250 ms band for ordinary transitions, with ease-out (R3.9).
- Name tokens for what they do. Never `--blue`, `--big`, `--space-7px`.

## Token file

```css
:root {
  --color-bg: oklch(98% 0.005 90);
  --color-surface: oklch(100% 0 0);
  --color-fg: oklch(22% 0.02 260);
  --color-fg-muted: oklch(45% 0.02 260);
  --color-accent: oklch(52% 0.14 150);
  --color-fg-on-accent: oklch(98% 0.005 150);
  --color-error: oklch(50% 0.17 25);

  --font-body: "IBM Plex Sans Arabic", "IBM Plex Sans", system-ui, sans-serif;
  --text-base: 1rem;
  --line-height-body: 1.75;

  --space-tight: 0.5rem;
  --space-group: 1rem;
  --space-section: 3rem;

  --radius-control: 0.5rem;
  --radius-panel: 0.75rem;

  --duration-base: 200ms;
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
}

[data-theme="dark"] {
  --color-bg: oklch(17% 0.01 260);
  --color-surface: oklch(21% 0.012 260);
  --color-fg: oklch(93% 0.01 260);
  --color-fg-muted: oklch(72% 0.015 260);
  --color-accent: oklch(72% 0.13 150);
  --color-fg-on-accent: oklch(18% 0.02 150);
  --color-error: oklch(70% 0.15 25);
}
```

The values above only show the shape; the real values come from the approved contract. Check that the face names in the contract are the ones in the file.

## Contrast check

Get hex values for each pairing (convert OKLCH to hex with the browser's computed styles or a converter), then run:

```bash
node ../../../plugins/design/ui-ux/skills/ui-ux/scripts/contrast-check.mjs "oklch(22% 0.02 260)" "oklch(98% 0.005 90)"
```

It prints the ratio and the pass or fail for body text (4.5), large text (3.0) and interface parts (3.0). Exit code 1 means body text fails. Check at least: `fg` on `bg` and `surface`, `fg-muted` on `bg` and `surface`, `fg-on-accent` on `accent`, `accent` on `bg` (as an interface part), each feedback color on its subtle background, and the focus ring on every surface, in both modes.

## Component state matrix

For every interactive family (button, link, input, select, checkbox, switch, tab, row, card that acts), define each state with tokens:

| State | What changes |
|---|---|
| default | base tokens |
| hover | one step of lightness or a border change; never layout |
| active | pressed: darker step or slight scale from the token set |
| focus-visible | the focus ring tokens, never removed (R1.3) |
| disabled | reduced contrast that still reads, no pointer events, a reason when useful |
| loading | label kept, an indicator added, width unchanged |
| error | error color plus icon or text, linked message |
| selected | a non-color signal as well (check, weight, indicator) |

Document each family in a short table in `DESIGN.md`: variants (primary, secondary, tertiary), sizes, states, and the one rule for when to use each.

## Audit for hard-coded values

Search the source for raw colors, fonts, radii, durations and shadows outside the token file:

```bash
grep -rnE "#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|font-family:|border-radius:\s*[0-9]|transition:\s*all" src --include="*.css" --include="*.html" --include="*.jsx" --include="*.tsx" --include="*.vue" | grep -v tokens.css
```

Report each hit as file, line, the value, and the token that should replace it. In Polish mode, replace with an existing token only; adding a token is allowed only when it fixes a real contrast or state problem and the report says so.

## Done means

- One token file holds every raw value; nothing else does.
- Every role has a light and a dark value, and every pairing passes its contrast minimum.
- The state matrix exists for each interactive family and every state is reachable in the build.
- The theme-lock check passes.

## Hand-offs

- Direction and contract: `ui-ux` Build mode.
- Spacing rhythm and grids in code: `layout-and-responsive`.
- Contrast, focus and targets in the browser: `accessibility-audit`.
- Motion values: `motion-polish`.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
