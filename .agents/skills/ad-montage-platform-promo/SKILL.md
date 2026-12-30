---
name: ad-montage-platform-promo
description: "Makes a promo video for a website or app from its real screens. Use for: إعلان لمنصتي, فيديو ترويجي للموقع, promo for my website, app promo."
---

# Platform Promo

With the built-in studio, capture through `$ad-montage-montage-shots` and build through `$ad-montage-montage-build`. The OpenMontage routes below are the alternative.

A platform ad sells by showing the real product working. Every frame of the product comes from the real site or app, never from generated mock screens.

## Process

1. **Brief.** Run `ad-brief` if no approved brief exists. The single message is usually "what the viewer gets", not "what the product has".
2. **Read the product.** Use `project_profile.md` when it exists; otherwise run `$ad-montage-ad-project-scan`. To refresh by hand, fetch the live site and, when available, the repo. Collect: the product's own terms, current real numbers (users, courses, paths, lessons), the brand colors, fonts and logo files. Record the date the numbers were read; stale numbers are wrong numbers.
3. **Check existing footage first.** Look for screen recordings, voiceover files and logo exports the user already made. Probe each with `ffprobe`. Reuse before recapturing.
4. **Plan the shot list** with `references/shot-list.md`. Each shot is one screen, one action, one caption, 2-4 seconds.
5. **Choose the capture mode** (see below) and the OpenMontage route:
   - Real interaction footage edited into a polished demo: `screen-demo` pipeline, real capture mode.
   - Motion-graphics promo built from the site's own screenshots and brand tokens: HyperFrames, using `.agents/skills/website-to-video/` inside an OpenMontage pipeline (`animation` or `hybrid`).
   - Fast montage cut to a music track: add `.agents/skills/music-to-video/` for beat-synced cuts.
   Present the recommended route with one alternative and wait for approval.
6. **Produce** through `ad-production` from the scene-plan stage onward.
7. **QA** with `ad-qa`, then **cutdowns** with `ad-cutdowns` for other placements.

## Capture modes

| Mode | When | How |
|---|---|---|
| Reuse | The user already recorded the screens | Trim and crop the supplied files; never re-encode the originals in place |
| Scripted browser capture | Public pages, repeatable flows | Playwright recording (`.agents/skills/playwright-recording/`) at the target ratio's viewport, e.g. 1080x1920 for vertical or a mobile device profile |
| Screen recorder | Flows behind sign-in or with live state | `screen_recorder` or `cap_recorder` tools, run by the user on their own account |

Capture rules:

- Never type the user's password or any real credential into a capture script. Flows behind sign-in are recorded by the user, or with a demo account the user provides.
- Hide personal data on screen (emails, phone numbers, other users' names) by choosing clean demo data, or blur in the edit.
- Record at 60 fps when possible and higher than the delivery resolution, so zoom crops stay sharp.
- Move the cursor slowly and pause 1 second after each click; fast cursors read as noise.
- Clear notifications, bookmarks bar and unrelated tabs before recording.

## Editing a platform montage

- Open on the most impressive real screen, already moving, with the hook text on top.
- Zoom into the exact element each caption talks about, rest, then move on. Timings are in `../../../plugins/content/ad-montage/references/motion-rules.md`.
- One caption per shot, 3-5 words, using the product's own terms.
- Cut on the music beat; keep the voiceover, if any, ahead of the cut by a few frames.
- Device frames (phone or browser chrome) are optional; keep them consistent across the whole ad.
- End on the logo lockup, the exact CTA, and the URL, held 2-3 seconds.

## Additional resources

- `references/shot-list.md` - shot list template and a worked example for a learning platform

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
