---
name: gist
description: "Gives the gist of any material in three lines and one drawing: what it says, why it matters, what to do with it. Use for: عطني الزبدة, لخص لي, وش الخلاصة, gist, TL;DR."
---

# Gist

## Steps

1. Read the material fully: a file, a page, a transcript, or an iq page.
2. Write الزبدة in three lines:
   - **What it says:** the main point in one sentence.
   - **Why it matters:** to the user, in one sentence.
   - **What to do:** the one next step, or "nothing to do" when that is true.
3. Add one drawing with `iq:figures` that holds the main point.
4. Under it, at most five short points that change understanding, each with its source when the material cited one.
5. Check it with `eli12:eli12-checker` and `iq:voice-auditor` as sub-agents, and fix once. In Claude Code, the `gist-and-check` workflow does steps 2 and 5 in one run; add the drawing and the points to its result.

## Rules

- No point that is not in the material. A guess goes under "not sure".
- Follow `iq/*/references/voice.md` under `~/.claude/plugins` for Arabic.
