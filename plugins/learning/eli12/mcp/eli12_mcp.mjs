import readline from 'node:readline';

const JARGON_TERMS = [
  'polymorphism',
  'asynchronous',
  'middleware',
  'recursion',
  'serialization',
  'idempotent',
  'abstraction',
  'kubernetes',
  'microservices',
  'latency',
  'compiler',
  'api',
  'database',
  'cache',
  'token',
  'algorithm',
  'الخوارزمية',
  'التغليف',
  'التزامن',
  'البروتوكول',
  'الاستدعاء الذاتي'
];

const AI_TELL_PATTERNS = [
  { label: 'filler_opening', pattern: /بالتأكيد[!！]?/g },
  { label: 'essay_cliche_world', pattern: /في عالمنا اليوم/g },
  { label: 'essay_cliche_worth', pattern: /من الجدير بالذكر/g },
  { label: 'essay_cliche_conclusion', pattern: /في الختام/g },
  { label: 'robotic_signoff', pattern: /أتمنى أن يكون هذا مفيد[اًا]/g },
  { label: 'negative_parallelism', pattern: /ليس مجرد[\s\S]{1,40}بل/g },
  { label: 'passive_min_qibal', pattern: /(?:تم|تمت)\s+\S+[\s\S]{0,35}من قبل/g }
];

