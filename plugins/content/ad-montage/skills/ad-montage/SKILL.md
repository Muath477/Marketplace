---
name: ad-montage
description: "Start here for any video or ad: product, service, place or event. Use for: سو لي إعلان, مونتاج, فيديو ترويجي, make an ad, promo video."
---

# Ad Montage

Single entry point of the plugin. Decide which stage the person is at, then load the matching skill with the Skill tool and follow it.

**Talk before tokens.** Any request that ends in a video starts with `ad-montage:montage-mood`. No research, agent, workflow or render runs before his yes on the mood and the scenario. Only checking, resizing or fixing a finished video skips it.

## Settings

- Reply language setting: ${user_config.reply_language}. `ar` means reply in Arabic, `en` in English, `both` in Arabic first and then one short English line. The ad's own language still comes from the brief.
- Platform setting: ${user_config.platform}. When he names no platform, cut the ad for this one; `all` means `tiktok`, `reels`, `snapchat` and `shorts`.

## Routing

| The person has or wants | Load |
|---|---|
| A finished video of anything, from idea to files ("سو لي مقطع", "فيديو ترويجي", "مونتاج كامل"). **The default** | `ad-montage:montage-studio` |
| The feeling or the scenario of a video, before any work ("هادي ولا حماسي", "وش السيناريو") | `ad-montage:montage-mood` |
| One missing shot or picture, or "استخدم كانفا" | `ad-montage:montage-generate` |
| A creative idea only ("أبغى فكرة تشد") | `ad-montage:montage-creative-methods` |
| Short samples to choose a style from | `ad-montage:montage-samples` |
| A reaction to a video ("قديم", "مو تفاعلي", "شيل هذا المشهد") | `ad-montage:montage-feedback` |
| A campaign of several clips, a launch plan | `ad-montage:montage-campaign` |
| Voice timing, beats or a mix | `ad-montage:montage-voice` |
| Screens captured, or a phone filming list | `ad-montage:montage-shots` |
| A timeline built or rendered | `ad-montage:montage-build` |
| All sizes and the WhatsApp copy | `ad-montage:montage-versions` |
| Numbers of published videos | `ad-montage:montage-results` |
| A raw or untested ad idea ("فكرة إعلان", "اختبر فكرة الإعلان", `/ad-montage:idea`) | `ad-montage:ad-deep-think` -> `ad-montage:ad-idea-lab` -> `ad-montage:ad-market-intel` -> `ad-montage:ad-stress-test` |
| Design video ad visuals, motion tempo, grade & captions on brand/idea theme ("على ثيم المنصة", "تصميم على الفكرة", `/ad-montage:theme`) | `ad-montage:ad-theme-direction` (`montage_theme_extract` + `montage_theme_lock` + `montage_theme_audit`) |
| An ad or teaser for his own project or platform, and no `project_profile.md` yet | `ad-montage:ad-project-scan`, then `ad-montage:ad-theme-direction`, then `ad-montage:ad-brief` |
| "Make me an ad" with no brief yet | `ad-montage:ad-brief` |
| An approved brief, and a large crew with task cards and a budget, or generated footage | `ad-montage:montage-manager` |
| An approved brief and he wants it done step by step with him in every stage | `ad-montage:ad-production` |
| A website, web app or learning platform to promote from its real screens | `ad-montage:ad-project-scan`, then `ad-montage:platform-promo`, then `montage-manager` for production |
| A finished master to resize, shorten, test hooks on, or translate | `ad-montage:ad-cutdowns` |
| A render or cutdown to check before publishing | `ad-montage:ad-audit` (independent) or `ad-montage:ad-qa` (the checklist itself) |
| A writers team to debate the hook and script direction | `ad-montage:montage-writers-room` |
| To test several hooks and pick the winner per platform | `ad-montage:montage-hook-lab` |
| A whole campaign sprint: a hooks tournament, then a checked script and storyboard per platform before production | `ad-montage:ad-montage-campaign-sprint` |
| A team to review the rough cut before captions and mix | `ad-montage:montage-cut-review-room` |
| An audience panel before publishing | `ad-montage:montage-premiere-panel` |
| One crew job only: a script, a scene plan, footage, voice, a cut, captions | the matching role skill below |

## Two ways to produce

**Studio** (`montage-studio`) is the default. It renders with the engine in `studio/`, needs only Python and ffmpeg, and works for any product.

**Crew** (`montage-manager`) is for jobs with generated footage, several owners or a spending budget. It uses OpenMontage when installed. If OpenMontage is missing, use the studio and say so.

The plugin serves any product, service, place or event. Never carry one project's name, colours or facts into another.

## The crew

`montage-manager` runs the job. It opens the project, hands every stage to one role as a sub-agent with a task card, checks each handoff against its exit criteria, holds every approval gate with Muath, tracks budget and revisions with `scripts/crew.py`, and sends the render to an independent audit.

