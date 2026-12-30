---
name: muath-toolkit-drawing-set-sheets
description: "Presents a topic as a detailed technical drawing set. Use for: لوحات هندسية, زي صدى, الطريقة التفصيلية."
---

# Drawing-set sheets («لوحات هندسية»)

Turn any subject (a product, a talk, a system, a process) into a set of technical drawing sheets, like the «صدى — DESIGN 001» door set: every page is a sheet in one numbered set, every idea is drawn as a part with dimensions, callouts and a status. The look is the point: quiet, precise, architectural.

Reply in the user's language (usually Arabic). Arabic is the primary language of every sheet; English appears only as small spaced labels.

## 1. Decide the output first

- **Interactive deck** (default for talks): 1920×1080 HTML stage, one sheet per slide, published as an artifact. Ship the same file to the user too, because full screen is blocked inside the artifact frame.
- **Printable set**: A3 landscape (420×297 mm) HTML pages printed to PDF with headless Chromium.
- If the user did not say, ask once with two options, recommending the deck for talks and the PDF for documents to send out.

## 2. Plan the set like a drawing register

Map the content onto sheet types before writing any code. Every set has:

| Sheet | Job | Drawing-set equivalent |
|---|---|---|
| 00 | Cover + index + status key | «فهرس اللوحات والحالات» |
| A-A, B-B… | One section cut per chapter | Section divider |
| Detail NN | One idea per sheet, drawn as a part | «تفصيلة 01 — …» |
| Build-up | The whole thing taken apart in layers | «طبقات البناء (مفككة)» |
| Schedule | Comparison or list as a ruled table | «جدول الأخاديد» |
| Review | Checkpoints, open questions, approvals | «المراجعة الهندسية ونقاط الاعتماد» |

Give every sheet: Arabic title, English label (`DETAIL 03 — THE AGENT LOOP`), sheet number `NN / total`, a status from the key, and (optional) a playful scale such as `1:1` for concepts and `مفكك` for exploded views.

## 3. Tokens (do not invent new colors)

```css
:root{
  --bg:#FFFFFF; --frame:#E7E4DE; --ink:#1B1B1B; --soft:#5E5A55; --muted:#8C867E;
  --card2:#F4F0E9; --line:#D3CBBE; --hatch:#E9E2D6;
  --c1:#9C7547;   /* bronze: rules, axis, dimension lines, accents */
  --c2:#3B2A20;   /* dark walnut: lining, strong parts */
  --wood:#B0895A; /* filled solid parts */
  --fb:'IBM Plex Sans Arabic',sans-serif;
}
```

- Font: IBM Plex Sans Arabic only (300 for the big cover title, 500 for titles, 600 for labels). No second display face.
- Corners: 2-3px at most. No shadows, no gradients, no rounded pills.
- One accent: bronze. Black is used for the «معتمد» tag and number badges.

## 4. Sheet chrome (every sheet)

1. **Frame**: 2px ink border inset 28px from the page edge.
2. **Top-right label**: `font:400 17px; letter-spacing:.28em; color:var(--muted)`, English, `dir="ltr"`.
3. **Title**: 60px weight 500, then a 360px × 2px bronze rule under it that draws in (`scaleX` from the right, 0.9s).
4. **Title block** across the bottom (82px, ink top border, cells split by 1.5px ink lines), RTL order:
   project / chapter / sheet title + English label (centered, widest) / `لوحة NN / total` / status tag / `V01 · date` / audience note. Each cell: value 19px 600 on top, caption 13px muted underneath.
5. **Progress**: a 4px bronze line running along the top frame edge.

## 5. Status key (reuse on tags everywhere)

| Tag | Meaning in the original set | Style |
|---|---|---|
| معتمد / مفهوم | approved, core idea | ink fill, white text |
| مقترح / تفاعلي | proposal, interactive | bronze outline |
| يحتاج مراجعة / تطبيق | needs a hands-on step | beige fill + bronze outline |
| يحتاج اعتماد / مراجعة | depends on something else | dashed ink outline |
| يحتاج قياس / فاصل | context, divider | dotted muted outline |

