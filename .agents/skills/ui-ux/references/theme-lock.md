# Theme lock (both modes)

Applies to both modes: Polish mode locks the existing theme in `DESIGN-LOCK.md`; Build mode locks the approved `DESIGN.md`.

Polish mode: before touching anything, write `DESIGN-LOCK.md` (in the working folder, not the repo) from the code:

- every color token and where it is defined (CSS variables, Tailwind config, theme file)
- font families and the type scale actually used
- radius, shadow, spacing scales; breakpoints; light/dark switch mechanism
- logo, icon set, illustration style

Allowed: using an existing token in a new place, removing a hard-coded value in favour of an existing token,
adding a token *derived* from existing ones (e.g. a tint via `color-mix()` of two existing tokens) only when it fixes a
real contrast or state problem, and saying so in the report.
Forbidden: new hues, new font families, a new radius language, gradients/glass/glow the theme does not already use,
renaming tokens, "refreshing" the brand.

Theme-lock check, run after every implementation step: `node ../../../../plugins/design/ui-ux/skills/ui-ux/scripts/theme-lock-check.mjs` from the project root, with `--from <commit>` for the commit before the work started and the names of extra token files after it. It reads changed, staged and new files. `NOT CHECKED` means the folder is not a git repository: compare with a copy by hand and say so.
