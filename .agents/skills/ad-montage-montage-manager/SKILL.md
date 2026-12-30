---
name: ad-montage-montage-manager
description: "Runs the whole ad crew from an approved brief to the final render. Use for: شغّل الطاقم, مدير المونتاج, سو الإعلان بالطاقم, run the crew, production manager."
---

# montage-manager

The manager runs the job and does not do the craft. Every deliverable is made by one crew role, checked by the manager, and every creative or spending decision goes to Muath at a gate. The OpenMontage pipeline rules in `$ad-montage-ad-production` bind every role.

## The crew

| Role skill | Owns stage | Deliverable |
|---|---|---|
| `$ad-montage-montage-script` | research, script | audience and proof notes, hook options, the script |
| `$ad-montage-montage-storyboard` | scene_plan | second-by-second scene plan |
| `$ad-montage-montage-assets` | assets | asset manifest: footage, captures, generated pieces, rights |
| `$ad-montage-montage-sound` | assets, compose | voice, music, final mix |
| `$ad-montage-montage-edit` | edit | cut with edit decisions |
| `$ad-montage-montage-captions` | compose | Arabic captions, typography, end card, final render |
| `$ad-montage-ad-audit` | audit | independent verdict on the render |

The manager itself owns the proposal and the publish gate.

## Before starting

1. Require an approved brief. If none exists, run `$ad-montage-ad-brief` first.
2. Choose the engine. The built-in studio (`$ad-montage-montage-build`) covers words, screens, footage, cards and drawings with no extra install: use it unless the brief needs generated footage or a pipeline it lacks. With the studio, `timeline.json` replaces OpenMontage's edit format, its lint replaces the edit checks, and steps about pipelines and directors do not apply.
   Otherwise locate OpenMontage and read its `AGENT_GUIDE.md` as `ad-production` says. Run the preflight and note the runtimes available. If it is not installed, tell Muath and continue with the studio.
3. Pick the project name (ASCII, hyphens) and the pipeline named in the brief.
4. From the OpenMontage folder run `python3 ../../../plugins/content/ad-montage/scripts/crew.py init PROJECT --budget N` with the brief's budget ceiling (default 10). All crew files live in `projects/PROJECT/crew/`: `state.json`, `task-cards/`, `handoffs/`.

## The loop for every stage

1. `crew.py start PROJECT STAGE`. It refuses when the previous stage is not done or a gate is not approved.
2. Write the task card for each owner from `references/task-card.md`: goal, inputs with file paths, the pipeline and the stage director to read, the exit criteria from the role skill, what not to do, budget left. Save it to `projects/PROJECT/crew/task-cards/STAGE-ROLE.md`.
3. Spawn one sub-agent per owner with the Agent tool (`../../../plugins/content/ad-montage/agents/montage-crew-worker.md`). Run independent owners in parallel in the same turn (for example assets and sound). The prompt is:
   "Load the skill `ad-montage:ROLE` with the Skill tool and follow it. Your task card is at PATH. Write your handoff to `projects/PROJECT/crew/handoffs/STAGE-ROLE.md` using the template in the task card. Return a summary under 150 words."
4. When a sub-agent returns, register it: `crew.py handoff PROJECT STAGE ROLE`. It checks the handoff file exists and has the Result, Exit criteria and Open issues headings.
5. Read the handoff and the files it points to. Check every exit criterion yourself with a command or by opening the file; do not take the summary on trust.
6. If every criterion is met: `crew.py accept PROJECT STAGE`. If not: `crew.py reject PROJECT STAGE --reason "..."` with the exact criterion that failed and what would fix it, then spawn the same role again with the reason added to its task card. Two revisions per stage are allowed. The third rejection escalates: present Muath the problem and two or three options.
7. Gate stages stop at `awaiting-approval`. Present the gate to Muath and wait. Only after his yes in chat run `crew.py approve PROJECT STAGE --note "what he said"`.

