# Partner plugins

Plugins from other authors, listed in this marketplace by their own repo. The pinned commit of each is in the marketplace file. They are installed from their source, not copied here. Each has its own license and author.

| Plugin | Author and repo | License | What it adds | How to call it | Use it for |
|---|---|---|---|---|---|
| `frontend-design` | Anthropic, `anthropics/claude-plugins-official` | Apache-2.0 | a bold, distinct look for new frontend work | skill `frontend-design` | one extra direction on a new page |
| `ui-ux-pro-max` | nextlevelbuilder, `nextlevelbuilder/ui-ux-pro-max-skill` | MIT | a local base of 80 styles, 194 product palettes, 74 font pairs, 141 UX rules and 23 stacks, plus skills `design-system`, `brand`, `banner-design` and `slides` | skill `ui-ux-pro-max` | candidates in market and token steps, a stack rule during the build |
| `impeccable` | Paul Bakaus, `pbakaus/impeccable` | Apache-2.0 | 24 design commands and an anti-pattern detector | `/impeccable audit <target>`, `/impeccable critique <target>` | second opinion on a built page |
| `taste-skill` | leonxlnx, `Leonxlnx/taste-skill` | MIT | one design experiment from the brief, checked in a local browser | skill `taste-skill` | one extra direction, landing pages |
| `hallmark` | Nutlope, `Nutlope/hallmark` | MIT | themes and a lint for AI-looking pages | `/hallmark audit <path>` | second opinion on a built page |
| `unslop` | Damir Sokolovsky, `heydamir/unslop` | CC-BY-4.0 | turns AI-looking UI into a designed interface | skill `unslop` | second opinion on a page that looks generated |
| `emil` | Emil Kowalski, `emilkowalski/skills` | MIT | animation, gestures and design-engineering polish | skills `emil-design-eng`, `improve-animations` | the one moment that must feel alive |
| `shadcn` | shadcn, `shadcn-ui/ui` | MIT | how to build with shadcn/ui components | skill `shadcn` | React projects on shadcn/ui |
| `design` | Anthropic, `anthropics/knowledge-work-plugins` | Apache-2.0 | critique, design system, UX copy, accessibility, research, handoff | skills `design-critique`, `accessibility-review`, `design-handoff` | second opinion, handoff to developers |
| `web-quality-skills` | Addy Osmani, `addyosmani/web-quality-skills` | MIT | Lighthouse, Core Web Vitals, WCAG 2.2 measured | skills `web-quality-audit`, `accessibility` | speed and quality before launch |
| `accessibility-agents` | Community Access, `Community-Access/accessibility-agents` | MIT | WCAG 2.2 AA specialist team | skill `accessibility-lead` | deep accessibility review |
| `ui-design` | Seth Hobson, `wshobson/agents` | MIT | iOS, Android, React Native and web component patterns | skills `mobile-ios-design`, `mobile-android-design` | mobile apps |
| `figma` | Figma, `figma/mcp-server-guide` | no license file | Figma MCP server and design-to-code skills | skills `figma-design-to-code`, `figma-generate-design` | moving screens to and from Figma |
| `canva` | Canva, `canva-sdks/canva-skills` | Apache-2.0 | Canva MCP and design skills | skills `canva-design-feedback`, `canva-brand-check` | marketing visuals in the product palette |

## Cautions

- `accessibility-agents` adds hooks that stop UI edits until its lead has reviewed. Turn it on only for an accessibility pass.
- `ui-ux-pro-max` runs a local Python search script. Read it once before the first run. Use the smallest search that fits: `--design-system` once for a new product, `--domain` for one concern, `--stack` for one implementation question. Two to five words per query, one intent. Check the top result fits the product and platform, retry once with a narrower query, and if it still misses, write `ما لقيت` and keep nothing from it.
- `figma` and `canva` need their own accounts and connectors.
- Pinned commits are the versions checked when the marketplace was built. Before raising a pin, read what changed.
- `impeccable` adds session hooks of its own. If it slows a session, turn it off between design jobs.
