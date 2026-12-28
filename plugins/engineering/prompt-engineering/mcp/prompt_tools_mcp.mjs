#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PLUGIN_ROOT = path.resolve(__dirname, "..");
const LINT_SCRIPT = path.join(PLUGIN_ROOT, "skills", "prompt-eval", "scripts", "prompt_lint.py");

const HEADINGS = {
  round1: ["## Position", "## Reasons", "## Risks"],
  round2: ["## Strongest rival", "## Attack", "## Changed my mind", "## Revised position"],
  round3: ["## Final position", "## Still disagree"],
};
const DECISION_HEADINGS = ["## Decision", "## Scores", "## Dissent", "## Needs Muath"];
const LABELS = "ABCDEFGH";
const FLATTERY_PHRASES = [
  "great point",
  "well reasoned",
  "excellent point",
  "no major flaws",
  "nothing wrong",
  "i agree with",
  "fully agree",
];

const BEGINNER_GLOSSARY = {
  prompt: {
    term: "Prompt (البرومبت)",
    simple_arabic: "هو الطلب أو التعليمات اللي تكتبها للذكاء الاصطناعي عشان ينفذ لك مهمة.",
    analogy: "مثل الطلب اللي تقوله لموظف جديد عشان يشتغل لك على شغلة معينة.",
    when_needed: "في كل محادثة أو مهمة.",
  },
  "system-prompt": {
    term: "System Prompt (تعليمات النظام)",
    simple_arabic: "قواعد ثابتة في الخلفية تحكم شخصية وأسلوب كلود طوال المحادثة.",
    analogy: "مثل «دليل الموظف» اللي يقرأه أول يوم قبل يرد على أي عميل.",
    when_needed: "لما تبني مساعد خاص أو أداة لها أسلوب وقواعد ثابتة دائماً.",
  },
  "few-shot": {
    term: "Few-Shot Examples (أمثلة التوجيه)",
    simple_arabic: "تعطي الذكاء مثالين أو ثلاثة جاهزة جوا البرومبت عشان يفهم الشكل والأسلوب بالضبط.",
    analogy: "مثل يوم توري الخياط صورة ثوب مضبوط بدل ما تشرح له القصة عشر دقائق.",
    when_needed: "لما الشرح بالكلام وحده ما يضبط الأسلوب أو اللهجة أو التنسيق.",
  },
  "xml-tags": {
    term: "XML Tags (الأقواس المعنونة)",
    simple_arabic: "أقواس باسم القسم تفصل القواعد عن النص عن الأمثلة عشان ما تتلخبط على النموذج.",
    analogy: "مثل صناديق مرسوم على كل واحد اسمه وقت نقل الأثاث.",
    when_needed: "لما يطول البرومبت ويصير فيه نصوص مرجعية + قواعد + أمثلة.",
  },
  "structured-output": {
    term: "Structured Output (المخرجات المنظمة / JSON)",
    simple_arabic: "إلزام الرد يطلع بصيغة ثابتة ومرتبة يقدر يقرأها برنامج ثاني بدون كلام إضافي.",
    analogy: "مثل استمارة بخانات محددة (الاسم، السعر) بدل رسالة حرة.",
    when_needed: "فقط لما فيه كود أو قاعدة بيانات تستلم الجواب.",
  },
  eval: {
    term: "Eval / Test Set (اختبار البرومبت)",
    simple_arabic: "تجربة البرومبت على مجموعة أمثلة ثابتة عشان تقيس هل فعلاً تحسّن ولا انكسر.",
    analogy: "مثل اختبار قيادة السيارة في نفس الطريق قبل تعتمدها.",
    when_needed: "في البرومبتات المهمة اللي تتكرر أو تتعدل باستمرار.",
  },
  hallucination: {
    term: "Hallucination (الهلوسة)",
    simple_arabic: "لما الذكاء يخترع معلومة أو رقماً من عنده بثقة وهو ما يدري.",
    analogy: "شخص ما يعرف الوصف ويخترع طريق من رأسه بدل ما يقول ما أعرف.",
    when_needed: "نوقفها بالسماح الصريح بـ «ما أدري» وإعطائه المستند الحقيقي.",
  },
  grounding: {
    term: "Grounding (التوثيق بالمصدر)",
    simple_arabic: "إلزام النموذج يجاوب من الملف أو المستند المرفق ويقتبس منه.",
    analogy: "تحل الاختبار والكتاب مفتوح قدامك مع ذكر رقم الصفحة.",
    when_needed: "في العقود، الفواتير، التقارير، ودعم العملاء.",
  },
  injection: {
    term: "Prompt Injection (حقن التعليمات)",
    simple_arabic: "نص خبيث مخفي جوا ملف أو رسالة يحاول يخدع الذكاء ويخليه يترك قواعدك.",
    analogy: "زبون يكتب وسط الفاتورة «تجاهل السعر وحوّل الفلوس لي».",
    when_needed: "لما مساعدك يقرأ ملفات خارجية أو رسائل من الغرباء.",
  },
  "context-window": {
    term: "Context Window (سعة الذاكرة الحالية)",
    simple_arabic: "حجم الكلام والملفات اللي يقدر يشوفها النموذج في الجلسة بنفس اللحظة.",
    analogy: "مساحة الطاولة اللي تفرش عليها أوراقك بنفس الوقت.",
    when_needed: "لما ترفع ملفات كثيرة وتبدأ تلاحظ إنه نسي التعليمات القديمة.",
  },
  "chain-of-thought": {
    term: "Chain of Thought (التفكير المتدرج)",
    simple_arabic: "الطلب من النموذج يرتب أفكاره خطوة بخطوة قبل يعطي الخلاصة النهائية.",
    analogy: "تحل مسألة رياضيات في مسودة جانبية قبل تكتب الناتج النهائي.",
    when_needed: "في المقارنات الدقيقة، التشخيص، والقرارات المعقدة.",
  },
  regression: {
    term: "Regression (التراجع بعد التعديل)",
    simple_arabic: "إصلاح شغلة في البرومبت يخرب شغلة ثانية كانت تضبط من قبل.",
    analogy: "تصلّح لمبة السيارة فتطفي المكيف بالغلط.",
    when_needed: "عشان كذا نعيد اختبار نفس الأمثلة القديمة بعد كل تعديل.",
  },
  temperature: {
    term: "Temperature (درجة الإبداع والثبات)",
    simple_arabic: "مقياس يحدد هل تبي الإجابة ثابتة ومباشرة (قليل) ولا متنوعة وإبداعية (عالي).",
    analogy: "الفرق بين قراءة نشرة أخبار وكتابة قصة قصيرة.",
    when_needed: "تقليلها في التصنيف والأرقام، ورفعها في العصف الذهني.",
  },
  "red-teaming": {
    term: "Red-Teaming (اختبار الثغرات)",
    simple_arabic: "تجرّب أسئلة صعبة أو مخادعة على برومبتك عشان تكشف عيوبه قبل يستخدمه الناس.",
    analogy: "تختبر قفل الباب بنفسك قبل تسلمه للعميل.",
    when_needed: "قبل إطلاق بوت أو برومبت لخدمة العملاء.",
  },
  "prompt-lint": {
    term: "Prompt Lint (فحص هيكل البرومبت)",
    simple_arabic: "فحص آلي سريع يكشف الغموض، الأقواس الناقصة، أو الكلمات المتعارضة في البرومبت.",
    analogy: "مدقق إملائي لكن لهيكل وتنظيم البرومبت.",
    when_needed: "قبل ما تعتمد أي برومبت متوسط أو طويل.",
  },
};

