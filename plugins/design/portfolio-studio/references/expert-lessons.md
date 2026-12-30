# Lessons from real reviews (one portfolio, three rounds, 2026-12-29)

These came from blind reviewers (senior designer, staff engineer, Arabic reader, recruiter) on a real portfolio. Use them as a checklist before showing any build.

## Design (scored craft 6/10 on a clean minimal build)
- Repeating the same media-title-link block five times reads as a template. Feature two or three projects; list the rest compactly.
- Diagram boxes with nodes using a third of the space look like placeholders. Fill the frame or make it a list.
- The same number three times on one page (meta line, tiles, outcome) is noise. Show it once where it proves most.
- The most colorful link wins the eye: give accent color to the primary action (the email), not to "copy".
- Grey labels under 4.5:1 disappear in dark mode. Measure, do not guess.
- Minimal is not the same as distinctive. Clients who love color reject "one column, grey, no effects".

## Engineering (read as junior to junior+)
- README numbers drift from the content. Count from the repo and the live page before publishing; the live page wins.
- Name the weakest point of the architecture yourself (for example a Docker socket mount) with its mitigations.
- An eval with written targets but no published results looks like avoidance unless it is listed as a known limit with the next step.
- Privacy claims must match the diagram: "on your laptop with local models; API models send the prompt out".
- Hackathon entries need the person's own part in one line, or they read as "we built".

## Arabic (stop-level issues found)
- A plus sign or Latin label inside an RTL SVG flips ("+ PostgreSQL"); set direction per text run.
- "2026 →" points backwards in RTL; write "2026 – الآن".
- "بـ" at a line end with its English object on the next line; rewrite the phrase.
- Calques to avoid: مقايضات (use ثمنها), قائد فريق من خمسة (use قدت فريقاً من خمسة), حادثة وحدة (use واحدة).
- Headings mixing bare and الـ forms; links should start with a verb (افتح الموقع، شوف الكود).

## Recruiter (7/10 when proof sat below the fold)
- Put two or three proof points in the first screen.
- A résumé link on the first screen is the first thing they look for.
- Keep "engineer" in the title only if the experience line explains training honestly.
