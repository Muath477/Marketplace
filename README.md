# Muath's Marketplace

Claude plugins built by **Muath Al-Mutairi** ([@Muath477](https://github.com/Muath477)), Arabic first, in ten fields: job search, UI/UX design, learning, content, engineering, business and startups, data, marketing, productivity and teaching. Each field has its own core plugins written here, plus partner plugins from other authors, each installed from its own repository at a checked commit.

## Install

In the Claude app, open **Plugins**, choose **Add marketplace** and enter:

```text
Muath477/Marketplace
```

In Claude Code:

```text
/plugin marketplace add Muath477/Marketplace
/plugin install wazifa@muath
/plugin install uiux-studio@muath
/plugin install fahm@muath
/plugin install poster@muath
/plugin install id@muath
/plugin install riyada@muath
/plugin install bayan@muath
/plugin install taswiq@muath
/plugin install injaz@muath
/plugin install qudurat@muath
/plugin install lugha@muath
/plugin install mualim@muath
/plugin install matjar@muath
```

On Claude Code 2.1.275 or later, one line adds the marketplace and the plugin together:

```text
/plugin install wazifa --marketplace Muath477/Marketplace
```

Install only the field you need. `uiux-studio` brings `ui-ux` with it, and `fahm` brings `iq` and `eli12`.


## Codex and Gemini CLI

The same skills work in Codex and Gemini CLI through the open Agent Skills standard. They live in `.agents/skills/`, generated from the plugins by `scripts/sync_agent_skills.py`. See [docs/cross-platform.md](docs/cross-platform.md).

نفس المهارات تشتغل في Codex وGemini CLI من مجلد `.agents/skills/`. التفاصيل في [docs/cross-platform.md](docs/cross-platform.md).

## Start here

| Field | Start with | Write something like |
|---|---|---|
| Job search | `/wazifa` | «هذي سيرتي، سو لي كل شي» |
| UI/UX design | `/uiux-studio` | the product idea in one paragraph |
| Learning | `/fahm`, or `/iq` for a topic | «اشرح لي كيف يشتغل الـ RAG» |
| Video ads | `/ad-montage` | the product and where the ad will run |
| Posters | `/poster` | the event or offer and the size |
| Presentations | `/presentation` | the topic, the audience and the time |
| GitHub | `/github` | «رتب ريبوهاتي» or «سو PR» |
| Prompts | `/prompt-engineering` | the prompt you want to build or fix |
| Project defense | `/project-mentor` | «اسألني عن مشروعي» |
| Helpers | `/muath-toolkit` | lists its seven helpers |
| Ideas | `/id` | «عندي فكرة» or «فكر معي» |
| Startups | `/riyada` | the idea in one line |
| Data | `/bayan` | attach a CSV and the decision it should help |
| Marketing | `/taswiq` | what you sell, to whom, the monthly budget |
| Daily work | `/injaz` | «رتب يومي» or «جهزني لاجتماع الساعة 10» |
| Qudurat, Tahsili, STEP | `/qudurat` | the exam, its date and what feels hardest |
| English | `/lugha` | your goal and the minutes you have a day |
| Teaching | `/mualim` | subject, grade, lesson and a photo of the page |
| Online store | `/matjar` | Salla, Zid or Shopify and what hurts most |

## Layout

```text
.claude-plugin/marketplace.json   the list of every plugin
plugins/jobs/                     wazifa
plugins/design/                   ui-ux, uiux-studio, portfolio-studio, pixel-portrait
plugins/learning/                 fahm, iq, research-flow, eli12, study-brief, human-voice, qudurat, lugha
plugins/content/                  ad-montage, poster, presentation
plugins/engineering/              github, prompt-engineering, project-mentor, muath-toolkit
plugins/business/                 id, riyada, matjar
plugins/data/                     bayan
plugins/marketing/                taswiq
plugins/productivity/             injaz
plugins/teaching/                 mualim
```

## Job search

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `wazifa` | The whole job search in Arabic and English: CV built in the order HR reads it, one CV per job, job search, applying after your approval, interviews and practice, offers, LinkedIn and GitHub, and a second opinion on the CV from installed partners without adding a fact | Muath Al-Mutairi | [`plugins/jobs/wazifa`](plugins/jobs/wazifa) | MIT |

Partners:

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `career-ops` | Scores job posts in an A to H report from 1 to 5, tailors the CV and tracks applications. Its session hook installs its Node packages | santifer | [career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops) | MIT |
| `job-hunt-skills` | Claim check for invented facts, resume audit, company research, cover letters and interview coach | Remotivated | [Remotivated/job-hunt-skills](https://github.com/Remotivated/job-hunt-skills) | MIT |
| `resume-skills` | 22 resume skills: ATS check, numbers in bullets, job post analysis, copy-ready form answers, salary and offer preparation | Param Choudhary | [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills) | MIT |
| `hiring-panel` | Seven readers try to reject the CV, then it is rebuilt. Costs more tokens | Alex Chen | [alexyc9381/hiring-panel-skill](https://github.com/alexyc9381/hiring-panel-skill) | MIT |
| `swe-interview-coach` | Software interview practice: STAR stories, system design on a local canvas, coding mocks with a local test harness | kirilxd | [kirilxd/swe-interview-coach](https://github.com/kirilxd/swe-interview-coach) | MIT |
| `algo-sensei` | Data structures and LeetCode mentor with progressive hints and mock rounds | karanb192 | [karanb192/algo-sensei](https://github.com/karanb192/algo-sensei) | MIT |

Left out on purpose: plugins that submit applications on their own, send LinkedIn invites in bulk, or upload the CV to a third party.

## UI/UX design

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `ui-ux` | Arabic-first interface design from the first scan to finished screens: live market research, three directions, locked tokens, measured browser checks and six independent checkers | Muath Al-Mutairi | [`plugins/design/ui-ux`](plugins/design/ui-ux) | MIT |
| `uiux-studio` | The expert front door: turns an idea into a brief and built screens through ui-ux, then gathers verified second opinions from the partner plugins you installed | Muath Al-Mutairi | [`plugins/design/uiux-studio`](plugins/design/uiux-studio) | MIT |
| `portfolio-studio` | Arabic-first developer portfolio that thinks with you: discovery questions, checkable proof from your repos, an idea lab with a cliché hunter, comfortable palettes, interactive layouts and a blind expert panel | Muath Al-Mutairi | [`plugins/design/portfolio-studio`](plugins/design/portfolio-studio) | MIT |
| `pixel-portrait` | Avatars that are yours: questions first, crisp animated pixel avatars, new backdrops from your own world, a 16 px circle test and a blind review panel | Muath Al-Mutairi | [`plugins/design/pixel-portrait`](plugins/design/pixel-portrait) | MIT |

Partners:

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `frontend-design` | Anthropic's skill for distinct, production-grade frontend work that avoids generic AI looks | Anthropic | [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Apache-2.0 |
| `ui-ux-pro-max` | Searchable local base of UI styles, palettes, font pairings, charts and stack rules | nextlevelbuilder | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT |
| `impeccable` | One skill with 24 design commands, such as audit, critique, polish and typeset, and an anti-pattern detector | Paul Bakaus | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 |
| `taste-skill` | One design experiment drawn from the brief, checked in a local browser. Websites, landing pages and dashboards | leonxlnx | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | MIT |
| `hallmark` | Themes and an audit for pages that should look designed, not generated | Nutlope | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | MIT |
| `unslop` | Turns AI-looking UI into a designed interface with its own character | Damir Sokolovsky | [heydamir/unslop](https://github.com/heydamir/unslop) | CC-BY-4.0 |
| `emil` | Animation, motion, gestures and design-engineering polish | Emil Kowalski | [emilkowalski/skills](https://github.com/emilkowalski/skills) | MIT |
| `shadcn` | How to build and compose interfaces with shadcn/ui components | shadcn | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | MIT |
| `design` | Anthropic's design plugin: critique, design system, UX copy, accessibility review, research synthesis and handoff | Anthropic | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Apache-2.0 |
| `web-quality-skills` | Measured Lighthouse, Core Web Vitals, WCAG 2.2, SEO and best-practice checks | Addy Osmani | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) | MIT |
| `accessibility-agents` | WCAG 2.2 AA specialist team. Its hooks stop UI edits until review, so turn it on for an accessibility pass only | Community Access | [Community-Access/accessibility-agents](https://github.com/Community-Access/accessibility-agents) | MIT |
| `ui-design` | iOS, Android, React Native and web component design patterns | Seth Hobson | [wshobson/agents](https://github.com/wshobson/agents) | MIT |
| `figma` | Figma MCP server and skills for design-to-code and code-to-design. Needs a Figma account | Figma | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) | no license file |
| `canva` | Canva MCP and skills to create, edit, resize and brand-check designs. Needs a Canva account | Canva | [canva-sdks/canva-skills](https://github.com/canva-sdks/canva-skills) | Apache-2.0 |

## Learning

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `fahm` | Front door: organizes the idea into questions, sends it to iq, and ends with the gist in three lines and one drawing | Muath Al-Mutairi | [`plugins/learning/fahm`](plugins/learning/fahm) | MIT |
| `iq` | Studies a topic: research by a team of agents, explanation with drawings first in a human voice, sources at the end of the page | Muath Al-Mutairi | [`plugins/learning/iq`](plugins/learning/iq) | MIT |
| `research-flow` | Research across websites, GitHub and public posts, with every claim checked against its source | Muath Al-Mutairi | [`plugins/learning/research-flow`](plugins/learning/research-flow) | MIT |
| `eli12` | Explains any topic, error or code so a 12-year-old gets it, in simple Arabic with everyday examples, plus a mini quiz | Muath Al-Mutairi | [`plugins/learning/eli12`](plugins/learning/eli12) | MIT |
| `study-brief` | Explains academic topics from trusted sources in short, exam-ready Arabic, with comparisons and drills | Muath Al-Mutairi | [`plugins/learning/study-brief`](plugins/learning/study-brief) | MIT |
| `human-voice` | Natural human writing in Arabic or English in your own voice, with a style check | Muath Al-Mutairi | [`plugins/learning/human-voice`](plugins/learning/human-voice) | MIT |
| `qudurat` | Qudurat (GAT), Tahsili and STEP prep: level check, a plan to the exam date, original questions solved blind by a second agent, explained mistakes, spaced review and mock tests | Muath Al-Mutairi | [`plugins/learning/qudurat`](plugins/learning/qudurat) | MIT |
| `lugha` | English for Arabic speakers from the letters to STEP and IELTS level: grammar by contrast with Arabic, the sounds Arabic speakers mix up, spaced vocabulary and writing fixes | Muath Al-Mutairi | [`plugins/learning/lugha`](plugins/learning/lugha) | MIT |

Partners:

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `teach` | A teacher across many sessions: mission, lessons, learning records and resources. Includes wait-what to re-explain an answer simply | Matt Pocock | [mattpocock/skills](https://github.com/mattpocock/skills) | MIT |
| `eli5` | A dead-simple HTML picture explainer: big visuals, few words | Thariq Shihipar | [anthropics/claude-plugins-community](https://github.com/anthropics/claude-plugins-community) | MIT |
| `visual-explainer` | HTML pages with diagrams, comparison tables, slides and data tables | nicobailon | [nicobailon/visual-explainer](https://github.com/nicobailon/visual-explainer) | MIT |
| `obsidian-visual-skills` | Excalidraw, Mermaid and Obsidian Canvas diagrams and mind maps from text | Axton Liu | [axtonliu/axton-obsidian-visual-skills](https://github.com/axtonliu/axton-obsidian-visual-skills) | MIT |
| `learning-opportunities` | Short science-based exercises to understand code written with AI help | Dr. Cat Hicks | [DrCatHicks/learning-opportunities](https://github.com/DrCatHicks/learning-opportunities) | CC-BY-4.0 |
| `recursive-research` | Deep research in any field with ranked sources, decisions tested by inversion, and notes saved to disk so a long run survives context compaction | Joseph Huayhualla | [Anjos2/recursive-research](https://github.com/Anjos2/recursive-research) | MIT |
| `english-exam-coach` | IELTS, TOEFL iBT and Cambridge practice with criteria-based feedback, retests of mistakes and mock tests | Oleksii Dotsenko | [OleksiiDotsenko/english-exam-coach](https://github.com/OleksiiDotsenko/english-exam-coach) | MIT |
| `humanizer` | Finds the signs of AI-written English text and rewrites them. Pairs with human-voice for Arabic | blader | [blader/humanizer](https://github.com/blader/humanizer) | MIT |

## Content

Video ads, posters and presentations, Arabic first, each with measured checks before export.

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `ad-montage` | A full montage studio for any product, service, place or event: idea, hook, script, build, captions, every size and an independent check | Muath Al-Mutairi | [`plugins/content/ad-montage`](plugins/content/ad-montage) | MIT |
| `poster` | Arabic and English posters for any topic, for print and social media: idea, words, design, measured checks and motion versions | Muath Al-Mutairi | [`plugins/content/poster`](plugins/content/poster) | MIT |
| `presentation` | Make a presentation on any topic: storyline, slides, speaker notes, Arabic design, measured checks, PDF and PowerPoint | Muath Al-Mutairi | [`plugins/content/presentation`](plugins/content/presentation) | MIT |

Partners:

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `hyperframes` | Turns HTML into video: slideshows, motion graphics and reworked clips, rendered from code | HeyGen | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Apache-2.0 |

## Engineering

GitHub under your own name, prompts, and project defense practice.

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `github` | GitHub and git in one place under your own name only: account, profile, repos, commits, pull requests, issues and releases | Muath Al-Mutairi | [`plugins/engineering/github`](plugins/engineering/github) | MIT |
| `prompt-engineering` | Write, improve, fix and test prompts, explained simply for beginners in Arabic | Muath Al-Mutairi | [`plugins/engineering/prompt-engineering`](plugins/engineering/prompt-engineering) | MIT |
| `project-mentor` | Asks you about your project like a technical expert, a mentor or an everyday person, and prepares you for the defense | Muath Al-Mutairi | [`plugins/engineering/project-mentor`](plugins/engineering/project-mentor) | MIT |
| `muath-toolkit` | Seven separate helpers: codebase map, file translation, technical drawing sets, blog visuals, startup planning, library docs and skill search | Muath Al-Mutairi | [`plugins/engineering/muath-toolkit`](plugins/engineering/muath-toolkit) | MIT |

Partners:

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `caveman` | Short answers that keep every code, path and error exact, compressed subagents, and a compressor for memory files. Its session hooks make every reply short, Arabic included, so turn it on for long coding sessions only, and keep commits with `github` | Julius Brussee | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | Apache-2.0 |

Every agent in the core plugins already writes its reports to the main agent the lean way: verdict first, short sentences, exact code, paths and numbers, and less reading. What you read stays full and in your voice.

## Business and startups

Every core plugin in the four new fields has its own agents, a workflow that runs them in parallel, a debate room and an MCP server of small calculators that needs only Node.

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `id` | Think an idea through before building: one question at a time, market research with checked sources, a score out of 50, the cheapest seven-day test, idea courts and councils, and an idea bank | Muath Al-Mutairi | [`plugins/business/id`](plugins/business/id) | MIT |
| `riyada` | Idea check against real complaints, bottom-up market size, unit economics and runway, what to verify on official Saudi sites, first customers and the pitch | Muath Al-Mutairi | [`plugins/business/riyada`](plugins/business/riyada) | MIT |
| `matjar` | Online stores on Salla, Zid or Shopify: safe connector setup, product pages, a read-only audit, profit checks for prices and offers, customer replies in Saudi dialect. Every store change waits for your yes | Muath Al-Mutairi | [`plugins/business/matjar`](plugins/business/matjar) | MIT |

Partners:

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `small-business` | Cash flow, invoices, payroll prep, proposals and growth checks for a small shop | Anthropic | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Apache-2.0 |
| `finance` | Journal entries, reconciliation, statements and variance analysis | Anthropic | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Apache-2.0 |
| `sales` | Account research, call prep, outreach drafts and pipeline reviews | Anthropic | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Apache-2.0 |
| `product-management` | Feature specs, roadmaps, sprint planning and research synthesis | Anthropic | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Apache-2.0 |
| `legal` | Contract review, NDA triage and compliance checks. A first pass, not legal advice | Anthropic | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Apache-2.0 |
| `pm-product-discovery` | Product discovery: ideas, risky assumptions, experiments, interview scripts | Pawel Huryn | [phuryn/pm-skills](https://github.com/phuryn/pm-skills) | MIT |
| `pm-go-to-market` | Launch plans, positioning, pricing and channels for a new product | Pawel Huryn | [phuryn/pm-skills](https://github.com/phuryn/pm-skills) | MIT |

## Data

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `bayan` | Profile a CSV, clean a copy with a log, explore by group, compare groups honestly, Arabic charts and findings, every number recomputed by a second agent | Muath Al-Mutairi | [`plugins/data/bayan`](plugins/data/bayan) | MIT |

Partners:

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `data` | Explore a dataset, SQL, statistics, charts and dashboards | Anthropic | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Apache-2.0 |

## Marketing

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `taswiq` | The buyer in their own words, a position, a campaign with budget split and funnel math, a calendar for the Saudi week, Arabic search words, UTM links and results | Muath Al-Mutairi | [`plugins/marketing/taswiq`](plugins/marketing/taswiq) | MIT |

Partners:

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `marketing` | Campaign plans, content drafts, email sequences, SEO audits and performance reports | Anthropic | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Apache-2.0 |
| `marketingskills` | 53 marketing skills: copywriting, CRO, SEO audits, pricing, launches, emails, ads and analytics | Corey Haines | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | MIT |
| `last30days` | What people said about a topic in the last 30 days across Reddit, X, YouTube, TikTok and more. Its stop hook runs a small local script after each reply | Matt Van Horn | [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | MIT |

## Productivity

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `injaz` | Inbox triage, meeting briefs, time blocks around real meetings, follow-ups and the weekly review with Gmail and Google Calendar. Drafts only, nothing sent without your yes | Muath Al-Mutairi | [`plugins/productivity/injaz`](plugins/productivity/injaz) | MIT |

Partners:

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `productivity` | Task lists, daily planning and a memory of the context that matters | Anthropic | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Apache-2.0 |
| `document-skills` | Create, read and edit Word, Excel, PowerPoint and PDF files | Anthropic | [anthropics/skills](https://github.com/anthropics/skills) | see each skill's license |
| `obsidian` | Obsidian notes, Bases and JSON Canvas for a second brain in your own vault | Obsidian | [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills) | MIT |

## Teaching

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `mualim` | Lesson plans in the school format, worksheets at three levels, quizzes whose key a second agent solves blind, rubrics, grades, student comments and parent message drafts | Muath Al-Mutairi | [`plugins/teaching/mualim`](plugins/teaching/mualim) | MIT |

Partners:

| Plugin | What it does | Author | Source | License |
|---|---|---|---|---|
| `educator-toolkit` | 152 evidence-based teaching skills: curriculum and assessment, feedback, inclusion and language support. Its hook adds its rules to every message, so turn it on for teaching work only | Gareth Manning | [GarethManning/education-agent-skills](https://github.com/GarethManning/education-agent-skills) | CC-BY-SA-4.0 |

## Partner plugins

Partner plugins are not copied here. Each entry points to its author's repository at the commit checked on 2026-12-28 (those added later on 2026-12-29), and belongs to its author. To move a partner to a newer commit, read what changed in its repository, update its `sha` in `.claude-plugin/marketplace.json`, then run `claude plugin validate .`.

## بالعربي

هذا المستودع لمعاذ المطيري، ويجمع بلوقناته لـ Claude في مكان واحد. فيه عشر مجالات: البحث عن وظيفة، وتصميم الواجهات، والتعلم، والمحتوى (إعلانات الفيديو والبوسترات والعروض)، والهندسة (الكود وقيت هب والبرومبتات والتجهيز لمناقشة المشروع)، وريادة الأعمال والمتاجر، والبيانات، والتسويق، والإنتاجية اليومية، والتعليم للمعلمين، والاستعداد للقدرات والتحصيلي والإنجليزي. كل مجال له بلوقنات أساسية مكتوبة هنا، ومعها بلوقنات شريكة من مطورين ثانين تنزل من مستودعاتهم.

تضيف المستودع مرة وحدة من صفحة **Plugins** في تطبيق Claude باختيار **Add marketplace**، وتكتب `Muath477/Marketplace`. بعدها ثبّت اللي تحتاجه بس: `wazifa` للوظيفة، و`uiux-studio` للتصميم، و`portfolio-studio` للبورتفوليو، و`pixel-portrait` للأفاتار، و`fahm` للتعلم، و`poster` و`ad-montage` و`presentation` للمحتوى، و`github` للبرمجة، و`id` عشان تفكر بفكرتك وتختبرها، و`riyada` لفكرة مشروعك، و`bayan` لتحليل البيانات، و`taswiq` للتسويق، و`injaz` لإيميلاتك واجتماعاتك، و`qudurat` للقدرات والتحصيلي وستيب، و`lugha` للإنجليزي، و`mualim` للمعلمين، و`matjar` لمتجرك في سلة أو زد.

## Rights

Core plugins: Muath Al-Mutairi, MIT, see [LICENSE](LICENSE). The LinkedIn part of `wazifa` builds on `sergebulaev/linkedin-skills` and `Jakeschincariol/linkedin-agent-skill`, with their licenses in `plugins/jobs/wazifa/`. `ui-ux` ships axe-core 4.14.1 by Deque Systems under MPL-2.0, unchanged, with its license. `poster` and `presentation` ship the segno QR library by Lars Heuer under BSD-3-Clause with its license, and fonts under the SIL Open Font License, listed in their `assets/fonts/LICENSES.txt`. Partner plugins belong to their authors under their own licenses.