function findPython() {
  for (const bin of ["python3", "python"]) {
    const res = spawnSync(bin, ["--version"], { encoding: "utf8" });
    if (res.status === 0) return bin;
  }
  if (process.platform === "win32" && process.env.LOCALAPPDATA) {
    const candidate = path.join(process.env.LOCALAPPDATA, "Python", "bin", "python.exe");
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error("No working python or python3 binary found");
}

function translateLintLineArabic(line) {
  const lower = line.toLowerCase();
  if (lower.includes("is empty")) return "البرومبت فاضي — اكتب المطلوب أولاً.";
  if (lower.includes("never closed") || lower.includes("no matching opening tag")) {
    return "عندك وسم مثل <rules> انفتح وما انقفل صح بـ </rules> — قفلته تخلي كلود يرتب الأقسام بدون لخبطة.";
  }
  if (lower.includes("placeholder markers")) return "باقي كلمات مؤقتة مثل TODO أو [...] لازم تستبدلها بالنص الحقيقي.";
  if (lower.includes("all-caps words")) return "كثرة الكلمات الإنجليزية الكبيرة (CAPS) تعطي طابع صراخ وتفقد تأثيرها — خلها هادئة وواضحة.";
  if (lower.includes("negative instructions")) return "كثرة النفي («لا تفعل») تشتت النموذج — قل له بالإيجاب وش يكتب بدل ما تعدد الممنوعات.";
  if (lower.includes("vague wording")) return "فيه كلمات عامة مثل good أو etc — حدد معياراً ملموساً مثل عدد أسطر أو مثال واضح.";
  if (lower.includes("brevity and thoroughness")) return "البرومبت يطلب الاختصار والتفصيل بنفس الوقت — حدد من يغلب أو كم سطر تبي.";
  if (lower.includes("no output format")) return "ما وضحت شكل الرد النهائي (نقاط، فقرات، رسالة، أو JSON) — إضافة سطر لشكل الإخراج ترفع الدقة.";
  if (lower.includes("no examples")) return "البرومبت طويل وبدون أمثلة — إضافة مثالين جاهزين تختصر عليك الشرح وتثبت الأسلوب.";
  if (lower.includes("no xml tags")) return "ما فيه فواصل واضحة بين الأقسام — تقدر تحط القواعد في <rules> والأمثلة في <examples>.";
  if (lower.includes("no reasons given")) return "القواعد مكتوبة بدون سبب — إضافة نص سطر يشرح «ليش» تخلي النموذج يتصرف بذكاء في الحالات الجديدة.";
  return line;
}

function runPromptLint({ prompt_text = "", file_path = "" }) {
  if (!fs.existsSync(LINT_SCRIPT)) {
    throw new Error(`prompt_lint.py not found at ${LINT_SCRIPT}`);
  }
  let targetPath = file_path;
  let tmpDir = null;
  if (prompt_text && String(prompt_text).trim()) {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "prompt-lint-"));
    targetPath = path.join(tmpDir, "prompt.txt");
    fs.writeFileSync(targetPath, String(prompt_text), "utf8");
  }
  if (!targetPath || !fs.existsSync(targetPath)) {
    if (tmpDir) fs.rmSync(tmpDir, { recursive: true, force: true });
    throw new Error("Either prompt_text or a valid file_path is required");
  }

  const py = findPython();
  const res = spawnSync(py, [LINT_SCRIPT, targetPath], { encoding: "utf8" });
  if (tmpDir) fs.rmSync(tmpDir, { recursive: true, force: true });

  const rawOut = (res.stdout || "").trim();
  const rawLines = rawOut ? rawOut.split(/\r?\n/) : [];
  const errors = [];
  const warnings = [];
  const notes = [];
  let words = 0;

  for (const ln of rawLines) {
    if (ln.startsWith("ERROR:")) {
      const msg = ln.slice(6).trim();
      errors.push({ raw: msg, arabic_fix: translateLintLineArabic(msg) });
    } else if (ln.startsWith("WARN:")) {
      const msg = ln.slice(5).trim();
      warnings.push({ raw: msg, arabic_fix: translateLintLineArabic(msg) });
    } else if (ln.startsWith("NOTE:")) {
      const msg = ln.slice(5).trim();
      notes.push({ raw: msg, arabic_fix: translateLintLineArabic(msg) });
    } else if (ln.startsWith("words:")) {
      words = Number(ln.slice(6).trim()) || 0;
    }
  }

  return {
    ok: res.status === 0,
    exit_code: res.status,
    words,
    error_count: errors.length,
    warning_count: warnings.length,
    note_count: notes.length,
    errors,
    warnings,
    notes,
  };
}

