---
name: ad-montage-montage-shots
description: "Gathers real footage, website captures and a phone shot list. Use for: صور الشاشات, جهز اللقطات, وش أصور بجوالي, capture the website, shot list."
---

# Shots

Set `STUDIO=../../../plugins/content/ad-montage/studio`. Everything lands in `projects/<slug>/shots/`.

## Order

1. **What he already has.** Copy it in, probe every video with `ffprobe`, note size, length and light.
2. **The real product on screen**, for anything with a public page:
   `python $STUDIO/capture_screens.py home=https://example.com/ar pricing=https://example.com/ar/pricing --out shots`
   Phone width is the default and reads best in vertical video. Add `--width 1280 --height 800` for a desktop layout and `--scale 3` when the camera goes close. Each picture gets a `.json` with the box of every button, title and card: use those numbers for `camera`, `cursor` and `lift`, never a guess.
3. **What he films himself.** Give him a list he can shoot with a phone in one go:

| Field | Example |
|---|---|
| shot | hand opens the box, close |
| length | 4 s, hold still 1 s before and after |
| frame | upright, the product in the middle third |
| light | beside a window, lamp off |
| why | proof for sentence 3 |

Ask for each shot twice, once wide and once close.

4. **Generated pictures** only if he asks, never of the product itself, its logo, a price or a real person.

## Pages behind sign-in

Do not sign in and do not ask for a password. He sends screenshots or a recording, or the screen is redrawn from its real text and he is told it is redrawn. If the shell cannot reach the site, use an available browser tool or ask him for captures.

## Before moving on

Open every file and look at it. Reject blur, notifications, private data, an old version of the product, and a cookie banner across the page.
- A shot nobody can film or capture goes to `$ad-montage-montage-generate`, after his yes.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
