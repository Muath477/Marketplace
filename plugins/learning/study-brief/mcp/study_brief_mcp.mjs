import readline from 'node:readline';

const FLUFF_PATTERNS = [
  { label: 'filler_opening', pattern: /بالتأكيد[!！]?/g },
  { label: 'cliche_world', pattern: /في عالمنا اليوم/g },
  { label: 'cliche_no_doubt', pattern: /مما لا شك فيه/g },
  { label: 'cliche_worth_noting', pattern: /من الجدير بالذكر/g },
  { label: 'cliche_end_of_day', pattern: /في نهاية المطاف/g },
  { label: 'cliche_conclusion', pattern: /في الختام/g },
  { label: 'cliche_we_all_know', pattern: /كما نعلم جميع[اًا]/g },
  { label: 'cliche_pivotal_role', pattern: /يلعب دور[اًا] محوري[اًا]/g },
  { label: 'cliche_among_most_important', pattern: /ي[ُ]?عد من أهم/g },
  { label: 'robotic_signoff', pattern: /أتمنى أن يكون هذا مفيد[اًا]/g },
  { label: 'hedging_general', pattern: /بشكل عام يمكن القول/g },
  { label: 'negative_parallelism', pattern: /ليس مجرد[\s\S]{1,40}بل/g },
  { label: 'passive_min_qibal', pattern: /(?:تم|تمت)\s+\S+[\s\S]{0,35}من قبل/g }
];

