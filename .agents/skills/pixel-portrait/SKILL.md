---
name: pixel-portrait
description: "Start here for avatars: thinks with him through questions, turns a photo or description into a crisp animated pixel avatar or a drawn illustrated avatar, or gives an existing pixel or illustrated avatar a new backdrop from his own world, tests it at 20 px and has a blind panel judge it. Use for: غير خلفية الأفاتار, ارسمني, أفاتار مرسوم, صورة بكسل, حول صورتي بكسل, أفاتار بكسل, بكسل آرت, pixel portrait, pixel avatar, 8-bit me."
---

> Paths that start with `../../../plugins/design/pixel-portrait` are relative to the folder of this SKILL.md. Turn them into absolute paths before you run a command. If that folder is missing, this skill was installed without the Muath Al-Mutairi marketplace: ask the user to clone https://github.com/Muath477/Marketplace and run `python3 scripts/sync_agent_skills.py --install ~/.agents/skills`.

# Pixel portrait studio

Turns a photo or a written description into a pixel portrait that reads clearly at 20 px and still looks good at 1024 px, or gives an avatar he already has a backdrop that is his. Then it animates, exports every size, and has it judged.

## The path

1. `think-together`: questions with a recommended answer each, until `avatar-brief.md` is complete (workflow `../../../plugins/design/pixel-portrait/workflows/avatar-discovery.js`).
2. `create` or `photo` for a new pixel avatar; `illustrated` for a drawn avatar from his photo through his Canva account; `backdrop` for a new background on an existing avatar.
3. `backdrop-lab` when he wants a backdrop idea nobody else has (workflow `../../../plugins/design/pixel-portrait/skills/backdrop-lab/SKILL.md`).
4. `palette` for comfortable colors, matched to his site when he has one.
5. `small-size`: the 20 px circle test on GitHub light and dark.
6. `avatar-panel`: four blind reviewers (workflow `../../../plugins/design/pixel-portrait/skills/avatar-panel/SKILL.md`).
7. `animate` and `export`.

## Quick start when he wants it fast

Ask in one short message (Arabic if he writes Arabic), with choices:
1. **Source**: a photo path, a description, or a folder of photos for a team.
2. **Mood**: calm and modern (`clean`), game-like (`retro`), loud icon (`bold`) or the four-green handheld (`gameboy`).
3. **Background**: dusk gradient, starry night, solid or transparent.
4. **Where it goes**: portfolio, GitHub, LinkedIn, WhatsApp, a team page. This decides the exports and whether to animate.
5. **Name and role** in Latin letters, for the social card (Arabic text goes on the web page as real text, not inside the image).

If he says "you choose", take `clean`, dusk, face framing, and animate.

## Route

| Request | Skill | Workflow |
|---|---|---|
| A photo, full studio quality | `create` | `../../../plugins/design/pixel-portrait/workflows/photo-to-pixel.js` |
| A photo, one quick render | `photo` | none |
| A description with no photo | `create` | `../../../plugins/design/pixel-portrait/workflows/prompt-to-pixel.js` |
| A folder of team photos | `create` | `../../../plugins/design/pixel-portrait/workflows/batch-team-pack.js` |
| Compare looks | `styles` | none |
| Make it move | `animate` | none |
| Sizes and cards | `export` | none |
| Check a pixel image | `check` | none |
| Questions first | `think-together` | `../../../plugins/design/pixel-portrait/workflows/avatar-discovery.js` |
| Drawn (illustrated) avatar from a photo | `illustrated` | none |
| New backdrop for any avatar | `backdrop` | none |
| Original backdrop ideas | `backdrop-lab` | `../../../plugins/design/pixel-portrait/skills/backdrop-lab/SKILL.md` |
| Comfortable colors | `palette` | none |
| Does it read at 20 px | `small-size` | none |
| Blind review | `avatar-panel` | `../../../plugins/design/pixel-portrait/skills/avatar-panel/SKILL.md` |

## Tools

The `pixel-studio` MCP server has: `list_styles_and_palettes`, `convert_photo_to_pixel`, `make_variants`, `render_pixel_matrix`, `animate_avatar`, `export_avatar_pack`, `make_contact_sheet`, `audit_pixel_image`, `cut_plain_background`, `make_backdrops`, `thumb_check`, `make_palette`, `check_palette`. The same tools run from the shell:

```bash
python3 ../../../plugins/design/pixel-portrait/mcp/run_tool.py <tool_name> '<json arguments>'
```

Needs `pip install pillow numpy`. Face framing also uses `opencv-python-headless` (version 4); without it the crop falls back to the upper middle of the photo.

## Quality bar

Nothing reaches him until `audit_pixel_image` says PASS on `avatar_512.png`: whole-number pixel blocks, no half-transparent edges, colors within the limit, no lonely pixels on undithered styles. Show the final preview image, then the file list. A backdrop also needs `thumb_check` to pass.

## Rules

- A real person's photo stays on his machine. The one exception is `illustrated`: after his clear yes, his photo goes to his own Canva account, and nowhere else.
- Never draw a known character, mascot or brand figure.
- Write outputs to a new folder he names, or `pixel-out/` next to the photo.

## Other skills in this plugin

Read the file of the one that fits the request, then follow it.

- `animate`: `../../../plugins/design/pixel-portrait/skills/animate/SKILL.md`
- `avatar-panel`: `../../../plugins/design/pixel-portrait/skills/avatar-panel/SKILL.md`
- `backdrop`: `../../../plugins/design/pixel-portrait/skills/backdrop/SKILL.md`
- `backdrop-lab`: `../../../plugins/design/pixel-portrait/skills/backdrop-lab/SKILL.md`
- `check`: `../../../plugins/design/pixel-portrait/skills/check/SKILL.md`
- `create`: `../../../plugins/design/pixel-portrait/skills/create/SKILL.md`
- `export`: `../../../plugins/design/pixel-portrait/skills/export/SKILL.md`
- `illustrated`: `../../../plugins/design/pixel-portrait/skills/illustrated/SKILL.md`
- `palette`: `../../../plugins/design/pixel-portrait/skills/palette/SKILL.md`
- `photo`: `../../../plugins/design/pixel-portrait/skills/photo/SKILL.md`
- `small-size`: `../../../plugins/design/pixel-portrait/skills/small-size/SKILL.md`
- `styles`: `../../../plugins/design/pixel-portrait/skills/styles/SKILL.md`
- `think-together`: `../../../plugins/design/pixel-portrait/skills/think-together/SKILL.md`

## On Codex and Gemini CLI

This skill comes from the `pixel-portrait` plugin. Where it says to run an agent, read `../../../plugins/design/pixel-portrait/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/pixel-portrait/workflows/<workflow>.js` and follow its phases in order. MCP tools are listed in `docs/cross-platform.md`.
