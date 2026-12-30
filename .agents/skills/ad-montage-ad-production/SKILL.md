---
name: ad-montage-ad-production
description: "Produces the finished ad end to end with OpenMontage. Use for: سو الإعلان, ابدأ المونتاج, طلع لي الفيديو الإعلاني, produce the ad, render the promo."
---

# Ad Production with OpenMontage

Use this only when OpenMontage is installed and the job needs it. For everything else `$ad-montage-montage-studio` renders with the built-in engine, and the rule below about ad-hoc scripts does not apply to it.

OpenMontage is an agentic video production system: the agent is the orchestrator, Python tools do the work, and the intelligence lives in its pipeline manifests and director skills. This skill adds the ad-specific layer on top. It never replaces OpenMontage's own rules.

For a full ad, `$ad-montage-montage-manager` runs a crew of role skills and every role follows the rules below. Use this skill directly when he wants to go stage by stage with you.

## Before starting

1. **Require an approved brief.** If none exists, run `ad-brief` first.
2. **Locate OpenMontage.** Follow `references/openmontage-setup.md`. Stop and tell the user if it is not installed; offer the install steps instead of improvising a pipeline.
3. **Read OpenMontage's own guide.** Read `AGENT_GUIDE.md` in the OpenMontage folder and follow it. Where this skill and `AGENT_GUIDE.md` disagree, `AGENT_GUIDE.md` wins.

## Workflow

1. **Preflight.** Run the provider menu summary from `references/openmontage-setup.md`. Report in plain language: which composition runtimes exist (FFmpeg, Remotion, HyperFrames), voice, music, image and video generation coverage, and any runtime warnings verbatim. Status is `passed`, `degraded` or `blocked`.
2. **Read the pipeline.** Open `pipeline_defs/<pipeline>.yaml` for the pipeline named in the brief. Before each stage, read `skills/pipelines/<pipeline>/<stage>-director.md`. Before calling any tool, read the Layer 3 skills listed in its `agent_skills`.
3. **Load the ad craft skills** that apply:
   - `skills/creative/short-form.md` for any vertical placement
   - `skills/creative/commercial-product-video.md` for physical products
   - `skills/creative/video-editing.md`, `sound-design.md`, `typography.md` for every ad
   - `skills/meta/taste-direction.md` for hero work
4. **Proposal.** Present: the recommended pipeline and runtime with one alternative, the tool path, the music plan (library, royalty-free, generated, or none), the cost estimate, and the stage plan. Wait for approval before generating anything.
5. **Script and scene plan.** Map the brief's ad shape to scenes second by second. Every scene has a shot intent and a visual change; nothing static longer than 3 seconds in short-form. Put the hook in frame 1 and the CTA as the landing. Get approval.
6. **Assets.** Use the user's real footage first. Generate only what the brief allows. Never generate the logo, packaging text, UI text, prices or testimonials; composite supplied artwork instead. Respect the budget ceiling and OpenMontage's per-action approval threshold.
7. **Edit and compose.** Carry `render_runtime` unchanged from the proposal. Cut on beats when music leads. Apply the Arabic rules in `references/arabic-video.md` whenever the ad has Arabic text or voice.
8. **Render** at the primary placement's spec from `references/platform-specs.md`.
9. **Self-review.** Run `ad-qa` on the render. Present the video only after it passes, with a one-line note of anything degraded.
10. **Hand off** to `ad-cutdowns` when the brief lists more than one placement or length.

## Hard rules

- All production goes through an OpenMontage pipeline. No ad-hoc scripts that call tools directly.
- No silent substitutions: a change of provider, model, runtime or a downgrade from motion to stills is announced and approved first.
- Approval gates (proposal, script, scene plan, assets, publish) are held, not skipped, even when the user is in a hurry. Batch the questions instead.
- Spend nothing above the brief's budget. Default to free and local tools.
- Use safe asset file names: ASCII letters, digits, `-` and `_` only, no spaces or quotes. Rename copies, never the user's originals.
- Keep everything inside `projects/<project-name>/`. Never write into the user's source folders.
- Never add watermarks, credits or attribution text that the user did not ask for.

## Additional resources

- `references/openmontage-setup.md` - locating the install, preflight commands, running from chat vs a local agent
- `references/platform-specs.md` - resolutions, safe zones, durations, loudness per placement
- `references/arabic-video.md` - Arabic captions, fonts, RTL, numerals, voice

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
