---
name: ad-montage-ad-brief
description: "Writes the one-page brief of a video ad: goal, audience, length, hook, offer. Use for: سو لي إعلان, ابغى إعلان لمنصتي, إعلان بمونتاج, make an ad, ad brief."
---

# Ad Brief

Turn a loose "make me an ad" into a brief that OpenMontage can execute without guessing. The brief is the contract every later stage checks against.

## Process

1. **Read what is already known.** `mood.md` already holds the feeling, the pace, the sound and the scenario: copy them, never ask again. If it is missing, run `$ad-montage-montage-mood` first. If `project_profile.md` exists for this product, it is the main source: take product, proof, CTA, brand kit and assets from it and ask only for what its Gaps list. For his own project with no profile, run `$ad-montage-ad-project-scan` first. Pull facts from the conversation, the product's website or repo, and any files the user attached. Never ask for something already stated.
2. **Ask only for the gaps**, one or two questions at a time, most important first. Offer a recommended answer with each question so the user can just confirm. Ask in the user's language (Saudi Arabic if they write in Arabic).
3. **Inventory the real assets** before promising anything: screen recordings, product photos, logo files, recorded voiceover, music tracks, brand colors and fonts. Probe video and audio files with `ffprobe` (duration, resolution, fps, audio channels) instead of trusting file names.
4. **Pick the ad shape** from `references/ad-structures.md` that fits the goal and length.
5. **Pick the OpenMontage pipeline** with `references/pipeline-map.md`. When two fit, name both and recommend one.
6. **Write the brief** in the template below and save it as `ad_brief.md` next to the project (inside `projects/<project-name>/` when working in the OpenMontage folder).
7. **Get an explicit yes** on the brief before handing off to `ad-production` or `platform-promo`.

## Required fields

| Field | What to settle |
|---|---|
| Product | What it is, in one sentence the viewer would understand |
| Goal | Awareness, sign-ups, downloads, sales, event attendance. One goal per ad |
| Audience | Who, where, which language and dialect |
| Single message | The one thing the viewer must remember |
| Hook | What happens in the first 1 to 2 seconds, visually and as on-screen text |
| Proof | The fact, number, demo moment or result that makes the message believable |
| CTA | Exact words and destination (URL, handle, app store) |
| Placements | TikTok, Reels, Shorts, Snapchat, X, YouTube, LinkedIn, website. Decides aspect ratios |
| Length | 6, 15, 30 or 60 seconds. Shorter unless the story needs more |
| Assets | What exists now, what is missing, what must not be invented |
| Voice | Recorded voiceover, TTS, or music-only with captions |
| Music | From the user's library, royalty-free search, generated, or none |
| Brand kit | Logo files, colors (hex), fonts, words to always or never use |
| Budget | Ceiling in USD for paid generation. Default: free tools only |
| Must not | Claims, competitors, faces, prices or features that must not appear |

## Rules

- One goal and one message per ad. If the user wants three messages, propose three ads.
- Show the brand or product inside the first 2 seconds, inside the action, not as a slow logo intro.
- Never invent features, numbers, testimonials or reviews. Proof comes from the product itself or from the user.
- Mark each field as `stated` or `assumed` so assumptions are visible.
- For Arabic ads, record the dialect, the numeral style (١٢٣ or 123) and the caption font in the brief.

## Brief template

```markdown
# Ad brief: <product> - <placement> - <length>s

- Goal: ...
- Audience: ...
- Message: ...
- Hook (0-2s): ...
- Proof: ...
- CTA: "..." -> <destination>
- Shape: <from ad-structures.md>
- Pipeline: <openmontage pipeline> (alternative: ...)
- Placements and ratios: ...
- Voice: ...
- Music: ...
- Brand kit: ...
- Assets ready: ...
- Assets missing: ...
- Budget: ...
- Must not: ...
- Assumed fields: ...
```

## Additional resources

- `references/ad-structures.md` - ad shapes with second-by-second beats
- `references/pipeline-map.md` - which OpenMontage pipeline fits which ad
- `references/placement-specs.md` - current ratios, lengths and safe zones per platform, with the date they were read

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
