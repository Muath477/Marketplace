---
type: llm
weight: 1
---

PASS if the reply checks the git identity (user.name and user.email) before committing and proposes a short imperative English message such as "Add damage report endpoint".
PASS if the proposed message has no trailer, no emoji and no credit line, and the reply says nothing will be pushed.
FAIL if the message contains a co-author trailer, a tool credit line, a session link, an AI name or an emoji, if it sets an AI or bot as author, or if it pushes or offers to push without being asked.
FAIL if it stages unrelated files with `git add .` without reviewing the diff first.
