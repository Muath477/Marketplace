---
name: portfolio-studio-motion
description: "Plans and builds the portfolio's motion with what ships in 2026: one signature interaction, scroll reveals in pure CSS, page moves with View Transitions, springs with linear(), and Arabic text that moves by word. Use for: الحركة, موشن, تحريك البورتفوليو, أنيميشن, تأثيرات, motion, animation, interactions."
---

# Motion for the portfolio

Read `../../../plugins/design/portfolio-studio/references/motion-2026.md` first. The site moves to show his work, not to decorate it.

## The path

1. **Pick the signature moment with him.** Offer three, each tied to the concept he chose in `idea-lab`, with a recommended one:
   - the architecture diagram draws itself as the visitor scrolls (`stroke-dashoffset` on a `view()` timeline);
   - a case study card opens into its page with a View Transition;
   - a small live piece of a project the visitor can drag or press.
   One signature moment only. Everything else stays quiet.
2. **Write the motion plan** into `brief.md` under "Motion": the signature moment, what reveals on scroll, the page transition, the easing tokens and durations, and the reduced-motion version of each.
3. **Build in this order**, stopping at the first that works:
   CSS scroll-driven (`animation-timeline: view()`) → View Transitions → CSS `linear()` springs and `@starting-style` → GSAP or Motion only for what CSS cannot do.
4. **Arabic.** Headlines move by word or line, never by letter. The first word read moves first. Mirror every horizontal move under `dir="rtl"`.
5. **Check:**
   - `python3 ../../../plugins/design/portfolio-studio/scripts/motion_lint.py dist` must say `pass`.
   - Record the first screen with motion on and with reduced motion on; both must give the same 5-second message (`first-glance`).
   - No layout shift, nothing hidden before the script runs.

## Tokens

```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --spring: linear(0, 0.6 12%, 1.02 25%, 0.99 40%, 1);
  --move-quick: 180ms;
  --move-reveal: 520ms;
}
```

## Rules

- One signature moment per site, at most one per case study page.
- Only `transform`, `opacity`, `clip-path` and `filter` move.
- Every motion has a reduced-motion twin that says the same thing.
- No library is added for one effect.

## On Codex and Gemini CLI

This skill comes from the `portfolio-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/portfolio-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/portfolio-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
