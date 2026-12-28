# Part G: Git and authorship checks

- Commits use only the git name and email already configured. Never pass `--author`, override `user.name` or `user.email`, or set `GIT_AUTHOR_*` or `GIT_COMMITTER_*`. If either value is empty, stop and ask Muath.
- Make sure `.gitignore` lists AI instruction files:
  ```
  AGENTS.md
  CLAUDE.md
  .cursorrules
  .windsurfrules
  .github/copilot-instructions.md
  .claude/
  ```
- Before every commit, push or PR:
  ```bash
  git config user.name
  git config user.email
  git diff --cached --name-only | grep -Ei 'AGENTS\.md|CLAUDE\.md|\.cursorrules|copilot-instructions' && echo "Remove AI instruction files"
  git diff --cached | grep -Ein 'co-authored-by|generated with|claude|anthropic|chatgpt|openai|copilot|gemini|\bAI-generated\b|🤖'
  ```
  Then read the full commit message, PR title and PR description and remove any AI mention.
- After committing: `git log -1 --format='%an <%ae>%n%cn <%ce>%n%n%B'`. If an AI name, trailer or link appears, amend before pushing.
- A match inside real product code (an SDK import the project uses) is not a violation; only attribution, credits, signatures and authorship mentions are removed.
