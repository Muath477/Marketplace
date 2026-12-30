---
name: ad-montage
description: "Start here for any video or ad: product, service, place or event. Use for: سو لي إعلان, مونتاج, فيديو ترويجي, make an ad, promo video."
---

> Paths that start with `../../../plugins/content/ad-montage` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# Ad Montage

Single entry point of the plugin. Decide which stage the person is at, then load the matching skill with the Skill tool and follow it.

**Talk before tokens.** Any request that ends in a video starts with `../../../plugins/content/ad-montage/skills/montage-mood/SKILL.md`. No research, agent, workflow or render runs before his yes on the mood and the scenario. Only checking, resizing or fixing a finished video skips it.

## Routing

| The person has or wants | Load |
|---|---|
| A finished video of anything, from idea to files ("سو لي مقطع", "فيديو ترويجي", "مونتاج كامل"). **The default** | `../../../plugins/content/ad-montage/skills/montage-studio/SKILL.md` |
| The feeling or the scenario of a video, before any work ("هادي ولا حماسي", "وش السيناريو") | `../../../plugins/content/ad-montage/skills/montage-mood/SKILL.md` |
| One missing shot or picture, or "استخدم كانفا" | `../../../plugins/content/ad-montage/skills/montage-generate/SKILL.md` |
| A creative idea only ("أبغى فكرة تشد") | `../../../plugins/content/ad-montage/skills/montage-creative-methods/SKILL.md` |
| Short samples to choose a style from | `../../../plugins/content/ad-montage/skills/montage-samples/SKILL.md` |
| A reaction to a video ("قديم", "مو تفاعلي", "شيل هذا المشهد") | `../../../plugins/content/ad-montage/skills/montage-feedback/SKILL.md` |
| A campaign of several clips, a launch plan | `../../../plugins/content/ad-montage/skills/montage-campaign/SKILL.md` |
| Voice timing, beats or a mix | `../../../plugins/content/ad-montage/skills/montage-voice/SKILL.md` |
| Screens captured, or a phone filming list | `../../../plugins/content/ad-montage/skills/montage-shots/SKILL.md` |
| A timeline built or rendered | `../../../plugins/content/ad-montage/skills/montage-build/SKILL.md` |
| All sizes and the WhatsApp copy | `../../../plugins/content/ad-montage/skills/montage-versions/SKILL.md` |
| Numbers of published videos | `../../../plugins/content/ad-montage/skills/montage-results/SKILL.md` |
| A raw or untested ad idea ("فكرة إعلان", "اختبر فكرة الإعلان", `/ad-montage:idea`) | `../../../plugins/content/ad-montage/skills/ad-deep-think/SKILL.md` -> `../../../plugins/content/ad-montage/skills/ad-idea-lab/SKILL.md` -> `../../../plugins/content/ad-montage/skills/ad-market-intel/SKILL.md` -> `../../../plugins/content/ad-montage/skills/ad-stress-test/SKILL.md` |
| Design video ad visuals, motion tempo, grade & captions on brand/idea theme ("على ثيم المنصة", "تصميم على الفكرة", `/ad-montage:theme`) | `../../../plugins/content/ad-montage/skills/ad-theme-direction/SKILL.md` (`montage_theme_extract` + `montage_theme_lock` + `montage_theme_audit`) |
| An ad or teaser for his own project or platform, and no `project_profile.md` yet | `../../../plugins/content/ad-montage/skills/ad-project-scan/SKILL.md`, then `../../../plugins/content/ad-montage/skills/ad-theme-direction/SKILL.md`, then `../../../plugins/content/ad-montage/skills/ad-brief/SKILL.md` |
| "Make me an ad" with no brief yet | `../../../plugins/content/ad-montage/skills/ad-brief/SKILL.md` |
| An approved brief, and a large crew with task cards and a budget, or generated footage | `../../../plugins/content/ad-montage/skills/montage-manager/SKILL.md` |
| An approved brief and he wants it done step by step with him in every stage | `../../../plugins/content/ad-montage/skills/ad-production/SKILL.md` |
| A website, web app or learning platform to promote from its real screens | `../../../plugins/content/ad-montage/skills/ad-project-scan/SKILL.md`, then `../../../plugins/content/ad-montage/skills/platform-promo/SKILL.md`, then `montage-manager` for production |
| A finished master to resize, shorten, test hooks on, or translate | `../../../plugins/content/ad-montage/skills/ad-cutdowns/SKILL.md` |
| A render or cutdown to check before publishing | `../../../plugins/content/ad-montage/skills/ad-audit/SKILL.md` (independent) or `../../../plugins/content/ad-montage/skills/ad-qa/SKILL.md` (the checklist itself) |
| A writers team to debate the hook and script direction | `../../../plugins/content/ad-montage/skills/montage-writers-room/SKILL.md` |
| To test several hooks and pick the winner per platform | `../../../plugins/content/ad-montage/skills/montage-hook-lab/SKILL.md` |
| A team to review the rough cut before captions and mix | `../../../plugins/content/ad-montage/skills/montage-cut-review-room/SKILL.md` |
| An audience panel before publishing | `../../../plugins/content/ad-montage/skills/montage-premiere-panel/SKILL.md` |
| One crew job only: a script, a scene plan, footage, voice, a cut, captions | the matching role skill below |

