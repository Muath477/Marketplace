---
name: muath-toolkit-context7-docs
description: "Looks up current library and framework docs before writing code. Use for: كونتكس 7, context7, docs."
---

# Context7: current library docs (كونتكس 7)

Adapted from the official upstash/context7 skills (`context7-mcp` and `find-docs`). Training data goes stale on API names, signatures, config options and defaults, so look them up before writing code or answering, even for libraries that feel familiar.

## When to use

- Setup or configuration questions ("How do I configure a Next.js proxy?").
- Writing code that calls a library, framework, SDK or CLI.
- API references, exact signatures, default values, option names, where an error message comes from.
- Version migrations and debugging library-specific behavior.

## Which route to use (first one that works)

1. **Context7 connector**: use `resolve-library-id` and `query-docs`. If they are listed but not loaded, load them with ToolSearch. If Context7 is not connected, offer it once with `SearchMcpRegistry` and `SuggestConnectors`, and continue with route 2 or 3 right away.
2. **ctx7 CLI**: where network access is available in the shell:
   ```bash
   npx ctx7@latest library "<Name>" "<query>"
   npx ctx7@latest docs <libraryId> "<query>" [--language <Lang>]
   ```
   Test once; if it fails with `fetch failed` (e.g., inside an offline sandbox), move to route 3 instead of retrying.
3. **Fallback**: look up the library's official docs or changelog with WebSearch and WebFetch (or a browser for pages that need JavaScript), then state plainly that Context7 was not used and why.

## Workflow

1. **Resolve the library ID**: call `resolve-library-id` (or `ctx7 library`) with the official name with proper punctuation ("Next.js", not "nextjs") and a `query` describing what to look up. Skip this only if the user gave an ID like `/org/project` or `/org/project/version`.
2. **Pick the best match**: exact or closest name, official/primary package over forks, High or Medium source reputation, more code snippets, higher benchmark score. If the user or the project files name a version, use the version-specific ID (`/vercel/next.js/v16.2.9`).
3. **Query the docs**: `query-docs` (or `ctx7 docs`) with one concept per query. Split "routing and auth and caching" into separate calls with the same ID, unless the question is about how they interact.
4. **Read the source for exact facts**: if `query-code` is available and the docs are vague, use it on an ID marked "Source code" (`grep` with `fixed_strings: true` for error messages, or `definition`, then `read`). Stop at 6 calls and cite file and line.
5. **Use the result**: write the code or answer from the fetched docs, cite the library and version, and match the version actually installed in the project (`package.json`, `pyproject.toml`, lock files).

## Rules

- At most 3 resolve/query attempts per question; then use the best result you have.
- Good query: "React useEffect cleanup with async operations". Bad: "hooks", "auth".
- Never put secrets, API keys, passwords, personal data or proprietary code in a query.
- Library IDs start with `/`.
- On a quota error ("Monthly quota reached"), tell the user, suggest signing in to Context7 (connector OAuth or `npx ctx7@latest login`), then use route 3 and say the answer may be less current.
- Reply in the user's language (usually Arabic); keep library names, APIs and code in English.

## On Codex and Gemini CLI

This skill comes from the `muath-toolkit` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/muath-toolkit/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/muath-toolkit/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
