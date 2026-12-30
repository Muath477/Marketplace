# Where an avatar really lives (opened 2026-12-29)

| Platform | Upload | Shown as | Smallest shown | Source |
|---|---|---|---|---|
| GitHub | about 500×500 recommended, under 1 MB, PNG, JPG or GIF | circle for people (square means a bot, team or org) | 16 px, default 20 px; scale 16, 20, 24, 28, 32, 40, 48, 64 | docs.github.com profile reference; Primer avatar docs |
| LinkedIn | 400×400, 8 MB, PNG or JPG | circle | small in comments and messages | Figma LinkedIn size guide (LinkedIn's own page blocked fetching) |
| X | 400×400, 2 MB | circle | small in replies | help.x.com |
| Slack | 512 to 1024 square | square crop box, rounded | small in threads | slack.com help; Slack API users.setPhoto |
| Discord | about 200×200 minimum, under 10 MB (2021); CDN serves 16 to 4096 | circle | 16 px in lists | discord.com blog 2021; Discord developer docs |
| WhatsApp | square, 640 recommended, 5 MB; transparent PNG shows on black | circle | small in chat lists | ayrshare media guidelines (third party) |

## What keeps a face readable small
- **Fill the frame**: LinkedIn advises the face fills about 60% of the space, crop from the shoulders to just above the head, and a simple background keeps you the focal point.
- **Simplicity** (Apple HIG app icons, Oct 2026): details vanish at small sizes; use few shapes, a simple background (solid or gradient), illustrations over photos, no thin lines, keep the main content centered because edges get masked, no text.
- **Source photo distance** (Noyes and Jenkins, Cognition 2017): a close selfie (0.32 m) changes face shape enough that strangers' matching fell from 97% to 69%; use a photo taken from a normal distance.

## Rules `thumb_check.py` applies
1. Test as a circle at 16, 20, 32, 48 and 96 px on GitHub light (#ffffff) and dark (#0d1117) and LinkedIn.
2. Face-to-background lightness gap at least 0.08.
3. Calm top corners: the circle crop cuts them, so any pattern there turns into noise.
4. Never put text in the image.
