# Muath's 13

Thirteen Claude plugins picked by **Muath Al-Mutairi** ([@Muath477](https://github.com/Muath477)) for students who want one install that covers many fields: jobs, design, posters, presentations, study, code and prompts from Muath's own plugins, plus files, data, finance, marketing, product and legal from Anthropic.

This is the `muath-13` branch of [Muath477/Marketplace](https://github.com/Muath477/Marketplace). The `main` branch keeps the full marketplace with 42 plugins.

## Install

In Claude Code:

```text
/plugin marketplace add Muath477/Marketplace#muath-13
/plugin install wazifa@muath-13
```

Then install any other plugin from the table the same way: `/plugin install <name>@muath-13`.

## ابدأ من هنا

| المجال | البلوقن | اكتب مثلاً |
|---|---|---|
| الوظيفة والسيرة ولينكدإن | `/wazifa` | «هذي سيرتي، سو لي كل شي» |
| اختبار فكرة مشروع | `/wazifa:id` | «عندي فكرة تطبيق، اختبرها» |
| تصميم الواجهات | `/ui-ux` | فكرة التطبيق في فقرة |
| البوسترات | `/poster` | المناسبة والمقاس |
| العروض التقديمية | `/presentation` | الموضوع والجمهور والوقت |
| المذاكرة وفهم أي موضوع | `/iq` | «اشرح لي كيف يشتغل الـ RAG» |
| البرمجة | `/code` | الميزة أو الخطأ |
| البرومبتات | `/prompt-engineering` | البرومبت اللي تبي تبنيه أو تصلحه |
| ملفات Word وExcel وPowerPoint وPDF | `document-skills` | «سو لي جدول Excel بالمصاريف» |
| تحليل البيانات | `data` | «حلل هذا الملف وطلع لي رسم» |
| المحاسبة والمالية | `finance` | «سو لي قائمة دخل من هذي الأرقام» |
| التسويق | `marketing` | «خطة حملة لمشروعي» |
| إدارة المنتج | `product-management` | «اكتب لي spec لهالميزة» |
| القانون والعقود | `legal` | «راجع هذا العقد» |

## The plugins

| Plugin | Field | What it does | Author | Source | License |
|---|---|---|---|---|---|
| `wazifa` | Jobs | The whole job search in Arabic and English: CV, one CV per job, applying after your approval, interviews, LinkedIn and GitHub. Also tests startup ideas and writes in your own voice | Muath Al-Mutairi | [`plugins/jobs/wazifa`](plugins/jobs/wazifa) | MIT |
| `ui-ux` | Design | Interface design from the first scan to finished screens, Arabic first, with measured checks | Muath Al-Mutairi | [`plugins/design/ui-ux`](plugins/design/ui-ux) | MIT |
| `poster` | Content | Arabic and English posters for print and social media, with checks and motion | Muath Al-Mutairi | [`plugins/content/poster`](plugins/content/poster) | MIT |
| `presentation` | Content | Storyline, slides, speaker notes, Arabic design, PDF and PowerPoint | Muath Al-Mutairi | [`plugins/content/presentation`](plugins/content/presentation) | MIT |
| `iq` | Learning | Studies any topic with a research team, explains it with drawings, sources at the end | Muath Al-Mutairi | [`plugins/learning/iq`](plugins/learning/iq) | MIT |
| `code` | Engineering | Short beginner-readable code, with review, simplify and debug | Muath Al-Mutairi | [`plugins/engineering/code`](plugins/engineering/code) | MIT |
| `prompt-engineering` | Engineering | Write, improve, fix and test prompts, explained simply | Muath Al-Mutairi | [`plugins/engineering/prompt-engineering`](plugins/engineering/prompt-engineering) | MIT |
| `document-skills` | Files | Create, read and edit Word, Excel, PowerPoint and PDF files | Anthropic | [anthropics/skills](https://github.com/anthropics/skills) | see its repository |
| `data` | Data | Explore datasets, SQL, statistics, charts and dashboards | Anthropic | [knowledge-work-plugins/data](https://github.com/anthropics/knowledge-work-plugins/tree/main/data) | Apache-2.0 |
| `finance` | Finance | Journal entries, reconciliation, financial statements, variance analysis | Anthropic | [knowledge-work-plugins/finance](https://github.com/anthropics/knowledge-work-plugins/tree/main/finance) | Apache-2.0 |
| `marketing` | Marketing | Campaign plans, content, email sequences, SEO audits, reports | Anthropic | [knowledge-work-plugins/marketing](https://github.com/anthropics/knowledge-work-plugins/tree/main/marketing) | Apache-2.0 |
| `product-management` | Product | Specs, roadmaps, sprint planning, research synthesis | Anthropic | [knowledge-work-plugins/product-management](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management) | Apache-2.0 |
| `legal` | Legal | Contract review, NDA triage, risk and compliance checks. A first pass, not legal advice | Anthropic | [knowledge-work-plugins/legal](https://github.com/anthropics/knowledge-work-plugins/tree/main/legal) | Apache-2.0 |

The Anthropic plugins are installed from their own repositories at a checked commit. Some of them list connectors for paid services such as Snowflake or HubSpot; the skills also work on files you attach or paste.

## Layout

```text
.claude-plugin/marketplace.json   the list of the 13 plugins
plugins/jobs/                     wazifa
plugins/design/                   ui-ux
plugins/content/                  poster, presentation
plugins/learning/                 iq
plugins/engineering/              code, prompt-engineering
```

## License

Muath's plugins are MIT, see [LICENSE](LICENSE). Each Anthropic plugin keeps its own license in its repository.
