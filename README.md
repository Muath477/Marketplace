# Muath's Marketplace: every field

43 Claude plugins picked by **Muath Al-Mutairi** ([@Muath477](https://github.com/Muath477)) for students and anyone who wants one marketplace that covers every field: jobs, design, learning, content and engineering from Muath's own plugins, Arabic first, plus files, data, finance, marketing, product, legal, sales, small business, productivity, HR, operations and support from Anthropic, and partner plugins from other authors. Every outside plugin is installed from its own repository at a checked commit.

This is the `muath-all` branch of [Muath477/Marketplace](https://github.com/Muath477/Marketplace). The `main` branch keeps the original marketplace.

## What's new

- **Maestro**, a new front door for every field: tell it a goal in Arabic or English, and it picks the plugin, starts it, or runs a full launch kit across fields (idea score, message, poster, deck, ad, LinkedIn post, CV line) with one brief checked in every file. It brings 2 workflows, 5 agents, an MCP server with 4 tools, a monitor, an output style and a theme.
- **All 17 of Muath's plugins upgraded.** Each has a new flagship workflow built the same way: blind parallel drafts, refuters who must agree before a finding stays, a fix loop of at most three rounds that stops when nothing improves, and structured results. Each also has settings you can change, new MCP tools where they help, and eval cases.
- **Writing styles** you can switch on: `saudi-colleague`, `kid-simple`, `exam-card`, `recruiter-ready`, `speaker-notes`, `iq-study`, `maestro-brief`.
- In numbers: 288 skills, 83 agents, 69 workflows and 36 eval cases across Muath's 18 plugins.

Workflows, monitors and themes run in Claude Code. On claude.ai and the phone, each launching skill follows the same steps with the agents.

## Install

In Claude Code:

```text
/plugin marketplace add Muath477/Marketplace#muath-all
/plugin install wazifa@muath-all
```

Then install what you need the same way: `/plugin install <name>@muath-all`. Install only the fields you use. `uiux-studio` brings `ui-ux` with it, and `fahm` brings `iq` and `eli12`.

## ابدأ من هنا

| المجال | البلوقن | اكتب مثلاً |
|---|---|---|
| ما تدري وش تستخدم، أو تبي إطلاق كامل | `/maestro` | «جهز لي إطلاق كامل لمشروعي» |
| الوظيفة والسيرة ولينكدإن | `/wazifa` | «هذي سيرتي، سو لي كل شي» |
| اختبار فكرة مشروع | `/wazifa:id` | «عندي فكرة تطبيق، اختبرها» |
| تصميم الواجهات | `/uiux-studio` | فكرة التطبيق في فقرة |
| المذاكرة وفهم أي موضوع | `/fahm` أو `/iq` | «اشرح لي كيف يشتغل الـ RAG» |
| البحث بالمصادر | `/research-flow` | السؤال اللي تبي تبحث فيه |
| الكتابة بأسلوب بشري | `/human-voice` | النص اللي تبي تحسّنه |
| فيديو إعلاني | `/ad-montage` | المنتج ووين بينزل الإعلان |
| البوسترات | `/poster` | المناسبة والمقاس |
| العروض التقديمية | `/presentation` | الموضوع والجمهور والوقت |
| البرمجة | `/code` | الميزة أو الخطأ |
| قيت هب | `/github` | «رتب ريبوهاتي» أو «سو PR» |
| البرومبتات | `/prompt-engineering` | البرومبت اللي تبي تبنيه أو تصلحه |
| مناقشة المشروع | `/project-mentor` | «اسألني عن مشروعي» |
| ملفات Word وExcel وPowerPoint وPDF | `document-skills` | «سو لي جدول Excel بالمصاريف» |
| تحليل البيانات | `data` | «حلل هذا الملف وطلع لي رسم» |
| المحاسبة والمالية | `finance` | «سو لي قائمة دخل من هذي الأرقام» |
| التسويق | `marketing` | «خطة حملة لمشروعي» |
| إدارة المنتج | `product-management` | «اكتب لي spec لهالميزة» |
| القانون والعقود | `legal` | «راجع هذا العقد» |
| المبيعات | `sales` | «جهزني لمكالمة مع عميل» |
| مشروعك الصغير | `small-business` | «سو لي فاتورة وخطة محتوى» |
| تنظيم المهام | `productivity` | «رتب مهامي اليوم» |
| الموارد البشرية | `human-resources` | «اكتب إعلان وظيفة» |
| العمليات | `operations` | «وثّق هذي العملية» |
| خدمة العملاء | `customer-support` | «اكتب رد على هذي الشكوى» |

## Hub

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `maestro` | One front door for every field: routes any goal to the right plugin and runs cross-field launch kits and plans, with one brief checked in every file. | Muath Al-Mutairi | [`plugins/hub/maestro`](plugins/hub/maestro) | MIT |

## Jobs

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `wazifa` | The whole job search in Arabic and English: CV built in the order HR reads it, one CV per job, applying after your approval, interviews, LinkedIn and GitHub. Also tests startup ideas (score out of 50, market research, cheapest test) and writes in your own human voice. | Muath Al-Mutairi | [`plugins/jobs/wazifa`](plugins/jobs/wazifa) | MIT |
| `job-hunt-skills` | Claim check for invented facts, resume audit, company research, cover letters and interview coach. | Remotivated | [Remotivated/job-hunt-skills/plugins/job-hunt-skills](https://github.com/Remotivated/job-hunt-skills/tree/main/plugins/job-hunt-skills) | MIT |
| `resume-skills` | 22 resume skills: ATS check, numbers in bullets, job post analysis, copy-ready form answers, salary and offer preparation. | Param Choudhary | [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills) | MIT |
| `swe-interview-coach` | Software interview practice: STAR stories, system design on a local canvas, coding mocks with a local test harness. | kirilxd | [kirilxd/swe-interview-coach](https://github.com/kirilxd/swe-interview-coach) | MIT |
| `algo-sensei` | Data structures and LeetCode mentor with progressive hints and mock rounds. | karanb192 | [karanb192/algo-sensei](https://github.com/karanb192/algo-sensei) | MIT |

## Design

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `ui-ux` | Arabic-first interface design from the first scan to finished screens: live market research, three directions, locked tokens, measured browser checks and six independent checkers. | Muath Al-Mutairi | [`plugins/design/ui-ux`](plugins/design/ui-ux) | MIT |
| `uiux-studio` | The expert front door: turns an idea into a brief and built screens through ui-ux, then gathers verified second opinions from the partner plugins you installed. | Muath Al-Mutairi | [`plugins/design/uiux-studio`](plugins/design/uiux-studio) | MIT |
| `frontend-design` | Anthropic's skill for distinct, production-grade frontend work that avoids generic AI looks. | Anthropic | [anthropics/claude-plugins-official/plugins/frontend-design](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) | Apache-2.0 |
| `impeccable` | One skill with 24 design commands, such as audit, critique, polish and typeset, and an anti-pattern detector. | Paul Bakaus | [pbakaus/impeccable/plugin](https://github.com/pbakaus/impeccable/tree/main/plugin) | Apache-2.0 |
| `ui-ux-pro-max` | Searchable local base of UI styles, palettes, font pairings, charts and stack rules. | nextlevelbuilder | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT |
| `web-quality-skills` | Measured Lighthouse, Core Web Vitals, WCAG 2.2, SEO and best-practice checks. | Addy Osmani | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) | MIT |
| `figma` | Figma MCP server and skills for design-to-code and code-to-design. Needs a Figma account. | Figma | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) | see its repository |
| `canva` | Canva MCP and skills to create, edit, resize and brand-check designs. Needs a Canva account. | Canva | [canva-sdks/canva-skills/plugins/canva](https://github.com/canva-sdks/canva-skills/tree/main/plugins/canva) | Apache-2.0 |

## Learning

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `fahm` | Front door: organizes the idea into questions, sends it to iq, and ends with the gist in three lines and one drawing. | Muath Al-Mutairi | [`plugins/learning/fahm`](plugins/learning/fahm) | MIT |
| `iq` | Studies a topic: research by a team of agents, explanation with drawings first in a human voice, sources at the end of the page. | Muath Al-Mutairi | [`plugins/learning/iq`](plugins/learning/iq) | MIT |
| `research-flow` | Research across websites, GitHub and public posts, with every claim checked against its source. | Muath Al-Mutairi | [`plugins/learning/research-flow`](plugins/learning/research-flow) | MIT |
| `eli12` | Explains any topic, error or code so a 12-year-old gets it, in simple Arabic with everyday examples, plus a mini quiz. | Muath Al-Mutairi | [`plugins/learning/eli12`](plugins/learning/eli12) | MIT |
| `study-brief` | Explains academic topics from trusted sources in short, exam-ready Arabic, with comparisons and drills. | Muath Al-Mutairi | [`plugins/learning/study-brief`](plugins/learning/study-brief) | MIT |
| `human-voice` | Natural human writing in Arabic or English in your own voice, with a style check. | Muath Al-Mutairi | [`plugins/learning/human-voice`](plugins/learning/human-voice) | MIT |
| `teach` | A teacher across many sessions: mission, lessons, learning records and resources. Includes wait-what to re-explain an answer simply. | Matt Pocock | [mattpocock/skills/skills/productivity](https://github.com/mattpocock/skills/tree/main/skills/productivity) | MIT |
| `visual-explainer` | HTML pages with diagrams, comparison tables, slides and data tables. | nicobailon | [nicobailon/visual-explainer/plugins/visual-explainer](https://github.com/nicobailon/visual-explainer/tree/main/plugins/visual-explainer) | MIT |
| `learning-opportunities` | Short science-based exercises to understand code written with AI help. | Dr. Cat Hicks | [DrCatHicks/learning-opportunities/learning-opportunities](https://github.com/DrCatHicks/learning-opportunities/tree/main/learning-opportunities) | CC-BY-4.0 |

## Content

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `ad-montage` | A full montage studio for any product, service, place or event: idea, hook, script, build, captions, every size and an independent check. | Muath Al-Mutairi | [`plugins/content/ad-montage`](plugins/content/ad-montage) | MIT |
| `poster` | Arabic and English posters for any topic, for print and social media: idea, words, design, measured checks and motion versions. | Muath Al-Mutairi | [`plugins/content/poster`](plugins/content/poster) | MIT |
| `presentation` | Make a presentation on any topic: storyline, slides, speaker notes, Arabic design, measured checks, PDF and PowerPoint. | Muath Al-Mutairi | [`plugins/content/presentation`](plugins/content/presentation) | MIT |

## Engineering

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `code` | Write, review, simplify and debug short beginner-readable code, with a five-reviewer check before handover. | Muath Al-Mutairi | [`plugins/engineering/code`](plugins/engineering/code) | MIT |
| `github` | GitHub and git in one place under your own name only: account, profile, repos, commits, pull requests, issues and releases. | Muath Al-Mutairi | [`plugins/engineering/github`](plugins/engineering/github) | MIT |
| `prompt-engineering` | Write, improve, fix and test prompts, explained simply for beginners in Arabic. | Muath Al-Mutairi | [`plugins/engineering/prompt-engineering`](plugins/engineering/prompt-engineering) | MIT |
| `project-mentor` | Asks you about your project like a technical expert, a mentor or an everyday person, and prepares you for the defense. | Muath Al-Mutairi | [`plugins/engineering/project-mentor`](plugins/engineering/project-mentor) | MIT |
| `muath-toolkit` | Seven separate helpers: codebase map, file translation, technical drawing sets, blog visuals, startup planning, library docs and skill search. | Muath Al-Mutairi | [`plugins/engineering/muath-toolkit`](plugins/engineering/muath-toolkit) | MIT |

## Files

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `document-skills` | Anthropic's file skills: create, read and edit Word, Excel, PowerPoint and PDF files with formulas, tracked changes, forms and layouts kept. | Anthropic | [anthropics/skills](https://github.com/anthropics/skills) | see its repository |

## Data

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `data` | Anthropic's data plugin: explore a dataset, write SQL, statistics, charts and dashboards, and check the numbers before you share them. | Anthropic | [anthropics/knowledge-work-plugins/data](https://github.com/anthropics/knowledge-work-plugins/tree/main/data) | Apache-2.0 |

## Finance

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `finance` | Anthropic's finance plugin: journal entries, reconciliation, financial statements, variance analysis and month-end close. | Anthropic | [anthropics/knowledge-work-plugins/finance](https://github.com/anthropics/knowledge-work-plugins/tree/main/finance) | Apache-2.0 |

## Marketing

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `marketing` | Anthropic's marketing plugin: campaign plans, content drafts, email sequences, SEO audits, competitor briefs and performance reports. | Anthropic | [anthropics/knowledge-work-plugins/marketing](https://github.com/anthropics/knowledge-work-plugins/tree/main/marketing) | Apache-2.0 |

## Product

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `product-management` | Anthropic's product plugin: feature specs, roadmaps, sprint planning, user research synthesis and stakeholder updates. | Anthropic | [anthropics/knowledge-work-plugins/product-management](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management) | Apache-2.0 |

## Legal

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `legal` | Anthropic's legal plugin: contract review, NDA triage, risk assessment and compliance checks. A first pass, not legal advice. | Anthropic | [anthropics/knowledge-work-plugins/legal](https://github.com/anthropics/knowledge-work-plugins/tree/main/legal) | Apache-2.0 |

## Business

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `sales` | Anthropic's sales plugin: account research, call prep and follow-up, outreach drafts, pipeline and deal reviews. | Anthropic | [anthropics/knowledge-work-plugins/sales](https://github.com/anthropics/knowledge-work-plugins/tree/main/sales) | Apache-2.0 |
| `small-business` | Anthropic's small business plugin: cash flow, invoices, payroll prep, proposals, social content and growth checks for a small shop or startup. | Anthropic | [anthropics/knowledge-work-plugins/small-business](https://github.com/anthropics/knowledge-work-plugins/tree/main/small-business) | Apache-2.0 |
| `human-resources` | Anthropic's HR plugin: job posts, interview kits, onboarding plans, performance reviews and policy questions. | Anthropic | [anthropics/knowledge-work-plugins/human-resources](https://github.com/anthropics/knowledge-work-plugins/tree/main/human-resources) | Apache-2.0 |
| `operations` | Anthropic's operations plugin: process documents, runbooks, risk assessments, vendor reviews and status reports. | Anthropic | [anthropics/knowledge-work-plugins/operations](https://github.com/anthropics/knowledge-work-plugins/tree/main/operations) | Apache-2.0 |
| `customer-support` | Anthropic's support plugin: ticket triage, reply drafts, escalations and a knowledge base. | Anthropic | [anthropics/knowledge-work-plugins/customer-support](https://github.com/anthropics/knowledge-work-plugins/tree/main/customer-support) | Apache-2.0 |

## Productivity

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `productivity` | Anthropic's productivity plugin: task lists, daily planning and a memory of the context that matters to you. | Anthropic | [anthropics/knowledge-work-plugins/productivity](https://github.com/anthropics/knowledge-work-plugins/tree/main/productivity) | Apache-2.0 |

Some Anthropic plugins list connectors for paid services such as Snowflake or HubSpot. You can skip them: the skills also work on files you attach or paste.

Left out on purpose: plugins that apply for jobs on their own, send messages in bulk, upload a CV to a third party, or block edits with hooks.

## Layout

```text
.claude-plugin/marketplace.json   the list of every plugin
plugins/hub/                      maestro
plugins/jobs/                     wazifa
plugins/design/                   ui-ux, uiux-studio
plugins/learning/                 fahm, iq, research-flow, eli12, study-brief, human-voice
plugins/content/                  ad-montage, poster, presentation
plugins/engineering/              code, github, prompt-engineering, project-mentor, muath-toolkit
```

## License

Muath's plugins are MIT, see [LICENSE](LICENSE). Every outside plugin keeps its own license in its repository.
