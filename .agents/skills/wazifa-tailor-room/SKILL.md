---
name: wazifa-tailor-room
description: "A team debates how to word a CV for one job without adding facts. Use for: غرفة التفصيل, كيف أصيغ سيرتي لهذي الوظيفة, tailor room, debate how to tailor my CV."
---

# Tailor room 🎯

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/jobs/wazifa/references/team-protocol.md` first. This feeds `$wazifa-cv-build`, which writes `cv.json` and keeps his approval gate.

## Inputs

- `wazifa/cv/cv.json`, the full CV
- `job.md` and `keywords.json` of the job

## Roster

| Member | Stance |
|---|---|
| 🛡️ `truth-guard` | Traces every line to the master files. Attacks any claim, number or tool that is not there, and any wording that implies more than he did. |
| 🔑 `keyword-matcher` | Raises natural coverage of the must-haves. Attacks a missing term he really has, and refuses to add one he lacks. |
| 💥 `impact-writer` | Action, scale and result in every bullet. Attacks duties with no outcome. |
| ✂️ `cutter` | The page budget. Removes what does not prove a must-have for this job. |
| 🎯 `hiring-lead` (judge) | Outside the room. |

## Question

"Which summary, skills order and bullets make the strongest true case for this job in the page budget?"

## Criteria

1. Every must-have he meets is proven by a bullet or a project.
2. Nothing is claimed that the master files do not support.
3. Terms from the posting appear naturally, never stuffed.
4. Fits one page, or two for senior profiles.
5. The gaps are stated, not hidden.

## Steps

1. Run the protocol with the room folder `wazifa/jobs/<company-role>/rooms/tailor-room/` in the working folder. In round 1 each member writes a full draft of the summary, the skills order and the bullets per role under `## Position`, the evidence line for each must-have under `## Reasons`, and the claims that are a stretch under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: a line of a rival that goes beyond the facts, or a must-have it fails to prove.
3. The judge's `## Decision` is the final summary, skills order and bullets, the gaps with an honest way to present each, and the scores. `## Needs the person` lists the facts or numbers only he can confirm.
4. Show the person the decision in Arabic. Give the decision to `$wazifa-cv-per-job` to write `cv.json` and run the truth check.

## Rules

- The truth guard has a veto: a line it cannot trace is removed, whatever the vote.
- No title is renamed to match the posting.
- Tell the person the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
