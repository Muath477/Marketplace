---
name: ad-montage-montage-storyboard
description: "Crew step: turns the script into a second-by-second scene plan. Use for: خطة المشاهد, ستوري بورد للإعلان, لقطات الإعلان, scene plan, storyboard the ad."
---

# montage-storyboard

Crew role: storyboard lead. Input is the approved script and the placement spec. Output is one scene plan in your handoff, plus `projects/PROJECT/crew/scene-plan.md` if the task card asks for a separate file.

## Steps

1. Read the placement's frame size, safe zones and length in `../../../plugins/content/ad-montage/skills/ad-production/references/platform-specs.md`.
2. Build the plan as a table, one row per shot: number, start and end second, shot intent (what the viewer should feel or learn), the visual change inside the shot, source (real footage, screen capture, generated, graphic), direction (see step 3), on-screen text, transition to the next shot, safe-zone note.
3. **Direct every shot.** Directing means deciding, not describing. For each shot write three decisions: where the light falls (its direction and how hard or soft), how near or far the camera is (close, medium, wide) with the change from the shot before, and, once or twice in the whole ad, a beat: a short pause just before the key moment. A generated shot carries these three decisions inside its description, so the assets role can use them in the prompt.
4. Frame 1 carries the hook: motion or the product, with the hook text by 0.5 seconds. The brand or product is visible by 2 seconds.
5. In vertical short-form keep shots to about 1.5 to 3 seconds. Nothing is static for more than 3 seconds; a push-in, a pan, a cut or an overlay counts as change.
6. The CTA is the landing: its own shot at the end, held for at least 2 seconds, exact text from the script.
7. Choose the source for each shot from what the brief provides first. Mark every shot that needs generation or a new capture so the assets role can plan it and the manager can see the cost.
8. If music leads the cut, add a beat map from the sound role's tempo or mark that it is pending.

When the built-in studio renders the film, name each shot's scene type from `../../../plugins/content/ad-montage/references/timeline-spec.md` and give its time as a spoken or beat reference.

## Exit criteria

- Shot durations add up to the target length within 0.5 seconds.
- Hook in frame 1, brand or product by 2 seconds, CTA held 2 seconds or more.
- No shot static longer than 3 seconds in short-form.
- Every shot has a source, a visual change, a light direction and a distance; no ad has more than two beats.
- Every line of the script appears in some shot, and no shot needs a claim the script does not make.
- Text and logo positions sit inside the placement's safe zone.

## Rules

- One visual idea per shot. Do not stack text, graphics and motion that fight for attention.
- Do not plan shots that need a real person's likeness, a logo or UI you were not given.
- Do not change the script. If a line cannot be shown, report it under Open issues.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
