---
name: iq-figures
description: "Draws the diagrams of a study page as inline SVG that reads right to left. Use for: ارسم لي, سو رسمة, الرسمة مو واضحة, صلّح الرسمة, draw this, fix the diagram."
---

# figures

He understands from drawings, so a drawing has to be readable before it is pretty. Every rule here exists because breaking it produced a figure he could not read.

## When a drawing earns its place

A real process with steps or branches, a hierarchy, a sequence between parts, a state machine, a cycle, a layout, or the anatomy of one line of code. Not three flat facts, not a linear list, not a naming convention — those are a table or a list.

Two to four drawings per page. If a drawing only repeats the paragraph beside it, cut it.

## How to draw it

- Hand-written inline SVG inside `<figure class="fig">`, never an external image: a published page does not load remote images.
- Colours only from the page's tokens: `fill="var(--surface-2)"`, `stroke="var(--line)"`, `var(--accent)`. The drawing then follows light and dark by itself.
- Rounded nodes (`rx` 10 to 14), one stroke weight, real arrowheads from a `<marker>`, labels at 13px or more in the body font.
- **Right to left**: the first node sits on the right and arrows point left, so reading order matches the page. A sequence that starts on the left reads backwards in Arabic.
- Code, commands, paths and identifiers inside a drawing stay left to right: wrap them in their own `<text>` with `direction="ltr"`.
- Every drawing carries a one-line caption saying what to notice in it. Without it the reader guesses.

## The three mistakes that keep happening

1. **Text outside the viewBox.** A label placed near the edge is cut on a phone. Give the viewBox room on every side and keep text at least 8 units inside it.
2. **Text over text.** Two labels at the same coordinates look fine in the source and unreadable on screen. Place rows explicitly; never let two text nodes share a band.
3. **Text wider than its box.** Arabic at 13px is about 0.6em per character — a 20-character label needs about 160px plus padding. Measure before you commit to a box width.

`python3 ../../../plugins/learning/iq/scripts/check_page.py <page>` reports all three. Run it after drawing, not only at the end.

## Anatomy of one line

For a line of code or a command, draw the line once as a row of labelled chips: each part in its own rounded box, its name under it, and one line under the whole row saying what the line does. This is the single most useful drawing for him — prefer it whenever a section has syntax.

## Movement

Movement is optional and must explain something. If a drawing animates, it pauses under `prefers-reduced-motion`, it rests on a complete final frame, and it has a visible stop control — not a keyboard-only one.

## On Codex and Gemini CLI

This skill comes from the `iq` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/iq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/iq/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
