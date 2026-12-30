# The eye before reading

- **17-50 ms**: people judge visual appeal that fast; complexity matters even at 17 ms, and low complexity plus high prototypicality scored best (Tuch et al., IJHCS 2012, Google Research; Lindgaard et al. 2006 for 50 ms).
- **Preattentive features** (Healey, NC State): size, contrast, hue, intensity, orientation, closure, density, motion and flicker are seen in under about 200-250 ms, one look. Motion attracts the eye, so spend it once.
- **Hierarchy** (NN/g, 2021): contrast in value and saturation builds hierarchy, not hue alone; at most three type sizes and three contrast levels for simple pages; at most two large elements.
- **Scanning** (NN/g F-pattern, 2017, reviewed 2026): without cues people scan the top, then less, then down the start edge. In Arabic the pattern mirrors and starts top right. Headings, bold keywords and key points first reduce it.
- **Arabic readers** (AL-Rashed 2010; Hernandez et al. 2017): scan right to left, focus on the top items, and notice bottom-right marks more than LTR-only readers.

## Tests
- **Blur test**: blur the screenshot at 5, 10 and 20 px; groups and the main message must still read (NN/g). `glance_check.py` makes these copies.
- **5-second test** (Gronier, JUS 2016, 146 people): valid for aesthetics and first impressions, not for usability. Ask: what is this and who is it for, what do you remember, rate the impression 1-7.
- **Exposure** (Smashing case study, Dec 2023): attitudes form fast and stay stable; complex pages are identified less often at short exposures.

## Rules for this plugin
1. The first screen has one dominant shape or face, one sentence, and two or three proof marks.
2. The 5-second message from the brief must be the first or second thing the blur test finds.
3. Nothing animated competes with the name and sentence during the first second, except one orchestrated entrance.
