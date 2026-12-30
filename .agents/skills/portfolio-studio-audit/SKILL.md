---
name: portfolio-studio-audit
description: "Checks a portfolio like a launch reviewer and like a recruiter: the 100-point audit, invented numbers, phone and desktop screenshots in both languages, and a 30-second stranger test. Use for: افحص البورتفوليو, راجع موقعي, audit portfolio."
---

# Audit

1. `audit_portfolio` on `index.html`: score out of 100 and the fix list.
2. `check_facts` with the site data and his facts file: every number must come from him.
3. `browser-auditor`: screenshots at 1440×900 and 390×844, Arabic and English, light and dark; no horizontal scroll, no console errors, toggles work, the avatar moves and stops under reduced motion.
4. `recruiter-reader`: looks at the first screen for 30 seconds and says who this is, what they build and how to contact them. A wrong answer is the top fix.
5. Reply in Arabic: ship or fix on line one, then at most five ranked fixes with the file to change.

Also run `check_cliches` on the site folder and `glance_check` on the first-screen screenshots; two or more clichés or a 5-second message the blur test cannot find means the build goes back to `design`.

## On Codex and Gemini CLI

This skill comes from the `portfolio-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/portfolio-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/portfolio-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
