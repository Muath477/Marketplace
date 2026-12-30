---
name: wazifa-cv-build
description: "Improves a CV and builds it as PDF and Word files that application systems read. Use for: حسن السيرة, سو لي cv, سيرة ATS, improve my CV, ATS CV."
---

# CV build

Format and fields: `../../../plugins/jobs/wazifa/references/cv-format.md`.

## Plan first

No CV is written before its plan. When `wazifa/cv/hr-plan.json` is missing, or the target role or the facts changed after it, run `$wazifa-hr-order`.

## Improve the text

1. Start from `wazifa/cv/cv.json`. If it is missing, run `$wazifa-setup`.
2. Follow the plan: its order goes into `order`, and each part holds what `write` says.
3. Each bullet: a verb, what was built or done, and a result the person can defend in an interview. Where a number would help and none is known, ask. Never estimate one.
4. Cut what does not help the target role. One page for under five years of work.
5. Run `$wazifa-human-voice` on the text, show before and after, and wait for a yes.

## Tailor to a job

Load `$wazifa-cv-per-job`. When the job is a stretch and the wording is a real decision, open `$wazifa-tailor-room`.

Arabic CV: read `../../../plugins/jobs/wazifa/references/arabic-cv.md`. File rules and what an ATS does: `../../../plugins/jobs/wazifa/references/ats-rules.md`.

## Build and check

```
python3 ../../../plugins/jobs/wazifa/scripts/hr_check.py <folder>/hr-plan.json <folder>/cv.json
python3 ../../../plugins/jobs/wazifa/scripts/cv_build.py <folder>/cv.json
python3 ../../../plugins/jobs/wazifa/scripts/cv_check.py <folder>/<name>.pdf <folder>/cv.json --keywords <folder>/keywords.json
```

Links always sit inside their word (GitHub, LinkedIn, the project name), and no address is printed.

Run the check on the PDF and the Word file. Then look at the PDF as an image: nothing cut, no lonely line on a second page. Fix `cv.json` and rebuild; never edit the built files.

When a command fails or something is missing, run `$wazifa-doctor`.

Send both files. PDF for people and email, Word for portals that ask for it. Say plainly that a clean check means the file can be read, and does not promise an interview.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
