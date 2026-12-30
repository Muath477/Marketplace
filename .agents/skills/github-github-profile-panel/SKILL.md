---
name: github-github-profile-panel
description: "A team reviews a GitHub profile the way a visitor sees it. Use for: لجنة البروفايل, راجعوا بروفايلي في قيت هب, profile panel."
---

# Profile panel 👤

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/engineering/github/references/team-protocol.md` first. This feeds `$github-github-profile`, which writes the texts and the pin list.

## Inputs

- the account fields from `gh api users/LOGIN`
- `audit.md` from `scripts/gh_audit.py` for his repositories
- the profile README text and the current pins

## Roster

| Member | Stance |
|---|---|
| 👀 `ten-second-visitor` | Reads the first screen like a stranger deciding to stay or leave. Reports what he understood about the person and where he stopped. |
| 🧑‍💻 `senior-developer` | Judges the proof: do the pinned repositories show real work, are they finished, tested and explained. Attacks pins that are forks, empty or abandoned. |
| 🛡️ `privacy-guard` | Looks for what should not be public: a private email, a workplace, a location more exact than needed, private-looking repository names, secrets in a README. |
| ✍️ `voice-editor` | Reads the bio and the README for plain, specific language. Rejects hype, buzzwords and any line that fits every developer. |
| 🎯 `profile-coach` (judge) | Outside the room. |

## Question

"What does this profile say in ten seconds, and what should change first?"

## Criteria

1. A stranger knows who he is and what he builds in ten seconds.
2. The pins prove it with finished, explained work.
3. Nothing private is public.
4. The language is plain, specific and true.
5. Every claim is backed by a repository or by his own words.

## Steps

1. Run the protocol with the room folder `/tmp/github-rooms/profile-panel/`, outside any repository. In round 1 each member writes what each reader understood and the problems ranked by cost under `## Position`, the exact line or repository behind each problem under `## Reasons`, and what that member could not judge under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: a finding of a rival that is a false alarm or ranked wrongly, and one that both missed.
3. The judge's `## Decision` is the new bio, the outline of the README, the ordered pin list with a reason each, the repositories to hide, and the scores. `## Needs Muath` holds the facts only he can give.
4. Show Muath the decision in Arabic. Give the decision to `$github-github-profile` to write the texts; he sets the pins on the profile page himself.

## Rules

- The room never edits the profile and never adds a fact he did not state.
- A finding with no quoted line or repository name is dropped by the judge.
- The privacy guard has a veto on anything that exposes a private detail.
- Tell Muath the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
