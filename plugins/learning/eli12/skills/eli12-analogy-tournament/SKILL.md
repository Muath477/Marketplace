---
name: eli12-analogy-tournament
description: "Three analogies from different worlds compete, checkers vote, the winner becomes the explanation with a three-question quiz. Use for: أقوى تشبيه, خل التشبيهات تتنافس, ما فهمت أبي أوضح شرح, best analogy, analogy tournament."
---

# ELI12 Analogy Tournament

Use this when one analogy is not enough: a hard idea, a learner who did not get it twice, or a topic where a wrong analogy would teach something false.

## Run it

Run the workflow `eli12:eli12-analogy-tournament` with:

- `topic` (required): the idea, error or code to explain.
- `reader` (optional): who the learner is, if not a 12-year-old with no background.
- `worlds` (optional): three or four everyday worlds. Default from the setting below.
- `reply_language`: pass the setting below.
- `output_dir` (optional): folder for the saved file. Default `eli12`.

Settings: reply language ${user_config.reply_language}, favorite worlds ${user_config.favorite_worlds}.

## What happens

1. **Blind analogies:** three tutors each write one analogy from a different world, without seeing the others.
2. **Refute:** for every analogy, three independent checkers try to break it: a 12-year-old reader, an accuracy checker and a misconception hunter. An analogy survives only if fewer than half of its checkers break it. The survivor with the best average score wins.
3. **Refine:** the winner becomes a full explanation (bottom line, analogy, 3 or 4 steps, one check question). The `eli12-checker` scores it out of 50. Fix and re-check at most three rounds, and stop early on a pass or when a round makes no progress.
4. **Mini quiz:** three real-life situations, checked with `eli12_quiz_check`.

## After the run

Show the explanation and the quiz, one question at a time unless the learner asked for all three. Say in one line which world won and why the others lost. Write the returned `files` only when the learner asked to save the explanation. If the verdict is `needs-review`, say which fixes are still open.

## Without the Workflow tool (claude.ai, mobile)

Follow the same four phases with the Agent tool, three or four agents at a time: three `eli12:eli12-tutor` agents for the blind analogies, then the three checkers per analogy, then one tutor and one `eli12:eli12-checker` for each refine round, then one tutor for the quiz. Keep the same vote rule and the same three-round limit.