const ANALOGIES = {
  api: {
    concept: 'API',
    arabic_meaning: 'وسيط الطلبات بين برنامجين',
    age12_analogy: 'نادل المطعم: أنت تطلب من المنيو، وهو يروح للمطبخ ويرجع لك بالأكل بدون ما تدخل المطبخ وتعرف تفاصيل الطبخ.',
    backup_analogy: 'شباك التذاكر في الملاهي: تعطيه تذكرتك أو طلبك من برّا، وهو ينادي النظام اللي جوا ويعطيك البطاقة.'
  },
  cache: {
    concept: 'Cache',
    arabic_meaning: 'مخبأ سريع للأشياء اللي تستخدمها كثير',
    age12_analogy: 'مقلمتك فوق الطاولة بدل ما تروح كل شوي تفتح شنطتك في الدولاب عشان تاخذ قلم رصاص.',
    backup_analogy: 'علبة السناكس جنب السرير في الويكند بدل ما تنزل للمطبخ تحت عشر مرات.'
  },
  database: {
    concept: 'Database',
    arabic_meaning: 'دولاب مرتب لحفظ المعلومات والرجوع لها بسرعة',
    age12_analogy: 'خزانات المدرسة المرقّمة: كل طالب له رقم خزانة معروف، تروح للرقم وتلقى أغراضك في ثانية بدل ما تدور في كومة كتب.',
    backup_analogy: 'جدول أبطال اللعبة اللي يحفظ أعلى نقاطك وشخصيتك حتى لو طفيت البلايستيشن.'
  },
  server: {
    concept: 'Server',
    arabic_meaning: 'كمبيوتر شغّال طول الوقت يخدم الناس ويرد على طلباتهم',
    age12_analogy: 'بقالة الحي المفتوحة 24 ساعة: أي وقت تمر تطلب عصير أو خبز تلقاها صاحية وتجهز لك طلبك.',
    backup_analogy: 'سيرفر ماينكرافت حق الشلة: عالم محفوظ على جهاز ما يطفي عشان الكل يقدر يدخل ويلعب في أي وقت.'
  },
  async: {
    concept: 'Async / التزامن غير المباشر',
    arabic_meaning: 'تسوي شغلة وتكمّل يومك لين تخلص بدل ما توقف تتفرج',
    age12_analogy: 'تطلب بيتزا وتاخذ جهاز تنبيه، وتروح تقعد تسولف مع أصحابك لين يرن، بدل ما توقف عند الكاشير تطالع بالفرن.',
    backup_analogy: 'تشغل الغسالة وتروح تذاكر أو تلعب لين تصفر وتعلمك إنها خلصت.'
  },
  git: {
    concept: 'Git',
    arabic_meaning: 'آلة حفظ مراحل المشروع عشان تقدر ترجع لأي لحظة قبل الغلط',
    age12_analogy: 'نقاط الحفظ (Checkpoints) في الألعاب: تخاطر وتجرب حركة صعبة، ولو خسرت ترجع لآخر نقطة حفظ وأغراضك سليمة.',
    backup_analogy: 'مجلد واجبات المدرسة لما تحفظ نسخة "بحث-نهائي" و"بحث-بعد-التعديل" بس بشكل مرتب ما يضيع.'
  },
  loop: {
    concept: 'Loop / التكرار',
    arabic_meaning: 'تعيد نفس الخطوة لين توصل للنتيجة أو يخلص العدد',
    age12_analogy: 'حارس المرمى يتدرب يشوت نفس الكرة عشر مرات لين يتقن الصدة، وبعد العاشرة يوقف.',
    backup_analogy: 'تغسل صحون العشاء واحد ورا الثاني لين يفضى الحوض تماماً.'
  },
  function: {
    concept: 'Function / الدالة',
    arabic_meaning: 'وصفة جاهزة تعطيها مكونات وتطلع لك النتيجة باسم واحد',
    age12_analogy: 'زر العصير في الخلاط: تحط برتقال، تضغط الزر، يطلع عصير؛ ما تحتاج كل مرة تشرح للخلاط كيف يدور.',
    backup_analogy: 'حركة خاصة في فيفا تضغط لها زرين مع بعض فتتكرر بنفس الطريقة في أي وقت تحتاجها.'
  },
  variable: {
    concept: 'Variable / المتغير',
    arabic_meaning: 'صندوق مكتوب عليه اسم وتقدر تغير اللي داخله وقت ما تبي',
    age12_analogy: 'صندوق نقاط اللاعب فوق الشاشة: اسمه "النقاط"، يبدأ صفر، وكل ما تجيب هدف يتغير الرقم اللي جوا الصندوق.',
    backup_analogy: 'شنطة ظهرك: الشنطة نفسها واسمها "شنطة المدرسة"، بس الكتب اللي داخلها تتغير كل يوم.'
  },
  encryption: {
    concept: 'Encryption / التشفير',
    arabic_meaning: 'تحويل الكلام لرموز ما يفهمها إلا اللي معه المفتاح',
    age12_analogy: 'رسالة سرية بينك وبين صاحبك متفقين فيها إن كل حرف ينقز حرفين، فأي أحد يقراها يشوف طلاسم إلا أنت وهو.',
    backup_analogy: 'صندوق قفل برقم سري: لو ضاع في الطريق محد يقدر يفتحه غير اللي يعرف الأرقام.'
  },
  dns: {
    concept: 'DNS',
    arabic_meaning: 'دليل الأسماء اللي يحول اسم الموقع لرقمه الحقيقي في الإنترنت',
    age12_analogy: 'جهات الاتصال في جوالك: تضغط اسم "أحمد" بدل ما تحفظ رقمه الطويل، والجوال يتصل بالرقم الصح فوراً.',
    backup_analogy: 'لوحة أسماء المحلات في المول اللي تدلك على رقم المحل في أي دور.'
  },
  ai: {
    concept: 'AI / الذكاء الاصطناعي',
    arabic_meaning: 'برنامج تدرب على أمثلة كثيرة لين صار يتوقع الرد والأنماط بنفسه',
    age12_analogy: 'طفل شاف ألف صورة قطط وألف صورة كلاب، فصار أول ما يشوف صورة جديدة يعرف يفرق بينهم من غير ما يحفظ صورة واحدة بعينها.',
    backup_analogy: 'حارس مرمى شاف ألف بلنتي، فصار يتوقع وين اللاعب بيشوت الكرة من وقفته.'
  },
  bug: {
    concept: 'Bug / الخطأ البرمجي',
    arabic_meaning: 'غلط صغير في التعليمات يخلي البرنامج يتصرف غير اللي قصدناه',
    age12_analogy: 'تكتب لصاحبك وصفة شاي وتنسى تكتب "افتح الكيس"؛ هو ينفذ كلامك حرفياً فيغلي الكيس الورق مع الموية.',
    backup_analogy: 'قطعة ليغو مقلوبة في الدور الأول تخلي السقف ما يركب فوقها في النهاية.'
  },
  framework: {
    concept: 'Framework / إطار العمل',
    arabic_meaning: 'طقم قطع جاهزة وهيكلة مرتبة توفر عليك البناء من الصفر',
    age12_analogy: 'علبة ليغو جاهزة لبناء سيارة سباق: العجلات والهيكل والدليل موجودة، وأنت تركز تركب وتلوّن سيارتك بدل ما تصنع البلاستيك.',
    backup_analogy: 'مطبخ مجهز بالكامل وأدواته مرتبة؛ أنت تدخل تطبخ طبختك على طول بدل ما تبني الفرن والرفوف.'
  },
  cloud: {
    concept: 'Cloud / السحابة',
    arabic_meaning: 'استخدام كمبيوترات عملاقة في مكان ثاني عبر الإنترنت لحفظ شغلك وتشغيله',
    age12_analogy: 'تخلي ألعابك وملفاتك في خزنة مأمونة عند شركة كبيرة وتوصل لها من أي جهاز بالنت، بدل ما تشيل هاردديسك ثقيل في جيبك.',
    backup_analogy: 'تستأجر ملعب كورة جاهز بالساعة وقت المباراة بدل ما تبني ملعب في حوش بيتك.'
  }
};

