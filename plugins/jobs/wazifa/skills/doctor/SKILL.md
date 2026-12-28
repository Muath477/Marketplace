---
name: doctor
description: "Checks that the plugin has what it needs and says what to install. Use for: افحص البلوقن, البلوقن ما يشتغل, فيه خطأ, check the plugin."
---

# Doctor

```
python3 ${CLAUDE_PLUGIN_ROOT}/scripts/doctor.py
```

On Windows use `python` or `py` when `python3` is not found.

1. A `FIX` line is something to install. Say it in plain words and ask before installing.
2. When nothing is missing it runs eighteen tests on a sample CV in a temporary folder: the files can be read, and invented facts, a CV that ignores its HR plan, private questions and changed answers are caught.
3. `FAIL` means that part is not to be used until it is fixed. Say which part and what still works.
4. For a problem the person describes, run the exact command that failed and read its message before suggesting a cause.

The tests cover files and rules. They do not visit job sites or send anything.

**When the tools are not in the chat** (the phone app and the web do not load them), run any of them from the shell: `node ${CLAUDE_PLUGIN_ROOT}/mcp/call_tool.mjs <tool> '<json>'`. Without a tool name it lists them all.
