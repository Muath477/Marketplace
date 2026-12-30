---
name: github-github-profile
description: "Builds and audits your GitHub profile: bio, README, pinned repos. Use for: بروفايل قيت هب, حسّن بروفايلي, README البروفايل, pin repositories, improve my GitHub profile."
---

# GitHub profile

A visitor reads the name, the bio, the profile README and six pinned repositories, and leaves. This skill makes those ten seconds true and specific.

## Steps

1. Collect, read-only:
   - fields: `gh api users/LOGIN --jq '{login,name,bio,blog,company,location,public_repos,followers}'`
   - repositories: `python3 ../../../plugins/engineering/github/scripts/gh_audit.py --owner LOGIN --out /tmp/github-work/profile` and read `audit.md`
   - profile README: `gh api repos/LOGIN/LOGIN --jq .html_url` (a 404 means it does not exist; the repository must be public, named exactly like his username, with a `README.md` at its root)
   - current pins: `gh api graphql -f query='{ user(login:"LOGIN"){ pinnedItems(first:6){ nodes{ ... on Repository{ name description } } } } }'`; if GraphQL is not available in this session, fetch `https://github.com/LOGIN` and read the Pinned section
2. Judge it as a visitor would: who is he, what does he build, can I see proof, can I contact him. List the findings in order of cost.
3. Fields. The bio is one or two plain sentences within 160 characters, saying what he builds and where. Name, location and website come from what he states. Show the proposed text, and only on his yes run `gh api -X PATCH user -f bio="..."` (the token needs the `user` scope; if not, he runs `gh auth refresh -s user`).
4. Profile README. Write it only from facts he gave and his real repositories: one line on who he is, three to six lines on what he builds with links to real repositories, and how to reach him. No stat cards, badge walls, visitor counters, quotes or emoji decoration, and no AI mention. Ask once whether it is English, Arabic or both. If the repository does not exist, create it through `$github-repo-init` with a public remote only on his yes, and commit through `$github-commit`.
5. Pins. Recommend up to six. A pin is a public repository he owns or contributed to; GitHub allows six repositories and gists combined. Choose repositories that have a description, a README and a license, were pushed recently, and show different skills; skip forks, empty repositories and unfinished experiments. For each pin give the reason in one line. Pins are set only on the profile page: his profile, "Customize your pins", select, "Save pins". Give him that path and the ordered list; do not try to change them through any API.
6. Hiding. List repositories that weaken the first screen and are better archived or private, and hand them to `$github-repo-tidy`.
7. Show the result in Arabic: what changed, what he must do himself (avatar, pins, status).

## Rules

- Nothing is claimed that he did not state or that the repositories do not show. No invented skills, titles, employers or numbers.
- The README and the bio go through `python3 ../../../plugins/engineering/github/scripts/git_guard.py text FILE` before they are shown as final.
- For a second opinion on the whole profile use `$github-github-profile-panel`.

## On Codex and Gemini CLI

This skill comes from the `github` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/github/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/github/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