function countWords(text) {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

function scanJargon(text) {
  const source = typeof text === 'string' ? text : '';
  const lower = source.toLowerCase();

  const jargon_hits = [];
  for (const term of JARGON_TERMS) {
    const isAscii = /^[a-z0-9\s]+$/i.test(term);
    if (isAscii) {
      const rx = new RegExp(`\\b${term}\\b`, 'gi');
      const matches = lower.match(rx);
      if (matches && matches.length > 0) {
        jargon_hits.push({ term, count: matches.length });
      }
    } else if (source.includes(term)) {
      const count = source.split(term).length - 1;
      jargon_hits.push({ term, count });
    }
  }

  const ai_tell_hits = [];
  for (const rule of AI_TELL_PATTERNS) {
    const matches = source.match(rule.pattern);
    if (matches && matches.length > 0) {
      ai_tell_hits.push({ rule: rule.label, count: matches.length, samples: matches.slice(0, 3) });
    }
  }

  const paragraphs = source
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const paragraphCounts = paragraphs.map(countWords);
  const max_paragraph_words = paragraphCounts.length ? Math.max(...paragraphCounts) : 0;

  const sentences = source
    .split(/[.!؟?\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const totalWords = countWords(source);
  const avg_sentence_words = sentences.length
    ? Number((totalWords / sentences.length).toFixed(1))
    : 0;

  const suggestions = [];
  if (jargon_hits.length > 0) {
    suggestions.push('استبدل المصطلحات الصعبة بمثال يومي أو اشرحها بلقطة من الحياة في نفس السطر.');
  }
  if (ai_tell_hits.length > 0) {
    suggestions.push('شِل المقدمات والكليشيهات الآلية وادخل في الزبدة من السطر الأول بفعل نشط.');
  }
  if (max_paragraph_words > 50) {
    suggestions.push(`عندك فقرة فيها ${max_paragraph_words} كلمة؛ قصّها لفقرات من 2-3 سطور عشان ما تملل القارئ.`);
  }
  if (avg_sentence_words > 16) {
    suggestions.push(`متوسط الجملة ${avg_sentence_words} كلمة؛ اكتب جمل أقصر وغيّر الإيقاع بين جملة قصيرة ومتوسطة.`);
  }

  const ok = jargon_hits.length === 0 && ai_tell_hits.length === 0 && max_paragraph_words <= 50 && avg_sentence_words <= 16;
  const reading_level = ok ? 'age12-friendly' : 'needs-simplifying';

  return {
    ok,
    reading_level,
    jargon_hits,
    ai_tell_hits,
    stats: {
      words: totalWords,
      paragraphs: paragraphs.length,
      max_paragraph_words,
      avg_sentence_words
    },
    suggestions
  };
}

function getAnalogyBank(topic) {
  const raw = typeof topic === 'string' ? topic.trim().toLowerCase() : 'all';
  if (!raw || raw === 'all') {
    return {
      ok: true,
      count: Object.keys(ANALOGIES).length,
      analogies: ANALOGIES
    };
  }

  if (Object.prototype.hasOwnProperty.call(ANALOGIES, raw)) {
    return {
      ok: true,
      found: true,
      key: raw,
      entry: ANALOGIES[raw]
    };
  }

  for (const [key, entry] of Object.entries(ANALOGIES)) {
    const haystack = `${key} ${entry.concept} ${entry.arabic_meaning}`.toLowerCase();
    if (haystack.includes(raw) || raw.includes(key)) {
      return {
        ok: true,
        found: true,
        key,
        entry
      };
    }
  }

  return {
    ok: true,
    found: false,
    topic: raw,
    available_keys: Object.keys(ANALOGIES),
    tip: 'ابنِ تشبيه طازج من عالم الألعاب، البيتزا، الليغو، الكورة، أو مقصف المدرسة.'
  };
}

function scoreClarity(scores, notes) {
  const axes = [
    'zero_jargon',
    'analogy_power',
    'human_gpt_warmth',
    'bite_sized_flow',
    'respectful_tone'
  ];

  if (!scores || typeof scores !== 'object') {
    throw new Error('scores object with 5 axes (1..10) is required.');
  }

  let total = 0;
  const breakdown = {};
  const weakest_axes = [];

  for (const axis of axes) {
    const val = Number(scores[axis]);
    if (!Number.isFinite(val) || val < 1 || val > 10) {
      throw new Error(`Axis "${axis}" must be a number between 1 and 10.`);
    }
    breakdown[axis] = val;
    total += val;
    if (val < 7) {
      weakest_axes.push({ axis, score: val });
    }
  }

  return {
    ok: true,
    total_out_of_50: total,
    verdict: total >= 35 ? 'pass' : 'rewrite',
    breakdown,
    weakest_axes,
    notes: typeof notes === 'string' ? notes : ''
  };
}

const DEFINITION_STARTS = ['ما هو', 'ما هي', 'عرّف', 'عرف ', 'what is', 'define'];

function checkOneQuestion(item, index) {
  const issues = [];
  const situation = typeof item?.situation === 'string' ? item.situation.trim() : '';
  const answer = typeof item?.answer === 'string' ? item.answer.trim() : '';
  if (!situation) issues.push(`السؤال ${index + 1} بدون موقف.`);
  if (!answer) issues.push(`السؤال ${index + 1} بدون جواب.`);
  if (countWords(situation) > 35) issues.push(`السؤال ${index + 1} أطول من 35 كلمة.`);
  const lower = situation.toLowerCase();
  for (const start of DEFINITION_STARTS) {
    if (lower.startsWith(start)) issues.push(`السؤال ${index + 1} يطلب تعريف؛ حوّله لموقف من الحياة.`);
  }
  const jargon = scanJargon(situation).jargon_hits.map((hit) => hit.term);
  if (jargon.length > 0) issues.push(`السؤال ${index + 1} فيه مصطلحات: ${jargon.join('، ')}.`);
  return issues;
}

function checkMiniQuiz(questions) {
  if (!Array.isArray(questions)) {
    throw new Error('questions must be a list of { situation, answer }.');
  }
  const issues = [];
  if (questions.length !== 3) issues.push(`الاختبار فيه ${questions.length} أسئلة، والمطلوب 3 بالضبط.`);
  questions.forEach((item, index) => {
    issues.push(...checkOneQuestion(item, index));
  });
  return { ok: issues.length === 0, question_count: questions.length, issues };
}

const TOOLS = [
  {
    name: 'eli12_jargon_scan',
    description: 'Scan Arabic or bilingual explanation text for unexplained technical jargon, robotic AI tells, overly long paragraphs (>50 words), and dense sentences (>16 words average).',
    inputSchema: {
      type: 'object',
      properties: {
        text: {
          type: 'string',
          description: 'Draft explanation text to evaluate for age-12 clarity and Human-GPT tone.'
        }
      },
      required: ['text']
    }
  },
  {
    name: 'eli12_analogy_bank',
    description: 'Fetch kid-relatable everyday analogies (games, pizza, LEGO, football, school locker) for core tech concepts in White Arabic, with backup analogies ready when the user asks to explain again.',
    inputSchema: {
      type: 'object',
      properties: {
        topic: {
          type: 'string',
          description: 'Concept name (e.g. api, cache, git, database) or "all" to list all 15 built-in concepts.'
        }
      }
    }
  },
  {
    name: 'eli12_clarity_scorecard',
    description: 'Compute a 5-axis clarity scorecard out of 50 (zero_jargon, analogy_power, human_gpt_warmth, bite_sized_flow, respectful_tone). Scores below 35 return verdict "rewrite".',
    inputSchema: {
      type: 'object',
      properties: {
        scores: {
          type: 'object',
          properties: {
            zero_jargon: { type: 'number' },
            analogy_power: { type: 'number' },
            human_gpt_warmth: { type: 'number' },
            bite_sized_flow: { type: 'number' },
            respectful_tone: { type: 'number' }
          },
          required: [
            'zero_jargon',
            'analogy_power',
            'human_gpt_warmth',
            'bite_sized_flow',
            'respectful_tone'
          ]
        },
        notes: {
          type: 'string',
          description: 'Optional brief review note.'
        }
      },
      required: ['scores']
    }
  },
  {
    name: 'eli12_quiz_check',
    description: 'Check a mini quiz before showing it: exactly 3 questions, each a real-life situation under 35 words with an answer, no definition-style questions, no unexplained jargon.',
    inputSchema: {
      type: 'object',
      properties: {
        questions: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              situation: { type: 'string' },
              answer: { type: 'string' }
            },
            required: ['situation', 'answer']
          }
        }
      },
      required: ['questions']
    }
  }
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

function handleRequest(req) {
  const { id, method, params } = req;

  if (method === 'initialize') {
    if (id !== undefined) {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: { name: 'eli12-tools', version: '1.0.0' }
        }
      });
    }
    return;
  }

  if (method === 'notifications/initialized') {
    return;
  }

  if (method === 'ping') {
    if (id !== undefined) send({ jsonrpc: '2.0', id, result: {} });
    return;
  }

  if (method === 'tools/list') {
    if (id !== undefined) send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    return;
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    const args = params?.arguments || {};

    try {
      let data;
      if (toolName === 'eli12_jargon_scan') {
        data = scanJargon(args.text);
      } else if (toolName === 'eli12_analogy_bank') {
        data = getAnalogyBank(args.topic);
      } else if (toolName === 'eli12_clarity_scorecard') {
        data = scoreClarity(args.scores, args.notes);
      } else if (toolName === 'eli12_quiz_check') {
        data = checkMiniQuiz(args.questions);
      } else {
        throw new Error(`Unknown tool: ${toolName}`);
      }

      if (id !== undefined) {
        send({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(data, null, 2) }]
          }
        });
      }
    } catch (err) {
      if (id !== undefined) {
        send({
          jsonrpc: '2.0',
          id,
          result: {
            isError: true,
            content: [{ type: 'text', text: String(err?.message || err) }]
          }
        });
      }
    }
    return;
  }

  if (id !== undefined) {
    send({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const parsed = JSON.parse(trimmed);
    handleRequest(parsed);
  } catch (err) {
    send({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: `Parse error: ${String(err?.message || err)}` }
    });
  }
});
