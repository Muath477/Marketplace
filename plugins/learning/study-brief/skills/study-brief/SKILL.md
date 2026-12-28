---
name: study-brief
description: "Explains a scientific or academic topic from trusted sources, with no filler. Use for: اشرح لي الموضوع للاختبار, ملخص علمي, study brief."
---

# study-brief: research and explain with no filler

Search trusted sources first, then deliver the material in focused white Arabic: every sentence carries value, with no essay openers and no repetition.

Settings: reply language ${user_config.reply_language} (`ar` white Arabic with key English terms, `en` plain English, `both` Arabic then a short English recap). Exam level ${user_config.exam_level}: pitch depth, examples and traps at this level unless the student names another.

## References

- Zero-fluff style guide and its five examples: `${CLAUDE_PLUGIN_ROOT}/references/zero-fluff-guide.md`
- Research and sources protocol: `${CLAUDE_PLUGIN_ROOT}/references/research-protocol.md`
- Quality rubric out of 50: `${CLAUDE_PLUGIN_ROOT}/references/clarity-rubric.md`

## Steps

1. **Research plan and budget:** call `study_source_plan` with the topic, the level and the goal (`understand`, `exam` or `lecture-summary`) to set the word budget and the search queries.
2. **Research and verify first:**
   - Search trusted references (university textbooks, MIT OCW, OpenStax, PubMed, IEEE, RFC, or the attached course files).
   - Match the definition, the law or formula, and the units across two sources. If search is not available or a number or reference cannot be verified, say so plainly. Never make one up.
3. **Write in the strict five-part blueprint:**
   - **Core idea (الزبدة العلمية):** one or two lines with the exact meaning, plus the English term and its short Arabic meaning in brackets on first use.
   - **How it works (الآلية / القانون):** 3 or 4 numbered steps, or the law with its units, with active Arabic verbs.
   - **One worked example:** one concrete example with numbers or a real case.
   - **Exam traps and look-alikes:** 2 or 3 points that protect the student from confusion in the exam.
   - **Verified sources:** two lines at the end with the real references used.
4. **Zero-fluff dials:**
   - `warm`: medium | `enthusiastic`: low | `headers_and_lists`: tight | `emojis`: none
   - Paragraphs of 2 or 3 lines only. No openers ("بالتأكيد", "في عالمنا اليوم") and no essay endings.
5. **Fluff and quality check before sending:**
   - Run `study_fluff_scan` and make sure there is no filler, no long paragraph and a sources line is present.
   - Score with `study_quality_scorecard`. Any total under 35/50 or any axis under 7 must be tightened or better sourced at once.

## Skills in this plugin

| Need | Skill |
|---|---|
| Research and explain one topic | `study-brief` (this one) |
| Shrink slides or a chapter into a brief | `study-distill` |
| Tell two look-alike concepts apart | `study-compare` |
| Three to five likely exam questions | `study-exam-drill` |
| Exam coming: checked brief plus a drill per subtopic with model answers | `study-brief-exam-sprint` |

## Workflows and tools

- `study-brief:study-brief-exam-sprint`: three blind readings, refuters vote on every claim, a brief from the survivors, likely questions per subtopic, and a drill check loop (three rounds at most). Input `topic`, optional `notes`. Launch it through the `study-brief-exam-sprint` skill.
- `study-brief:brief-and-check`: a researcher writes from real sources, an auditor opens the sources and reviews, three rounds at most. Input `topic`. Runs in Claude Code; without it, follow the same steps with the Agent tool.
- MCP tools (`mcp__plugin_study-brief_study-brief-tools__<tool>`): `study_fluff_scan`, `study_source_plan`, `study_quality_scorecard`, and `study_drill_check` (checks every drill question has a short answer-first model answer, a type, at least one trap, no repeats, and counts per subtopic).
- When the plugin tools do not show up in the chat (mobile and web), run them from the shell: `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`.
