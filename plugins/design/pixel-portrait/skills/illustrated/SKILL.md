---
name: illustrated
description: "Draws him as an illustrated avatar from his real photo through his Canva account: three variants in one style, a blind likeness judge, then a plain-background cut, new backdrops and the 16 px circle test. Use for: صورة كرتونية, رسم لي صورتي, أفاتار مرسوم, صورة زي حقت قيت هب, ارسمني, illustrated avatar, cartoon avatar, draw me."
---

# Illustrated avatar

Turns his photo into a drawn avatar that still looks like him, then gives it a backdrop that reads at 16 px. Read `${CLAUDE_PLUGIN_ROOT}/references/illustrated-prompts.md` first.

## Before anything

1. **The photo.** Ask for one clear, well lit photo of him, facing the camera or slightly turned, head and shoulders, nothing covering the face. Check it with your own eyes; if it is dark, blurred or cropped at the chin, ask for another.
2. **His yes to upload.** This is the only skill that sends his photo out. Say in one sentence: the photo goes to his own Canva account to be used as a reference, and nowhere else. Wait for a clear yes. No yes, no upload; offer `photo` (pixel art made on his machine) instead.
3. **Canva connected.** The Canva connector must offer `create-upload-url`, `generate-image` and `get-generate-image-job`. If it does not, ask him to connect Canva and stop here.
4. **Three questions**, one at a time, each with a recommended answer (skip any `avatar-brief.md` already answers):
   - the style, from the four in the reference (recommend `soft-cel`);
   - what he wears in it (recommend: the same as in the photo);
   - the look: calm, smiling or serious (recommend: a small smile).
   Write the answers and the must-keep features (face shape, beard, eyebrows, eye colour, head covering, glasses) into `avatar-brief.md`.

## Make it

1. Upload the photo: call `create-upload-url`, then send the raw file bytes in one HTTP POST to the returned URL with the header `Content-Type: application/octet-stream` (no form, no base64). Keep the media ID from the reply. A used or expired URL is never retried: ask for a new one.
2. Ask the `illustration-director` agent for three prompts from `avatar-brief.md`: same style, each with one small change (angle, light or expression).
3. For each prompt, call `generate-image` with `aspectRatio` `SQUARE_1_1` and `imageReferences` set to `[{ "type": "MEDIA", "id": "<mediaId>" }]`. Poll `get-generate-image-job` only when no widget is shown.
4. Save the three results to `illustrated/variant-1.png` to `variant-3.png` next to the photo. If the session cannot download them, give him the three "Open generated image" links and ask him to save the one he likes; continue from his file.
5. Run `make_contact_sheet` on the three, then ask the `likeness-judge` agent to compare them with his photo. It never sees the prompts.
6. Show him the sheet and the judge's pick with its one fix. He picks. If none looks like him, apply the judge's fix to the prompt and make three more, at most twice.

## Finish it

1. `cut_plain_background` on the pick, so the drawing sits on transparency.
2. `backdrop` or `backdrop-lab` for the background, with colours from `palette`.
3. `thumb_check`: must pass at 16 and 20 px on GitHub light and dark.
4. `export` for every platform size.

## Rules

- The photo and every result stay in his own Canva account and his folder. Never upload to anything else.
- Never write an artist, studio, film, game or brand name in a prompt, and never ask for a known character's look.
- Never change his skin tone, features, age or dress beyond what he asked for.
- No text, logo or watermark inside the image.
- Tell him once that each image counts against his Canva AI usage.