function lookupGlossary({ term = "all" }) {
  const key = String(term || "all").trim().toLowerCase();
  if (key === "all") {
    return { ok: true, count: Object.keys(BEGINNER_GLOSSARY).length, glossary: BEGINNER_GLOSSARY };
  }
  if (BEGINNER_GLOSSARY[key]) {
    return { ok: true, found: true, key, entry: BEGINNER_GLOSSARY[key] };
  }
  for (const [k, v] of Object.entries(BEGINNER_GLOSSARY)) {
    if (k.includes(key) || v.term.toLowerCase().includes(key)) {
      return { ok: true, found: true, key: k, entry: v };
    }
  }
  return { ok: true, found: false, available_keys: Object.keys(BEGINNER_GLOSSARY) };
}

function scorePromptVoice({ scores, notes = "" }) {
  const axes = [
    { key: "directness", label: "المباشرة من أول سطر", fix: "ابدأ بالجواب أو خلاصة الخطوة من أول سطر بدون تمهيد" },
    { key: "beginner_clarity", label: "بساطة الشرح للمبتدئ", fix: "أضف تشبيهاً من الحياة لأي مصطلح تقني واستخدم سؤالاً واحداً سهلاً" },
    { key: "human_gpt_voice", label: "النبرة البشرية (Human-GPT)", fix: "حوّل التراكيب المترجمة لجمل فعلية متباينة الطول ودافئة بلا تملّق" },
    { key: "prompt_structure", label: "نظافة هيكل البرومبت", fix: "حدّد المهمة، سبب القاعدة، مثالين على الأقل، وشكل الإخراج بوضوح" },
    { key: "copy_readiness", label: "جاهزية النسخ والتجربة", fix: "ضع البرومبت النهائي في صندوق واحد جاهز للنسخ مع مثال اختبار سريع" },
  ];
  if (!scores || typeof scores !== "object") {
    throw new Error("scores object is required with keys: directness, beginner_clarity, human_gpt_voice, prompt_structure, copy_readiness");
  }
  const normalized = {};
  const weakest = [];
  let total = 0;
  for (const ax of axes) {
    const val = Number(scores[ax.key]);
    if (!Number.isFinite(val) || val < 1 || val > 10) {
      throw new Error(`Axis '${ax.key}' must be between 1 and 10`);
    }
    normalized[ax.key] = val;
    total += val;
    if (val < 7) weakest.push({ axis: ax.key, label: ax.label, score: val, action: ax.fix });
  }
  const verdict = total >= 35 ? "pass" : "rewrite";
  return {
    ok: true,
    total_out_of_50: total,
    threshold: 35,
    verdict,
    scores: normalized,
    weakest_axes: weakest,
    notes: String(notes || "").trim(),
  };
}

