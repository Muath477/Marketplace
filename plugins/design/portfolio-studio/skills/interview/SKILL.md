---
name: interview
description: "Collects his real facts from GitHub, local projects or a short interview into a profile.md, with no invented numbers. Use for: اجمع معلوماتي, من قيت هب, سحب مشاريعي, interview, gather my projects."
---

# Interview

Run the `career-interviewer` agent. It:

1. Reads GitHub through the `github` MCP server when `GITHUB_TOKEN` is set (profile, pinned and recent repositories, stars, languages, README files), or local folders with `scan_local_projects`.
2. Picks two to six projects that show range and finish, leaving out empty forks and course exercises unless he wants them.
3. Asks him at most five short questions, only for what the sources do not say: the headline he wants, one real number per project, his target role, where he wants to be contacted, the résumé link.
4. Writes `profile.md` in the `from-markdown` format, in both languages, and shows it to him before any build.
