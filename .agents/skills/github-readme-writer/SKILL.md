---
name: github-readme-writer
description: "Writes a README from what the repository really contains. Use for: اكتب README, عدّل الـ README, README ضعيف, write the README, rewrite my README."
---

# README writer

A README answers four questions in this order: what is this, how do I run it, how do I use it, who is it for. It is written from the repository, not from imagination.

## Steps

1. Read the repository: file tree, package or project files, entry points, scripts, `.env.example`, existing docs, and the license file. Find the real install and run commands.
2. Ask one short question only for what the files cannot answer: who it is for, and the language of the README (English, Arabic, or two files).
3. Write these sections, dropping any that has nothing real to say:
   - name and one line saying what it does and for whom
   - why it exists, in one or two sentences, only if there is a real reason
   - install and run, with commands that exist in the repository
   - a short usage example with real input and output
   - configuration: the names of environment variables, never values
   - structure of the project, only when it is large enough to need a map
   - license line, matching the `LICENSE` file
4. Run the commands from the README that are safe to run (install into a scratch copy, `--help`, tests) and fix the README where they fail. Say which commands were not run.
5. Check the text: `python3 ../../../plugins/engineering/github/scripts/git_guard.py text README.md`.
6. Show the diff against the old README and commit through `$github-commit` on his yes.

## Rules

- No badges, emojis, marketing adjectives, invented features, invented screenshots or AI mentions.
- A screenshot or demo is mentioned only when the file exists in the repository.
- A secret found while reading is reported to him and is not copied anywhere.
- For a new repository the README comes from `$github-repo-init`; this skill is for existing ones.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
