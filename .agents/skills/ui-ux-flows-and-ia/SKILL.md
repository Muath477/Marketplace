---
name: ui-ux-flows-and-ia
description: "Plans screens, navigation and user flows before drawing. Use for: خطط تدفق المستخدم, هيكل الصفحات, خريطة الموقع, user flow, information architecture."
---

# Flows and Information Architecture

Structure first, pixels last. A screen that is well drawn but sits in the wrong place in the product still fails the user.

This skill sits between `platform-design` and the wireframes of `idea-to-direction.md` (section 2.5) in the `ui-ux` skill. Use real content and real names; lorem ipsum is a P0 (R1.2).

## Process

1. **List the jobs**: the top three to five tasks users hire the product for, each as "verb plus object" in the users' own words. Start from `docs/design/PRODUCT.md` when it exists.
2. **Inventory the content and objects**: the nouns of the product (course, lesson, patient, appointment), their relations, and the real examples of each.
3. **Draft the screen inventory**: one row per screen with its job, its primary action, the objects it shows, and who reaches it. Remove screens that serve no job.
4. **Group and name**: cluster screens by the user's mental model, not by the database. Name each group with a noun the user already says. Test every label by asking "would a new user guess what is behind this?".
5. **Set the depth**: key tasks within three taps or clicks from the start; anything deeper needs a shortcut, search or a recent list.
6. **Draw the flows**: one per job, from trigger to done, with the failure and exit branches (below).
7. **Design first run**: what a new user sees before any data exists, and the shortest path to the first real result.
8. **Output** the artifacts below, show them, and wait for corrections before wireframes.

## Screen inventory

| Screen | Job | Primary action | Objects shown | Reached from | States needed |
|---|---|---|---|---|---|

Mark each state needed: first run, empty, loading, error, partial, dense, success. Screens with no primary action are a finding.

## Flow format

Use a short numbered list or a Mermaid flowchart. For each flow include:

- the trigger and the user's goal
- the happy path in steps, one decision per step
- the failure branches: invalid input, no network, no permission, nothing found, duplicate, timeout
- the exits: cancel, back, save for later
- what the user sees after success and what the next obvious step is

```mermaid
flowchart TD
    A[Patient opens booking] --> B{Has an account?}
    B -- yes --> C[Pick clinic and time]
    B -- no --> D[Enter phone number]
    D --> E[Confirm with code]
    E --> C
    C --> F{Slot still free?}
    F -- yes --> G[Booking confirmed]
    F -- no --> H[Show nearest free slots]
    H --> C
```

## Navigation and labels

- Three to five top-level destinations on phones; group the rest (see the navigation chooser in `platform-design`).
- Labels are nouns for places and verbs for actions; one term per concept across the whole product.
- Search appears when there are many items or users arrive knowing what they want; it is not a substitute for structure.
- Show where the user is: selected state in navigation, a page title that matches the label that led there, breadcrumbs only for deep hierarchies.
- Arabic labels follow `ux-writing`: plain Saudi-friendly Modern Standard Arabic, verb first on buttons.

## First run

- Skip tours that explain the interface; show the empty state that explains the next action.
- Ask for the minimum before value: defer account creation, permissions and profile fields until they are needed, and say why when asking.
- Pre-fill with real examples only when they are clearly marked as examples and removable.

## Checks

- Every job in step 1 has a flow, and every flow ends in a visible success state.
- Every screen is reachable, and every screen has a way back or out.
- No label means two things; no thing has two labels.
- Key tasks are within three steps from the start.
- Nothing in the inventory exists only because "apps usually have it".

## Output

Write `docs/design/STRUCTURE.md` with the jobs, the screen inventory, the sitemap, the flows and the first-run plan. It is a human design document, not an agent instruction file; ask once before committing it to the repo.

## Hand-offs

- Platform and navigation model: `platform-design`.
- Wireframes and direction: `ui-ux` Build mode, `idea-to-direction.md`.
- Field-level design of each step: `forms-and-input`.
- Wording of every label and message: `ux-writing`.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
