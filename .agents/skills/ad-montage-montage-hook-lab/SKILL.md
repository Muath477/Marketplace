---
name: ad-montage-montage-hook-lab
description: "A team tests several first-three-second openings and picks the strongest. Use for: معمل الهوكات, جرب أكثر من هوك, اختبر بداية الإعلان, hook lab, test the hooks."
---

# Montage hook lab 🧪

When the hook is the whole question, test several instead of arguing one. Use this after the script exists or inside `ad-cutdowns` when Muath wants hook-swap variants.

Read `../../../plugins/content/ad-montage/references/team-protocol.md` first.

## Inputs

- the approved script and the hook line it uses
- the brief's audience and placements
- the proof list (so no variant says something untrue)

## Roster

| Member | Stance |
|---|---|
| 🎣 `generator` | Writes the variants. Covers different hook types: question, bold claim, pattern break, relatable moment, visual surprise, direct promise. |
| 📱 `snap-viewer` | Watches fast on a phone with the sound off. Scores by what the first frame says on its own. |
| 💼 `linkedin-viewer` | A professional who scrolls with the sound off and wants a reason within two seconds. |
| 🎵 `reels-viewer` | Scrolls with the sound on and responds to voice and rhythm. |
| 🎯 `media-buyer` (judge) | Outside the room. Picks by the likely reason to stop, not by taste. |

## Question

"Which opening keeps the target viewer for the next three seconds, per placement?"

## Criteria

1. Stops the scroll within the first second.
2. Works with the sound off.
3. Matches what the rest of the ad delivers (no bait).
4. True to the proof list.
5. Can be filmed or captured from the assets in the manifest.

## Steps

1. The generator writes six to eight variants as `hooks.md`, each as: on-screen first frame, first spoken line, on-screen text, which asset it uses.
2. Run the protocol with the three viewers as members and the room folder `projects/PROJECT/crew/rooms/hooks/`. Their round 1 position is a score per variant and the exact second they would leave.
3. The judge's `## Decision` lists the winner and the next two variants by placement. `## Needs Muath` asks which variant he wants as the master.
4. Hand the winner to `montage-script` and `montage-storyboard` as the hook, and the runners-up to `$ad-montage-ad-cutdowns` as hook-swap variants.

## Rules

- A bait variant (the hook promises something the ad does not show) is rejected whatever its score.
- Variants differ in the first three seconds only, so the test measures the hook.
- The lab never changes the approved script. A new hook goes back through the script gate.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