## Two ways to produce

**Studio** (`montage-studio`) is the default. It renders with the engine in `studio/`, needs only Python and ffmpeg, and works for any product.

**Crew** (`montage-manager`) is for jobs with generated footage, several owners or a spending budget. It uses OpenMontage when installed. If OpenMontage is missing, use the studio and say so.

The plugin serves any product, service, place or event. Never carry one project's name, colours or facts into another.

## The crew

`montage-manager` runs the job. It opens the project, hands every stage to one role as a sub-agent with a task card, checks each handoff against its exit criteria, holds every approval gate with Muath, tracks budget and revisions with `scripts/crew.py`, and sends the render to an independent audit.

| Role skill | Stage | Deliverable |
|---|---|---|
| `../../../plugins/content/ad-montage/skills/montage-script/SKILL.md` | research, script | hook options, proof, script |
| `../../../plugins/content/ad-montage/skills/montage-storyboard/SKILL.md` | scene_plan | second-by-second scene plan |
| `../../../plugins/content/ad-montage/skills/montage-motion/SKILL.md` | scene_plan | mute test, one motion signature, motion sheet per shot |
| `../../../plugins/content/ad-montage/skills/montage-assets/SKILL.md` | assets | asset manifest with rights |
| `../../../plugins/content/ad-montage/skills/montage-sound/SKILL.md` | assets, compose | voice, music, final mix |
| `../../../plugins/content/ad-montage/skills/montage-edit/SKILL.md` | edit | the paced cut |
| `../../../plugins/content/ad-montage/skills/montage-captions/SKILL.md` | compose | captions, end card, final render |
| `../../../plugins/content/ad-montage/skills/ad-audit/SKILL.md` | audit | independent verdict |

## Team workflows

Rooms are optional and cost about three to five times one agent. They follow `references/team-protocol.md`. In a manager-run job they fit at fixed points: `ad-idea-court` before `ad-brief`, `montage-writers-room` at the start of `script`, `montage-hook-lab` after the script or inside `ad-cutdowns`, `montage-cut-review-room` after `edit` and before `compose`, `montage-premiere-panel` after the audit passes and before the publish gate. Gates and the independent audit are never skipped.

## Process

1. Read the request. If it clearly matches one row, load that skill at once without asking.
2. If nothing is given, ask one short question: "وش الشي اللي تبي تسوّق له، وعندك لقطات أو صوت جاهز؟" and route from the answer.
3. Run `ad-idea-lab`, `ad-project-scan`, `ad-brief` and `platform-promo` yourself; they need the person's answers at each turn. Production goes through `montage-studio`, or `montage-manager` for crew jobs.

## Workflow

```text
ad-idea-lab -> ad-market-intel (Google Search) -> ad-stress-test (/50)
project-scan (his project or platform) -> project_profile.md -> ad-brief
ad-brief (approved)
  -> montage-manager
       research -> proposal* -> script* -> scene_plan* -> assets* -> edit -> compose -> audit -> publish*
       (* = approval gate with Muath; every stage has one owner role)
  -> ad-cutdowns -> ad-audit on each cutdown
```

## Rules

