---
name: linkedin-profile
description: "Rewrites the LinkedIn profile to match the CV and target jobs. Use for: حسن اللنكدان, بروفايل لنكدان للوظيفة, بنر لنكدان, fix my LinkedIn for jobs, profile audit."
---

# LinkedIn profile for the job search

1. Score it first with `wazifa:profile-score` when no score from this month exists, reuse the profile it read, and fix in its order. Otherwise get the current profile: the person's own page in the browser, a PDF export, or pasted text. Never judge a section that was not seen.
2. Read `cv.json` and `titles.md`. Titles, dates and numbers must be the same in both places. List every difference first, since a recruiter compares them.
3. Write each section, with the details in this skill's `references/` folder (`profile-headline-formulas.md`, `about-section-templates.md`, `experience-skills-rules.md`, `featured-section-playbook.md`, `banner-photo-specs.md`):
   - **Headline**, up to 220 characters: the target title in the words recruiters search for, then the main skills, then one proof.
   - **About**, 150 to 250 words, first person: what the person builds, two proofs with links, what role they want, how to reach them. The first two lines must stand alone.
   - **Experience and projects:** the CV bullets, with a line of context.
   - **Skills:** real skills that repeat in the target posts, the three most important pinned.
   - **Featured:** the strongest project, the CV or website, and one more proof.
4. Build the banner: `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/profile_art.py wazifa/cv/cv.json` writes `linkedin-banner.png` at 1584 by 396.
5. Run `wazifa:human-voice`, then save `wazifa/profiles/linkedin.md` with each section in its own block, before and after.
6. The person pastes the sections and uploads the banner. Give the order, most important first. LinkedIn bars automated editing tools, so say that when asked why.

Other goals: for clients, Featured shows a case study with results and a way to book; for reach, the best post. For posts and comments continue with `wazifa:linkedin`. For a second opinion open `wazifa:profile-room`.
