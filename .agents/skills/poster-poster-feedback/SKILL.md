---
name: poster-poster-feedback
description: "Turns a short reaction to a poster into the right next change. Use for: البوستر قديم, مو ملفت, أبغى أحسن وأكثر إبداع, I do not like the poster, make it pop."
---

# Feedback

Write his exact words at the top of `brief.md` as a condition for every later version, then read them with this table.

| He says | It means | Reopen | Do |
|---|---|---|---|
| المزاج، الإحساس، مو جوّي | the feeling itself | mood | talk again, new mood card, nothing built before his yes |
| قديم، dated | the style, not the colours | look | refresh `market-intel.md` with new counts, then three new directions |
| مو ملفت، عادي، make it pop | no single strong element | concept | change the method, not the size. Try `type`, one object, or one number |
| أحسن وأكثر إبداع، تقليد | the idea is weak or borrowed | concept | three ideas from three rows of `creative-methods.md` |
| ما فهمت، مو واضح | the message | copy | one sentence, one action |
| زحمة، طويل | too much text | copy | cut to the word budget, then widen the space |
| الخط، الترتيب، المسافات | the layout | build | another layout or scale, same words |
| اللون | the palette | build | two palettes side by side on the same layout |
| شيل هذا | one element | build | remove it, touch nothing else |
| الصورة | the picture | build | crop, replace, or go without |

`python3 ../../../plugins/content/poster/scripts/poster_flow.py reopen posters/<slug> <stage> "his words"`

Tell him in two lines what you understood and what will change. If nothing fits, ask one question: "أول شي لاحظته وش هو، وليش ضايقك؟" Show two or three real previews before finishing the new version. Keep the rejected one in `posters/<slug>/older/`.

## Rules

- Do not defend the poster and do not patch a rejected direction.
- Do not change what he did not mention.
- The same complaint twice means the first reading was wrong.

## On Codex and Gemini CLI

This skill comes from the `poster` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/poster/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/poster/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
