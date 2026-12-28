---
name: poster-campaign-pack
description: "Turns one approved poster into a full campaign pack: story, feed and print sizes, copy options judged blind by viewers, checks attacked by refuters, then fixed. Use for: حملة من البوستر, طلّع منه ستوري وبوست وطباعة, باقة مقاسات للحملة, campaign pack, poster campaign set."
---

# Poster campaign pack

One approved poster becomes a set he can publish everywhere: a 9:16 story, a 4:5 feed post and an A3 print, each rebuilt (never stretched), each checked, each fixed until it passes or the loop stops.

## Before it runs

- The master must be approved at the review stage. Check with `poster_flow.py status posters/<slug>`. If it is not, finish the poster with `poster:poster` first.
- The sizes default to `instagram-story`, `instagram-post` and `A3`. Use the sizes he names instead, in the names `poster_build.py` knows (`A2`, `A3`, `A4`, `instagram-post`, `instagram-story`, `square`, `x-post`, `linkedin-post`, `screen-16x9`).

## Two runs, one gate

The copy is a taste decision, so it is his. The workflow never picks it for him.

1. **Options run.** Run the workflow `poster:poster-campaign-pack` with `{ "poster_dir": "posters/<slug>" }`. Three copywriters write blind from three angles, the master copy stays as option A, and three viewers (a three-second passerby, the target viewer, a fact skeptic) rank them without knowing who wrote what. It returns `verdict: "needs_choice"` and the ranked options. Show them to him in Arabic, one line each with the points, and wait for his pick.
2. **Pack run.** Run it again with `{ "poster_dir": "posters/<slug>", "chosen_copy": <the option object he picked, or "master">, "sizes": [...] }`. It builds every size with `poster-builder`, sends three checkers to prove each size is not ready (contrast and type with `poster_contrast_check` and `poster_size_spec`, words and facts with `poster_word_budget_check`, QR, safe zone and Arabic line height from `poster_check`), keeps only the problems that at least two of three `poster-reviewer` refuters confirm, then fixes and re-checks up to three rounds, stopping early on a pass or when a round fixes nothing.

Write every entry of the result's `files` list to its path (the pack list goes to `posters/<slug>/campaign-pack.md`). Send the previews with SendUserFile and the `summary_ar` line. Export only the sizes he approves, with `poster:poster-export`.

## Without the Workflow tool

On claude.ai or the phone there is no Workflow tool. Follow the same phases with the Agent tool, three or four agents at a time: read the master, three blind copywriters, three blind viewers, stop for his pick, then one `poster-builder` per size, three checkers and three refuters per size, and the fix loop with the same three-round limit and the same majority rule.

## Rules

- Every fact stays exactly as in `brief.md` in every size. A size that cannot fit a fact cuts the least important line and says so.
- A size with open problems is reported as not ready, never shipped quietly.
- No mention of AI, the tool or the session on any poster or file name.
