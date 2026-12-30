# portfolio-studio

استوديو بورتفوليو للمطورين بالعربي والإنجليزي، يشتغل معك زي مصمم ومهندس. يبدأ بأسئلة عنك، يجمع الدليل من مشاريعك، يبتكر فكرة من عالمك أنت، يبني الموقع بألوان متنوعة مريحة للعين، وبعدها لجنة خبراء تحكم عليه وهي ما تعرف مين بناه.

الفكرة الأساسية: القارئ يحكم على الصفحة في 17 إلى 50 جزء من الثانية، قبل ما يقرأ كلمة. عشان كذا البلوجن يشتغل بهالترتيب: العين أول، وبعدها الدليل اللي يقدر مهندس خبير يتأكد منه في دقيقتين.

## التثبيت

```text
/plugin install portfolio-studio@muath
```

## الجديد في 3.0.0

- **يفكر معك قبل التصميم (`think-together`):** يسألك ثلاث أسئلة بالكثير في كل جولة، وكل سؤال فيه إجابة يوصي فيها وسببها. يغطي الهدف، والقارئ، والدليل، وعالمك، وذوقك، والممنوعات. والنتيجة ملف `brief.md`.
- **يجمع الدليل (`evidence`):**
  - يعد الاختبارات وسجلات القرار والمحتوى من مستودعاتك.
  - يحوّل صور الـ GIF لفيديوهات صغيرة: 21 ميجا صارت 1.4.
  - يكتب كل رقم مع مصدره، والصفحة الحية تغلب الـ README القديم.
- **مختبر الأفكار (`idea-lab`):** خمس وكلاء يبتكرون بالتوازي، كل واحد من زاوية: مكانك وثقافتك، مجال مشاريعك، مادة أو حرفة، عالم قريب تحبه، وقلب الأعراف. بعدهم:
  - صياد الكليشيهات يقتل المكرر.
  - حكم أعمى يرتّب.
  - مصمم ألوان يعطي أفضل ثلاث أفكار ألوانها.
  - وأنت تختار.
- **ألوان متنوعة ومريحة (`palette`):** خمس ألوان في OKLCH، كل لون له وظيفة. يقيس التباين والوهج والهالة في الوضع الفاتح والداكن.
- **اختبار أول نظرة (`first-glance`):** يغبّش لقطة الشاشة بثلاث درجات، ويحسب وين تروح العين أول، ويقارنها برسالة الخمس ثواني.
- **لجنة الخبراء (`expert-panel`):** ستة مراجعين عميان بالتوازي، والنتيجة قائمة إصلاح واحدة مرتبة:
  - مختبر النظرة الأولى.
  - مصمم كبير.
  - مهندس خبير يراجع ادعاءاتك مقابل المستودع.
  - قارئ عربي.
  - موظف توظيف.
  - حارس الأرقام.
- **صفحة لكل مشروع (`case-study`):**
  - دورك، وأرقام بمصادرها، وفيديو حقيقي.
  - مخطط معماري يتحرك ويقرأ من اليمين لليسار بالعربي.
  - قرارات مع ثمنها، والنتيجة، والحدود بصدق.
- **ثلاث تصاميم جاهزة:**
  - `drawing`: لوحات هندسية بخمس طبقات ألوان تقدر تشغلها وتطفيها، وشريط أشعة يحوّل فيديو المشروع لمخططه، وبوابة «اسمح» بالضغط المطوّل في مشاريع الوكلاء، وساعة الرياض الحية.
  - `notebook`: عمود هادي مع صفحات المشاريع.
  - `sidebar`: عمودين.
- **مراجع البحث داخل البلوجن (`references/`):** السوق في ديسمبر 2026، والكليشيهات، والعملية، وبنك الأسئلة، وطرق الابتكار، وعلم النظرة الأولى، وراحة الألوان، وقالب صفحة المشروع، ودروس من مراجعات حقيقية.

## الأوامر

