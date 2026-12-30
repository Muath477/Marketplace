---
name: idea-lab
description: "Invents portfolio concepts that are his and not the market's: five inventors with one lens each (place, domain, material, borrowed world, inversion), a cliché hunter, a blind judge, then comfortable palettes for the top three for him to pick. Use for: ابتكر فكرة, فكرة مبتكرة, مو مكرر, أبغى شي إبداعي, creative concept, idea lab."
---

# Idea lab

1. Needs brief.md (run `think-together` first).
2. Run the `portfolio-studio:idea-lab` workflow with `brief_path`. It runs five `concept-inventor` agents in parallel, then `cliche-hunter`, then `concept-judge` blind, then `color-designer` for the top three.
3. Rules the inventors follow (`${CLAUDE_PLUGIN_ROOT}/references/creative-methods.md`):
   - cliché list first, then push past it;
   - the metaphor comes from his own world and stays near enough to read (near analogies beat far ones);
   - familiar skeleton, novel skin: the novelty goes in the metaphor, color, one signature interaction and details, not in a confusing layout;
   - one object or idea carries the page; the signature interaction shows his real work.
4. Show him the three finalists side by side with the question tool: name, the metaphor in one line, what the eye sees first, the signature interaction, the palette. Recommend one with the condition that would flip it.
5. His pick goes to `design` and `palette`.