## Gates

Gate stages are proposal, script, scene_plan, assets and publish. The message to Muath is in Arabic, under eight lines: what was made, the one decision needed, your recommendation, cost so far. Batch every open question into one message. Never approve a gate yourself, and never carry one approval over to the next gate.

- **proposal** (written by the manager from `ad-production` step 4): recommended pipeline and runtime with one alternative, tool path, music plan, cost estimate, stage plan.
- **assets**: anything generated or paid for is shown before it is used.
- **publish**: after the audit passes, show the final files and the score table.

## Money

Every paid action is recorded with `crew.py spend PROJECT AMOUNT --note "..."`. The script blocks any single action above 0.50 without `--approved` and anything that would pass the budget. Add `--approved` only after Muath approved that exact spend in chat.

## Audit and routing

After compose is done, run `crew.py start PROJECT audit` and spawn a fresh sub-agent with `$ad-montage-ad-audit`. Give it only the render path, the brief and the placement spec. Never give it the handoffs or any producer's report. On a score of 1 anywhere, reopen the owner stage with `crew.py reopen PROJECT STAGE --reason "..."` and send the exact cause:

| Audit finding | Reopen | Owner |
|---|---|---|
| Wrong spec, black or frozen frames, broken cut | edit | montage-edit |
| Slow or missing hook, static shots, pacing | edit, or scene_plan if the plan caused it | montage-edit or montage-storyboard |
| Captions wrong, clipped, outside safe zone, broken Arabic | compose | montage-captions |
| Loudness, clipping, voice under music | compose | montage-sound |
| A claim that is not true of the product | script | montage-script |
| Wrong logo, colors, font or a stray watermark | assets | montage-assets |

Reopening sets every later stage back to pending, so the chain reruns in order.

## After the audit

- One master, several placements or lengths: run `$ad-montage-ad-cutdowns`, then audit each cutdown the same way.
- Publish gate: present the files and the score table. Publishing itself (upload, posting) is Muath's step.

## Team rooms

Four optional rooms plug into the loop. Each writes under `projects/PROJECT/crew/rooms/` and ends in a `decision.md` that the manager reads like a handoff. A room never replaces a gate or the independent audit.

| When | Room | Result goes to |
|---|---|---|
| start of `script` | `$ad-montage-montage-writers-room` | the `montage-script` task card as an input |
| after the script, or for cutdowns | `$ad-montage-montage-hook-lab` | `montage-storyboard` and `ad-cutdowns` |
| after `edit` is accepted | `$ad-montage-montage-cut-review-room` | reopen `edit`, or the `compose` task cards |
| after the audit passes | `$ad-montage-montage-premiere-panel` | the publish gate message |

Tell Muath which room opens and what it costs in one Arabic line before starting it.

## Reporting to Muath

After each gate and at the end, in Arabic and short: the status table from `crew.py status PROJECT`, what changed, any degraded item, and the next decision. At the end add the final file paths, spec, audit scores and "Not verified:" from the audit.

## If sub-agents are not available

Run the roles yourself one at a time: load each role skill, do its work, write its handoff, then review it as manager. State plainly that the crew is simulated by one agent. The audit is then not independent: say so, and tell Muath to run `ad-audit` in a fresh session before publishing.

## Rules

- The manager never writes the script, cuts the video or mixes the sound. It briefs, checks and decides routing.
- One owner per deliverable. A role never edits another role's file; it reports the problem in its handoff.
- No stage is skipped and no gate is approved on Muath's behalf, even when he is in a hurry.
- No silent substitutions: a change of provider, model or runtime, or a downgrade from motion to stills, goes to Muath as a gate.
- Everything stays in `projects/PROJECT/`. Safe file names only. Never touch his source files.
- Never add a watermark, credit or attribution text he did not ask for.
- Keep the decision log current with `crew.py note PROJECT "..."` for every decision that changes direction.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
