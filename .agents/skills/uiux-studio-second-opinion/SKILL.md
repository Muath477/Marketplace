---
name: uiux-studio-second-opinion
description: "Sends a built page to the partner design plugins that are installed, then keeps only the findings the ui-ux verifier cannot prove wrong. Use for: رأي ثاني, خل البلقنات الثانية تقيّم, second opinion, cross-check the design."
---

# Second opinion

The ui-ux checkers know the project's rules. Partner plugins bring other eyes. This skill joins them without letting them break the theme.

## Steps

1. Run `pick-tools` or `claude plugin list --json` to see which partners are installed. Use only those; never install one from here.
2. Pick up to three reviewers from `../../../plugins/design/uiux-studio/references/partners.md` that fit the page:
   - any page: `impeccable` audit, `design` critique
   - a page that looks generated: `hallmark` audit or `unslop`
   - before launch: `web-quality-skills`
   - accessibility pass: `accessibility-agents`
3. Run them in parallel with the `second-opinion` workflow, or one `partner-reviewer` agent each. Each returns findings as P0, P1 or P2 with where, detail and the change.
4. Send all findings to `../../../plugins/design/ui-ux/agents/finding-verifier.md`. Drop what it proves wrong, and drop any change that breaks `DESIGN-LOCK.md`.
5. Report one list: the finding, which reviewers raised it, and the fix. Worst first, and within a level, the ones raised by two reviewers first.

## Rules

- Reviewers read and report. None of them edits files.
- The ui-ux `verdict.py` still decides ship or fix.
- Say which partner raised each kept finding.

## On Codex and Gemini CLI

This skill comes from the `uiux-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/uiux-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/uiux-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
