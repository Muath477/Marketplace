#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const ARABIC_BANNED = [
  { term: "بالتأكيد!", reason: "افتتاحية آلية مكررة", suggestion: "احذفها وابدأ بالإجابة مباشرة" },
  { term: "بالطبع!", reason: "افتتاحية آلية مكررة", suggestion: "احذفها وادخل في المعلومة" },
  { term: "سؤال رائع", reason: "مجاملة مصطنعة", suggestion: "احذفها وأجب فوراً" },
  { term: "في عالمنا اليوم", reason: "تمهيد إنشائي مستهلك", suggestion: "احذف الجملة وابدأ بالفكرة الأساسية" },
  { term: "في عالمنا المعاصر", reason: "تمهيد إنشائي مستهلك", suggestion: "احذفها وسمّ السياق الفعلي مباشرة" },
  { term: "عالمنا المعاصر", reason: "تمهيد إنشائي مستهلك", suggestion: "احذفها واذكر الواقع مباشرة" },
  { term: "في عالم سريع التغير", reason: "تمهيد إنشائي مستهلك", suggestion: "احذفها وسمّ السياق الفعلي مباشرة" },
  { term: "من الجدير بالذكر", reason: "حشو لغوي", suggestion: "اذكر المعلومة نفسها بدون عبارة الربط" },
  { term: "لا شك أن", reason: "تعميم خطابي", suggestion: "ادخل في الحقيقة أو السبب مباشرة" },
  { term: "مما لا شك فيه", reason: "تعميم خطابي", suggestion: "احذفها واكتب الجملة الفعلية" },
  { term: "في ظل التطور", reason: "حشو إنشائي", suggestion: "استبدلها بذكر التقنية أو التغيير المحدد" },
  { term: "يجدر بنا", reason: "نبرة وعظية", suggestion: "استبدلها بخطوة عملية مباشرة" },
  { term: "علاوة على ذلك", reason: "رابط آلي ثقيل", suggestion: "استخدم 'أيضاً' أو ابدأ جملة قصيرة مباشرة" },
  { term: "بناءً عليه", reason: "رابط تقارير جامد", suggestion: "استخدم 'لذلك' أو 'عشان كذا' في السياق العملي" },
  { term: "تلعب دوراً محورياً", reason: "فعل مترجم متكرر", suggestion: "استبدلها بفعل بسيط مثل 'تساعد في' أو 'تؤثر مباشرة'" },
  { term: "يلعب دوراً محورياً", reason: "فعل مترجم متكرر", suggestion: "استبدلها بفعل بسيط مثل 'يساعد في' أو 'هو السبب في'" },
  { term: "ركيزة أساسية", reason: "تشبيه آلي مستهلك", suggestion: "سمّ دوره الفعلي مباشرة" },
  { term: "في نهاية المطاف", reason: "عبارة ختام مطولة", suggestion: "احذفها واذكر النتيجة فوراً" },
  { term: "بشكل عام", reason: "تعميم حشوي", suggestion: "ادخل في الملاحظة المحددة" },
  { term: "باختصار شديد", reason: "تمهيد يسبق الاختصار بدل الاختصار نفسه", suggestion: "اختصر فعلاً بدون الإعلان عن الاختصار" },
  { term: "دعني أشرح لك", reason: "تمهيد زائد", suggestion: "اشرح مباشرة" },
  { term: "إليك نظرة شاملة", reason: "افتتاحية قوالب", suggestion: "ابدأ بالزبدة أولاً" },
  { term: "ثورة في عالم", reason: "تضخيم تسويقي آلي", suggestion: "اشرح الميزة الواقعية بالأرقام" },
  { term: "بكل سلاسة", reason: "عبارة تسويقية مستهلكة", suggestion: "وضّح النتيجة الملموسة بدلاً منها" },
  { term: "تجربة لا مثيل لها", reason: "تضخيم مصطنع", suggestion: "صف الفائدة الحقيقية ببساطة" },
  { term: "في الختام", reason: "خاتمة قالب غير مطلوبة", suggestion: "توقف عندما تنتهي المعلومة أو اختم بالخطوة التالية" },
  { term: "ختاماً", reason: "خاتمة قالب غير مطلوبة", suggestion: "احذفها واكتفِ بالخلاصة الفعلية إن لزم" },
  { term: "أتمنى أن يكون هذا مفيداً", reason: "خاتمة روبوتية مكررة", suggestion: "احذفها أو اسأل سؤالاً عملياً محدداً إن كان هناك قرار ناقص" },
];

