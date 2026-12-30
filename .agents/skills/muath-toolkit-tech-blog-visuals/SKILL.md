---
name: muath-toolkit-tech-blog-visuals
description: "Makes the hero image and diagram for a technical blog post. Use for: what happens when you type X."
---

# Tech Blog Visuals

Produce publication-ready visuals for a developer/CS blog post: a **hero poster**
(1600×900) and/or an **explainer diagram** (~1300 px wide). Everything is drawn
with HTML + inline CSS + inline SVG — no external assets, no image generators —
then screenshotted to PNG. This keeps text crisp, accurate, and fully editable.

## Workflow

1. **Confirm scope:** which visuals (poster, diagram, or both) and the topic. Default topic framing is *"what happens when you type `<command>`"*.
2. **Write a self-contained HTML file** per visual using the design system below. Inline all CSS; draw connectors with inline SVG. No `localStorage`, no CDNs.
3. **Render to PNG** with Playwright + the preinstalled Chromium at `device_scale_factor: 2`:
   ```python
   from playwright.sync_api import sync_playwright
   import pathlib
   url = pathlib.Path("poster.html").absolute().as_uri()
   with sync_playwright() as p:
       b = p.chromium.launch()
       pg = b.new_page(viewport={"width":1600,"height":900}, device_scale_factor=2)
       pg.goto(url, wait_until="networkidle"); pg.wait_for_timeout(400)
       pg.screenshot(path="poster.png", clip={"x":0,"y":0,"width":1600,"height":900})
       b.close()
   ```
   For diagrams, crop to real content height: measure `max(getBoundingClientRect().bottom)` over `body *` and clip to that + ~50 px padding instead of a fixed height.
4. **Always Read the rendered PNG back and inspect it.** Check for: text overlapping the terminal window, arrows landing on top of text, clipped/overflowing labels, and empty trailing space. Fix and re-render until clean.
5. Deliver the PNG(s) with `SendUserFile`.

## Design system

**Aesthetic:** modern "developer tool" — dark navy near-black background with soft
radial color glows, a faint grid texture, rounded cards with hairline borders and
subtle depth. Clean, confident, lots of whitespace.

**Color tokens**
- bg `#090c12` · panel `#141b28`→`#101724` · border `#243043`
- ink `#eef3f9` · muted `#8ea0b6` · dim `#5f7186`
- **fork() green `#43d17a`** · **execve() amber `#ecc34b`** · **wait() blue `#5aa2ff`** · pink `#f77bbf`

**Alternate looks** (offer as variants): light/editorial (`#f4f1ea` ground, dark ink); retro CRT terminal (green-on-black `#04160c`/`#4ade80`, scanlines + glow); vibrant gradient (`#3b1d78→#2b3aa8→#1f7ae0→#12b39a`, frosted-glass cards).

**Type**
- Mono `'SFMono-Regular', ui-monospace, 'Cascadia Code', Consolas, monospace` for every syscall, path, flag, command, PID.
- Sans `'Inter', -apple-system, 'Segoe UI', Roboto, sans-serif` for headings/prose.
- Headline 800 weight, tracking `-0.02em`. Command shown as a chip: white mono on a blue gradient `#8fc2ff→#5aa2ff` with a soft shadow; color the flag and glob.

**The through-line:** a command is a chain of syscalls **`fork()` → `execve()` → `wait()`**, and these three keep the **same colors** everywhere (green / amber / blue) so the reader learns the code.

## Reusable components

- **Terminal window:** rounded panel, title bar with three traffic-light dots (`#ff5f56/#ffbd2e/#27c93f`) and a `user@host: ~/path` label; body shows `$ <command>`, a couple of output lines, blinking block cursor; slight `rotate(-1.5deg)`.
- **Syscall cards/pills:** three for fork/execve/wait, each with its accent as a left bar or top border, the call in mono, one-line description.
- **Prep pipeline:** 3–4 numbered chips — Terminal buffers keys → Shell tokenizes → Glob expansion → PATH lookup — with mono sub-labels (`read()`, `*.c → main.c shell.c`, `access("/bin/ls")`).

## Diagram layouts (pick one)

1. **Two-lane vertical timeline:** centered `fork()` badge diverges (labels "returns child PID" / "returns 0") into a Parent lane (blue) and Child lane (green), each a dotted-rail timeline; amber return pill "exit status travels back via wait()".
2. **Horizontal swim-lane (time →):** shell-prep block, dashed `fork()` split, two stacked horizontal lanes with time-proportional segments; parent's `waitpid()` is a striped "blocked" bar.
3. **Sequence diagram (UML-style):** two lifelines (Shell/parent, Child) with activation bars, dashed `fork()` spawn, child self-loop `lstat()/write()`, solid amber return `exit(0) → status via wait()`, ✕ ends the child, `$ ▍` prompt box.
4. **Concept split tree:** the-shell node → green `fork()` node → Parent (`wait()`, prints prompt) and Child (`execve()`, becomes `ls`); connectors labeled `pid > 0` and `0`.

## Technical accuracy (never get these wrong)

- The **shell** expands globs like `*.c` *before* the program runs — the program never sees the `*`.
- `fork()` returns child PID to the parent, `0` to the child; the child keeps its PID through `execve()`.
- `execve()` replaces the process image and **never returns on success**.
- `ls -l` uses `lstat()` (not `stat()`), then `write()`; `wait()`/`waitpid()` blocks the parent and provides `$?`.

## Layout rules

- Poster 1600×900; keep the headline column well left of the terminal window so nothing overlaps.
- Crop diagram PNGs to real content height.
- Arrows end **at** box edges, never over text; give SVG labels their own clear space or wrap them in a rounded pill.
- Self-contained, legible at a glance; the three accent colors are the only "brand" the reader tracks.

## On Codex and Gemini CLI

This skill comes from the `muath-toolkit` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/muath-toolkit/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/muath-toolkit/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
