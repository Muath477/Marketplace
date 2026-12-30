---
name: build
description: "Builds the site from profile.md: home page, one page per project, styles, scripts, self-hosted fonts, demo loops, llms.txt, 404, robots, sitemap and a GitHub profile README, in the layout the design step locked. Use for: ابن الموقع, ولد الملفات, build portfolio files."
---

# Build

1. Set `layout` in profile.md:
   - `drawing`: engineering sheets with five color layers he can toggle, an X-ray slider that turns a demo video into its architecture, press-and-hold permission gates in agent projects, a live local clock.
   - `notebook`: one calm column with case-study pages.
   - `sidebar`: two columns with a sticky intro.
   - classic themes: `pixel-arcade`, `morning-editorial`, `matte-slate`, `swiss-minimal`.
   A custom concept from `idea-lab` starts from the closest layout and changes `templates/<layout>/` by hand, short and readable.
2. Run `scaffold_portfolio` with `markdown_path` and `output_dir`, or `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/scaffold_portfolio.py profile.md site`.
3. Look at it in the `playwright` server at 1440 and 390 wide, both languages, light and dark, before reporting.
4. Then `first-glance`, `expert-panel` and `audit`.