const ENGLISH_BANNED = [
  { term: "certainly!", reason: "Robotic opener", suggestion: "Delete and state the answer directly" },
  { term: "great question", reason: "Artificial flattery", suggestion: "Delete and answer line 1" },
  { term: "in today's world", reason: "Cliché throat-clearing", suggestion: "Delete and state the concrete context" },
  { term: "it is worth noting", reason: "Filler transition", suggestion: "State the fact itself directly" },
  { term: "delve into", reason: "Overused AI cliché", suggestion: "Use 'examine', 'check', or 'cover'" },
  { term: "tapestry", reason: "AI purple prose", suggestion: "Use concrete plain words" },
  { term: "pivotal", reason: "Overused AI adjective", suggestion: "Use 'key' or state the actual effect" },
  { term: "underscore", reason: "Overused AI verb", suggestion: "Use 'show' or 'highlight'" },
  { term: "landscape", reason: "Vague AI cliché", suggestion: "Name the exact market or space" },
  { term: "foster", reason: "Formal AI cliché", suggestion: "Use 'build', 'encourage', or 'help'" },
  { term: "testament", reason: "Melodramatic AI cliché", suggestion: "Use 'proof' or state the fact" },
  { term: "intricate", reason: "AI vocabulary spike", suggestion: "Use 'detailed' or 'complex'" },
  { term: "leverage", reason: "Corporate jargon", suggestion: "Use 'use'" },
  { term: "seamless", reason: "Empty buzzword", suggestion: "Describe the actual speed or step" },
  { term: "game-changer", reason: "Fake hype", suggestion: "State the measurable difference" },
  { term: "in conclusion", reason: "Unneeded template outro", suggestion: "Stop when the explanation finishes" },
  { term: "hope this helps", reason: "Generic robotic sign-off", suggestion: "Delete or ask one specific next question" },
  { term: "let's dive in", reason: "Throat-clearing filler", suggestion: "Delete and start immediately" },
  { term: "unlock the power", reason: "Hype cliché", suggestion: "Name the concrete benefit" },
  { term: "comprehensive guide", reason: "Template bloat", suggestion: "Describe what the reader will learn" },
];

