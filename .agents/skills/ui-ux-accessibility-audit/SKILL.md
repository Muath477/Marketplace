---
name: ui-ux-accessibility-audit
description: "Checks a page against WCAG 2.2 AA and fixes what is confirmed. Use for: إمكانية الوصول, هل الموقع يدعم قارئ الشاشة, accessibility, a11y."
---

# Accessibility audit

Automated tools catch roughly a third of real problems; the rest needs a keyboard, a screen reader and eyes. Workflow adapted from addyosmani/agent-skills `accessibility-engineering` (MIT), with Arabic and RTL checks added.

## 1. Automated pass (smoke test, not proof)

```
python3 ../../../plugins/design/ui-ux/live/live_check.py http://localhost:3000 --out ui-reports/home
python3 ../../../plugins/design/ui-ux/live/keyboard_check.py http://localhost:3000 --out ui-reports/home
```

The first one runs axe-core and measures contrast by itself, since axe-core skipped the contrast of Arabic text in our tests. Run them on every key page, in each language. Dark mode is included. For each violation, open the element and confirm it is real before reporting it.

## 2. Keyboard pass

1. Tab through the whole page: every interactive element is reachable, in reading order (right to left in Arabic), with a visible focus ring that sticky headers do not cover.
2. Enter and Space activate buttons; Enter follows links; Escape closes dialogs and menus and returns focus to the trigger.
3. No keyboard trap; a skip link reaches the main content.
4. Custom widgets (tabs, menus, comboboxes) follow the ARIA Authoring Practices keyboard pattern.

## 3. Screen reader pass

With VoiceOver (macOS, iOS) or NVDA (Windows), and TalkBack on Android for mobile:
1. Headings form a logical outline; landmarks (`header`, `nav`, `main`, `footer`) are present and labelled.
2. Every image that carries meaning has alt text in the page's language; decorative ones have `alt=""`.
3. Every control has a name: labels tied to inputs, icon buttons with `aria-label`, links that make sense out of context.
4. Errors and status changes are announced (`aria-live="polite"` for status, `role="alert"` for errors).
5. `lang` and `dir` are set on `html`, and on any element in another language (`<span lang="en" dir="ltr">`).

## 4. Visual pass

1. Contrast: 4.5:1 for body text, 3:1 for large text and UI parts (borders of inputs, icons, focus rings), checked in light and dark.
2. Zoom to 200 % and reflow at 320 px wide: nothing overlaps, nothing needs horizontal scrolling except tables and maps.
3. Targets at least 24 px (44 px on touch).
4. Meaning never by color alone (errors also have text or an icon).
5. `prefers-reduced-motion` turns off non-essential motion; forced-colors mode keeps controls visible.

## 5. Arabic and RTL

- `dir="rtl"` on the document; directional icons mirrored, non-directional ones (play, check, logos) not.
- Mixed strings (emails, code, numbers, English names) wrapped in `<bdi>` or `dir="auto"` so punctuation lands right.
- No `letter-spacing` or italic on Arabic text; line height at least 1.7 for body.
- The screen reader reads Arabic with an Arabic voice (correct `lang="ar"`).

## 6. Fix in this order

1. Native HTML first: a `<button>` instead of a clickable `div`, a `<label>` instead of a placeholder, a real `<dialog>`.
2. ARIA only where no native element fits, and never on elements that already have the role.
3. Re-run the automated pass and repeat the manual step that found the problem.

Fixes follow the `ui-ux` plugin rules: existing tokens only (a contrast fix may derive a token, and says so), beginner-readable code, no comments.

## Report

| Severity | WCAG | Page / selector | Problem | How found | Fix |
|---|---|---|---|---|---|

Severity: Critical (blocks access), Serious (very hard to use), Moderate (extra effort), Minor. Finish with the axe count before and after, and what was not tested (for example, no Android device).

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
