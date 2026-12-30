---
name: ui-ux-platform-design
description: "Plans an interface for its platform: web, dashboard, iOS or Android. Use for: صمم حسب المنصة, خطط الواجهة للمنصة, تطبيق جوال ولا ويب, platform design, design for mobile."
---

# Platform Design

A design that ignores its platform feels wrong before anyone can say why: a tab bar on a dense admin tool, a hamburger drawer on iOS, hover-only actions on a phone, a landing-page hero inside an app. Decide the platform facts first; style comes after.

This skill comes before Build mode stage B0 of the `ui-ux` skill. Its output is the input of `idea-to-direction.md`. All rules in `../../../plugins/design/ui-ux/skills/ui-ux/references/rules.md` apply; findings cite their numbers.

## Process

1. **Read what exists**: `project_profile.md` when present (it answers most of this step; ask only about its Gaps), the user's message, the README, `docs/design/PRODUCT.md` if present, and the repo's stack. Infer first and write the inferences down; ask only what changes the design, with 2 to 4 options per question, one round at most. Unattended: take the most reasonable reading and say which.
2. **Fix the platform facts** (table below) for every surface of the product. A product often has several: a marketing site, a web app and a phone app each get their own row.
3. **Pick the mode per surface** from rule R5: Persuade, Operate, Read or Experience.
4. **Choose the navigation model** per surface and size class from `references/platforms.md`.
5. **Plan the layout per size class**: what each screen shows, hides or moves at compact, medium and expanded widths.
6. **Split convention from brand**: list what must follow the platform (so it feels native) and what the brand may express (type, color, imagery, one signature move).
7. **List platform risks**: input method, performance, offline, safe areas, system text size, permissions.
8. **Write the plan** to `docs/design/PLATFORM-PLAN.md` using the template below, show it, and wait for corrections before the direction stage. The file is a human design document, not an agent instruction file; ask once before committing it to the repo.
9. **Hand off** to `ui-ux` Build mode: the plan answers the "device, input, scene of use" part of `PRODUCT.md` and fixes the skeleton constraints of the wireframes.

## Platform facts to settle

| Fact | Why it matters |
|---|---|
| Platform and target OS versions | Decides components, conventions and what can be assumed |
| Device and posture | Phone one-handed, tablet, laptop, large display, kiosk |
| Input | Touch, mouse and keyboard, both, voice; hover exists or not |
| Session | Glance (seconds), task (minutes), long work (hours), how often per week |
| Connectivity | Always online, flaky, offline-first |
| Density | Comfortable or dense; rows per screen the job needs |
| Language and direction | Arabic first, RTL mirrored layout, mixed text |
| Accessibility bar | WCAG 2.2 AA minimum; system text scaling expected on mobile |
| Distribution | Browser link, app store, installed web app, embedded web view |

## Platform summary

Full detail is in `references/platforms.md`; read the rows that apply.

| Platform | Mode | Primary navigation | Touch or pointer | Signature trap to avoid |
|---|---|---|---|---|
| Marketing site or landing page | Persuade | Top bar with few links, one primary call to action | Both | The hero plus three cards plus testimonials skeleton |
| Web app | Operate | Sidebar or top bar, command palette for large apps | Pointer first, touch capable | Hover-only actions, modals where inline works |
| Dashboard or admin | Operate | Left sidebar with grouped sections | Pointer and keyboard | Big-number triptych, decoration over density |
| iOS app | Operate | Tab bar, three to five tabs, push navigation | Touch, 44 point targets | Hamburger drawer, Android idioms |
| Android app | Operate | Navigation bar on compact, rail on medium, drawer or expanded rail on large | Touch, 48 dp targets | iOS idioms, ignoring window size classes |
| Cross-platform mobile | Operate | Bottom navigation, native feel per OS where it matters | Touch | One look forced identically on both and feeling native on neither |
| Desktop app | Operate | Sidebar, menu bar, toolbar, keyboard shortcuts | Pointer and keyboard | A website in a window |
| Installed web app | Operate | As web app, plus offline and install states | Touch and pointer | No offline or loading story |

## Platform plan template

```
# Platform plan: <product>

## Surfaces
| Surface | Platform | Mode (R5) | Device and input | Session |

## Navigation
Per surface and size class: model, destinations (names), what lives outside it.

## Layout per size class
| Screen | Compact | Medium | Expanded |
Content that moves, collapses or is removed at each size.

## Follows the platform
Components and behaviors that stay native or conventional, with the reason.

## Brand may express
Type, color, imagery, one signature move, with the place where each shows.

## Risks and answers
Input, performance, offline, safe areas, text scaling, permissions.

## Open questions
```

## Rules

- Never carry a pattern from one platform to another because it looks good; carry it only when the destination platform already uses it.
- Navigation destinations are nouns the user knows, three to five on phones, and the same on every screen of the app.
- Design the phone and the desktop layout of the same screen separately; do not stretch one into the other.
- Touch targets: 44 points on iOS, 48 dp on Android, at least 24 CSS pixels on the web under WCAG 2.2 AA and 44 where touch is expected (R3.8).
- Never rely on hover, right-click or long-press as the only way to reach an action.
- Respect system settings: text size, dark mode, reduced motion, safe areas, right-to-left.
- Check the bare structure (check C2 in `checks.md`) of every wireframe against the category template of its platform before styling.

## Hand-offs

- Task and screen structure: `flows-and-ia`.
- Fields and input: `forms-and-input`.
- Tables, filters and charts: `data-interfaces`.
- Tokens and components: `design-tokens`.
- Breakpoints and reflow in code: `layout-and-responsive`.

## Additional resources

- `references/platforms.md` - navigation, size classes, targets, conventions and traps per platform

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