const AR_NEG_PARALLEL_RE = /(?:ليس|ليست)\s+مجرد\s+.{2,60}?\s+بل|(?:لا\s+يقتصر|لا\s+تقتصر)\s+على\s+.{2,60}?\s+بل|ليس\s+فقط\s+.{2,60}?\s+بل/u;
const EN_NEG_PARALLEL_RE = /\bnot\s+(?:just|merely|only)\s+[^.!?\n]{2,60}?\b(?:but|it'?s|it\s+is)\b/i;
const BOLD_BULLET_RE = /^\s*(?:[-*]|\d+\.)\s+\*\*[^*]{2,40}[:：]\*\*\s+/;
const FILLER_HEADING_RE = /^#{1,3}\s*(مقدمة|خاتمة|الخلاصة|ملخص عام|Introduction|Conclusion|Summary)\b/im;
const THROAT_CLEAR_START_RE = /^(بالتأكيد|بالطبع|أهلاً|مرحباً|سؤال رائع|في هذا الشرح|دعني|يسعدني|certainly|sure thing|great question|let's dive|in this guide)/i;

const AR_TAM_PASSIVE_RE = /(?:^|[\s،.])(?:[وف])?(?:تم|تمت|تتم)\s+(?:عملية\s+)?[\u0600-\u06FF]{3,}/gu;
const AR_TAM_BEFORE_VERB_RE = /(?:^|[\s،.])(?:[وف])?(?:تم|تمت|تتم)\s+ي[\u0600-\u06FF]{3,}/u;
const AR_BY_AGENT_RE = /(?:^|[\s،.])(?:[وف])?(?:تم|تمت|تتم)[^.!؟\n]{1,45}\s+من\s+قبل\s+[\u0600-\u06FF]{2,}/u;
const AR_QAMA_RE = /(?:^|[\s،.])(?:[وف])?(?:قام|قامت|يقوم|تقوم)\s+(?:[\u0600-\u06FF]{2,25}\s+)?ب[\u0600-\u06FF]{3,}/u;
const AR_PARTICIPIAL_TAIL_RE = /مما\s+(?:يساهم|يسهم|يؤدي|يعزز|يضمن|يتيح)|وبالتالي\s+(?:يضمن|يحقق|يساعد|يؤدي)/u;
const EN_PARTICIPIAL_TAIL_RE = /\bthereby\s+[a-z]{3,}ing\b/i;
const AR_HEDGING_BALANCE_RE = /من\s+ناحية.{2,90}ومن\s+ناحية\s+أخرى|في\s+النهاية\s+يعتمد(?:\s+الأمر)?\s+على/u;
const EN_HEDGING_BALANCE_RE = /\bon\s+one\s+hand\b.{2,100}\bon\s+the\s+other\s+hand\b|\bultimately,?\s+it\s+depends\s+on\s+your\b/i;

function wordCount(text) {
  return String(text || "").trim().split(/\s+/).filter(Boolean).length;
}

function lintAiTells({ text, language = "auto" }) {
  if (!text || !String(text).trim()) {
    throw new Error("text is required");
  }
  const src = String(text);
  const lines = src.split(/\r?\n/);
  const hasArabic = /[\u0600-\u06FF]/.test(src);
  const checkAr = language === "ar" || language === "auto" || language === "both" ? hasArabic || language === "ar" || language === "both" : false;
  const checkEn = language === "en" || language === "both" || (language === "auto" && /[a-zA-Z]{3,}/.test(src));

  const issues = [];

  if (checkAr) {
    for (const item of ARABIC_BANNED) {
      lines.forEach((ln, idx) => {
        if (ln.includes(item.term)) {
          issues.push({ kind: "banned-arabic-phrase", match: item.term, line: idx + 1, reason: item.reason, suggestion: item.suggestion });
        }
      });
    }

    const tamHits = [];
    let hasByAgent = false;

    lines.forEach((ln, idx) => {
      const negM = ln.match(AR_NEG_PARALLEL_RE);
      if (negM) {
        issues.push({
          kind: "negative-parallelism-ar",
          match: negM[0],
          line: idx + 1,
          reason: "نمط التوازي السلبي الآلي ('ليس مجرد X بل Y')",
          suggestion: "قل ما هو الشيء مباشرة بدون صيغة النفي المسرحية",
        });
      }

      const byM = ln.match(AR_BY_AGENT_RE);
      if (byM) {
        hasByAgent = true;
        issues.push({
          kind: "arabic-by-agent",
          match: byM[0].trim(),
          line: idx + 1,
          reason: "اجتماع المساعد 'تم/تمت' مع 'من قبل' في جملة واحدة (ترجمة إنجليزية متكلفة)",
          suggestion: "أعد بناء الجملة بالمبني للمعلوم وابدأ بالفاعل الفعلي",
        });
      }

      const tamVerbM = ln.match(AR_TAM_BEFORE_VERB_RE);
      if (tamVerbM) {
        issues.push({
          kind: "arabic-tam-before-verb",
          match: tamVerbM[0].trim(),
          line: idx + 1,
          reason: "اقتران 'تم' بفعل مضارع غير فصيح ('تم يرسل / تم يقوم')",
          suggestion: "احذف 'تم' واستخدم الفعل الماضي أو المضارع المباشر",
        });
      }

      const qamaM = ln.match(AR_QAMA_RE);
      if (qamaM) {
        issues.push({
          kind: "arabic-nominalization-qama",
          match: qamaM[0].trim(),
          line: idx + 1,
          reason: "تكديس مصدر ثقيل عبر 'قام بـ / تقوم بـ'",
          suggestion: "حوّل المصدر إلى فعل مباشر (مثلاً: 'قررت الشركة' بدل 'قامت الشركة باتخاذ قرار')",
        });
      }

      const partM = ln.match(AR_PARTICIPIAL_TAIL_RE);
      if (partM) {
        issues.push({
          kind: "participial-tail",
          match: partM[0],
          line: idx + 1,
          reason: "ذيل إنشائي مترجم ('مما يساهم في / وبالتالي يضمن')",
          suggestion: "افصل الفكرة في جملة قصيرة توضح النتيجة الفعلية",
        });
      }

      const hedgeM = ln.match(AR_HEDGING_BALANCE_RE);
      if (hedgeM) {
        issues.push({
          kind: "hedging-fake-balance",
          match: hedgeM[0].slice(0, 60),
          line: idx + 1,
          reason: "حياد رمادي وموازنة مصطنعة تهرب من التوصية العملية",
          suggestion: "أعطِ توصية واضحة واذكر الشرط أو الاستثناء الوحيد الذي يغيّر القرار",
        });
      }

      const lineTams = [...ln.matchAll(AR_TAM_PASSIVE_RE)];
      for (const hit of lineTams) {
        tamHits.push({ match: hit[0].trim(), line: idx + 1 });
      }
    });

    if (tamHits.length >= 2 || (tamHits.length === 1 && hasByAgent)) {
      for (const hit of tamHits) {
        issues.push({
          kind: "arabic-passive-tam",
          match: hit.match,
          line: hit.line,
          reason: "إدمان المساعد 'تم / تمت' لصياغة المبني للمجهول (ترجمة إدارية جامدة)",
          suggestion: "استخدم الفعل المباشر أو المبني للمعلوم (مثلاً 'أرسلنا' أو 'أُرسل' بدل 'تم إرسال')",
        });
      }
    }
  }

  if (checkEn) {
    for (const item of ENGLISH_BANNED) {
      lines.forEach((ln, idx) => {
        if (ln.toLowerCase().includes(item.term)) {
          issues.push({ kind: "banned-english-phrase", match: item.term, line: idx + 1, reason: item.reason, suggestion: item.suggestion });
        }
      });
    }
    lines.forEach((ln, idx) => {
      const m = ln.match(EN_NEG_PARALLEL_RE);
      if (m) {
        issues.push({
          kind: "negative-parallelism-en",
          match: m[0],
          line: idx + 1,
          reason: "Negative parallelism AI tell ('not just X, but Y')",
          suggestion: "State directly what it does instead of framing a dramatic contrast",
        });
      }
      const pm = ln.match(EN_PARTICIPIAL_TAIL_RE);
      if (pm) {
        issues.push({
          kind: "participial-tail",
          match: pm[0],
          line: idx + 1,
          reason: "Formulaic participial tail ('thereby ...ing')",
          suggestion: "Split into a direct short sentence stating the concrete effect",
        });
      }
      const hm = ln.match(EN_HEDGING_BALANCE_RE);
      if (hm) {
        issues.push({
          kind: "hedging-fake-balance",
          match: hm[0].slice(0, 60),
          line: idx + 1,
          reason: "False-balance hedging ('on one hand... on the other hand' / 'ultimately depends')",
          suggestion: "Give a clear recommendation with the specific condition that reverses it",
        });
      }
    });
  }

  let consecutiveBoldBullets = 0;
  let boldStreakStart = 0;
  lines.forEach((ln, idx) => {
    if (BOLD_BULLET_RE.test(ln)) {
      if (consecutiveBoldBullets === 0) boldStreakStart = idx + 1;
      consecutiveBoldBullets += 1;
    } else {
      if (consecutiveBoldBullets >= 4) {
        issues.push({
          kind: "bold-bullet-monotony",
          match: `${consecutiveBoldBullets} consecutive '- **Label:**' bullets`,
          line: boldStreakStart,
          reason: "رتابة النقاط المعنونة بالخط العريض المتتالية تشبه القوالب الجامدة",
          suggestion: "اكتبها كسرد بشري سلس أو قسّم الأهم فقط بنقاط طبيعية",
        });
      }
      consecutiveBoldBullets = 0;
    }
  });
  if (consecutiveBoldBullets >= 4) {
    issues.push({
      kind: "bold-bullet-monotony",
      match: `${consecutiveBoldBullets} consecutive '- **Label:**' bullets`,
      line: boldStreakStart,
      reason: "رتابة النقاط المعنونة بالخط العريض المتتالية تشبه القوالب الجامدة",
      suggestion: "اكتبها كسرد بشري سلس أو قسّم الأهم فقط بنقاط طبيعية",
    });
  }

  const words = wordCount(src);
  if (words < 350 && FILLER_HEADING_RE.test(src)) {
    lines.forEach((ln, idx) => {
      if (FILLER_HEADING_RE.test(ln)) {
        issues.push({ kind: "unneeded-section-heading", match: ln.trim(), line: idx + 1, reason: "قسم مقدمة/خاتمة غير مطلوب في رد قصير أو متوسط", suggestion: "احذف العنوان وادمج المعلومة مباشرة" });
      }
    });
  }

  const emDashes = (src.match(/—/g) || []).length;
  if (emDashes >= 4 && emDashes > Math.max(2, words / 45)) {
    issues.push({ kind: "em-dash-overuse", match: `${emDashes} em-dashes`, line: 1, reason: "تكرار مفرط للشرطة الطويلة —", suggestion: "استبدل بعضها بنقطة أو جملة قصيرة واضحة" });
  }

  const bangs = (src.match(/!/g) || []).length;
  if (bangs >= 3 && bangs > Math.max(2, words / 60)) {
    issues.push({ kind: "forced-enthusiasm", match: `${bangs} '!' marks`, line: 1, reason: "كثرة علامات التعجب تعطي انطباعاً بحماس مصطنع", suggestion: "اكتفِ بالنقطة وهدوء النبرة" });
  }

  const penalty = Math.min(100, issues.length * 14);
  const score = Math.max(0, 100 - penalty);

  return {
    ok: issues.length === 0,
    score_out_of_100: score,
    word_count: words,
    issue_count: issues.length,
    issues,
  };
}

const CHANNEL_LIMITS = {
  quick: { maxLines: 6, maxWords: 90, label: "/quick" },
  whatsapp: { maxLines: 5, maxWords: 65, label: "قناة whatsapp" },
  email: { maxLines: 14, maxWords: 170, label: "قناة email" },
  post: { maxLines: 16, maxWords: 180, label: "قناة post" },
  "code-review": { maxLines: 10, maxWords: 130, label: "قناة code-review" },
};

function checkReadability({ text, mode = "general" }) {
  if (!text || !String(text).trim()) {
    throw new Error("text is required");
  }
  const src = String(text).trim();
  const lines = src.split(/\r?\n/);
  const nonEmptyLines = lines.filter((l) => l.trim().length > 0);
  const firstLine = nonEmptyLines[0] ? nonEmptyLines[0].trim() : "";
  const paragraphs = src.split(/\r?\n\s*\r?\n/).map((p) => p.trim()).filter(Boolean);
  const words = wordCount(src);

  const paraWords = paragraphs.map((p) => wordCount(p));
  const maxParaWords = paraWords.length ? Math.max(...paraWords) : 0;
  const warnings = [];

  if (THROAT_CLEAR_START_RE.test(firstLine)) {
    warnings.push("السطر الأول يبدأ بتمهيد بدل الدخول في صلب الإجابة مباشرة.");
  }
  if (maxParaWords > 75) {
    warnings.push(`توجد فقرة طويلة (${maxParaWords} كلمة) — قسّمها لفقرات قصيرة أو نقاط مركزة لسهولة المسح بالعين.`);
  }
  const limit = CHANNEL_LIMITS[mode];
  if (limit && (nonEmptyLines.length > limit.maxLines || words > limit.maxWords)) {
    warnings.push(`${limit.label} يستهدف <= ${limit.maxLines} أسطر و <= ${limit.maxWords} كلمة (الحالي: ${nonEmptyLines.length} أسطر، ${words} كلمة).`);
  }
  if (mode === "explain" && words > 180 && nonEmptyLines.length === paragraphs.length && paragraphs.length < 3) {
    warnings.push("الشرح الطويل يحتاج تقسيماً واضحاً (الزبدة ثم الآلية أو المثال) لتسهيل القراءة السريعة.");
  }

  const sentences = src.split(/[.!؟\n]+/).map((s) => wordCount(s)).filter((n) => n > 0);
  const avgSentence = sentences.length ? Number((sentences.reduce((a, b) => a + b, 0) / sentences.length).toFixed(2)) : 0;
  const variance = sentences.length
    ? sentences.reduce((sum, len) => sum + Math.pow(len - avgSentence, 2), 0) / sentences.length
    : 0;
  const stdSentence = Number(Math.sqrt(variance).toFixed(2));
  const minSentence = sentences.length ? Math.min(...sentences) : 0;
  const maxSentence = sentences.length ? Math.max(...sentences) : 0;

  if (sentences.length >= 4 && stdSentence < 2.2 && avgSentence > 10) {
    warnings.push(`انخفاض التباين الإيقاعي Burstiness (std=${stdSentence}) — امزج جملاً قصيرة جداً مع جمل متوسطة لتجنب النبرة الرتيبة.`);
  }

  return {
    ok: warnings.length === 0,
    mode,
    stats: {
      words,
      lines: nonEmptyLines.length,
      paragraphs: paragraphs.length,
      max_paragraph_words: maxParaWords,
      avg_sentence_words: avgSentence,
      sentence_length_std: stdSentence,
      min_sentence_words: minSentence,
      max_sentence_words: maxSentence,
    },
    warnings,
  };
}

const DEFAULT_DIALS = {
  warm: "medium",
  enthusiastic: "low",
  headers_and_lists: "balanced",
  emojis: "none",
};

function normalizeDials(dials) {
  return { ...DEFAULT_DIALS, ...(dials && typeof dials === "object" ? dials : {}) };
}

function manageToneProfile({
  action = "get",
  folder,
  tone = "chatgpt-human",
  dialect_hint = "عربية بيضاء سلسة (أسلوب ChatGPT المحادثاتي الطبيعي)",
  audience = "زميل أو مطور",
  style_dials = DEFAULT_DIALS,
  rules = [],
}) {
  if (!folder) throw new Error("folder is required");
  const filePath = path.join(folder, "voice-profile.json");
  if (action === "get") {
    if (!fs.existsSync(filePath)) {
      return {
        ok: true,
        exists: false,
        profile: { tone, dialect_hint, audience, style_dials: normalizeDials(style_dials), rules },
      };
    }
    return {
      ok: true,
      exists: true,
      profile_path: filePath,
      profile: JSON.parse(fs.readFileSync(filePath, "utf8")),
    };
  }
  if (action === "set") {
    const allowedTones = new Set(["chatgpt-human", "white-arabic", "practical", "formal", "casual-ksa", "technical-peer"]);
    if (!allowedTones.has(tone)) {
      throw new Error(`Invalid tone '${tone}'. Valid: ${[...allowedTones].join(", ")}`);
    }
    fs.mkdirSync(folder, { recursive: true });
    const data = {
      tone,
      dialect_hint,
      audience,
      style_dials: normalizeDials(style_dials),
      rules: Array.isArray(rules) ? rules.map(String) : [],
      updated_at: new Date().toISOString().slice(0, 10),
    };
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
    return { ok: true, profile_path: filePath, profile: data };
  }
  throw new Error(`Unsupported action: ${action}`);
}

const STOP_WORDS = new Set(["في", "من", "على", "إلى", "عن", "مع", "أو", "و", "أن", "ما", "لا", "هذا", "هذه", "the", "a", "an", "is", "are", "to", "of", "and", "in", "for", "that", "it"]);

function extractVoiceDna({ samples, folder = "", author_name = "User", dialect = "auto", style_dials = DEFAULT_DIALS }) {
  if (!Array.isArray(samples) || samples.filter((s) => String(s || "").trim()).length < 3) {
    throw new Error("At least 3 non-empty writing samples are required to extract personal Voice DNA");
  }
  const cleanSamples = samples.map((s) => String(s).trim()).filter(Boolean);
  const allSentences = [];
  const paraLengths = [];
  const freq = new Map();
  let questionMarks = 0;
  let exclamations = 0;
  let arabicChars = 0;
  let latinChars = 0;

  for (const s of cleanSamples) {
    questionMarks += (s.match(/[؟?]/g) || []).length;
    exclamations += (s.match(/!/g) || []).length;
    arabicChars += (s.match(/[\u0600-\u06FF]/g) || []).length;
    latinChars += (s.match(/[a-zA-Z]/g) || []).length;

    const paras = s.split(/\r?\n\s*\r?\n/).map((p) => p.trim()).filter(Boolean);
    for (const p of paras) paraLengths.push(wordCount(p));

    const sents = s.split(/[.!؟\n]+/).map((x) => wordCount(x)).filter((n) => n > 0);
    allSentences.push(...sents);

    for (const tok of s.toLowerCase().split(/[\s.,،؛:!؟()[\]"'«»]+/)) {
      if (tok.length >= 2 && !STOP_WORDS.has(tok)) {
        freq.set(tok, (freq.get(tok) || 0) + 1);
      }
    }
  }

  const avgSent = allSentences.length ? Number((allSentences.reduce((a, b) => a + b, 0) / allSentences.length).toFixed(2)) : 0;
  const varSent = allSentences.length
    ? allSentences.reduce((sum, n) => sum + Math.pow(n - avgSent, 2), 0) / allSentences.length
    : 0;
  const stdSent = Number(Math.sqrt(varSent).toFixed(2));
  const avgPara = paraLengths.length ? Number((paraLengths.reduce((a, b) => a + b, 0) / paraLengths.length).toFixed(1)) : 0;
  const totalAlpha = arabicChars + latinChars || 1;
  const arabicRatio = Number((arabicChars / totalAlpha).toFixed(2));
  const signatureWords = [...freq.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([word, count]) => ({ word, count }));

  const detectedDialect = dialect !== "auto"
    ? dialect
    : arabicRatio >= 0.7
    ? (/عشان|وش|كيف|كذا|الحين|يعني|ما فيه/.test(cleanSamples.join(" ")) ? "عربية بيضاء / سعودية" : "عربية بيضاء واضحة")
    : arabicRatio <= 0.3
    ? "English"
    : "Bilingual Arabic/English";

  const dna = {
    version: "3.3.0",
    author_name,
    dialect: detectedDialect,
    style_dials: normalizeDials(style_dials),
    sample_count: cleanSamples.length,
    avg_sentence_words: avgSent,
    sentence_length_std: stdSent,
    avg_paragraph_words: avgPara,
    question_rate_per_sample: Number((questionMarks / cleanSamples.length).toFixed(2)),
    exclamation_rate_per_sample: Number((exclamations / cleanSamples.length).toFixed(2)),
    arabic_ratio: arabicRatio,
    signature_words: signatureWords,
    few_shot_examples: cleanSamples.slice(0, 3).map((s) => s.slice(0, 320)),
    extracted_at: new Date().toISOString().slice(0, 10),
  };

  let dnaPath = null;
  if (folder) {
    fs.mkdirSync(folder, { recursive: true });
    dnaPath = path.join(folder, "voice-dna.json");
    fs.writeFileSync(dnaPath, JSON.stringify(dna, null, 2) + "\n", "utf8");
  }

  return { ok: true, voice_dna_path: dnaPath, dna };
}

function scoreHumanVoice({ scores, notes = "" }) {
  const axes = [
    { key: "directness", label: "المباشرة من أول سطر", fix: "احذف التمهيد وابدأ بالجواب أو التوصية من أول جملة" },
    { key: "natural_arabic", label: "العربية البيضاء الحية", fix: "حوّل 'تم + مصدر' و'قام بـ' و'من قبل' إلى جمل فعلية طبيعية" },
    { key: "rhythm_burstiness", label: "تباين طول الجمل", fix: "اكسر رتابة الجمل الطويلة بجمل قصيرة من 3–6 كلمات" },
    { key: "voice_fit", label: "مطابقة نبرة المستخدم والـ 4 Dials", fix: "اضبط الدفء والحماس والقوائم والإيموجي لتطابق voice-dna.json" },
    { key: "clarity_density", label: "الزبدة وسهولة المسح", fix: "اختصر التكرار وأضف تشبيهاً واقعياً واضحاً في فقرات قصيرة" },
  ];
  if (!scores || typeof scores !== "object") {
    throw new Error("scores object is required with keys: directness, natural_arabic, rhythm_burstiness, voice_fit, clarity_density");
  }
  const normalized = {};
  const weakestAxes = [];
  let total = 0;

  for (const ax of axes) {
    const rawVal = Number(scores[ax.key]);
    if (!Number.isFinite(rawVal) || rawVal < 1 || rawVal > 10) {
      throw new Error(`Axis '${ax.key}' must be a number between 1 and 10`);
    }
    normalized[ax.key] = rawVal;
    total += rawVal;
    if (rawVal < 7) {
      weakestAxes.push({ axis: ax.key, label: ax.label, score: rawVal, action: ax.fix });
    }
  }

  const verdict = total >= 35 ? "pass" : "rewrite";
  return {
    ok: true,
    total_out_of_50: total,
    threshold: 35,
    verdict,
    scores: normalized,
    weakest_axes: weakestAxes,
    notes: String(notes || "").trim(),
    guidance:
      verdict === "pass"
        ? "Score >= 35/50: ready to send."
        : `Score ${total}/50 is below 35: rewrite targeting weakest axes (${weakestAxes.map((w) => w.axis).join(", ") || "all axes"}) before sending.`,
  };
}

const FACT_PATTERNS = {
  numbers: /\d+(?:[.,]\d+)?%?/g,
  links: /https?:\/\/[^\s)]+/g,
  emails: /[\w.+-]+@[\w-]+\.[\w.]+/g,
  handles: /(?:^|\s)@[\w.]{2,}/g,
};
const LATIN_TERM_RE = /\b[A-Z][A-Za-z0-9.+#-]*\b/g;

function toWesternDigits(text) {
  return String(text || "")
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0));
}

function collectFacts(text, checkLatin) {
  const clean = toWesternDigits(text);
  const facts = {};
  for (const [kind, pattern] of Object.entries(FACT_PATTERNS)) {
    facts[kind] = new Set((clean.match(pattern) || []).map((item) => item.trim().replace(/[.,]$/, "")));
  }
  facts.latin_terms = new Set(checkLatin ? (clean.match(LATIN_TERM_RE) || []).map((item) => item.toLowerCase()) : []);
  return facts;
}

function diffFacts({ source, rewrite }) {
  if (!source || !rewrite) {
    throw new Error("source and rewrite are both required");
  }
  const checkLatin = /[\u0600-\u06FF]/.test(String(source));
  const before = collectFacts(source, checkLatin);
  const after = collectFacts(rewrite, checkLatin);
  const missing_in_rewrite = {};
  const added_in_rewrite = {};
  let problems = 0;
  for (const kind of Object.keys(before)) {
    missing_in_rewrite[kind] = [...before[kind]].filter((item) => !after[kind].has(item));
    added_in_rewrite[kind] = [...after[kind]].filter((item) => !before[kind].has(item));
    problems += missing_in_rewrite[kind].length + added_in_rewrite[kind].length;
  }
  return { ok: problems === 0, problems, missing_in_rewrite, added_in_rewrite, checked_latin_terms: checkLatin };
}

const TOOLS = [
  {
    name: "voice_ai_tell_lint",
    description: "Scan Arabic or English text for AI clichés, Arabic translationese ('تم/من قبل/قام بـ' and participial tails), fake-balance hedging, negative parallelism ('not just X, but Y'), and bold-bullet monotony.",
    inputSchema: {
      type: "object",
      properties: {
        text: { type: "string" },
        language: { type: "string", enum: ["auto", "ar", "en", "both"] },
      },
      required: ["text"],
    },
  },
  {
    name: "voice_readability_check",
    description: "Check direct answer-first opening, paragraph density, NLP Burstiness rhythm (sentence_length_std), and mode/channel limits (quick, whatsapp, email, post, code-review).",
    inputSchema: {
      type: "object",
      properties: {
        text: { type: "string" },
        mode: { type: "string", enum: ["general", "explain", "humanize", "quick", "whatsapp", "email", "post", "code-review", "chat"] },
      },
      required: ["text"],
    },
  },
  {
    name: "voice_tone_profile",
    description: "Read or save voice-profile.json (chatgpt-human, white-arabic, practical, formal, casual-ksa, technical-peer) so responses match the user's natural tone across sessions.",
    inputSchema: {
      type: "object",
      properties: {
        action: { type: "string", enum: ["get", "set"] },
        folder: { type: "string" },
        tone: { type: "string", enum: ["chatgpt-human", "white-arabic", "practical", "formal", "casual-ksa", "technical-peer"] },
        dialect_hint: { type: "string" },
        audience: { type: "string" },
        style_dials: { type: "object" },
        rules: { type: "array", items: { type: "string" } },
      },
      required: ["action", "folder"],
    },
  },
  {
    name: "voice_extract_dna",
    description: "Extract personal Voice DNA (stylometric sentence rhythm, burstiness std, signature vocabulary, style_dials, and few-shot excerpts) from 3+ user writing samples into voice-dna.json.",
    inputSchema: {
      type: "object",
      properties: {
        samples: { type: "array", items: { type: "string" } },
        folder: { type: "string" },
        author_name: { type: "string" },
        dialect: { type: "string" },
        style_dials: { type: "object" },
      },
      required: ["samples"],
    },
  },
  {
    name: "voice_scorecard",
    description: "Run the stop-slop 5-axis self-evaluation scorecard out of 50 (directness, natural_arabic, rhythm_burstiness, voice_fit, clarity_density). Returns pass when >= 35 or rewrite when below 35.",
    inputSchema: {
      type: "object",
      properties: {
        scores: {
          type: "object",
          properties: {
            directness: { type: "number" },
            natural_arabic: { type: "number" },
            rhythm_burstiness: { type: "number" },
            voice_fit: { type: "number" },
            clarity_density: { type: "number" },
          },
          required: ["directness", "natural_arabic", "rhythm_burstiness", "voice_fit", "clarity_density"],
        },
        notes: { type: "string" },
      },
      required: ["scores"],
    },
  },
  {
    name: "voice_fact_diff",
    description: "Compare a source text with its rewrite and list the numbers, links, emails, @handles and Latin-letter names (for Arabic sources) that were lost or added. ok is true only when nothing changed.",
    inputSchema: {
      type: "object",
      properties: {
        source: { type: "string" },
        rewrite: { type: "string" },
      },
      required: ["source", "rewrite"],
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
      send({ jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "human-voice-tools", version: "3.3.0" } } });
      return;
    }
    if (method === "ping") { send({ jsonrpc: "2.0", id, result: {} }); return; }
    if (method === "tools/list") { send({ jsonrpc: "2.0", id, result: { tools: TOOLS } }); return; }
    if (method === "tools/call") {
      const name = params?.name;
      const args = params?.arguments || {};
      let out;
      if (name === "voice_ai_tell_lint") out = lintAiTells(args);
      else if (name === "voice_readability_check") out = checkReadability(args);
      else if (name === "voice_tone_profile") out = manageToneProfile(args);
      else if (name === "voice_extract_dna") out = extractVoiceDna(args);
      else if (name === "voice_scorecard") out = scoreHumanVoice(args);
      else if (name === "voice_fact_diff") out = diffFacts(args);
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
