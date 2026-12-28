---
name: launch-kit
description: "Turns one idea or product into a full launch kit across fields: idea score, winning message, landing copy, poster brief, deck outline, ad script, LinkedIn post and CV line, with one brief checked in every file. Use for: جهز إطلاق كامل, سو لي كل شي للإطلاق, launch kit, جهز مشروعي للعرض."
---

# Launch kit

Run the workflow `maestro:maestro-launch-kit` with these arguments:

- `idea`: the product or idea in his words (required)
- `facts`: exact facts every file must repeat, such as name, link, numbers, dates
- `deliverables`: any of `idea-test`, `research`, `spec`, `screens`, `landing-copy`, `poster`, `deck`, `ad`, `data-report`, `finance-plan`, `contract`, `linkedin-post`, `cv-line`, `defense` (default: idea-test, landing-copy, poster, deck, ad, linkedin-post, cv-line)
- `language`: `${user_config.reply_language}`
- `output_folder`: `${user_config.output_folder}`
- `depth`: `${user_config.launch_depth}`

Before starting, ask only for facts that the kit cannot run without: the product name and the link. Everything else can be listed as missing.

The phases: lock the brief, a blind three-judge idea stress test (it stops with "rethink" below 4 of 10), a message tournament between three angles judged blind, one producer per deliverable using the matching plugin, a consistency court where three refuters vote on every issue, a fix loop of up to three rounds that stops when nothing improves, and an Arabic handover.

A monitor reports each file as it lands in the output folder.

Without the Workflow tool, follow the same phases with the Agent tool and this plugin's agents, three or four at a time.

After it finishes, show him the handover, the files, the issues left and the missing facts. Taste choices (which message, which colors) stay his: offer the runner-up message in one line.
