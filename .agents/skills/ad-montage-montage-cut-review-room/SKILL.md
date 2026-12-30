---
name: ad-montage-montage-cut-review-room
description: "A team debates the rough cut before captions go on. Use for: غرفة المونتاج, راجعوا القص, ريتم الإعلان, cut review room, review the rough cut."
---

# Montage cut review room ✂️

The editor cannot judge their own cut. This room reviews the paced edit while it is still cheap to change, before captions and the final mix.

Read `../../../plugins/content/ad-montage/references/team-protocol.md` first. Run it after the `edit` stage is accepted and before `compose` starts.

## Inputs

- the rough cut file and the edit decisions
- the scene plan and the approved script
- `../../../plugins/content/ad-montage/skills/ad-brief/references/placement-specs.md`

Members never receive the editor's handoff or its self-assessment.

## Roster

| Member | Stance |
|---|---|
| ✂️ `editor` | Rhythm: every shot earns its time, cuts land on beats or words, no dead frames. |
| 🎚️ `sound-designer` | The ear: voice clarity, where music should duck or lift, silences that hurt, effects that are missing. |
| 🔠 `caption-typographer` | The eye on text: where captions will sit inside the safe zone, which shots have no room for them, Arabic line lengths. |
| 📱 `native-viewer` | A real viewer of the target platform. Reports the exact second their attention drops and what pulled it back. |
| 🎯 `manager-judge` (judge) | Outside the room. Routes by the table in `montage-manager`. |

## Question

"What must change in this cut before captions and the mix, and which role owns each change?"

## Criteria

1. Hook lands in the first frames.
2. Pacing has no dead stretch.
3. Safe zones leave room for captions and the end card.
4. The cut serves the script, with the runtime unchanged.
5. Nothing needs new footage.

## Steps

1. Run the protocol with the room folder `projects/PROJECT/crew/rooms/cut/`. In round 1 each member lists findings with timecodes.
2. The judge's `## Decision` lists at most eight changes, each with the timecode, the exact fix and the owner (`montage-edit`, `montage-captions`, `montage-sound`, `montage-storyboard`).
3. The manager reopens the edit stage with `crew.py reopen PROJECT edit --reason "..."` when an edit change is listed, and passes the sound and caption changes to those roles' task cards for `compose`.
4. If the verdict is "no changes needed", record it with `crew.py note PROJECT "cut review: clean"` and continue.

## Rules

- The room does not render or edit. It lists changes with owners.
- A change that needs new footage goes to Muath as a gate, not to the editor.
- Two review rounds at most per cut. After that, show Muath the open findings.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
