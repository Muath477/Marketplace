---
name: ad-montage-campaign-sprint
description: "Runs a campaign sprint for a video ad: a blind hooks tournament judged by viewers, then a script and storyboard for each platform cut, a claims and captions audit by refuters, and fixes. Use for: سبرنت حملة إعلانية, هوكات وسكربت لكل منصة, أبغى هوك يشد وسكربت لتيك توك وسناب, campaign sprint, hooks tournament and scripts per platform."
---

# Ad montage campaign sprint

From an approved brief and an agreed mood to one tested opening and a checked script and storyboard for every platform. It stops before any render: the script and the scene plan are his gates.

## Before it runs

- `mood.md` exists and he said yes to it (`ad-montage:montage-mood`). Without it, the workflow refuses to start.
- `brief.md` is approved and holds the proof list. Claims outside it never reach a script.
- Platforms: the ones he names, or the platform setting of the plugin (`all` means `tiktok`, `reels`, `snapchat` and `shorts`).

## Two runs, one gate

1. **Hooks run.** Run the workflow `ad-montage:ad-montage-campaign-sprint` with `{ "brief_path": "...", "mood_path": "...", "platforms": [...], "target_seconds": 15 }`. Four `hook-strategist` writers draft two openings each from four angles without seeing each other. Three viewers (Snapchat with the sound off, Reels with the sound on, a media buyer) rank them blind, and any opening that two of them call bait is dropped. It returns `verdict: "needs_choice"`. Show the top openings in his reply language and wait for his pick.
2. **Cuts run.** Run it again with the same arguments plus `"chosen_hook": <the opening he picked>`. A pipeline gives each platform its own `ad-script-director` run, writing `cuts/<platform>/script.md` and `storyboard.md` checked with `montage_script_pacing_check`, `montage_safe_zone_check` and `montage_caption_check`. Three auditors then try to break each cut (claims against the brief, captions and safe zones, pacing and bait). Three `ad-concept-judge` refuters keep only the problems at least two of them can quote or measure. A fix loop repairs and re-audits up to three rounds and stops early on a pass or when a round fixes nothing.

Show each cut's script and storyboard and the `summary_ar` line, and hold the script and scene-plan gates. Production goes on through `ad-montage:montage-studio` or `ad-montage:montage-manager` only after his yes.

## Without the Workflow tool

On claude.ai or the phone, follow the same phases with the Agent tool, three or four agents at a time, and run the checks from the shell with `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs montage_caption_check '<json>'`. Keep the stop for his hook pick, the two-of-three rule and the three-round limit.

## Rules

- An opening that promises what the ad does not show is dropped, whatever its score.
- Captions: two lines at most, about 28 characters a line, one numeral style.
- Nothing is rendered or published from this skill.
