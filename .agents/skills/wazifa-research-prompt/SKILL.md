---
name: wazifa-research-prompt
description: "Step 2: turns the idea card into a market research prompt. Use for: سو لي برومبت البحث, برومبت مقارنة السوق, حوّل البطاقة لبرومبت, research prompt, prompt for market research."
---

# Research Prompt

Stage 2 of the `id` workflow. Turn the idea card into a prompt that can be run here or copied into another tool.

## Process

1. **Use a prompt skill if one is listed.** Prefer `$prompt-engineering-prompt-architect`, then `prompt`. Give it the whole idea card and this request: "a prompt that assigns a market researcher to compare this idea with competitors and alternatives".
2. **Otherwise write the five parts yourself:**
   - **Role:** market researcher and product analyst who knows the Saudi and Gulf market.
   - **Context:** the whole card, and why the person wants the comparison (build or not, or the project decision).
   - **Task:** the six research angles of `$wazifa-market-research`: local competitors, global competitors, indirect alternatives, open source and launches, user complaints, pricing and market signals.
   - **Constraints:** Saudi Arabia and the Gulf first, then global; search in Arabic and English; no number or product name without a source.
   - **Format:** the report template of `$wazifa-market-research`.
3. **If a card is missing**, write a short one from the message instead of starting over.

## Output

Show the prompt in one code block, with the assumptions under it, because he may copy it into another tool. Then ask in one short line whether to run it (`$wazifa-market-research`).

## Rules

- The prompt keeps the card's wording; do not add claims the card does not make.
- The prompt demands sources and permits "found nothing".
- Output language: Arabic, technical terms in English.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
