---
name: ad-montage-montage-assets
description: "Crew step: collects footage and screen captures and lists what is missing. Use for: جهز مواد الإعلان, لقطات الإعلان, تصوير الشاشة للإعلان, asset manifest, ingest the footage."
---

# montage-assets

Crew role: asset wrangler. Input is the approved scene plan. Output is the files in `projects/PROJECT/assets/` and a manifest in your handoff.

## Steps

1. Read the scene plan and list every shot with its source.
2. Ingest the user's real files first. Copy them into `projects/PROJECT/assets/` with safe names (ASCII letters, digits, `-` and `_`; no spaces or quotes). Never rename or edit the originals.
3. Probe every video with `ffprobe` (resolution, fps, duration, codec). Flag any clip below the placement's resolution or with a different frame rate.
4. Screen captures: follow `$ad-montage-platform-promo` and its shot list for the capture method. Capture at the placement's viewport, clean data, no personal information visible, no notifications.
5. Generation follows `$ad-montage-montage-generate`, and only where the brief allows and the scene plan marked it. Before each paid call, ask the manager for the cost; record it with the manager's `crew.py spend`. Never generate logos, packaging text, UI text, prices, testimonials or a real person's likeness. Composite the supplied artwork instead.
   Material Muath made himself in Google Flow (Nano Banana images, Veo clips) is ingested like his own footage: record Flow as the origin and keep his note on its terms of use.
6. Music and stock: record the source, license and the page you got it from. Free and local first.
7. Write the manifest: file, shot number, origin (supplied, captured, generated, stock), license or rights note, spec, safe name.

## Exit criteria

- Every shot in the scene plan has an asset, or a listed gap with a proposed fix.
- Every file probes cleanly and matches or exceeds the placement spec.
- Every generated or stock piece has its source and license written down.
- No generated logo, UI text, price or testimonial.
- Spend recorded and under the budget.
- Names are safe; originals untouched.

## Rules

- A change of provider, model or runtime is a gate: report it, do not switch silently.
- Do not capture or use another person's private data or content you have no right to.
- Do not leave credentials, tokens or private URLs visible in any capture.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
