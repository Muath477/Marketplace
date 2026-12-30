---
name: prompt-engineering
description: "Start here for prompts: write, improve, fix or test one. Use for: هندسة البرومبت, برومبت, ساعدني في برومبت."
---

# Prompt Engineering (للمبتدئين والخبراء بأسلوب Human-GPT)

نقطة الدخول الرئيسية لكل شغل هندسة البرومبت. إذا كان المستخدم **مبتدئاً أو كلامه عاماً**، ابدأ مباشرة بأسلوب **Human-GPT البشري السهل** في `../../references/human-gpt-voice.md` و`../../references/beginner-glossary.md`.

## عقد الأسلوب الإلزامي في كل المهارات

1. **الزبدة من أول سطر** بالعربية البيضاء الحية (أفعال مباشرة، تنوع في طول الجمل، دفء صادق بلا تملق أو مقدمات آلية).
2. **ترجمة المصطلحات لحظياً:** أي مصطلح مثل `Few-Shot` أو `XML` أو `System Prompt` أو `Eval` يُشرح في سطر واحد بتشبيه من الحياة (`prompt_beginner_glossary`).
3. **أسئلة بسيطة بالخيارات:** للمبتدئ، اسأل سؤالاً أو اثنين فقط مع الخيار المقترح بدل تعبئة استمارات تقنية معقدة.
4. **تسليم عملي:** البرومبت النهائي دائماً في صندوق نسخ واحد جاهز + 3 نقاط تشرح ليش يشتغل ووش يجرّب أول شيء.

## التوجيه (`Routing`)

| وش يبي المستخدم؟ | المهارة المطلوبة |
|---|---|
| مبتدئ أو ما يعرف يصيغ طلبه ("ما أعرف أكتب برومبت", "علّمني") | `$prompt-engineering-prompt-beginner-coach` |
| عنده فكرة ويبغى برومبت احترافي جديد | `$prompt-engineering-prompt-architect` |
| عنده برومبت يبي يرتّبه أو يقصّره أو يحسّنه | `$prompt-engineering-prompt-improve` |
| عنده برومبت يهلوس أو يعطي إجابات غلط | `$prompt-engineering-prompt-debug` |
| يبي أمثلة داخل البرومبت أو النموذج ينسخ الأمثلة حرفياً | `$prompt-engineering-few-shot-examples` |
| يبي المخرجات بصيغة JSON أو XML يقرأها الكود | `$prompt-engineering-structured-output` |
| يبي يتأكد إن البرومبت شغال أو يقارن بين نسختين | `$prompt-engineering-prompt-eval` |
| يبني System Prompt لمساعد أو أداة تلقائية | `$prompt-engineering-system-prompts` |
| يبي الردود بالعربي الفصيح أو اللهجة السعودية البيضاء | `$prompt-engineering-arabic-prompts` |
| يبي تدقيقاً مستقلاً قبل الاعتماد | `$prompt-engineering-prompt-auditor` |
| يبي أقوى برومبت عبر منافسة 3 كتّاب وناقد (`war-room`) | `$prompt-engineering-prompt-war-room` |
| عنده برومبت يفشل ومحتار في السبب (`clinic`) | `$prompt-engineering-prompt-clinic` |
| يبي تصميم فريق عملاء ذكي لأي شغل (`team-designer`) | `$prompt-engineering-agent-team-designer` |

## الأدوات، العملاء والأوامر المرفقة

- **أدوات MCP (`prompt-engineering-tools`):** `prompt_lint_run` (يفحص البرومبت ويشرح النتيجة بعربي بسيط)، `prompt_beginner_glossary`، `prompt_voice_scorecard` (`/50`)، `prompt_room_manage`.
- **العملاء (`agents/`, 3):** `prompt-coach`, `prompt-builder`, `prompt-auditor-agent`.
- **الأوامر (`commands/`, 5):** `/prompt-engineering:build`, `/prompt-engineering:improve`, `/prompt-engineering:debug`, `/prompt-engineering:audit`, `/prompt-engineering:war-room`.
- **الورك فلو (`workflows/`, 3):** `../../../plugins/engineering/prompt-engineering/workflows/prompt-beginner.js`, `../../../plugins/engineering/prompt-engineering/workflows/prompt-war-room-flow.js`, `../../../plugins/engineering/prompt-engineering/workflows/team-room.js`.

## Workflows

With the Workflow tool in the session (Claude Code), run these by name. Without it, follow the same steps with the Agent tool, three or four agents at a time. When a result has a `files` list, write each entry to its path. Inputs are in `../../../plugins/engineering/prompt-engineering/workflows/README.md`.

- `../../../plugins/engineering/prompt-engineering/workflows/prompt-beginner.js`: Build a prompt from a plain goal, audit it independently and explain it simply
- `../../../plugins/engineering/prompt-engineering/workflows/prompt-war-room-flow.js`: Three writers compete on one prompt, a red-teamer attacks the drafts and a judge picks the winner
- `../../../plugins/engineering/prompt-engineering/workflows/team-room.js`: Run one debate room: blind positions, anonymous attacks, then a judge from outside the room.

**When the tools are not in the chat** (the phone app and the web do not load them), run any of them from the shell: `node ../../../plugins/engineering/prompt-engineering/mcp/call_tool.mjs <tool> '<json>'`. Without a tool name it lists them all.

## On Codex and Gemini CLI

This skill comes from the `prompt-engineering` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/engineering/prompt-engineering/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/engineering/prompt-engineering/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
