---
name: github-tidy-room
description: "A team decides which repositories to keep, archive or merge. Use for: غرفة الترتيب, وش أرتب وش أخلي, tidy room, decide which repos to archive."
---

# Tidy room 🧹

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/engineering/github/references/team-protocol.md` first. This feeds `$github-repo-tidy`, which writes `plan.md` and runs the approved steps.

## Inputs

- `audit.json` and `audit.md` from `scripts/gh_audit.py`
- the places his repositories are linked from (CV, LinkedIn, other READMEs), as he gives them

## Roster

| Member | Stance |
|---|---|
| 🗄️ `archivist` | Argues for archiving or hiding everything that is finished, abandoned or weak. A clean account beats a full one. |
| 🌱 `keeper` | Argues that each repository has a value: learning history, a link someone uses, a base for later. Resists removing what is linked. |
| 👀 `visitor-view` | Sees only the public list a stranger sees, sorted by recent push. Reports which repositories help and which hurt the first impression. |
| 🔗 `link-guard` | For each proposed archive, rename or visibility change, lists what would break: links, Pages sites, package names, clones, stars and forks. |
| ⚖️ `tidy-judge` (judge) | Outside the room. |

## Question

"For each repository: keep, polish, archive, rename or make private, and in what order?"

## Criteria

1. The public list shows his best work first.
2. Nothing is hidden that something still depends on.
3. Nothing is renamed without a reason a visitor would notice.
4. The order starts with the cheapest and safest steps.
5. Nothing is deleted.

## Steps

1. Run the protocol with the room folder `/tmp/github-rooms/tidy-room/`, outside any repository. In round 1 each member writes a class for every repository under `## Position`, the reason for each under `## Reasons`, and what each change could break under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: a repository that a rival classed against the evidence, or a change whose breakage nobody listed.
3. The judge's `## Decision` is one class per repository, the order of the steps, the breakage list for each rename or visibility change, and the scores. `## Needs Muath` lists the repositories only he can decide, with the question for each.
4. Show Muath the decision in Arabic. Give the decision to `$github-repo-tidy` as the base of `plan.md`; archive, rename and visibility still need his yes one by one.

## Rules

- The room plans only; it never runs a command on a repository.
- No member may propose deleting a repository.
- A repository linked from his CV or posts is never archived or renamed without the link-guard's list shown to him.
- Tell Muath the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
