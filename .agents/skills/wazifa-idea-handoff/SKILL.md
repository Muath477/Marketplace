---
name: wazifa-idea-handoff
description: "Step 5: collects the idea work in one file and hands it to the project plugin. Use for: سو Doc للفكرة, اجمع كل شي في ملف, ابدأ المشروع من الفكرة, file the idea, hand off to project."
---

# File and Hand Off

Stage 5 of the `id` workflow. Package what the earlier stages produced and, when the verdict allows, start the build workflow without making the person repeat anything.

## Process

1. **Ask whether he wants everything collected in one Doc:** the card, the prompt, the comparison and the verdict. If yes, create the Doc with the doc tools available in the session; put a large comparison table in a Sheet when that fits better. If no Doc tool is available, offer a Markdown file instead and say so.
2. **If the verdict is build, or adjust and test first,** offer to start the project skill (`project:project`, or `project` when the plugin is not installed). Map the outputs:
   - the card becomes the Phase 1 intake: problem, users, success metric, constraints
   - the market report becomes the Phase 1 benchmark
   - the gaps and the angles of difference become candidate requirements
   - the weakest assumption and the biggest risk go in its risks list
3. **If the verdict is adjust and test first,** the experiment runs before any build; say so in the hand-off and keep the experiment and its success criterion at the top.
4. **If the verdict is drop,** say so plainly, keep the Doc if he asked for it, and name the one change to the problem that would justify another pass.

## Output

- the Doc or file link, if one was made
- one line stating the verdict and the next step
- the hand-off summary when the project skill was started

## Rules

- No code and no implementation plan here; that belongs to the project skill.
- Never start the project skill without his yes.
- Output language: Arabic, technical terms in English.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
