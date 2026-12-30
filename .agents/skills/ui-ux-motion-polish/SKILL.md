---
name: ui-ux-motion-polish
description: "Decides what should move in an interface and makes it smooth. Use for: حركة, أنيميشن, الحركة تحس رخيصة, animation, transitions."
---

# Motion polish

Motion should explain a change or confirm an action; anything else is noise. Framework adapted from Emil Kowalski's design-engineering skill (emilkowalski/skill, MIT) and the `ui-ux` rules R3.9 and R2 (motion).

## 1. Should it move at all?

| How often the user sees it | Decision |
|---|---|
| Many times a minute (typing, keyboard shortcuts, list navigation) | no animation |
| Tens of times a day (hover, tabs) | very short or none |
| Occasionally (dialogs, drawers, toasts) | standard animation |
| Rarely (first run, a finished goal) | room for one memorable moment |

Then name the purpose: show where something came from or went, show a state change, confirm a press, or soften an otherwise jarring change. "It looks nice" on something seen often is not a purpose.

On a page made to persuade or show work, plan one part the visitor can touch or drive, such as a small working piece of the product. It works by pointer, touch and keyboard, and it still says something when nobody touches it. Check the current habit in `docs/design/market.md`, then measure with `python3 ../../../plugins/design/ui-ux/live/motion_check.py <address> --out ui-reports/<page>`.

## 2. Easing and duration

| Movement | Easing | Duration |
|---|---|---|
| Entering or exiting | ease-out, a strong custom curve | 150 to 250 ms |
| Moving or resizing on screen | ease-in-out | 200 to 300 ms |
| Hover and color changes | ease | 100 to 150 ms |
| Constant motion (progress) | linear | as long as the task |

```css
:root {
  --ease-out-strong: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out-strong: cubic-bezier(0.77, 0, 0.175, 1);
  --duration-quick: 160ms;
  --duration-standard: 220ms;
}
```

No bounce or elastic easing in product UI; no `ease-in` on things that appear (it feels slow to start).

## 3. Details that make it feel right

- Buttons respond to press: `transform: scale(0.97)` on `:active`, 100 ms.
- Nothing appears from nothing: start at `scale(0.95)` with `opacity: 0`, never `scale(0)`.
- Popovers and menus scale from their trigger (`transform-origin` at the trigger side, mirrored in RTL); dialogs stay centered.
- Exits exist where entrances do, and are a little faster.
- Toasts enter and leave from the same edge (the inline-end edge in RTL).
- Content is visible by default; motion never hides content until JavaScript runs.
- Animations can be interrupted: a second click reverses, it does not queue.
- Keyboard-triggered actions do not animate.

## 4. Performance and access

- Animate only `transform` and `opacity` (and `filter` or `clip-path` when profiling shows it stays smooth). Never `transition: all`; list the properties.
- Respect reduced motion:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

- Check in the browser's performance panel that the animation stays at 60 fps on a mid-range phone profile.

## 5. What ships in 2026

Read `../../../plugins/design/ui-ux/references/motion-2026.md` before choosing a tool. In short: scroll reveals in pure CSS (`animation-timeline: view()`, Baseline in every current browser since October 2026); moves between states with View Transitions; springs with CSS `linear()` where a spring helps (a drag release, a sheet snapping into place); `@starting-style` for elements that appear; GSAP or Motion only when CSS cannot do the job. Arabic text moves by word or line, never by letter.

Before handing over, run `python3 ../../../plugins/design/ui-ux/scripts/motion_lint.py <folder>`; it must say `pass`.

## 6. Review format

Always a table, one row per issue:

| Before | After | Why |
|---|---|---|
| `transition: all 300ms` | `transition: transform 220ms var(--ease-out-strong)` | name the property; `all` animates layout |
| `transform: scale(0)` | `transform: scale(0.95); opacity: 0` | nothing in the real world appears from nothing |

Code follows `ui-ux/references/frontend-code.md`: CSS transitions first, no animation library added for one effect, tokens for durations and easings, no comments.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