| Role skill | Stage | Deliverable |
|---|---|---|
| `ad-montage:montage-script` | research, script | hook options, proof, script |
| `ad-montage:montage-storyboard` | scene_plan | second-by-second scene plan |
| `ad-montage:montage-assets` | assets | asset manifest with rights |
| `ad-montage:montage-sound` | assets, compose | voice, music, final mix |
| `ad-montage:montage-edit` | edit | the paced cut |
| `ad-montage:montage-captions` | compose | captions, end card, final render |
| `ad-montage:ad-audit` | audit | independent verdict |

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
- Reply in the reply language setting; when it is `ar` and he writes in English, still answer in Arabic unless he asks otherwise.
- Never publish an ad that has not passed an independent audit and the publish gate.

## Workflows

With the Workflow tool in the session (Claude Code), run these by name. Without it, follow the same steps with the Agent tool and the agents in this plugin, three or four at a time. When a result has a `files` list, write each entry to its path. Inputs for each one are in `${CLAUDE_PLUGIN_ROOT}/workflows/README.md`.

- **Trend Scan** (`ad-montage:ad-trend-scan`): four scouts open recent ads, checkers reopen every link, one writer counts.
- **Scenario Options** (`ad-montage:ad-scenario-options`): four writers who never see each other, three judges, a ranked list for him.
- **Polish Loop** (`ad-montage:ad-polish-loop`): check, fix, check again with a fresh auditor, up to three rounds.
- **Deep Think & Theme Direction** (`ad-montage:ad-theme-direction-flow`): Deep Thinking (`thinking-dossier.md`) -> Brand/Idea Theme Lock (`theme-lock.json`, `visual-direction.md`, ASS caption hex) -> 3 Metaphor Hooks -> Theme Audit.
- **Ad Idea Validation** (`ad-montage:ad-idea-validation`): Deep Think + 4-angle Google Search KSA/complaint intel -> source verify -> 2 Pre-Mortems + 3 Blind Judges (`/50`).
- **Team Room** (`ad-montage:team-room`): automated blind Round 1, anti-sycophancy Round 2, adaptive Devil's Advocate Round 3, and neutral Judge verdict (`ad-idea-court`, `montage-writers-room`, `montage-hook-lab`, `montage-cut-review-room`, `montage-premiere-panel`).
- **Domain Pipeline** (`ad-montage:ad-production-flow`): Deep Think & Theme Lock -> 3 hook angles -> paced script -> theme-locked storyboard -> parallel assets/sound -> edit & locked ASS captions -> 8-dimension `ad-auditor` QA.
- **Cutdowns Pipeline** (`ad-montage:ad-cutdowns-flow`): 6s/15s/30s cutdowns & A/B hooks.
- **Campaign Sprint** (`ad-montage:ad-montage-campaign-sprint`, skill `ad-montage:ad-montage-campaign-sprint`): four blind hook writers, three viewer judges, bait dropped, then it stops for his pick; the second run writes a script and storyboard per platform in a pipeline, three auditors try to break each cut with `montage_script_pacing_check`, `montage_safe_zone_check` and `montage_caption_check`, two of three refuters must confirm a problem, and a fix loop runs at most three rounds.

## Bundled Agents, MCP Tools & Workflows

- **Agents (`agents/`, 9):** `trend-scout`, `scenario-writer`, `ad-creative-director`, `ad-idea-strategist`, `ad-concept-judge`, `ad-script-director`, `hook-strategist`, `montage-crew-worker`, `ad-auditor`.
- **MCP Servers (`.mcp.json`):**
  - `ad-montage-tools` (9 tools, named `mcp__plugin_ad-montage_ad-montage-tools__<tool>`): `montage_room_manage`, `montage_safe_zone_check`, `montage_project_scaffold`, `montage_concept_scorecard`, `montage_script_pacing_check`, `montage_caption_check` (two lines, about 28 characters a line, no overlaps, one numeral style), `montage_theme_extract`, `montage_theme_lock`, `montage_theme_audit`.
  - `montage-studio` (10 tools): the studio engine itself, `studio_status`, `studio_lint`, `studio_still`, `studio_render`, `studio_check`, `studio_beats`, `studio_voice_clock`, `studio_versions`, `studio_capture`, `studio_evidence_age`.
  - `google-search`: `google_search`, `google_ksa_ad_trends`, `google_buyer_complaints` (with `WebSearch` fallback).
- **Workflows (`workflows/`, 9):** `ad-montage:ad-trend-scan`, `ad-montage:ad-scenario-options`, `ad-montage:ad-polish-loop`, `ad-montage:ad-theme-direction-flow`, `ad-montage:ad-idea-validation`, `ad-montage:team-room`, `ad-montage:ad-production-flow`, `ad-montage:ad-cutdowns-flow`, `ad-montage:ad-montage-campaign-sprint`.

**When the tools are not in the chat** (the phone app and the web do not load them), any tool above runs from the shell: `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`. Without a tool name it lists them all.
