# Partner plugins

Plugins from other authors, listed by their own repo. The pinned commit of each is in the marketplace file. They are installed from their source, not copied here.

| Plugin | Author and repo | License | What it adds | How to call it | Use it for |
|---|---|---|---|---|---|
| `teach` | Matt Pocock, `mattpocock/skills` | MIT | a teacher across many sessions: mission, lessons, learning records, resources | `/teach`, `/wait-what` | a course over weeks; `wait-what` re-explains the last answer simply |
| `eli5` | Thariq Shihipar, `anthropics/claude-plugins-community` | MIT | a dead-simple HTML picture explainer | `/eli5 <topic>` | one idea in pictures |
| `visual-explainer` | nicobailon, `nicobailon/visual-explainer` | MIT | HTML pages with diagrams, comparison tables and slides | skill `visual-explainer` | comparing options, explaining a plan |
| `obsidian-visual-skills` | Axton Liu, `axtonliu/axton-obsidian-visual-skills` | MIT | Excalidraw, Mermaid and Obsidian Canvas from text | skills `excalidraw-diagram`, `mermaid-visualizer`, `obsidian-canvas-creator` | mind maps and notes in Obsidian |
| `learning-opportunities` | Dr. Cat Hicks, `DrCatHicks/learning-opportunities` | CC-BY-4.0 | short exercises to understand code written with AI help | skill `learning-opportunities` | learning from your own commits |

## Cautions

- `teach` writes its files in the working folder; start it in a folder kept for one course.
- `eli5` and `visual-explainer` write HTML files; `visual-explainer` bundles scripts.
- Left out on purpose: output-style plugins that change every session's tone, script-heavy diagram kits, and research plugins that need paid keys. `research-flow` already covers research.
