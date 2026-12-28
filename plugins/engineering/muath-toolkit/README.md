# muath-toolkit

سبع أدوات منفصلة في بلوقن واحد. اكتب `/muath-toolkit:muath-toolkit` إذا نسيت أي وحدة تحتاج، أو نادِ الأداة باسمها.

## الجديد في 1.3.0

- **فحص الأمان قبل التثبيت `/muath-toolkit:muath-toolkit-skill-safety-sweep`:** تعطيه كم سكل أو بلوقن أو سيرفر MCP، ياخذ نسخة من كل واحد بدون ما يشغّل منه شي، وأربع مراجعين كل واحد لحاله يفحص زاوية: سكربتات التثبيت، الاتصال بالنت، الوصول للأسرار، والهوكس. بعدها ثلاث مفنّدين يحاولون ينقضون كل ملاحظة، وما يبقى إلا اللي تتفق عليه الأغلبية. النتيجة لكل مرشح: يتثبت، يتثبت بشروط، أو تجنبه.
- **وكيلين جديدين (`agents/`):** `skill-security-reviewer` يراجع زاوية وحدة من مجلد السكل وهو قراءة بس، و`security-refuter` يحاول يثبت إن الملاحظة غلط ويصوّت.
- **سيرفر MCP محلي `muath-toolkit-tools`** بدون نت: `scan_skill_risks` يدور الأنماط الخطرة والمواقع الخارجية في مجلد سكل أو بلوقن، `count_codebase` يعد الملفات والأسطر لكل لغة، و`list_top_structure` يعرض أول مستوى من المشروع ويقول وش نوعه.
- **إعدادات للمستخدم (`userConfig`):** `reply_language` (عربي، إنجليزي، أو الاثنين) و`safety_bar` (`standard` أو `strict`؛ بالـ strict أي خطر متوسط يصير "تجنبه").
- **تقييمات (`evals/`):** حالتين، وحدة لفحص الأمان ووحدة لخطة الستارت اب.

| وش تسوي | الأمر |
|---|---|
| Looks up current library and framework docs before writing code | `/muath-toolkit:context7-docs` |
| Presents a topic as a detailed technical drawing set | `/muath-toolkit:drawing-set-sheets` |
| Finds skills, plugins and connectors and checks their safety before install | `/muath-toolkit:find-skills` |
| Maps a codebase into a graph and answers questions about how it connects | `/muath-toolkit:graphify` |
| Plans a startup idea in full: market, model, pricing, risks and validation | `/muath-toolkit:startup-design` |
| Translates Word, PowerPoint, Excel or PDF files and keeps their layout | `/muath-toolkit:tarjuman-file-handling` |
| Makes the hero image and diagram for a technical blog post | `/muath-toolkit:tech-blog-visuals` |
| Checks several skills, plugins or MCP servers before install and gives each a verdict | `/muath-toolkit:muath-toolkit-skill-safety-sweep` |

## التثبيت

```text
/plugin install muath-toolkit --marketplace Muath477/Marketplace
```
