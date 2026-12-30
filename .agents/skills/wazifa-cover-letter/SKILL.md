---
name: wazifa-cover-letter
description: "Writes a short cover letter or application email for one job. Use for: اكتب كفر ليتر, رسالة تقديم, ايميل للتوظيف, cover letter, application email."
---

# Cover letter

Input: `wazifa/jobs/<company-role>/job.md` and its `cv.json`. Output: `cover-letter.md` in the same folder.

1. Use the language of the post.
2. Write 150 to 220 words: the role and the one reason it fits; two proofs that match the must-haves, each with its result; one sourced fact about the company; the next step proposed.
3. Cut every line that would fit any other letter.
4. Check it with `$wazifa-human-voice`, then show it.
5. With Gmail connected, offer a draft with the CV attached. Send only after a yes for that text and address.

Every claim traces to `cv.json`. Salary, notice and start date appear only when the person gave them and the post asks.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
