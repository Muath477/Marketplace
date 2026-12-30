---
name: presentation-presentation-review
description: "Step 6: a team reviews the finished deck. Use for: راجع العرض, رأي ثاني, هل العرض واضح؟, deck review, second opinion on the deck."
---

# Presentation review

Stage 6. Input: a deck whose check passed. Output: `review.md` ending in `Verdict: ship`, and `export/contact-sheet.png`. Gate: Muath approves.

People will review this deck, so the review is a panel, not one opinion, and it looks for what is extra as hard as for what is wrong.

## Steps

1. Make the evidence: `python3 ../../../plugins/content/presentation/scripts/deck_export.py png decks/<slug>/deck.html` and `python3 ../../../plugins/content/presentation/scripts/deck_export.py sheet decks/<slug>/deck.html`.
2. Round 1, alone. Start three fresh sub-agents with the Agent tool, each seeing only what is listed:

| Reviewer | Sees | Looks for |
|---|---|---|
| Visual | The slide images, `brief.md`'s goal and audience, `check-report.json` | Story, one idea, legibility, density, rhythm, ending |
| Scope | `brief.md` (with its scope card), `deck.json` text, `sources.md` | Any slide, fact, number, name, image or claim that the brief did not ask for or that has no source; anything missing that the brief required |
| Language | `deck.json` text and `../../../plugins/content/presentation/references/arabic-slides.md` (or the English text) | Register, punctuation, digits, breaks, wording, contradictions between slides |

Each scores with `../../../plugins/content/presentation/references/review-rubric.md` and returns findings as `slide number, problem, concrete change`.

3. Round 2, discuss. Give each reviewer the other two reports and ask: which finding do you dispute, and which of yours do you withdraw? A finding the others dispute with a reason is dropped; one nobody disputes stays.
4. Round 3, decide. You write `review.md`: the surviving findings, the disputed ones and why they were dropped, the scores, and `Verdict: ship` or `Verdict: fix` with the three most important fixes.
5. On `fix`, return to `presentation-content` or `presentation-design` for the slides named, rebuild, check again, and run a new review. After 3 fix rounds, stop and tell Muath what is still open.
6. On `ship`, show him the contact sheet with SendUserFile (display render) and a short Arabic summary of the findings. Wait for his yes, then `deck_flow.py approve decks/<slug> review`.

## Rules

- Reviewers never see the working files, the earlier drafts or each other's reports before round 2.
- The scope reviewer's findings about unrequested content outweigh style findings: remove first, polish after.
- `Verdict: ship` only when the rubric allows it.
- Reviewers report; they do not edit the deck.

## On Codex and Gemini CLI

This skill comes from the `presentation` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/presentation/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/presentation/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
