---
name: research-flow-web-sweep
description: "Searches the web for one angle and reads the pages in full. Use for: ابحث في المواقع, دور في النت, web sweep, search the web for this angle."
---

# Web sweep

Stage 3, web channel. Run once per angle; angles with no dependency run together, one sub-agent each when the session allows. Output: `research/<slug>/notes/<angle>.md` and new rows in `sources.md`.

## Steps

1. Read the angle's row in `plan.md`. Search its queries one at a time, each meaningfully different. Start broad (one or two words), then narrow. Use the real current date when a year matters.
2. From each result list, choose pages by tier (see `research-flow/references/source-tiers.md`): official and primary first. Skip pages that are only aggregators or SEO lists unless the angle is about them.
3. Fetch the chosen pages in full. A search snippet is a lead, never a source. When a page cannot be fetched, say so in the notes and look for another route; do not work around a refused site with a mirror or a cache.
4. After each page write to the notes: what the page says in your own words, the exact figure or name it gives, and the ledger row. Quote at most a short phrase, and only when the exact wording matters.
5. Run one query for the opposite view and record what it finds, even when it weakens the first picture.
6. Stop by the angle's stopping rule. List what is still unanswered at the bottom of the notes.

## Rules

- Notes go to disk after each page, not at the end.
- One search per question; do not merge several items into one query.
- Public pages only. Nothing behind a login, nothing that needs credentials.
- Record the date read on every row; a figure without a date is not used.
- Add nothing the angle did not ask for.

## On Codex and Gemini CLI

This skill comes from the `research-flow` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/learning/research-flow/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/learning/research-flow/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
