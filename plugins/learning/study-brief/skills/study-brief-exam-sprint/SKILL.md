---
name: study-brief-exam-sprint
description: "Full exam sprint on one topic: checked brief, likely questions per subtopic, model answers. Use for: عندي اختبار, سبرنت مذاكرة, أسئلة متوقعة للاختبار, جهزني للاختبار, exam sprint, exam prep."
---

# Study Brief Exam Sprint

Use this when a student has an exam coming and wants everything in one go: a short brief they can trust and a drill set with model answers, split by subtopic.

## Run it

Run the workflow `study-brief:study-brief-exam-sprint` with:

- `topic` (required): the subject, chapter or lecture.
- `notes` (optional): pasted slide text or file paths of the course material. The readers start from these.
- `subtopics` (optional): parts the student knows the exam covers.
- `exam_level`: pass the setting below unless the student names another level.
- `reply_language`: pass the setting below.
- `per_subtopic` (optional): questions per subtopic, 2 to 5. Default 3.
- `output_dir` (optional): folder for the saved files. Default `study-brief`.

Settings: exam level ${user_config.exam_level}, reply language ${user_config.reply_language}.

## What happens

1. **Blind reading:** three `study-researcher` agents read the topic alone from different angles: definitions and formulas, mechanisms with a worked example, and exam traps. Each claim carries its source.
2. **Refute claims:** three `study-auditor` agents try to break every claim (units and symbols, mechanism order, whether the source really says it). A claim stays only when a majority votes keep.
3. **Brief:** a five-part brief under 260 words, built only from the claims that survived, plus 3 to 6 subtopics.
4. **Exam questions:** one researcher per subtopic writes likely questions (concept, application, trap) with answer-first model answers and the tempting wrong answer. A question that rests on a dropped claim is removed.
5. **Drill check:** an auditor flags weak questions, `study_drill_check` and `study_fluff_scan` back it up, and only the flagged ones are rewritten. At most three rounds; stop early on a pass or when a round fixes nothing.

## After the run

Show the brief first, then offer the drill one question at a time or all at once. Mention the dropped claims in one line when there are any, so the student knows what the sources did not support. Write the returned `files` (`brief.md`, `drill.md`) when the student asked to save them. If the verdict is `needs-review`, list the open flags.

## Without the Workflow tool (claude.ai, mobile)

Follow the same five phases with the Agent tool, three or four agents at a time: three `study-brief:study-researcher` readers, then three `study-brief:study-auditor` refuters, then one researcher for the brief, one researcher per subtopic for the questions, and one auditor plus one fixer per check round. Keep the majority vote and the three-round limit.
