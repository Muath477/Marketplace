# Polish mode (حسّن)

Findings cite `rules.md` rules and are scored P0 (obvious tell / broken), P1 (noticeable), P2 (polish). Only flag a tell
if it is NOT part of the locked theme — if the brand really is purple, purple is not a finding.

## UX principles the auditors apply

- Nielsen's 10 heuristics (system status, match real world, control & undo, consistency, error prevention, recognition over recall, flexibility, minimalism, error recovery, help).
- Laws of UX: Fitts (targets ≥ 24px, ≥ 44px on touch), Hick (fewer choices per step), Jakob (follow conventions), Miller/chunking, Doherty (respond < 400 ms or show progress), proximity, Von Restorff (one standout per view), peak-end (finish flows well).
- WCAG 2.2 AA: contrast 4.5:1 text / 3:1 UI, focus visible and not obscured, target size, reflow at 320px, reduced motion, labels and errors tied to fields.
- Interface details (from Vercel's web-interface-guidelines): input font ≥ 16px on mobile, never block paste, spinner show-delay ~150–300 ms and min ~300–500 ms, optimistic updates with rollback, animate only `transform`/`opacity`, interruptible animations, URL holds UI state, `<a>` for navigation, `color-scheme` set in dark mode, designed empty/error/loading/dense states.

## Stages

| # | Stage | Who | Output |
|---|-------|-------|--------|
| 0 | Lock | `ui-scanner` | `DESIGN-LOCK.md`, the key pages, the commit the work starts from |
| 1 | Measure | `ui-ux:live-check` | `ui-reports/<page>-before/` for each page and language |
| 2 | Check | the six checkers in `ui-ux:auditors` | findings with evidence |
| 3 | Verify | `finding-verifier` | real findings only |
| 4 | Plan | you | 3 to 7 moves, each tied to findings; the person picks before big changes |
| 5 | Fix | `ui-builder`, one group of components at a time | changes with existing tokens; `theme-lock-check.mjs --from <commit>` passes |
| 6 | Measure again | `ui-ux:live-check`, then the checkers whose findings were touched | `ui-reports/<page>-after/` |
| 7 | Report | you | before and after pictures, counts from both folders, what was left and why |

Every agent gets the repository path, `DESIGN-LOCK.md`, the page list and the report folder. Tell each one: "Do not change the theme. No finding without evidence."

## MCP and tools

Use what the session has; check before assuming.

- **Playwright MCP** (`npx @playwright/mcp@latest`): navigate, screenshot at set viewports, read the accessibility tree, emulate dark mode and reduced motion. Without the MCP, use the `playwright` library directly (Chromium, `deviceScaleFactor: 1` for screenshots only agents look at, 2 for ones the user sees).
- **Chrome DevTools MCP** (`npx chrome-devtools-mcp@latest`): Lighthouse audit, performance trace (LCP/CLS/INP), console errors, network.
- **axe-core** is bundled in `live/vendor/` and runs inside `live_check.py`. In our tests, version 4.14.1 skips the contrast of text that is only Arabic, so contrast is measured by this plugin.
- **Figma MCP** (optional): read the original design to compare intent vs build; never generate a new direction from it.
- **Claude in Chrome / built-in browser**: for pages behind the user's login; never type credentials, ask the user to sign in.
- **Chrome Modern Web Guidance** (optional, install only with his yes): `npx modern-web-guidance@latest legacy-scan` lists old patterns; see `current-web.md`.
- **Context7 / docs MCP** (optional): exact API of the project's UI library before editing components.

Throttle requests to production sites (one page at a time, a pause between pages); bursts trip CDN/WAF limits.

## Fix playbook (theme-safe moves)

1. **Hierarchy**: one clear primary action per view; demote the rest to secondary/ghost styles that already exist.
2. **Rhythm**: replace repeated 3-card grids with the layout the content needs; group related items, separate groups.
3. **Density**: remove decorative wrappers and nested cards; let content sit on the surface.
4. **States**: add focus-visible, loading (skeleton matching final layout), empty (why + next action), error (what happened + how to fix), success.
5. **Copy**: specific verbs, real numbers, no filler adjectives; same term for the same thing everywhere.
6. **Motion**: remove blanket fade-ins; keep motion that explains a change (opening, reordering, progress); 150–250 ms, `transform`/`opacity`, honor reduced motion.
7. **Accessibility**: contrast from existing tokens, labels, keyboard order, 44px touch targets.
8. **RTL**: logical properties, mirrored directional icons, `<bdi>` for mixed strings.