| الأمر | وش يسوي |
|---|---|
| `/portfolio-studio:portfolio-studio` | البداية والمسار كامل |
| `/portfolio-studio:think-together` | يفكر معك ويكتب الملخص |
| `/portfolio-studio:evidence` | يجمع الدليل والأرقام والفيديوهات |
| `/portfolio-studio:trends` | يشوف وش في السوق الحين |
| `/portfolio-studio:idea-lab` | يبتكر ثلاث أفكار وأنت تختار |
| `/portfolio-studio:palette` | الألوان المريحة |
| `/portfolio-studio:design` | يثبت النظام: التخطيط والخط والحركة |
| `/portfolio-studio:case-study` | صفحة مشروع |
| `/portfolio-studio:build` | يبني الموقع |
| `/portfolio-studio:first-glance` | اختبار أول نظرة |
| `/portfolio-studio:expert-panel` | لجنة الخبراء |
| `/portfolio-studio:audit` | الفحص من 100 والكليشيهات |
| `/portfolio-studio:deploy` | النشر بعد موافقتك |
| `/portfolio-studio:from-markdown` و`/portfolio-studio:interview` | البناء من ملف أو من GitHub |

## الـ Workflows

- `full-portfolio`: المسار كامل. يوقف مرتين عن قصد: مرة لأسئلتك، ومرة عشان تختار من الأفكار الثلاث.
- `discovery`: الحقائق والدليل بالتوازي، بعدها الأسئلة.
- `idea-lab`: خمس زوايا، بعدها صياد الكليشيهات، والحكم، والألوان.
- `expert-panel`: ستة مراجعين بالتوازي.
- `github-to-portfolio` و`audit-and-upgrade`: زي قبل.

## الوكلاء

- **الجدد:** `discovery-partner` و`evidence-collector` و`concept-inventor` و`cliche-hunter` و`concept-judge` و`color-designer` و`glance-tester` و`design-critic` و`hiring-engineer` و`arabic-reader`.
- **القدامى:** `career-interviewer` و`copy-architect` و`design-director` و`frontend-builder` و`browser-auditor` و`recruiter-reader` و`fact-guard` و`trend-scout`.

## أدوات MCP

- `portfolio-engine`: `parse_profile_markdown` و`scan_local_projects` و`scaffold_portfolio` و`generate_github_readme` و`audit_portfolio` و`check_facts` و`repo_evidence` و`convert_media` و`make_palette` و`check_palette` و`check_cliches` و`glance_check`.
- `github`: خادم GitHub الرسمي عن بعد. يحتاج متغير `GITHUB_TOKEN`.
- `playwright`: للقطات الشاشة والفحص في متصفح حقيقي.

## المتطلبات

Python 3.10 أو أحدث، و`pip install pillow numpy`، و`ffmpeg` لتحويل الفيديو.

## الخصوصية

لما تشغّل خادم `github`، تروح طلباتك لـ GitHub تحت [سياسة الخصوصية حقتهم](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement). أدوات `portfolio-engine` كلها تشتغل على جهازك، والخطوط مستضافة داخل الموقع نفسه، فما فيه طلب يروح لـ Google Fonts.

## التشغيل من الطرفية

```bash
python3 scripts/scaffold_portfolio.py examples/profile.md dist
python3 scripts/repo_evidence.py ../my-repo
python3 scripts/media_convert.py dist/assets/work docs/media/demo.gif=demo
python3 scripts/palette_check.py --hue 25 --harmony spread --mode dark
python3 scripts/cliche_check.py --site dist
python3 scripts/glance_check.py screenshot.png
```

## 3.1.0: motion

كل شغل فيه حركة يقرأ `references/motion-2026.md`: أجدد اللي يشتغل اليوم (حركة مع السكرول بـ CSS في كل المتصفحات، View Transitions، نوابض `linear()`، GSAP صار مجاني، Rive للرسومات اللي تتفاعل، والنص المتحرك للفيديو). الأداة `scripts/motion_lint.py` تفحص الأخطاء الشائعة، والنص العربي يتحرك بالكلمة مو بالحرف.
