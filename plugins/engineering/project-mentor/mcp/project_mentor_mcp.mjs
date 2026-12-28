import readline from 'node:readline';

const QUESTION_BANK = {
  'tech-expert': {
    problem: [
      {
        question: 'وش العقدة التقنية الحقيقية في هذا المشروع اللي حلول السوق الحالية أو سكربت بسيط ما قدروا يحلونها؟',
        followup_probes: [
          'لو بكرا وقف المشروع ساعة، وش بالضبط يتعطل عند المستخدم؟',
          'عطني رقماً يثبت وجود المشكلة أو قياس زمني للي تحله.'
        ]
      }
    ],
    architecture: [
      {
        question: 'ارسم لي رحلة الطلب من ضغطة الزر في الواجهة لين يرجع الرد من قاعدة البيانات — وين يصير أبطأ جزء (Bottleneck)؟',
        followup_probes: [
          'كم نداء شبكي يصير في هذه الرحلة؟',
          'لو خدمة طرف ثالث في النص تأخرت 5 ثواني، وش يصير للطلب؟'
        ]
      }
    ],
    stack: [
      {
        question: 'ليش اخترت هذا الستاك تحديداً بدل بديل أبسط مثل Monolith أو SQLite، وش الضريبة اللي دفعتها مقابل هذا الاختيار؟',
        followup_probes: [
          'وش الميزة اللي استخدمتها فعلاً في هذي التقنية وما كنت بتلقاها في البديل الأخف؟',
          'كم ياخذ مبرمج جديد عشان يشغل المشروع محلياً من الصفر؟'
        ]
      }
    ],
    data: [
      {
        question: 'كيف تصممت الجداول أو الـ Schema، وش الاستعلام اللي لو كبر عدد الصفوف لمليون صف بيضرب الأداء؟',
        followup_probes: [
          'وش الـ Indexes اللي أضفتها بناءً على استعلامات فعلية؟',
          'كيف تضمن ما يصير تضارب لو مستخدمين عدلوا نفس السجل في نفس الثانية؟'
        ]
      }
    ],
    security: [
      {
        question: 'لو مستخدم مسجّل أخذ ID حق سجل يخص عميل ثاني وحطّه في الرابط، هل نظامك يرده من السيرفر ولا معتمد على إخفاء الزر في الواجهة؟',
        followup_probes: [
          'كيف تخزن المفاتيح والتوكنز، ووش خطتك لو تسرب توكن؟',
          'وين تطبق التحقق من المدخلات قبل ما توصل لقاعدة البيانات؟'
        ]
      }
    ],
    scale: [
      {
        question: 'لو دخلك بكرا 10 أضعاف الضغط الحالي، وش أول شي بينكسر: قاعدة البيانات، الذاكرة، ولا حدود الـ API الخارجي؟',
        followup_probes: [
          'كيف تراقب الأعطال الحقيقية قبل ما يشتكي لك المستخدم؟',
          'كم تكلفة تشغيل المستخدم الواحد في الشهر تقريباً؟'
        ]
      }
    ]
  },
  mentor: {
    problem: [
      {
        question: 'تخيل قابلنا أول عميل مستهدف بكرا؛ وش المشكلة اللي توجعّه فعلاً لدرجة يترك طريقته الحالية ويستخدم مشروعك؟',
        followup_probes: [
          'هل جربت تشرح الفكرة لـ 3 أشخاص حقيقيين، وش كان أول سؤال سألوه؟',
          'لو شلنا نصف المزايا اليوم، وش الميزة الواحدة اللي تخلي المشروع ما زال يستاهل؟'
        ]
      }
    ],
    architecture: [
      {
        question: 'أي جزء في هيكلة المشروع بنيته بتعقيد أكبر من حاجتك الحالية لأنك حسيت إنه "لازم كذا"، وأي جزء كان يستاهل استثمارك؟',
        followup_probes: [
          'لو اضطريت تبدأ من الصفر بكرا بوقت أقل للنصف، وش تحذف من الهيكلة؟'
        ]
      }
    ],
    stack: [
      {
        question: 'كم أسبوع راح منك في تعلم التقنية أو ضبط الإعدادات مقارنة بالوقت اللي كتبت فيه منطق المشروع الحقيقي؟',
        followup_probes: [
          'هل تقدر تسلم هذا الكود لمطور ثاني يكمل عليه خلال يومين بدون ما تشرح له شفهياً؟'
        ]
      }
    ],
    data: [
      {
        question: 'وش أكثر حالة حدّية (Edge Case) أزعجتك في بيانات المستخدمين، وكيف اكتشفتها: قبل الإطلاق ولا بعد ما علّق شي؟',
        followup_probes: [
          'عندك خطة نسخ احتياطي مجرّبة ولا مجرد زر ما عمرك اختبرت استرجاعه؟'
        ]
      }
    ],
    security: [
      {
        question: 'وش الشي اللي لو انسرق أو انمسح من مشروعك اليوم بتقول: ليتني أضفت له حماية أو قيد من البداية؟',
        followup_probes: [
          'هل صلاحيات المشرف والمستخدم مفصولة بشكل نظيف ومختبر؟'
        ]
      }
    ],
    scale: [
      {
        question: 'ما هو أرخص اختبار واقعي تسويه هذا الأسبوع يثبت لك إن الناس تستخدم المشروع وتكمل فيه مو بس تمدحه؟',
        followup_probes: [
          'وش الرقم الواحد اللي تراقبه أسبوعياً عشان تعرف إن المشروع يتحسن؟'
        ]
      }
    ]
  },
  'everyday-person': {
    problem: [
      {
        question: 'يا صاحبي، اشرح لي في كلمتين: وش يسوي هذا المشروع، ومن الشخص اللي بيتعب يومه لو مو موجود؟',
        followup_probes: [
          'يعني لو أرسلت رابطه لأخوي أو صديقي، وش أول شي يشوفه ويستفيد منه في 10 ثواني؟'
        ]
      }
    ],
    architecture: [
      {
        question: 'بدون كلام مبرمجين، من اللحظة اللي أفتح فيها تطبيقك وأضغط زر، وش يصير ورا الكواليس عشان تطلع لي النتيجة؟',
        followup_probes: [
          'طيب لو الإنترنت عندكم بطيء أو قطع ثانية، بيضيع شغلي ولا بيحفظه؟'
        ]
      }
    ],
    stack: [
      {
        question: 'كل هالأدوات اللي ذكرتها، وش تفرق معي أنا كمستخدم عادي — هل بتخليه أسرع وأسهل على جوالي ولا بس تعقيد؟',
        followup_probes: [
          'أقدر أستخدمه من الجوال مباشرة ولا لازم كمبيوتر وتحميل وحساب جديد؟'
        ]
      }
    ],
    data: [
      {
        question: 'لو كتبت اسمي غلط أو أرسلت طلب مرتين بالغلط، هل بيخرب الطلب أو يسحب فلوسي مرتين؟',
        followup_probes: [
          'ولو حبيت أمسح حسابي أو أعدل بياناتي، القى الزر بسهولة؟'
        ]
      }
    ],
    security: [
      {
        question: 'لو دخلت بياناتي الخاصة في مشروعك، ليش أثق إن أحد ثاني ما يقدر يشوفها أو ياخذها؟',
        followup_probes: [
          'طيب لو نسيت كلمة السر، وشلون أرجع حسابي بدون ما أراسلكم؟'
        ]
      }
    ],
    scale: [
      {
        question: 'لو عجبني المشروع ونشرته في قروب فيه 500 شخص وضغطوا عليه بنفس اللحظة، بيعلق في وجهنا ولا يمشي طبيعي؟',
        followup_probes: [
          'هل هو مجاني ولا فيه اشتراك، وهل قيمته تبرر السعر اللي بتحطه؟'
        ]
      }
    ]
  }
};

