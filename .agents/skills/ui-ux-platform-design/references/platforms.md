# Platforms

Per platform: what the surface is for, navigation, size classes, targets, conventions to keep, and traps. Rule numbers refer to `../../../../plugins/design/ui-ux/skills/ui-ux/references/rules.md`.

Check each guideline fact against the platform vendor's current documentation before committing to a number that matters; guidelines change between OS releases.

## Navigation chooser

| Destinations | Phone | Tablet or medium window | Desktop or expanded window |
|---|---|---|---|
| 2 | Segmented control or tabs inside one screen | Same | Same |
| 3 to 5 | Bottom tab bar (iOS) or navigation bar (Android) | Navigation rail (Android), sidebar or tab bar (iPad) | Sidebar |
| 6 to 7 | Consolidate, or bottom bar plus a "More" destination | Navigation rail | Sidebar |
| 8 or more | Group into sections; modal drawer only on Android, a "More" tab on iOS | Expanded rail or sidebar with groups | Sidebar with groups and a search or command palette |

Rules of thumb:

- A tab bar or navigation bar navigates; it never holds actions.
- Keep the primary navigation visible while moving between its sections; hiding it makes people lose their place.
- Use short single-word labels where the language allows, always with icons paired to labels.
- The same destinations in the same order on every screen.

## Marketing site or landing page (Persuade)

- Purpose: persuade one visitor to take one action. The design is the product here (R5).
- Navigation: logo, three to five links, one primary call to action; a simple menu on phones is acceptable here because the page is short.
- Layout: content-led breakpoints; test at 320, 390, 768, 1024 and 1440 pixels; fluid type; images with fixed aspect ratios to avoid layout shift.
- Conventions: pricing, proof and contact are where visitors look; the primary action appears at the top and again after the proof.
- Traps: hero plus three equal cards plus testimonials plus call to action as the whole structure (R2 layout), invented testimonials and metrics (R1.2), filler copy (R1.4).
- Performance: ship little script; the first view must render real content without waiting for JavaScript (R1.7).

## Web app (Operate)

- Purpose: repeated work by people who know the product. Precision and restraint (R5).
- Navigation: left sidebar for six or more destinations, a top bar for fewer; a command palette once there are many actions; breadcrumbs for deep hierarchies only.
- Layout: a persistent navigation region, a main region, an optional detail region; collapse the sidebar on narrow widths; a master and detail split on wide windows.
- Input: design for keyboard (tab order, shortcuts for frequent actions, visible focus) and for touch (targets, no hover-only controls).
- State: URLs that restore the view, back button that works, unsaved-change protection, optimistic updates with undo.
- Traps: modals for everything, spinners instead of skeletons, hover-only row actions, tables that break at 390 pixels with no plan.

## Dashboard or admin (Operate, dense)

- Purpose: answer a few recurring questions quickly and let people act on the answer. See `data-interfaces`.
- Navigation: grouped sidebar, sticky page header with filters and the page's primary action, search.
- Density: compact rows, tabular numerals, scale ratio near 1.2 (R3.2); density control only if users have clearly different needs.
- Layout: at least two distinct section layouts per page (R3.3); the most important number or table first, not a row of equal tiles.
- Traps: the big-number triptych (R2 layout), charts that decorate, color as the only status signal (R3.8), empty states that say only "no data" (R2 feedback).

## iOS app (Operate)

- Navigation: bottom tab bar with three to five tabs, hierarchical push navigation inside each tab, modal sheets for self-contained tasks; keep the tab bar visible when moving between sections.
- Targets: at least 44 by 44 points for every control; content margins around 16 to 20 points.
- Layout: respect safe areas (status bar or Dynamic Island, home indicator); a full-width bottom button aligns with the safe area; support Dynamic Type and test the largest sizes; support landscape unless the task forbids it.
- Conventions: system back gesture from the edge, swipe actions on rows, pull to refresh where content is a feed, standard sheets and alerts, SF Symbols style icons, system dark mode.
- Traps: hamburger or drawer navigation, custom back buttons that break the swipe gesture, Android-style floating action buttons and snackbars, fixed font sizes.

## Android app (Operate)

- Window size classes: compact below 600 dp, medium from 600 to below 840 dp, expanded from 840 dp upward; large and extra-large classes exist for desktop and connected displays.
- Navigation: navigation bar on compact, navigation rail on medium, a drawer or an expanded rail on larger windows; a rail suits three to seven destinations; do not use a standard rail on compact screens.
- Layout: one pane on compact and medium, two panes on expanded (list and detail, supporting pane); design for foldables and window resizing, not for device models.
- Targets: at least 48 by 48 dp; edge-to-edge drawing with inset handling; predictive back.
- Conventions: top app bar, snackbars for transient feedback, bottom sheets, system dark and dynamic color only when the brand allows it.
- Traps: iOS-style bottom tabs with action buttons inside them, ignoring the system back gesture, one fixed layout stretched on tablets and foldables.

## Cross-platform mobile (Operate)

- Decide what must feel native on each OS: back gesture and navigation transitions, text input and keyboard behavior, share sheets, permission prompts, date and time pickers, haptics.
- Share what can be identical: brand tokens, content, illustrations, screen structure, copy.
- One bottom navigation model with three to five destinations works on both; avoid top tabs plus bottom tabs plus a drawer.
- Test on a real device of each OS and at the largest system text size.

## Desktop app (Operate)

- Navigation: sidebar for sections, toolbar for the current view's actions, menu bar for everything, with the same actions reachable by keyboard.
- Input: keyboard shortcuts for every frequent action, shown next to the action; drag and drop; right-click menus that repeat, never replace, visible actions.
- Window: resizable with a sensible minimum; remember size, position and last view; multiple windows or tabs when the work needs them.
- System: native file dialogs, notifications, tray or menu bar presence only when the job needs it; respect system theme and accent where the platform expects it.
- Traps: a website in a window with a web-style scrollbar and no menu bar, no shortcuts, custom title bars that break window dragging and snapping.

## Installed web app (Operate)

- Same as a web app, plus: an install prompt that appears after value is shown, an offline state that says what still works, a sync state that says what is pending, and an update flow that never loses work.
- Respect safe areas on phones in standalone mode, and keep the back behavior inside the app predictable.
- Traps: no offline story, a blank screen while loading, login prompts that repeat after install.

## Arabic and RTL by platform

- Layouts and navigation mirror in RTL; directional icons mirror, non-directional ones do not (R1.10, R4).
- On mobile, tab order and swipe-back direction follow the system direction.
- Numbers, code, URLs and English terms inside Arabic text are isolated (R4.4).
- Test every screen in both directions, and at the largest system text size.