function countWords(text) {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

function scanFluff(text) {
  const source = typeof text === 'string' ? text : '';
  const fluff_hits = [];

  for (const rule of FLUFF_PATTERNS) {
    const matches = source.match(rule.pattern);
    if (matches && matches.length > 0) {
      fluff_hits.push({ rule: rule.label, count: matches.length, samples: matches.slice(0, 3) });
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
  const words = countWords(source);
  const avg_sentence_words = sentences.length
    ? Number((words / sentences.length).toFixed(1))
    : 0;

  const is_bloated_length = words > 450;
  const has_sources = /https?:\/\/|المصادر|المصدر:/i.test(source);

  let signal_score = 100;
  for (const hit of fluff_hits) {
    signal_score -= hit.count * 15;
  }
  if (max_paragraph_words > 55) signal_score -= 15;
  if (avg_sentence_words > 18) signal_score -= 10;
  if (is_bloated_length) signal_score -= 10;
  signal_score = Math.max(0, signal_score);

  const suggestions = [];
  if (fluff_hits.length > 0) {
    suggestions.push('احذف المقدمات والحشو والجمل المكررة وادخل في القانون أو الفكرة من أول سطر.');
  }
  if (max_paragraph_words > 55) {
    suggestions.push(`أطول فقرة وصلت ${max_paragraph_words} كلمة؛ قصها لـ 2-3 سطور فقط.`);
  }
  if (avg_sentence_words > 18) {
    suggestions.push(`متوسط الجملة ${avg_sentence_words} كلمة؛ اختصر الجمل وخفف الحشو اللفظي.`);
  }
  if (is_bloated_length) {
    suggestions.push(`النص وصل ${words} كلمة؛ اضغطه تحت 450 كلمة واحفظ الفكرة والوحدات بدون إطالة.`);
  }
  if (!has_sources) {
    suggestions.push('أضف سطر مصادر موثوق في النهاية (اسم المرجع أو رابط رسمي).');
  }

  const ok = fluff_hits.length === 0 && max_paragraph_words <= 55 && avg_sentence_words <= 18;

  return {
    ok,
    signal_score,
    fluff_hits,
    stats: {
      words,
      paragraphs: paragraphs.length,
      max_paragraph_words,
      avg_sentence_words,
      is_bloated_length,
      has_sources
    },
    suggestions
  };
}

function buildSourcePlan(topic, level = 'university', goal = 'understand') {
  const cleanTopic = typeof topic === 'string' && topic.trim() ? topic.trim() : 'scientific concept';
  const cleanLevel = typeof level === 'string' && level.trim() ? level.trim() : 'university';
  const cleanGoal = typeof goal === 'string' && goal.trim() ? goal.trim() : 'understand';

  let word_budget = 350;
  if (cleanGoal === 'exam') word_budget = 260;
  else if (cleanGoal === 'lecture-summary') word_budget = 320;

  return {
    ok: true,
    topic: cleanTopic,
    level: cleanLevel,
    goal: cleanGoal,
    word_budget,
    authoritative_source_types: [
      'Standard university textbooks & MIT OpenCourseWare / Stanford / OpenStax lecture notes',
      'Peer-reviewed review papers & clinical/engineering standards (PubMed, IEEE, ISO, RFC)',
      'Official documentation & reference manuals (Python, MDN, NCBI, NIST)'
    ],
    search_queries: [
      `${cleanTopic} textbook definition mechanism site:edu`,
      `${cleanTopic} lecture notes MIT OCW OR OpenStax`,
      `${cleanTopic} common misconceptions exam traps`,
      `شرح ${cleanTopic} المفهوم الآلية مثال`
    ],
    required_sections: [
      'الزبدة العلمية',
      'كيف تشتغل (الآلية / القانون)',
      'مثال تطبيقي محلول',
      'فخاخ الاختبار والمتشابهات',
      'المصادر الموثقة'
    ]
  };
}

function scoreQuality(scores, notes) {
  const axes = [
    'scientific_accuracy',
    'zero_fluff',
    'source_grounding',
    'clarity_and_flow',
    'exam_utility'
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

  const verdict = total >= 35 && weakest_axes.length === 0 ? 'pass' : 'tighten';

  return {
    ok: true,
    total_out_of_50: total,
    verdict,
    breakdown,
    weakest_axes,
    notes: typeof notes === 'string' ? notes : ''
  };
}

const DRILL_TYPES = ['concept', 'application', 'trap'];

function checkDrillItem(item, index, maxWords) {
  const issues = [];
  const label = `Q${index + 1}`;
  const questionText = typeof item?.question === 'string' ? item.question.trim() : '';
  const answer = typeof item?.answer === 'string' ? item.answer.trim() : '';
  if (!questionText) issues.push(`${label}: السؤال فاضي.`);
  if (!answer) issues.push(`${label}: بدون إجابة نموذجية.`);
  if (countWords(answer) > maxWords) issues.push(`${label}: الإجابة ${countWords(answer)} كلمة، والحد ${maxWords}.`);
  if (!DRILL_TYPES.includes(item?.type)) issues.push(`${label}: النوع لازم يكون concept أو application أو trap.`);
  return issues;
}

function countBy(questions, key) {
  const counts = {};
  for (const item of questions) {
    const value = item?.[key] || 'none';
    counts[value] = (counts[value] || 0) + 1;
  }
  return counts;
}

function checkDrill(questions, maxAnswerWords) {
  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error('questions must be a non-empty list of { subtopic, type, question, answer }.');
  }
  const maxWords = Number(maxAnswerWords) > 0 ? Number(maxAnswerWords) : 60;
  const issues = [];
  const seen = new Set();
  questions.forEach((item, index) => {
    issues.push(...checkDrillItem(item, index, maxWords));
    const key = String(item?.question || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (key && seen.has(key)) issues.push(`Q${index + 1}: نفس سؤال سابق.`);
    seen.add(key);
  });
  const by_type = countBy(questions, 'type');
  if (!by_type.trap) issues.push('ما فيه ولا سؤال فخ (trap).');
  return { ok: issues.length === 0, total: questions.length, by_type, by_subtopic: countBy(questions, 'subtopic'), max_answer_words: maxWords, issues };
}

const TOOLS = [
  {
    name: 'study_fluff_scan',
    description: 'Scan Arabic or bilingual study explanations for fluff, filler openings, academic bloat, AI tells, long paragraphs (>55 words), dense sentences (>18 words avg), and missing source citations.',
    inputSchema: {
      type: 'object',
      properties: {
        text: {
          type: 'string',
          description: 'Scientific explanation draft to audit for fluff and readability.'
        }
      },
      required: ['text']
    }
  },
  {
    name: 'study_source_plan',
    description: 'Build a focused research plan before writing: word budget by goal (exam=260, lecture-summary=320, understand=350), authoritative source types, Arabic/English search queries, and the 5-part zero-fluff sections.',
    inputSchema: {
      type: 'object',
      properties: {
        topic: {
          type: 'string',
          description: 'Scientific topic, theorem, mechanism, or chapter title.'
        },
        level: {
          type: 'string',
          description: 'Target level such as high-school, university, or graduate. Defaults to university.'
        },
        goal: {
          type: 'string',
          description: 'Study goal: exam, lecture-summary, or understand. Defaults to understand.'
        }
      },
      required: ['topic']
    }
  },
  {
    name: 'study_quality_scorecard',
    description: 'Score a scientific brief out of 50 across 5 axes (scientific_accuracy, zero_fluff, source_grounding, clarity_and_flow, exam_utility). Returns "tighten" if total < 35 or any axis < 7.',
    inputSchema: {
      type: 'object',
      properties: {
        scores: {
          type: 'object',
          properties: {
            scientific_accuracy: { type: 'number' },
            zero_fluff: { type: 'number' },
            source_grounding: { type: 'number' },
            clarity_and_flow: { type: 'number' },
            exam_utility: { type: 'number' }
          },
          required: [
            'scientific_accuracy',
            'zero_fluff',
            'source_grounding',
            'clarity_and_flow',
            'exam_utility'
          ]
        },
        notes: {
          type: 'string',
          description: 'Optional concise audit note.'
        }
      },
      required: ['scores']
    }
  },
  {
    name: 'study_drill_check',
    description: 'Check an exam drill set: every question has a model answer within the word limit (default 60), a type of concept, application or trap, at least one trap, no repeated question, and the count per subtopic.',
    inputSchema: {
      type: 'object',
      properties: {
        questions: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              subtopic: { type: 'string' },
              type: { type: 'string', enum: ['concept', 'application', 'trap'] },
              question: { type: 'string' },
              answer: { type: 'string' }
            },
            required: ['type', 'question', 'answer']
          }
        },
        max_answer_words: {
          type: 'number',
          description: 'Most words allowed in one model answer. Defaults to 60.'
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
          serverInfo: { name: 'study-brief-tools', version: '1.0.0' }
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
      if (toolName === 'study_fluff_scan') {
        data = scanFluff(args.text);
      } else if (toolName === 'study_source_plan') {
        data = buildSourcePlan(args.topic, args.level, args.goal);
      } else if (toolName === 'study_quality_scorecard') {
        data = scoreQuality(args.scores, args.notes);
      } else if (toolName === 'study_drill_check') {
        data = checkDrill(args.questions, args.max_answer_words);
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
