---
name: idea-bank
description: "Keeps his ideas in one file and brings back the ones worth another look. Use for: احفظ الفكرة, بنك الأفكار, وش أفكاري القديمة, أي فكرة أرجع لها, idea bank, save this idea."
---

# Idea bank

One file, `ideas/bank.json`, in the working folder.

```
python3 ${CLAUDE_PLUGIN_ROOT}/scripts/idea_bank.py add --title "..." --who "..." --pain "..." --waiting-for "..."
python3 ${CLAUDE_PLUGIN_ROOT}/scripts/idea_bank.py list
python3 ${CLAUDE_PLUGIN_ROOT}/scripts/idea_bank.py move 3 testing --note "five shops agreed"
python3 ${CLAUDE_PLUGIN_ROOT}/scripts/idea_bank.py due
```

States: `raw`, `thinking`, `testing`, `building`, `dropped`.

## Steps

1. Save an idea in his words. `--waiting-for` is the one thing that would make it worth opening again: a price, a rule, a partner, free time.
2. When he asks which old idea to return to, run `due`. For each idea on the list, check only whether the thing it waits for has happened. With three or more, run the `id:idea-recheck` workflow.
3. Show at most three, one line each: what changed, with its link, and whether to open it.
4. A dropped idea keeps its reason. Read the reasons before proposing something similar.

## Where the file lives

On his computer the file stays in his folder. In the phone app or the web the workspace is temporary: send him the file at the end, and ask for it back next time.

## Rules

- Never edit an idea's meaning while saving it.
- Do not delete ideas. Move them to `dropped` with a note.
- Do not put phone numbers or private details of other people in the file.
