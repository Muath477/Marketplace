---
name: ad-montage-montage-writers-room
description: "A team debates the hook and the script of an ad. Use for: غرفة الكتّاب, ناقشوا الهوك, ابغى هوك يشد, writers room, hook debate."
---

# Montage writers room ✍️🎬

The first three seconds of an ad are won or lost on the hook. Four writers argue it before the script is written.

Read `../../../plugins/content/ad-montage/references/team-protocol.md` first. Run it at the start of the `script` stage of `montage-manager`, after the research notes exist.

## Inputs

- the approved ad brief and `research` notes
- `../../../plugins/content/ad-montage/skills/ad-brief/references/ad-structures.md` and `placement-specs.md`
- the true claims list (every proof point with its source)

## Roster

| Member | Stance |
|---|---|
| 🎣 `hook-writer` | The first second must create a question the viewer has to answer by watching. Pattern break over explanation. |
| 😒 `skeptical-viewer` | A scroller who has seen a thousand ads and swipes at the first sign of selling. Reports the exact second they would leave and why. |
| 🛡️ `brand-guardian` | Every line must be true of the product and consistent with the brand. Flags any claim without a source and any promise the product cannot keep. |
| 🎙️ `voice-editor` | The words must sound spoken, in the register of the brief, with Latin terms read out loud correctly. Cuts anything that cannot be said in one breath. |
| 🎯 `creative-director` (judge) | Outside the room. |

## Question

"Which hook and script direction makes the target viewer stay past the first three seconds and still say only true things?"

## Criteria

1. Hook: the first second creates a reason to keep watching.
2. Truth: every claim traces to the proof list.
3. Voice: sounds natural spoken, in the brief's register.
4. Length fits the placement and the runtime in the proposal.
5. The one call to action is clear and lands last.

## What each member proposes

Three hook lines, one script outline by second (hook, proof, turn, call to action) for the best of them, and the single line they would cut. Claims are quoted from the proof list. Nothing invented.

## Steps

1. Run the protocol with the room folder `projects/PROJECT/crew/rooms/writers/`.
2. The judge's `## Decision` names one hook, one runner-up hook and the script direction. `## Needs Muath` asks the taste question (tone, how bold).
3. Save the decision as the input for `$ad-montage-montage-script`: its task card lists `rooms/writers/decision.md` under inputs. The script role writes the full script from it and still owns the script and its handoff.
4. The script gate with Muath stays as `montage-manager` defines it. Present the room's winner and runner-up in the same message.

## Rules

- The brand guardian has a veto on facts only, never on style.
- No hook may be a claim that is not in the proof list.
- The room proposes direction. It never writes the final timed script.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