const BUZZWORDS = [
  'سريع جداً',
  'سريع جدا',
  'آمن بالكامل',
  'امن بالكامل',
  'قابل للتوسع',
  'أفضل تقنية',
  'افضل تقنية',
  'عشان مشهور',
  'الكل يستخدمه',
  'بس كذا',
  'ما أدري',
  'ما ادري',
  'best practice',
  'scalable',
  '100% secure',
  'ai powered'
];

const JARGON_LIST = [
  'api',
  'microservice',
  'microservices',
  'kubernetes',
  'docker',
  'redis',
  'jwt',
  'oauth',
  'sql',
  'nosql',
  'latency',
  'cache',
  'ci/cd',
  'websocket',
  'graphql',
  'ssr',
  'orm',
  'webhook'
];

function countWords(text) {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function getQuestionBank(persona = 'tech-expert', stage = 'all', project_summary = '') {
  const p = String(persona || 'tech-expert').trim().toLowerCase();
  const s = String(stage || 'all').trim().toLowerCase();
  const validPersonas = Object.keys(QUESTION_BANK);

  const selectedPersonas = p === 'all' ? validPersonas : validPersonas.includes(p) ? [p] : [];
  if (selectedPersonas.length === 0) {
    throw new Error(`Invalid persona "${persona}". Choose tech-expert, mentor, everyday-person, or all.`);
  }

  const validStages = ['problem', 'architecture', 'stack', 'data', 'security', 'scale'];
  const selectedStages = s === 'all' ? validStages : validStages.includes(s) ? [s] : [];
  if (selectedStages.length === 0) {
    throw new Error(`Invalid stage "${stage}". Choose problem, architecture, stack, data, security, scale, or all.`);
  }

  const questions = [];
  for (const pName of selectedPersonas) {
    for (const st of selectedStages) {
      for (const item of QUESTION_BANK[pName][st]) {
        questions.push({
          persona: pName,
          stage: st,
          question: item.question,
          followup_probes: item.followup_probes
        });
      }
    }
  }

  return {
    ok: true,
    persona: p,
    stage: s,
    count: questions.length,
    questions,
    project_context_note: project_summary
      ? `اربط هذه الأسئلة مباشرة بتفاصيل المشروع المذكور: ${project_summary}`
      : 'اسأل سؤالاً واحداً في كل مرة واربط السؤال التالي بإجابة المستخدم الفعلية أو ملفات مشروعه.'
  };
}

function checkAnswer(answer, persona = 'tech-expert', question = '') {
  const text = typeof answer === 'string' ? answer.trim() : '';
  const p = String(persona || 'tech-expert').trim().toLowerCase();
  const lower = text.toLowerCase();
  const words = countWords(text);

  const buzzword_hits = [];
  for (const bw of BUZZWORDS) {
    if (lower.includes(bw.toLowerCase())) {
      buzzword_hits.push(bw);
    }
  }

  const jargon_hits = [];
  for (const term of JARGON_LIST) {
    if (term === 'ci/cd') {
      if (lower.includes('ci/cd')) jargon_hits.push(term);
    } else {
      const rx = new RegExp(`\\b${term}\\b`, 'i');
      if (rx.test(lower)) jargon_hits.push(term);
    }
  }

  const has_numbers = /\d+|%|ms|ثانية|مستخدم|صف/.test(text);
  const has_tradeoff = /(بدل|مقابل|عيب|لكن|مشكلة|لو|ضريبة|تكلفة|trade-off|vs)/i.test(text);
  const has_concrete_example = /(مثلا|مثلاً|مثال|سيناريو|حالة|لو صار)/.test(text);

  const everydayBlocked = p === 'everyday-person' && jargon_hits.length > 0;
  const tooShort = words < 8;
  const ok = buzzword_hits.length === 0 && !tooShort && !everydayBlocked;

  let strength_level = 'strong';
  if (!ok) {
    strength_level = tooShort || buzzword_hits.length >= 2 || everydayBlocked ? 'weak' : 'needs-follow-up';
  } else if (!has_tradeoff && !has_numbers && !has_concrete_example) {
    strength_level = 'needs-follow-up';
  }

  let suggested_followup = 'جميل، عطني تفاصيل أكثر أو حالة حدية توضح كيف يتصرف النظام هنا.';
  let coaching_tip = 'إجابتك واضحة ومباشرة.';

  if (tooShort) {
    suggested_followup = 'الإجابة مختصرة زيادة — عطني مثالاً حقيقياً أو سبباً عملياً يوضح كيف طبقتها في مشروعك.';
    coaching_tip = 'وسّع الإجابة لتشمل السبب العملي أو مثالاً واقعياً بدل جملة عابرة.';
  } else if (everydayBlocked) {
    suggested_followup = `أنا شخص عادي ما أعرف وش يعني (${jargon_hits.slice(0, 3).join('، ')})؛ تقدر تشرح لي إياها كأنها شي في حياتنا اليومية؟`;
    coaching_tip = 'في وضع الشخص العادي، ترجم أي مصطلح تقني إلى فعل يومي مفهوم فوراً.';
  } else if (buzzword_hits.length > 0) {
    suggested_followup = `كلمة «${buzzword_hits[0]}» عامة؛ وش الرقم أو الاختبار أو التنازل التقني الفعلي اللي يثبتها؟`;
    coaching_tip = 'بدل الشعارات العامة، اذكر قياساً ملموساً أو ميزة ضحيت بها مقابل أخرى.';
  } else if (!has_tradeoff && !has_numbers) {
    suggested_followup = 'كلام منطقي، بس وش العيب أو القيد اللي واجهك في هذا الخيار؟';
    coaching_tip = 'ذكر المفاضلة (وش ربحت ووش خسرت) أو رقم واحد يرفع قوة ردك أمام أي خبير.';
  }

  return {
    ok,
    persona: p,
    question: question || undefined,
    strength_level,
    buzzword_hits,
    jargon_hits,
    signals: {
      words,
      has_numbers,
      has_tradeoff,
      has_concrete_example
    },
    suggested_followup,
    coaching_tip
  };
}

function scoreDefense(scores, persona = 'panel', notes = '') {
  const axes = [
    'problem_clarity',
    'tech_depth',
    'edge_cases_and_risk',
    'plain_communication',
    'ownership_and_honesty'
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

  const verdict = total >= 35 && weakest_axes.length === 0 ? 'ready' : 'practice-more';

  return {
    ok: true,
    persona,
    total_out_of_50: total,
    verdict,
    breakdown,
    weakest_axes,
    notes: typeof notes === 'string' ? notes : ''
  };
}

const STRICTNESS_BARS = {
  gentle: { pass: 60, floor: 3 },
  standard: { pass: 70, floor: 4 },
  tough: { pass: 80, floor: 6 }
};

function averageOf(numbers) {
  if (numbers.length === 0) return 0;
  let sum = 0;
  for (const value of numbers) sum += value;
  return sum / numbers.length;
}

function readAnswerScores(answers) {
  if (!Array.isArray(answers) || answers.length === 0) {
    throw new Error('answers must be a non-empty array of { persona, pillar, score }.');
  }
  const cleaned = [];
  for (const item of answers) {
    const score = Number(item?.score);
    if (!Number.isFinite(score) || score < 0 || score > 10) {
      throw new Error('Each answer score must be a number between 0 and 10.');
    }
    cleaned.push({ persona: String(item.persona || 'panel'), pillar: String(item.pillar || 'general'), score });
  }
  return cleaned;
}

function averageByGroup(items, key) {
  const groups = {};
  for (const item of items) {
    if (!groups[item[key]]) groups[item[key]] = [];
    groups[item[key]].push(item.score);
  }
  const averages = {};
  for (const name of Object.keys(groups)) {
    averages[name] = Math.round(averageOf(groups[name]) * 10);
  }
  return averages;
}

function scoreGauntlet(answers, strictness = 'standard') {
  const level = STRICTNESS_BARS[strictness] ? strictness : 'standard';
  const bar = STRICTNESS_BARS[level];
  const items = readAnswerScores(answers);
  const scoreOutOf100 = Math.round(averageOf(items.map((item) => item.score)) * 10);
  const lowestAnswer = Math.min(...items.map((item) => item.score));
  const byPillar = averageByGroup(items, 'pillar');
  return {
    ok: true,
    strictness: level,
    score_100: scoreOutOf100,
    pass_mark: bar.pass,
    lowest_answer: lowestAnswer,
    answer_floor: bar.floor,
    verdict: scoreOutOf100 >= bar.pass && lowestAnswer >= bar.floor ? 'ready' : 'practice-more',
    by_persona: averageByGroup(items, 'persona'),
    by_pillar: byPillar,
    weakest_pillars: Object.keys(byPillar).filter((name) => byPillar[name] < bar.pass)
  };
}

const TOOLS = [
  {
    name: 'mentor_question_bank',
    description: 'Fetch realistic Arabic project interrogation questions and follow-up probes across 3 personas (tech-expert, mentor, everyday-person) and 6 stages (problem, architecture, stack, data, security, scale).',
    inputSchema: {
      type: 'object',
      properties: {
        persona: {
          type: 'string',
          description: 'Persona to question from: tech-expert, mentor, everyday-person, or all.'
        },
        stage: {
          type: 'string',
          description: 'Project dimension: problem, architecture, stack, data, security, scale, or all.'
        },
        project_summary: {
          type: 'string',
          description: 'Optional brief summary of the user project to contextualize questions.'
        }
      }
    }
  },
  {
    name: 'mentor_answer_check',
    description: 'Inspect a user answer about their project for vague buzzwords, unexplained jargon (blocked in everyday-person mode), missing trade-offs or numbers, and generate a realistic follow-up probe.',
    inputSchema: {
      type: 'object',
      properties: {
        answer: {
          type: 'string',
          description: 'User answer text to evaluate.'
        },
        persona: {
          type: 'string',
          description: 'Active interviewer persona: tech-expert, mentor, or everyday-person.'
        },
        question: {
          type: 'string',
          description: 'Optional question that the user was answering.'
        }
      },
      required: ['answer']
    }
  },
  {
    name: 'mentor_defense_scorecard',
    description: 'Score a project Q&A or defense session out of 50 across 5 axes (problem_clarity, tech_depth, edge_cases_and_risk, plain_communication, ownership_and_honesty). Returns "practice-more" if total < 35 or any axis < 7.',
    inputSchema: {
      type: 'object',
      properties: {
        scores: {
          type: 'object',
          properties: {
            problem_clarity: { type: 'number' },
            tech_depth: { type: 'number' },
            edge_cases_and_risk: { type: 'number' },
            plain_communication: { type: 'number' },
            ownership_and_honesty: { type: 'number' }
          },
          required: [
            'problem_clarity',
            'tech_depth',
            'edge_cases_and_risk',
            'plain_communication',
            'ownership_and_honesty'
          ]
        },
        persona: {
          type: 'string',
          description: 'Evaluated persona or "panel".'
        },
        notes: {
          type: 'string',
          description: 'Optional summary coaching note.'
        }
      },
      required: ['scores']
    }
  },
  {
    name: 'mentor_gauntlet_score',
    description: 'Turn per-answer judge scores (0..10, each tagged with persona and pillar) into a readiness score out of 100. The pass mark depends on strictness: gentle 60, standard 70, tough 80, and no single answer may fall under the floor (3, 4, 6). Returns ready or practice-more with averages per persona and pillar.',
    inputSchema: {
      type: 'object',
      properties: {
        answers: {
          type: 'array',
          description: 'One entry per judged answer.',
          items: {
            type: 'object',
            properties: {
              persona: { type: 'string', description: 'tech-expert, mentor or everyday-person.' },
              pillar: { type: 'string', description: 'problem, architecture, stack, data, security or scale.' },
              score: { type: 'number', description: 'Judge score from 0 to 10.' }
            },
            required: ['score']
          }
        },
        strictness: {
          type: 'string',
          description: 'gentle, standard or tough. Defaults to standard.'
        }
      },
      required: ['answers']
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
          serverInfo: { name: 'project-mentor-tools', version: '1.0.0' }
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
      if (toolName === 'mentor_question_bank') {
        data = getQuestionBank(args.persona, args.stage, args.project_summary);
      } else if (toolName === 'mentor_answer_check') {
        data = checkAnswer(args.answer, args.persona, args.question);
      } else if (toolName === 'mentor_defense_scorecard') {
        data = scoreDefense(args.scores, args.persona, args.notes);
      } else if (toolName === 'mentor_gauntlet_score') {
        data = scoreGauntlet(args.answers, args.strictness);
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
