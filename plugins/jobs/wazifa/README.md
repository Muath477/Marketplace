# الوظيفة (wazifa)

رحلة التوظيف كلها في بلوقن واحد: السيرة، البحث، التقديم، المقابلة، العرض، ولنكدإن وقيت هب.

ابدأ بـ `/wazifa` واكتب: «هذي سيرتي، سو لي كل شي». هو يختار السكل المناسب.

## الجديد في 3.5.0

- `wazifa-job-sprint`: تعطيه سيرتك الأساسية وقائمة إعلانات، ويطلع لكل وظيفة تستاهل سيرة مفصلة ورسالة قصيرة وخمس أسئلة متوقعة. ثلاث مسودات تنكتب كل وحدة لحالها، وثلاث مراجعين يصوتون على كل سطر ويحذفون أي شي مو في سيرتك، وبعدها فحص ATS ثلاث جولات بالكثير. آخر شي ترتيب بالعربي: وش تقدم عليه أول. ما يرسل شي.
- إعدادات جديدة: لغة الرد (`reply_language`)، لغة السيرة (`cv_language`)، والمدينة المستهدفة (`target_city`، الافتراضي الرياض).
- أداتين جديدتين في `wazifa-tools`: `wazifa_ats_match` تحسب كم كلمة مطلوبة من الإعلان موجودة في سيرتك وش الناقص، و`wazifa_rank_jobs` ترتب الوظايف حسب التطابق والفجوات والموانع.
- ستايل كتابة `recruiter-ready`: الحقيقة أول، أرقام بس إذا عندك رقم حقيقي، بدون أي معلومة مخترعة.
- حالتين اختبار في `evals/` لطلبات تفصيل السيرة بالعربي.

| القسم | السكلات |
|---|---|
| الوورك فلو | `wazifa-job-sprint` حزمة جاهزة لكل إعلان، `full-run` من البحث للإرسال، `job-batch` لعدة وظائف، `daily`، `no-replies`، `interview-day` |
| البداية | `wazifa` المدخل، `doctor` يفحص الجهاز، `setup` يربط الحسابات، `theme` لون واحد للكل |
| السيرة | `hr-order` يخطط الترتيب قبل الكتابة، `cv-build`، `cv-per-job` سيرة لكل وظيفة متاحة، `cover-letter`، `tailor-room`، `cv-room` |
| الوظائف | `job-titles`، `job-hunt`، `job-court`، `apply`، `track`، `daily` |
| الناس والعروض | `outreach`، `inbox-triage` يفرز رسايل لنكدإن، `interview`، `practice` تمرين المقابلة، `interview-room`، `offer` |
| البلوقنات الشريكة | `pick-tools` يقول وش تنزّل، `cross-check` رأي ثاني في السيرة بدون أي معلومة جديدة |
| البروفايلات | `profile-score` يقيّم البروفايل من 100، `linkedin-profile`، `github-profile`، `github-projects`، `profile-room` |
| محتوى لنكدإن | `linkedin` المدخل، `post-writer`، `arabic-posts`، `post-audit`، `humanizer`، `comment-drafter`، `reply-handler`، `content-planner`، `repurposer`، `hook-extractor`، `interviewer`، `voice-profile`، `thread-monitor`، `engager-analytics`، `employee-advocacy`، `post-writers-room`، `comment-strategy-room` |
| التطوير والأفكار | `skill-plan`، `id` المدخل، `capture-idea`، `think-together`، `research-prompt`، `market-research`، `stress-test`، `idea-handoff`، `idea-court`، `idea-council`، `mvp-cut-room`، `pivot-room` |
| الأسلوب | `human-voice` المدخل، `humanize-text`، `clone-voice`، `channel-write` |

## الإيجنتس

`job-scout` يبحث، `post-verifier` يتأكد من الإعلان الأصلي، `hr-planner` يخطط السيرة بترتيب الـ HR، `hr-reader` يقرأ الخطة كموظف توظيف أو نظام أو مدير، `cv-tailor` يعدل السيرة، `cv-reviewer` يراجعها، `form-reviewer` يراجع الإجابات، `reply-reader` يفرز الردود، `partner-reviewer` يشغّل مراجعة البلوقن الشريك، `fact-keeper` يحذف أي اقتراح فيه معلومة ما عندك. اللي يكتب ما يراجع نفسه.

## المتطلبات

- Python 3.10 أو أحدث، وChrome أو Edge. شغّل `/wazifa:doctor` ويقول لك وش الناقص بالضبط.
- Node لأدوات فحص الأسلوب والأفكار.
- ربط Gmail وDrive وCalendar وSheets وGitHub اختياري.
- النشر الآلي في لنكدإن اختياري، وإعداداته في `env.example`.
- البلوقنات الشريكة اختيارية، وقائمتها في `references/partners.md`.

## حدود واضحة

- ما يرسل ولا ينشر شي بدون موافقتك، وما يكتب خبرة ما عندك.
- كلمة المرور والهوية والإقرارات واختبار «أنا لست روبوت» عليك أنت.
- لنكدإن يمنع الأدوات الآلية، فيجهز لك كل شي وأنت تضغط إرسال.
- بياناتك تنحفظ في مجلد `wazifa/` عندك، مو داخل البلوقن.

## الحقوق

المؤلف: Muath Al-Mutairi. الرخصة: MIT. قسم محتوى لنكدإن مبني على `sergebulaev/linkedin-skills`، ورخصته في `LICENSE-linkedin`. وتقييم البروفايل وفرز الرسايل ومتابعة الرسايل وقائمة التفاعل مأخوذة بتصرف من `Jakeschincariol/linkedin-agent-skill`، ورخصته في `LICENSE-linkedin-agent`.

## التثبيت

```text
/plugin install wazifa --marketplace Muath477/Marketplace
```