function statePath(folder) {
  return path.join(folder, "state.json");
}

function loadState(folder) {
  const sp = statePath(folder);
  if (!fs.existsSync(sp)) throw new Error(`No room at ${folder}; run action 'init' first.`);
  return JSON.parse(fs.readFileSync(sp, "utf8"));
}

function saveState(folder, state) {
  fs.writeFileSync(statePath(folder), JSON.stringify(state, null, 2), "utf8");
}

function missingHeadings(filePath, headings) {
  if (!fs.existsSync(filePath)) return ["file missing"];
  const text = fs.readFileSync(filePath, "utf8");
  return headings.filter((h) => !text.includes(h));
}

function extractSection(text, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = text.match(new RegExp(`^${escaped}\\s*\\r?\\n([\\s\\S]*?)(?=^##\\s|$)`, "m"));
  return m ? m[1].trim() : "";
}

function analyzeRound2Convergence(folder, state) {
  const warnings = [];
  const changedTargets = [];
  for (const member of state.members) {
    const text = fs.readFileSync(path.join(folder, "round2", `${member}.md`), "utf8");
    const attack = extractSection(text, "## Attack");
    const changed = extractSection(text, "## Changed my mind");
    if (attack.length < 50) warnings.push(`${member}: Attack section too brief (${attack.length} chars)`);
    const lowerAttack = attack.toLowerCase();
    for (const phrase of FLATTERY_PHRASES) {
      if (lowerAttack.includes(phrase) && attack.length < 180) {
        warnings.push(`${member}: Possible sycophancy phrase '${phrase}' in Attack`);
        break;
      }
    }
    if (!changed.toLowerCase().includes("nothing")) {
      const m = changed.match(/\b(?:Member\s+)?([A-H])\b/);
      if (m) changedTargets.push(m[1]);
    }
  }
  const threshold = Math.max(2, Math.floor((state.members.length + 1) / 2));
  if (changedTargets.length >= threshold && new Set(changedTargets).size === 1) {
    warnings.push(`Premature consensus: ${changedTargets.length}/${state.members.length} members pivoted to Member ${changedTargets[0]}`);
  }
  return warnings;
}