- Do not produce or render from this skill; load the specific skill so its gates and checks apply.
- His word choices decide the route: a reaction to finished work goes to `montage-feedback`, never to a quiet fix.
- Reply in the language the person writes in.
- Never publish an ad that has not passed an independent audit and the publish gate.

## Workflows

With the Workflow tool in the session (Claude Code), run these by name. Without it, follow the same steps with the Agent tool and the agents in this plugin, three or four at a time. When a result has a `files` list, write each entry to its path. Inputs for each one are in `../../../plugins/content/ad-montage/workflows/README.md`.

- **Trend Scan** (`../../../plugins/content/ad-montage/workflows/ad-trend-scan.js`): five scouts open recent ads and the ad libraries, checkers reopen every link, one writer counts.
- **Scenario Options** (`../../../plugins/content/ad-montage/workflows/ad-scenario-options.js`): four writers who never see each other, three judges, a ranked list for him.
- **Polish Loop** (`../../../plugins/content/ad-montage/workflows/ad-polish-loop.js`): check, fix, check again with a fresh auditor, up to three rounds.
- **Deep Think & Theme Direction** (`../../../plugins/content/ad-montage/workflows/ad-theme-direction-flow.js`): Deep Thinking (`thinking-dossier.md`) -> Brand/Idea Theme Lock (`theme-lock.json`, `visual-direction.md`, ASS caption hex) -> 3 Metaphor Hooks -> Theme Audit.
- **Ad Idea Validation** (`../../../plugins/content/ad-montage/workflows/ad-idea-validation.js`): Deep Think + 4-angle Google Search KSA/complaint intel -> source verify -> 2 Pre-Mortems + 3 Blind Judges (`/50`).
- **Team Room** (`../../../plugins/content/ad-montage/workflows/team-room.js`): automated blind Round 1, anti-sycophancy Round 2, adaptive Devil's Advocate Round 3, and neutral Judge verdict (`ad-idea-court`, `montage-writers-room`, `montage-hook-lab`, `montage-cut-review-room`, `montage-premiere-panel`).
- **Domain Pipeline** (`../../../plugins/content/ad-montage/workflows/ad-production-flow.js`): Deep Think & Theme Lock -> 3 hook angles -> paced script -> theme-locked storyboard -> parallel assets/sound -> edit & locked ASS captions -> 8-dimension `ad-auditor` QA.
- **Cutdowns Pipeline** (`../../../plugins/content/ad-montage/workflows/ad-cutdowns-flow.js`): 6s/15s/30s cutdowns & A/B hooks.

## Bundled Agents, MCP Tools & Workflows

- **Agents (`agents/`, 9):** `trend-scout`, `scenario-writer`, `ad-creative-director`, `ad-idea-strategist`, `ad-concept-judge`, `ad-script-director`, `hook-strategist`, `montage-crew-worker`, `ad-auditor`.
- **MCP Servers (`.mcp.json`):**
  - `ad-montage-tools` (8 tools): `montage_room_manage`, `montage_safe_zone_check`, `montage_project_scaffold`, `montage_concept_scorecard`, `montage_script_pacing_check`, `montage_theme_extract`, `montage_theme_lock`, `montage_theme_audit`.
  - `montage-studio` (10 tools): the studio engine itself, `studio_status`, `studio_lint`, `studio_still`, `studio_render`, `studio_check`, `studio_beats`, `studio_voice_clock`, `studio_versions`, `studio_capture`, `studio_evidence_age`.
  - `google-search`: `google_search`, `google_ksa_ad_trends`, `google_buyer_complaints` (with `WebSearch` fallback).
- **Workflows (`workflows/`, 8):** `../../../plugins/content/ad-montage/workflows/ad-trend-scan.js`, `../../../plugins/content/ad-montage/workflows/ad-scenario-options.js`, `../../../plugins/content/ad-montage/workflows/ad-polish-loop.js`, `../../../plugins/content/ad-montage/workflows/ad-theme-direction-flow.js`, `../../../plugins/content/ad-montage/workflows/ad-idea-validation.js`, `../../../plugins/content/ad-montage/workflows/team-room.js`, `../../../plugins/content/ad-montage/workflows/ad-production-flow.js`, `../../../plugins/content/ad-montage/workflows/ad-cutdowns-flow.js`.

