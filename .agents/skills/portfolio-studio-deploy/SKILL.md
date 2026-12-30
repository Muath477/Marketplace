---
name: portfolio-studio-deploy
description: "Puts the built portfolio online on GitHub Pages, Vercel or Cloudflare Pages, with his yes before any push. Use for: انشر الموقع, ارفع البورتفوليو, deploy portfolio, GitHub Pages."
---

# Deploy

1. Recommend GitHub Pages at `<username>.github.io` for a static site with no build step; switch to Vercel or Cloudflare Pages when he wants previews per branch or a custom domain with less setup.
2. Prepare everything, then ask once naming the repository and the branch before pushing. Commits carry only his name and no AI mention.
3. After it is live: open the address, check HTTPS, the social preview (`og:image` must be an absolute address, so `site_url` must be set), the favicon, and the 404 page.
4. Hand him the address and the post-launch list: check links twice a year, renew the domain, keep a copy before a redesign.

## On Codex and Gemini CLI

This skill comes from the `portfolio-studio` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/portfolio-studio/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/portfolio-studio/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