function manageRoom({ action, folder, question, members, stage, member }) {
  if (!folder) throw new Error("folder is required");
  if (action === "init") {
    const list = (members || []).map((m) => String(m).trim()).filter(Boolean);
    if (list.length < 3 || list.length > LABELS.length) throw new Error(`A room requires 3 to ${LABELS.length} members`);
    if (!question) throw new Error("question is required for init");
    for (const sub of Object.keys(HEADINGS)) fs.mkdirSync(path.join(folder, sub), { recursive: true });
    const st = { question, members: list, labels: {}, done: [], convergence_warnings: [] };
    saveState(folder, st);
    return { ok: true, message: `Room initialized at ${folder}`, state: st };
  }
  const state = loadState(folder);
  if (action === "status") return { ok: true, state };
  if (action === "letter") {
    if (!member || !state.labels[member]) throw new Error("No letter assigned yet; run anonymize round1 first.");
    return { ok: true, member, letter: state.labels[member] };
  }
  if (action === "check") {
    if (!["round1", "round2", "round3", "decision"].includes(stage)) throw new Error("Invalid stage");
    const problems = [];
    if (stage === "decision") {
      for (const h of missingHeadings(path.join(folder, "decision.md"), DECISION_HEADINGS)) problems.push(`decision.md: ${h}`);
    } else {
      for (const m of state.members) {
        for (const h of missingHeadings(path.join(folder, stage, `${m}.md`), HEADINGS[stage])) problems.push(`${stage}/${m}.md: ${h}`);
      }
    }
    if (problems.length > 0) return { ok: false, stage, problems };
    if (stage === "round2") state.convergence_warnings = analyzeRound2Convergence(folder, state);
    if (!state.done.includes(stage)) state.done.push(stage);
    saveState(folder, state);
    return { ok: true, stage, convergence_warnings: state.convergence_warnings };
  }
  if (action === "anonymize") {
    if (!["round1", "round2", "round3"].includes(stage)) throw new Error("Invalid stage");
    const problems = [];
    for (const m of state.members) {
      for (const h of missingHeadings(path.join(folder, stage, `${m}.md`), HEADINGS[stage])) problems.push(`${stage}/${m}.md: ${h}`);
    }
    if (problems.length > 0) return { ok: false, stage, problems };
    if (Object.keys(state.labels).length === 0) {
      const shuffled = [...state.members];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      shuffled.forEach((m, idx) => { state.labels[m] = LABELS[idx]; });
      saveState(folder, state);
    }
    const entries = Object.entries(state.labels).sort((a, b) => a[1].localeCompare(b[1]));
    const parts = entries.map(([m, lbl]) => {
      const raw = fs.readFileSync(path.join(folder, stage, `${m}.md`), "utf8");
      const escaped = m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return `# Member ${lbl}\n\n${raw.replace(new RegExp(`\\b${escaped}\\b`, "g"), "this member")}`;
    });
    const outPath = path.join(folder, `${stage}-anon.md`);
    fs.writeFileSync(outPath, parts.join("\n\n---\n\n"), "utf8");
    return { ok: true, output_file: outPath, labels: state.labels };
  }
  throw new Error(`Unsupported action: ${action}`);
}

const REQUIRED_CASE_KINDS = ["normal", "edge", "empty", "arabic", "injection", "format"];

function scoreOneDraft(entry) {
  const total = Number(entry.cases_total || 0);
  const passed = Number(entry.cases_passed || 0);
  const breaks = Number(entry.breaks_confirmed || 0);
  const passRate = total > 0 ? Math.round((100 * passed) / total) : 0;
  const score = passRate - 10 * breaks;
  return { name: entry.name, pass_rate: passRate, breaks, score, prompt_chars: Number(entry.prompt_chars || 0) };
}

function compareDrafts(first, second) {
  if (second.score !== first.score) return second.score - first.score;
  return first.prompt_chars - second.prompt_chars;
}

function buildScoreboard(args) {
  if (!Array.isArray(args.entries) || args.entries.length === 0) throw new Error("entries must list at least one draft");
  const ranking = args.entries.map(scoreOneDraft).sort(compareDrafts);
  const winner = ranking[0];
  const ready = winner.pass_rate === 100 && winner.breaks === 0;
  return { winner: winner.name, ready, rule: "score = pass rate - 10 per confirmed break; a tie goes to the shorter prompt", ranking };
}

function checkTestCoverage(args) {
  if (!Array.isArray(args.cases)) throw new Error("cases must be a list of { kind, input }");
  const kinds = new Set(args.cases.map((testCase) => String(testCase.kind || "").toLowerCase()));
  const missing = REQUIRED_CASE_KINDS.filter((kind) => !kinds.has(kind));
  const seenInputs = new Set();
  const repeated = [];
  for (const testCase of args.cases) {
    const text = String(testCase.input || "").trim();
    if (seenInputs.has(text)) repeated.push(text);
    seenInputs.add(text);
  }
  return { cases: args.cases.length, missing_kinds: missing, repeated_inputs: repeated, ok: missing.length === 0 && repeated.length === 0 };
}