Always a label as well as the style, so meaning never rests on color alone.

## 6. The drawing vocabulary (SVG)

All drawings are inline SVG with vector lines, never screenshots.

- **Section hatching**: a pattern, used for anything "cut":
  ```html
  <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fff"/><line x1="0" y1="0" x2="0" y2="10" stroke="#C9BFAF" stroke-width="1.4"/></pattern>
  ```
- **Parts**: white fill + 2px ink stroke; solid key parts in `--wood` with a `--c2` outline; metal in `#6E6A64`.
- **Axis / cut line**: bronze dash-dot `stroke-dasharray:26 8 4 8`.
- **Dimension line**: bronze line with 24px end ticks and the value centered above it.
- **Leader callout**: a thin muted line (1.2px) bending once, then the Arabic label (24px 500), the English label (13px spaced) under it, and a status tag under that.
- **Section markers**: 34px circles with the letter (A, B, C…) at both ends of the cut line, with a small filled triangle for the viewing direction.
- **Grooves / counts**: V-notches along a strip, numbered in bronze, e.g. one notch per sheet in a chapter.

### Signature sheet: exploded build-up
Draw the subject as stacked layers (for an AI agent: tools, skills, memory, model). Each layer is a plate on a shared vertical axis with its own callout and status tag, a dimension line over the stack (`4 طبقات = وكيل ذكي`) and a caption with a bronze rule: `طبقات البناء (مفككة)` / `EXPLODED BUILD-UP`. On load the layers start together and slide apart (1.4s, staggered 120ms). This is the one orchestrated motion of the set; everything else only fades or draws its rule.

## 7. Surfaces for normal content

- Cards: 1.5px ink outline, 2px radius, no shadow, a 22px bronze corner bracket at the top-right corner.
- Highlighted card: wood hatch `repeating-linear-gradient(135deg,var(--wood) 0 6px,#A8814F 6px 8px)`, white text.
- Muted card: fine hatch on white.
- Number badges: ink squares (3px radius), white numerals.
- Tables: ruled rows only, labels in a beige column.

## 8. Pitfalls that already bit (check every time)

1. **SVG text in an RTL page**: put `direction:ltr` on the drawing's `<svg>`, then give every Arabic `<text>` `direction="rtl"`, and anchor it with `text-anchor="start"` (that is its right edge). Otherwise mixed strings like «الأدوات · MCP» or «4 طبقات» flip.
2. **Fill overridden by CSS**: a class rule like `.pl{fill:#fff}` beats the `fill="none"` attribute, so outline-only shapes need their own class (`.outl{fill:none}`), or they cover the hatching.
3. **A slide class that is also a layout class** (`.statement`): reset it on the slide (`.slide.statement{max-width:none;margin:0}`), or the title block shrinks with it.
4. **Sandboxed frames** (claude.ai artifacts): wrap `history.replaceState` in try/catch; if `requestFullscreen` is refused, fall back to a presenting mode that hides the controls, with Esc to leave.
5. Units inside Arabic text (`2 GB`) reorder; use Arabic words (جيجا) or `<bdi>`.
6. Keep the title block text short; truncate titles over ~46 characters with an ellipsis.

## 9. Build and check

1. Write the content first (titles, English labels, statuses, sheet order), then the theme, then the drawings.
2. Render every sheet with Playwright at 1920×1080 (A3 at 1587×1123 for print) and look at the screenshots. Check: nothing overlaps the title block, labels sit clear of leader lines and parts, mixed Arabic/English reads in the right order, hatching shows.
3. Test inside a sandboxed iframe (`sandbox="allow-scripts"`, srcdoc) for console errors and that navigation, buttons and presenting mode work.
4. For PDF: `page.pdf({format:'A3', landscape:true, printBackground:true})`, one sheet per page with `break-after:page`.
5. Publish the deck as an artifact, also send the HTML file, and summarize in a few lines what the identity carries over.

## On Codex and Gemini CLI

This skill comes from the `muath-toolkit` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/muath-toolkit/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/muath-toolkit/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
