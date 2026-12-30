---
name: ad-montage-montage-premiere-panel
description: "A panel of viewers reacts to a finished ad before it is published. Use for: لجنة العرض الأول, مين يشوف الإعلان, جاهز للنشر؟ بفريق, premiere panel, audience review."
---

# Montage premiere panel 🍿

`ad-audit` checks the file against the spec and the brief. This panel checks how the ad lands with people. Run it after the audit passes and before the publish gate.

Read `../../../plugins/content/ad-montage/references/team-protocol.md` first.

## Inputs (members see only these)

- the final render, as frames and the audio transcript or the file itself
- the brief's audience, placement and call to action
- the true claims list

Members never receive the crew handoffs or the audit report.

## Roster

| Member | Stance |
|---|---|
| 📱 `platform-viewer` | A viewer on the target platform. Reports what they understood, felt and would do. |
| 🧑‍💻 `practitioner` | Knows the product's field. Flags anything that would make the ad look naive or wrong to someone who knows. |
| ⚖️ `claims-checker` | Compares every spoken and written claim against the true claims list. Any unsupported claim is blocking. |
| 🔤 `arabic-checker` | Reads captions and voice for natural register, joins, direction, digits and Latin terms. |
| 🎯 `publisher-judge` (judge) | Outside the room. Decides publish or hold. |

## Question

"Will this ad do its one job for the target viewer without saying anything untrue?"

## Criteria

1. The viewer can state what it is and what to do after one watch.
2. The hook holds attention.
3. Every claim is supported.
4. Arabic is natural and correctly shown.
5. The call to action is clear and last.

## Steps

1. Run the protocol with the room folder `projects/PROJECT/crew/rooms/premiere/`.
2. The judge's `## Decision` ends with `Publish` or `Hold`, with at most five exact changes and the owner for each. An unsupported claim is always `Hold`.
3. On `Hold`, reopen the owner stage with `crew.py reopen PROJECT STAGE --reason "..."` using the routing table in `montage-manager`, then audit again before another premiere.
4. On `Publish`, present the decision and the audit scores together at the publish gate. Publishing remains Muath's step.

## Rules

- The panel never replaces `ad-audit`. Both run before publish.
- No member sees how the ad was made.
- One premiere round per version. A changed ad is a new version.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
