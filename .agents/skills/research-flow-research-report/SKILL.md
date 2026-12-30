---
name: research-flow-research-report
description: "Step 5: writes the cited report, answer first. Use for: اكتب التقرير, لخص البحث, report, write up the research."
---

# Research report

Stage 5. Input: `brief.md`, `notes/`, `sources.md` and `evidence.md`. Output: the report.

## Steps

1. Open with the answer to the brief's question in two to four sentences, then the decision it feeds and a recommendation when the brief asked for one. A recommendation is labeled as a judgment, with the findings it rests on.
2. Write the findings by sub-question, mostly in prose. For each: the finding, its confidence (High, Medium, Low) and the sources it rests on.
3. Add a comparison table only when options are compared on the same attributes.
4. Add a short "Where sources disagree" section from `evidence.md`, and a "Gaps" section listing what could not be found or checked.
5. End with the source list: title, link, tier, date read. Sources that did not shape the answer are left out.
6. Deliver by size: a short report stays in the reply; a longer one the person will keep or share is made as a document with the tools the session offers. Send nothing outside the conversation without his yes.

## Rules

- Every figure, date and name in the report has a ledger row; remove any that does not.
- Facts carry attribution ("according to ..."); conclusions carry hedges ("this suggests ...").
- Quote at most one short phrase per source and only when the wording matters; everything else is paraphrased.
- Dates read appear next to every figure that can change.
- Report in the language of the question. Arabic reports follow the brief's register.
- Add nothing the brief did not ask for; extra ideas go to him as questions.

## On Codex and Gemini CLI

This skill comes from the `research-flow` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/research-flow/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/research-flow/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
