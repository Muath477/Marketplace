---
name: ad-montage-montage-results
description: "Reads the numbers of a published video and says what to change first. Use for: نتائج المقطع, ليش ما نجح الفيديو, حلل المشاهدات, video results, hook rate."
---

# Results

1. `python3 ../../../plugins/content/ad-montage/studio/read_results.py results.csv --new` writes an empty file. He fills one row per video from the platform's own page: impressions, 3-second views, 15-second views, clicks, and the idea's name.
2. `python3 ../../../plugins/content/ad-montage/studio/read_results.py results.csv`

| Weak number | Likely cause | Work on |
|---|---|---|
| 3-second views | the opening | `$ad-montage-montage-hook-lab`, new first scene, same body |
| 15-second views | the middle | fewer scenes, the product earlier |
| clicks | the ask or the offer | end card, `marketing-map.md` section 3 |
| all fine, few results | the page after the click | not a video problem, say so |

3. Compare by idea, not by video. Two ideas with five videos each teach more than ten unrelated ones.
4. Write the lesson as one line in `lessons.md` with the number behind it. Read that file at the start of the next project.

## Rules

- Under 1000 impressions, draw no conclusion.
- The starting comparison comes from US Meta ads. Once he has five videos, his own middle value takes over.
- A normal post and a paid one are not comparable.
- Never guess a number he has not given.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
