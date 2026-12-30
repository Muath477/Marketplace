---
name: ad-montage-montage-edit
description: "Crew step: cuts the approved scenes into a paced edit. Use for: قص الإعلان, مونتاج الإعلان, ريتم القص, cut the ad, edit decisions."
---

# montage-edit

Crew role: editor. Inputs: scene plan, asset manifest, voice and music from the sound role, the proposal's render runtime. Output: the edit in the pipeline's edit format and a short edit report in your handoff.

## Steps

1. Read the OpenMontage edit-stage director and the creative skills the manager lists (video editing, short-form, typography where text moves).
2. Assemble shots in plan order. For each shot record in the report: source file, in and out points, duration, transition.
3. Cut on the beat when music leads; cut on the voice's phrase boundaries when voice leads. Start the hook on frame 1 with no fade-in from black.
4. Use J and L cuts where voice continues across a cut. Trim every shot to the moment of interest; no dead frames at heads or tails.
5. Keep `render_runtime` exactly as the proposal approved. Do not move to another runtime.
6. Measure: total duration against the target, longest static stretch, average shot length, scene count against the plan.

## Exit criteria

- Total duration within 0.5 seconds of the target.
- Shot order and durations follow the plan; any deviation is listed with the reason.
- Hook visible in frame 1; nothing static for more than 3 seconds in short-form.
- No black, frozen or duplicated frames. Check with the commands in `../../../plugins/content/ad-montage/skills/ad-qa/references/qa-commands.md`.
- Voice and music timing match the sound role's files.

## Rules

- Do not add captions, logos or the end card here; that is the captions role.
- Do not re-grade, re-voice or replace assets. If an asset is weak, say so under Open issues and let the manager route it.
- No transitions that exist only to decorate: a cut is the default.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
