---
name: iq-research
description: "Searches the web in depth on one topic and writes verified notes with a source list. Use for: ابحث لي عن, بحث شامل, دور لي معلومات, اجمع مصادر, research this topic, find sources."
---

# research

Collect what is true about the topic from pages opened in this session, not from memory. Memory is the hypothesis; the page is the evidence.

## Steps

1. Settle the slug and create `iq-notes/<slug>/`.
2. Write down, in one line each, the five to eight questions a person must be able to answer to say they understand this topic. These questions become the sections later. If the topic is wide, ask him once which part he means, with two to four options.
3. Search in English, with the current year where the answer can go stale. Run several searches with different angles rather than one broad one: what it is, how it works, how it is used today, what it replaced, what breaks, who disagrees.
4. Open the pages. A search snippet is not a source. Prefer the original: the project's own docs, the standard, the paper, the vendor's page, the law's text. Avoid content farms and listicles.
5. For every claim worth citing, write in `notes.md`: the claim in Arabic, the number or quote in its own words, the URL, and the date you opened it.
6. Write `sources.json` as a list of `{ "n": 1, "title": "", "url": "", "read": "YYYY-MM-DD", "what": "what this source supports" }`.
7. Re-open every URL once at the end. A link that does not load does not go on the page.

## Rules

- Never invent a link, a number, a date, a version or a quote. When the research did not find it, the page says it was not found.
- Facts that change — versions, prices, exam dates, who holds a role — come from a page opened today. When memory and the page disagree, the page wins and he is told in one line.
- Paraphrase. Quote only a short phrase, under fifteen words, with its source.
- When sources disagree, record both and say so on the page. Do not pick silently.
- Security topics: concepts and defences, and practice only in legal environments.
- Health, law and money: the facts, the questions to ask a professional, and the primary source. One plain line that this is not professional advice.

## Done means

`notes.md` answers every question from step 2, every claim carries a source, and `sources.json` passes a final re-open.

## On Codex and Gemini CLI

This skill comes from the `iq` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/iq/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/iq/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
