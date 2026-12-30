---
name: ad-montage-montage-feedback
description: "Turns a short reaction to a video into the right next change. Use for: ما عجبني, قديم, مو ملفت, I do not like it, make it better."
---

# Feedback

A short reaction names a feeling. Your job is to find its cause.

1. Write his exact words at the top of `notes.md` as a condition for every later version.
2. `python3 ../../../plugins/content/ad-montage/studio/studio_flow.py feedback projects/<slug> "his words"`. It explains the likely cause and reopens the right stage.

| He says | It means | Go back to | Keep |
|---|---|---|---|
| قديم، dated | the style is old, not the colours | market | script, sound, shots |
| مو تفاعلي، ممل، مو ملفت | the picture itself does not move | samples | all before it |
| أحسن وأكثر إبداع، تقليد | the idea is weak or borrowed | idea | shots |
| الترتيب والخطوط والحركة | the whole design | market | idea, script, sound |
| أطول، نص أحسن | the writing | script | shots |
| الصوت، الموسيقى | the sound | sound | shots, samples |
| مشهد كذا لا، شيل هذا | one element only | build | everything else |

3. Tell him in two lines what you understood and what will change. If the words fit no row, ask one question: "أي ثانية ضايقتك، ووش حسيت فيها؟"
4. Show new samples before rebuilding, except when he asked to remove one element.
5. Keep the rejected version in its own folder. He may want part of it back.

## Rules

- Do not defend the work and do not patch it. A rejected direction is replaced.
- Do not throw away what he did not mention.
- The same complaint twice means the first reading was wrong. Change the diagnosis, not the polish.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