**When the tools are not in the chat** (the phone app and the web do not load them), any tool above runs from the shell: `node ../../../plugins/content/ad-montage/mcp/call_tool.mjs <tool> '<json>'`. Without a tool name it lists them all.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `ad-audit`: `../../../plugins/content/ad-montage/skills/ad-audit/SKILL.md`
- `ad-brief`: `../../../plugins/content/ad-montage/skills/ad-brief/SKILL.md`
- `ad-cutdowns`: `../../../plugins/content/ad-montage/skills/ad-cutdowns/SKILL.md`
- `ad-deep-think`: `../../../plugins/content/ad-montage/skills/ad-deep-think/SKILL.md`
- `ad-idea-lab`: `../../../plugins/content/ad-montage/skills/ad-idea-lab/SKILL.md`
- `ad-market-intel`: `../../../plugins/content/ad-montage/skills/ad-market-intel/SKILL.md`
- `ad-production`: `../../../plugins/content/ad-montage/skills/ad-production/SKILL.md`
- `ad-project-scan`: `../../../plugins/content/ad-montage/skills/ad-project-scan/SKILL.md`
- `ad-qa`: `../../../plugins/content/ad-montage/skills/ad-qa/SKILL.md`
- `ad-stress-test`: `../../../plugins/content/ad-montage/skills/ad-stress-test/SKILL.md`
- `ad-theme-direction`: `../../../plugins/content/ad-montage/skills/ad-theme-direction/SKILL.md`
- `montage-assets`: `../../../plugins/content/ad-montage/skills/montage-assets/SKILL.md`
- `montage-build`: `../../../plugins/content/ad-montage/skills/montage-build/SKILL.md`
- `montage-campaign`: `../../../plugins/content/ad-montage/skills/montage-campaign/SKILL.md`
- `montage-captions`: `../../../plugins/content/ad-montage/skills/montage-captions/SKILL.md`
- `montage-creative-methods`: `../../../plugins/content/ad-montage/skills/montage-creative-methods/SKILL.md`
- `montage-cut-review-room`: `../../../plugins/content/ad-montage/skills/montage-cut-review-room/SKILL.md`
- `montage-edit`: `../../../plugins/content/ad-montage/skills/montage-edit/SKILL.md`
- `montage-feedback`: `../../../plugins/content/ad-montage/skills/montage-feedback/SKILL.md`
- `montage-generate`: `../../../plugins/content/ad-montage/skills/montage-generate/SKILL.md`
- `montage-hook-lab`: `../../../plugins/content/ad-montage/skills/montage-hook-lab/SKILL.md`
- `montage-manager`: `../../../plugins/content/ad-montage/skills/montage-manager/SKILL.md`
- `montage-mood`: `../../../plugins/content/ad-montage/skills/montage-mood/SKILL.md`
- `montage-motion`: `../../../plugins/content/ad-montage/skills/montage-motion/SKILL.md`
- `montage-premiere-panel`: `../../../plugins/content/ad-montage/skills/montage-premiere-panel/SKILL.md`
- `montage-results`: `../../../plugins/content/ad-montage/skills/montage-results/SKILL.md`
- `montage-samples`: `../../../plugins/content/ad-montage/skills/montage-samples/SKILL.md`
- `montage-script`: `../../../plugins/content/ad-montage/skills/montage-script/SKILL.md`
- `montage-shots`: `../../../plugins/content/ad-montage/skills/montage-shots/SKILL.md`
- `montage-sound`: `../../../plugins/content/ad-montage/skills/montage-sound/SKILL.md`
- `montage-storyboard`: `../../../plugins/content/ad-montage/skills/montage-storyboard/SKILL.md`
- `montage-studio`: `../../../plugins/content/ad-montage/skills/montage-studio/SKILL.md`
- `montage-versions`: `../../../plugins/content/ad-montage/skills/montage-versions/SKILL.md`
- `montage-voice`: `../../../plugins/content/ad-montage/skills/montage-voice/SKILL.md`
- `montage-writers-room`: `../../../plugins/content/ad-montage/skills/montage-writers-room/SKILL.md`
- `platform-promo`: `../../../plugins/content/ad-montage/skills/platform-promo/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
