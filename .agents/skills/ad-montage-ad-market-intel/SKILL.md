---
name: ad-montage-ad-market-intel
description: "Counts what real ads in this category do now and turns it into decisions. Use for: بحث السوق, وش الشغال الحين, شوف المنافسين, market research for the ad, what works now."
---

# Ad market intel

A style made up from memory looks dated. Count first, design second.

Start from `../../../plugins/content/ad-montage/references/market-2026.md` and refresh anything older than 30 days. Use the `google-search` tools when they answer, otherwise the session's web search.

## Five angles

1. **Local competitors**: who advertises to the same person in Saudi Arabia and the Gulf, on which platform, with which offer (`google_ksa_ad_trends`).
2. **What works now**: recent ads and launch films in the same category, anywhere (`google_search`).
3. **Buyers' own words**: complaints in app stores, map reviews, forums and X (`google_buyer_complaints`). The best openings are hiding here.
4. **Worn out**: openings, pictures and phrases repeated so often that people skip them.
5. **Ad libraries**: what the named competitors pay to run now, from the free libraries in `../../../plugins/content/ad-montage/references/ad-libraries.md`. Many variants of one idea mean they are testing it.

With the Workflow tool, `../../../plugins/content/ad-montage/workflows/ad-trend-scan.js` does this step with five scouts and a checker. Without it, start two to five `../../../plugins/content/ad-montage/agents/trend-scout.md` agents, one platform each.

## Count

Open at least 12 ads from the last 12 months and fill one row each in `market-intel.md`:

| link | date | seconds before the product shows | opening type | real product or staged | light or dark | 3D | a person | voice, music or neither | length | ask at the end |
|---|---|---|---|---|---|---|---|---|---|---|

Put `Read on: YYYY-MM-DD` at the top of the file with today's date. The studio refuses to leave this stage without it, or when it is older than 30 days.

Then write the shares under the table: "9 of 14 show the product in the first 3 seconds". Fewer than 12 is fine when that is all there is. Write the real number and call it an impression, not a trend.

## Turn it into decisions

End with three lists, each item pointing to its count or link:

- **Follow**: what viewers now expect.
- **Break**: what everyone does, so leaving it makes you visible.
- **Open with**: three complaints in buyers' own words.

## Rules

- Every claim has a link you opened, or the words `ما لقيت`.
- Note who published a number. A company selling a tool is not a neutral source.
- Count only what you saw. If a page shows no video, do not fill its row.
- Describe ads. Never copy their script, design or footage.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
