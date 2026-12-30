---
name: wazifa-post-audit
description: "Checks a LinkedIn draft before publishing, without rewriting it. Use for: راجع البوست قبل النشر, شيك على البوست, جاهز للنشر؟, audit this draft, pre-publish check."
---

# Post Audit

A thin entry for the audit mode of the humanizer. It exists so the audit can be called by its own name.

1. Load `../../../plugins/jobs/wazifa/skills/humanizer/sub-skills/post-audit.md` and follow it in full. It uses the checklist and tell lists in `../../../plugins/jobs/wazifa/skills/humanizer/references/` (`audit-checklist.md`, `audit-ai-tells.md`, `audit-examples.md`).
2. If the draft is Arabic or bilingual, also load `$wazifa-arabic-posts` and run its checker on the draft:

```bash
python3 ../../../plugins/jobs/wazifa/skills/arabic-posts/scripts/arabic_check.py draft.txt --kind post
```

   The English tell lists do not apply to Arabic text; the Arabic list in `../../../plugins/jobs/wazifa/skills/arabic-posts/references/arabic-tells.md` does.
3. Report in this order: pass or fail, blockers, warnings, then the suggested fix for each. Do not rewrite the draft; if he wants it rewritten, offer `$wazifa-humanizer` or the skill that wrote it.
4. Never promise that a draft will pass an AI detector. Say what human readers and LinkedIn's own filters react to.
5. Never publish from an audit.

Output language: Arabic with technical terms in English.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
