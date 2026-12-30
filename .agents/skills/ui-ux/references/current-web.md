# Current web practice (الويب الحديث)

Read this before choosing how a UI feature is built in code, in both modes. It keeps the code short and native, and it keeps three outside tools in their place. Checked on 2026-11-25; the tools below change often, so open each project's page before relying on a command.

## Native first

Prefer the platform feature over a script or a library when the project's browser targets support it. Check support on Baseline or caniuse for the targets in `DESIGN.md` or `PLATFORM-PLAN.md`; when a target lacks it, use `@supports` with a plain fallback instead of a polyfill package.

| Job | Native way | Instead of |
|---|---|---|
| Modal window | `<dialog>` with `showModal()` | a `div` with focus-trap code |
| Menu, tooltip, toast, popover | `popover` attribute and `popovertarget` | a custom open/close script |
| Place a popup next to its button | CSS anchor positioning | a positioning library |
| Component that adapts to its own width | container queries | a media query on the whole page |
| Accordion | `<details>` and `<summary>` | a custom collapse script |
| Theme-aware colors | `color-scheme`, `light-dark()`, `color-mix()` | duplicate dark-mode sheets |
| Direction | logical properties, `dir="auto"`, `<bdi>` | left/right overrides |

Each row is allowed by `frontend-code.md` only when it makes the code shorter. If the plain way is longer, use the plain way and say why in the report.

## Chrome Modern Web Guidance (optional)

Source: developer.chrome.com/docs/modern-web-guidance. Guides on CSS, Web UI, HTML, JavaScript, Core Web Vitals, accessibility and security, plus a `legacy-scan` command that finds old patterns to migrate.

- Install and run only after Muath says yes: `npx modern-web-guidance@latest install`, and `npx modern-web-guidance@latest legacy-scan`.
- It installs skills into the project, so install it in a scratch folder or ask first; the same rule as any package.
- Use it for one question at a time, such as "replace this tooltip script with the Popover API", and read the guide before editing.
- Its advice never overrides `rules.md` or the theme lock. Findings it raises enter the report as P1 or P2 with the guide named.

## Astryx (only when the project already uses it)

Source: github.com/meta/astryx. An open source React 19 design system in beta, with 150+ components, CSS-variable themes and a CLI.

- Do not add Astryx to a project that does not use it, and do not pick it as the answer to "which library".
- When the project uses it, themes are CSS custom property overrides: the theme lock applies to those variables exactly as to any token file.
- `npx @astryxdesign/cli init` writes `AGENTS.md` and `CLAUDE.md` into the repo. Never run it in Muath's repo; if it was run, tell him and add both files to `.gitignore`. `astryx docs` only prints help and is safe.

## Impeccable (vocabulary, not a dependency)

Source: impeccable.style. A design skill with a command set and a pattern detector. This plugin does not install it; it uses the same words so findings read the same way.

| Impeccable word | Use in this plugin |
|---|---|
| shape, craft | Build mode, stages B0 to B3 |
| critique | `ui-critique` |
| audit | `accessibility-audit` and C1 to C4 in `checks.md` |
| polish | Polish mode |
| bolder, quieter, distill, typeset, layout, colorize, delight | `ui-steer` |
| typeset | `layout-and-responsive` type scale |
| harden | `ui-hardening` |
| animate | `motion-polish` |
| adapt | `platform-design` and `layout-and-responsive` |
| onboard | `flows-and-ia` first run |
| document | write `DESIGN.md` from the build |

`PRODUCT.md` (users, purpose, accessibility) and `DESIGN.md` (colors, type, shape, components) are the same two documents `idea-to-direction.md` already writes. Its task types, Persuade, Operate, Read and Experience, are R5 here. If Muath installs Impeccable himself, let it read those two files; do not create a second copy.