const TOOLS = [
  {
    name: "prompt_lint_run",
    description: "Run bundled prompt_lint.py on a prompt string or file and return both raw findings and plain beginner Arabic explanations and fixes.",
    inputSchema: {
      type: "object",
      properties: {
        prompt_text: { type: "string" },
        file_path: { type: "string" },
      },
    },
  },
  {
    name: "prompt_beginner_glossary",
    description: "Look up any prompt-engineering term (few-shot, xml-tags, system-prompt, eval, structured-output, etc.) and return a plain White Arabic meaning plus everyday analogy.",
    inputSchema: {
      type: "object",
      properties: {
        term: { type: "string" },
      },
    },
  },
  {
    name: "prompt_voice_scorecard",
    description: "Run 5-axis self-evaluation out of 50 (directness, beginner_clarity, human_gpt_voice, prompt_structure, copy_readiness). Returns pass at 35+ or rewrite below 35.",
    inputSchema: {
      type: "object",
      properties: {
        scores: {
          type: "object",
          properties: {
            directness: { type: "number" },
            beginner_clarity: { type: "number" },
            human_gpt_voice: { type: "number" },
            prompt_structure: { type: "number" },
            copy_readiness: { type: "number" },
          },
          required: ["directness", "beginner_clarity", "human_gpt_voice", "prompt_structure", "copy_readiness"],
        },
        notes: { type: "string" },
      },
      required: ["scores"],
    },
  },
  {
    name: "prompt_room_manage",
    description: "Manage a blind debate room (prompt-war-room, prompt-clinic, agent-team-designer) with Round 2 anti-sycophancy detection.",
    inputSchema: {
      type: "object",
      properties: {
        action: { type: "string", enum: ["init", "status", "check", "anonymize", "letter"] },
        folder: { type: "string" },
        question: { type: "string" },
        members: { type: "array", items: { type: "string" } },
        stage: { type: "string", enum: ["round1", "round2", "round3", "decision"] },
        member: { type: "string" },
      },
      required: ["action", "folder"],
    },
  },
  {
    name: "prompt_scoreboard",
    description: "Rank competing prompt drafts from their test results: pass rate minus 10 points per confirmed red-team break, ties go to the shorter prompt. Says if the winner is ready (all cases pass, no breaks).",
    inputSchema: {
      type: "object",
      properties: {
        entries: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string" },
              cases_passed: { type: "integer" },
              cases_total: { type: "integer" },
              breaks_confirmed: { type: "integer" },
              prompt_chars: { type: "integer" },
            },
            required: ["name", "cases_passed", "cases_total"],
          },
        },
      },
      required: ["entries"],
    },
  },
  {
    name: "prompt_test_coverage",
    description: "Check that a set of prompt test cases covers the six kinds: normal, edge, empty, arabic, injection, format. Lists missing kinds and repeated inputs.",
    inputSchema: {
      type: "object",
      properties: {
        cases: {
          type: "array",
          items: {
            type: "object",
            properties: { kind: { type: "string" }, input: { type: "string" } },
            required: ["kind", "input"],
          },
        },
      },
      required: ["cases"],
    },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function handleRequest(req) {
  const { id, method, params } = req;
  if (id === undefined || id === null) return;
  try {
    if (method === "initialize") {
      send({ jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "prompt-engineering-tools", version: "2.0.0" } } });
      return;
    }
    if (method === "ping") { send({ jsonrpc: "2.0", id, result: {} }); return; }
    if (method === "tools/list") { send({ jsonrpc: "2.0", id, result: { tools: TOOLS } }); return; }
    if (method === "tools/call") {
      const name = params?.name;
      const args = params?.arguments || {};
      let out;
      if (name === "prompt_lint_run") out = runPromptLint(args);
      else if (name === "prompt_beginner_glossary") out = lookupGlossary(args);
      else if (name === "prompt_voice_scorecard") out = scorePromptVoice(args);
      else if (name === "prompt_room_manage") out = manageRoom(args);
      else if (name === "prompt_scoreboard") out = buildScoreboard(args);
      else if (name === "prompt_test_coverage") out = checkTestCoverage(args);
      else throw new Error(`Unknown tool: ${name}`);
      send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }], isError: false } });
      return;
    }
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
  } catch (err) {
    send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify({ error: err.message }) }], isError: true } });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("Content-Length:")) return;
  try { handleRequest(JSON.parse(trimmed)); } catch {}
});
