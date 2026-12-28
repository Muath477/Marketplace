---
name: prompt-tournament
description: "Runs a tournament for the strongest prompt: three blind drafts from different strategies, generated test cases, red-team attacks, scored rounds, then a short improve loop on the winner and a test report. Use for: سو مسابقة برومبتات, ابي أقوى برومبت مختبر, قارن أكثر من نسخة واختبرها, بطولة برومبت, prompt tournament, find the best prompt with tests."
---

# Prompt tournament

The heaviest way to get a prompt: drafts compete on the same test cases, attackers try to break each one, judges score them, and the winner is improved until it passes or stops getting better. Use `prompt-war-room` when he wants a quick pick without tests.

## Inputs

| Field | Needed | Meaning |
|---|---|---|
| `goal` | yes | What the prompt must make the model do, in his words |
| `test_cases` | no | His own sample inputs, added to the generated ones |
| `output_dir` | no | Where to write `final-prompt.md` and `test-report.md`; `prompt-tournament-out` by default |
| `reply_language` | no | Pass the plugin setting `${user_config.reply_language}` |

If `goal` is vague, ask one easy question with a recommended answer first, as `prompt-beginner-coach` does.

## Run it

With the Workflow tool in the session (Claude Code), run the workflow `prompt-engineering:prompt-tournament` with the inputs above as its arguments. When the result has a `files` list, write each entry to its path.

Without the Workflow tool (claude.ai or the phone app), follow the same phases with the Agent tool, three or four agents at a time:

1. **Test cases**: write 8 cases covering normal, edge, empty, arabic, injection and format, plus his own. Check them with `prompt_test_coverage`.
2. **Blind drafts**: three `prompt-builder` agents, each alone with one strategy: rules with reasons, examples, or an XML output contract. Each runs `prompt_lint_run` until no ERROR.
3. **Red team**: per draft, three `prompt-auditor-agent` attackers (injection, ambiguous or mixed-language input, format drift), two concrete inputs each.
4. **Scored round**: per draft, three judges act as the model and mark every case pass or fail and every attack breaks or holds. Count a case as passed and an attack as working only when two of three judges agree. Rank with `prompt_scoreboard`: pass rate minus 10 per working attack, a tie goes to the shorter prompt.
5. **Improve winner**: rewrite the winner against its failed cases and working attacks, then score it again. At most three rounds; stop when it passes everything or the score does not rise.
6. **Report**: the final prompt in one copy block, the scoreboard, and pass or fail per case.

## Hand over

Line one says which strategy won and its score. Then the final prompt in one block ready to copy, three plain points on why it won, and what is still open. Explain terms simply when the explanation level is beginner.
