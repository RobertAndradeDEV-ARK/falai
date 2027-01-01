/* AOBA — Núcleo do banco de questões: registro, construtores e normalização.
   Script clássico (funciona por file://). Os arquivos de conteúdo seguintes
   registram questões aqui; bank-build.js faz a seleção, provas e correção. */
(function () {
  'use strict';

  const BANK = window.AOBA_BANK = window.AOBA_BANK || { en: [], es: [], zh: [] };
  const LANGS = window.AOBA_LANGS = window.AOBA_LANGS || {};
  const EXAMS = window.AOBA_EXAMS = window.AOBA_EXAMS || { en: [], es: [], zh: [] };
  const AREAS = window.AOBA_AREAS = window.AOBA_AREAS || {};
  const NOTES = window.AOBA_NOTES = window.AOBA_NOTES || {};
  const UNITS = window.AOBA_UNITS = window.AOBA_UNITS || {};
  const LEXICON = window.AOBA_LEXICON = window.AOBA_LEXICON || {};
  ['en', 'es', 'zh'].forEach(function (l) {
    BANK[l] = BANK[l] || [];
    EXAMS[l] = EXAMS[l] || [];
    AREAS[l] = AREAS[l] || [];
    NOTES[l] = NOTES[l] || {};
    UNITS[l] = UNITS[l] || [];
    LEXICON[l] = LEXICON[l] || [];
  });

  const counters = { en: 0, es: 0, zh: 0 };
  const seenIds = {};
  const seenContent = {};
  const qIndex = {};
  const vocabQueue = { en: [], es: [], zh: [] };
  const topicCounts = { en: {}, es: {}, zh: {} };
  let vocabBuilt = false;

  const DEFAULT_RUBRIC = {
    writing: ['Gramática', 'Vocabulário', 'Organização', 'Clareza', 'Coerência', 'Adequação à proposta'],
    speaking: ['Clareza', 'Pronúncia', 'Vocabulário', 'Construção de frases', 'Fluência']
  };

  const EST_SEC = {
    mcq: 30, truefalse: 20, fill: 35, order: 40, build: 50, error: 35, match: 45, translate: 45,
    rewrite: 50, short: 30, dictation: 40, listen: 35, reading: 60, writing: 420, speaking: 75,
    dialogue: 35, pronunciation: 30, discursive: 480, correction: 50,
    tone: 25, pinyin: 25, character: 25, radical: 30, 'stroke-order': 30
  };

  function slug(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
  }

  function hash(str) {
    let h = 2166136261;
    const s = String(str);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rand) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function contentSig(q) {
    let base = q.type + '|' + String(q.prompt || '').toLowerCase().replace(/\s+/g, ' ').trim();
    if (Array.isArray(q.options) && q.options.length) base += '|' + q.options.map(function (x) { return String(x).toLowerCase().trim(); }).join('~');
    if (q.passage) base += '|' + String(q.passage).toLowerCase().replace(/\s+/g, ' ').slice(0, 90);
    if (q.audio) base += '|' + String(q.audio).toLowerCase().trim();
    if (q.tokens) base += '|' + q.tokens.join(' ');
    if (q.accept) base += '|' + String(q.accept[0]).toLowerCase().trim();
    if (q.pairs) base += '|' + q.pairs.map(function (p) { return p.l + '=' + p.r; }).join(';');
    return base;
  }

  function isOptionQuestion(q) {
    return Array.isArray(q.options) && q.options.length > 0 && typeof q.answer === 'number';
  }

  const Bank = {
    BANK: BANK, EXAMS: EXAMS, AREAS: AREAS, NOTES: NOTES, UNITS: UNITS, LEXICON: LEXICON,
    DEFAULT_RUBRIC: DEFAULT_RUBRIC, EST_SEC: EST_SEC
  };
  window.AOBA_Bank = Bank;
  Bank.slug = slug;
  Bank.hash = hash;
  Bank.rng = rng;
  Bank.shuffle = shuffle;
  Bank.isOptionQuestion = isOptionQuestion;

  /* ---------- Idiomas, áreas e notas ---------- */

  Bank.defineLang = function (lang, cfg) {
    cfg.id = lang;
    LANGS[lang] = cfg;
  };

  Bank.area = function (lang, id, name, iconName, desc) {
    if (AREAS[lang].some(function (a) { return a.id === id; })) return;
    AREAS[lang].push({ id: id, lang: lang, name: name, icon: iconName || 'book', desc: desc || '' });
  };

  Bank.note = function (lang, id, note) {
    note.id = id;
    note.lang = lang;
    note.examples = note.examples || [];
    note.vocab = note.vocab || [];
    note.review = note.review || [];
    NOTES[lang][id] = note;
    return note;
  };

  Bank.unit = function (lang, unit) {
    unit.lang = lang;
    unit.lessons = (unit.lessons || []).map(function (l, i) {
      if (typeof l === 'string') l = { title: l, note: l };
      l.id = l.id || (unit.id + '-l' + (i + 1));
      l.unitId = unit.id;
      l.level = unit.level;
      l.lang = lang;
      if (!l.practice) l.practice = 6;
      return l;
    });
    UNITS[lang].push(unit);
    return unit;
  };

  /* ---------- Registro e normalização de questões ---------- */

  function add(lang, q) {
    if (!BANK[lang]) throw new Error('Idioma inválido: ' + lang);
    counters[lang] += 1;
    q.lang = lang;
    q.id = q.id || (lang + '-' + q.type + '-' + String(counters[lang]).padStart(4, '0'));
    if (seenIds[q.id]) throw new Error('ID duplicado no banco: ' + q.id);
    q.topic = q.topic || 'Geral';
    q.skill = q.skill || 'grammar';
    q.area = q.area || q.skill;
    q.difficulty = Number(q.difficulty) || 2;
    q.estSec = Number(q.estSec) || EST_SEC[q.type] || 30;
    q.explanation = q.explanation || '';
    q.tags = Array.isArray(q.tags) ? q.tags : [];
    if (q.type === 'truefalse' && typeof q.answer !== 'boolean') q.answer = !!q.answer;
    if (q.type === 'fill' || q.type === 'short' || q.type === 'translate' || q.type === 'rewrite' || q.type === 'dictation') {
      if (!Array.isArray(q.accept)) q.accept = [String(q.answer)];
      q.accept = q.accept.map(function (a) { return String(a); });
      q.answer = q.accept[0];
    }
    if (typeof q.options === 'undefined') q.options = [];
    if (q.options && q.options.length && typeof q.answer === 'number') {
      if (q.answer < 0 || q.answer >= q.options.length) throw new Error('Gabarito fora das alternativas: ' + q.id);
      /* alternativas repetidas tornam a questão ambígua */
      /* em pronúncia/pinyin/tons a caixa alta marca a sílaba tônica ou o tom — diferença legítima.
         Em “identificar erro”, os segmentos podem repetir palavras (“will … will”) de propósito. */
      const keepCase = q.type === 'pronunciation' || q.type === 'pinyin' || q.type === 'tone';
      const skip = q.type === 'error';
      if (skip) { /* sem checagem de repetição */ }
      else {
      const normOpts = q.options.map(function (o) { return keepCase ? String(o).trim() : String(o).trim().toLowerCase(); });
      if (new Set(normOpts).size !== normOpts.length) throw new Error('Alternativas repetidas: ' + q.id + ' — ' + JSON.stringify(q.options) + ' | ' + q.prompt);
      }
    }
    const sig = contentSig(q);
    if (seenContent[lang] && seenContent[lang][sig]) {
      /* mecanismo anti-duplicidade: questão idêntica já existe — não registra de novo */
      return null;
    }
    seenIds[q.id] = true;
    if (!seenContent[lang]) seenContent[lang] = {};
    seenContent[lang][sig] = q.id;
    BANK[lang].push(q);
    if (!qIndex[lang]) qIndex[lang] = {};
    qIndex[lang][q.id] = q;
    topicCounts[lang][q.topic] = (topicCounts[lang][q.topic] || 0) + 1;
    return q;
  }
  Bank.add = add;

  function lead(meta, extra) {
    return Object.assign({}, meta, extra || {});
  }

  /* múltipla escolha / listening / leitura: linhas [enunciado, opções, índice, explicação, extra?] */
  Bank.mcq = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const extra = r[4] || {};
      const q = lead(meta, extra);
      q.type = extra.type || (extra.audio ? 'listen' : (extra.passage ? 'reading' : 'mcq'));
      q.prompt = r[0];
      q.options = r[1].slice();
      q.answer = r[2];
      q.explanation = r[3];
      add(lang, q);
    });
  };

  /* verdadeiro ou falso: [enunciado, booleano, explicação, extra?] */
  Bank.tf = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const q = lead(meta, r[3] || {});
      q.type = 'truefalse';
      q.prompt = r[0];
      q.options = ['Verdadeiro', 'Falso'];
      q.answer = !!r[1];
      q.explanation = r[2];
      add(lang, q);
    });
  };

  /* preenchimento / resposta curta / tradução / reescrita: [enunciado, resposta ou lista, explicação, extra?] */
  function textType(type) {
    return function (lang, meta, rows) {
      rows.forEach(function (r) {
        const q = lead(meta, r[3] || {});
        q.type = type;
        q.prompt = r[0];
        q.accept = Array.isArray(r[1]) ? r[1].slice() : [String(r[1])];
        q.answer = q.accept[0];
        q.explanation = r[2];
        add(lang, q);
      });
    };
  }
  Bank.fill = textType('fill');
  Bank.short = textType('short');
  Bank.translate = textType('translate');
  Bank.rewrite = textType('rewrite');

  /* ordenar palavras: [enunciado, frase (use | para segmentar), explicação, extra?] */
  Bank.order = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const q = lead(meta, r[3] || {});
      q.type = 'order';
      q.prompt = r[0];
      const raw = String(r[1]);
      q.tokens = raw.indexOf('|') >= 0 ? raw.split('|').map(function (t) { return t.trim(); }) : raw.split(/\s+/);
      q.answer = q.tokens.slice();
      q.explanation = r[2];
      add(lang, q);
    });
  };

  /* construção de frases: mesmo mecanismo de tokens da ordenação, mas com intenção pedagógica própria
     (o aluno recebe as palavras-base e constrói a frase completa a partir de um significado/contexto). */
  Bank.build = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const q = lead(meta, r[3] || {});
      q.type = 'build';
      q.prompt = r[0];
      const raw = String(r[1]);
      q.tokens = raw.indexOf('|') >= 0 ? raw.split('|').map(function (t) { return t.trim(); }) : raw.split(/\s+/);
      q.answer = q.tokens.slice();
      q.explanation = r[2];
      add(lang, q);
    });
  };

  /* identificar erro: [frase com | entre segmentos, índice errado, correção, explicação, extra?] */
  Bank.error = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const q = lead(meta, r[4] || {});
      q.type = 'error';
      q.prompt = r[0];
      q.promptText = q.prompt;
      q.options = String(r[0]).split('|').map(function (s) { return s.trim(); });
      q.answer = r[1];
      q.correction = r[2];
      q.explanation = r[3];
      add(lang, q);
    });
  };

  /* associação: [enunciado, "a=b;c=d", explicação, extra?] */
  Bank.match = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const q = lead(meta, r[3] || {});
      q.type = 'match';
      q.prompt = r[0];
      q.pairs = String(r[1]).split(';').map(function (p) {
        const parts = p.split('=');
        return { l: parts[0].trim(), r: parts.slice(1).join('=').trim() };
      }).filter(function (p) { return p.l && p.r; });
      q.answer = q.pairs.map(function (p) { return p.r; });
      q.explanation = r[2];
      add(lang, q);
    });
  };

  /* ditado: [texto do áudio, explicação, extra?] */
  Bank.dictation = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const q = lead(meta, r[2] || {});
      q.type = 'dictation';
      q.skill = q.skill || 'listening';
      q.area = q.area || 'listening';
      q.prompt = q.prompt || 'Ouça e escreva exatamente o que você ouviu.';
      q.audio = r[0];
      q.hideTranscript = true;
      q.accept = [r[0]];
      q.answer = r[0];
      q.explanation = r[1];
      add(lang, q);
    });
  };

  /* produção escrita: [enunciado, resposta modelo, critérios (;), explicação?, extra?] */
  Bank.write = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const q = lead(meta, r[4] || {});
      q.type = 'writing';
      q.skill = 'writing';
      q.area = q.area || 'writing';
      q.prompt = r[0];
      q.model = r[1];
      q.rubric = q.rubric || (r[2] ? String(r[2]).split(';').map(function (s) { return s.trim(); }).filter(Boolean) : DEFAULT_RUBRIC.writing.slice());
      q.explanation = r[3] || '';
      q.estSec = q.estSec || EST_SEC.writing;
      add(lang, q);
    });
  };

  /* produção oral: [enunciado, resposta modelo, dica/explicação?, extra?] */
  Bank.speak = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const q = lead(meta, r[3] || {});
      q.type = 'speaking';
      q.skill = 'speaking';
      q.area = q.area || 'speaking';
      q.prompt = r[0];
      q.model = r[1];
      q.rubric = q.rubric || DEFAULT_RUBRIC.speaking.slice();
      q.explanation = r[2] || '';
      q.estSec = q.estSec || EST_SEC.speaking;
      add(lang, q);
    });
  };

  /* produção discursiva: [enunciado, resposta modelo, critérios (;), explicação?, extra?] */
  Bank.discursive = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const q = lead(meta, r[4] || {});
      q.type = 'discursive';
      q.skill = q.skill || 'writing';
      q.prompt = r[0];
      q.model = r[1];
      q.rubric = q.rubric || (r[2] ? String(r[2]).split(';').map(function (s) { return s.trim(); }).filter(Boolean) : DEFAULT_RUBRIC.writing.slice());
      q.explanation = r[3] || '';
      q.estSec = q.estSec || EST_SEC.discursive;
      add(lang, q);
    });
  };

  /* identificação de pronúncia: mesmas linhas da múltipla escolha, com tipo próprio */
  Bank.pron = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const extra = Object.assign({ area: lang === 'zh' ? 'pinyin-tones' : 'pronunciation', skill: 'pronunciation' }, r[4] || {}, { type: 'pronunciation' });
      Bank.mcq(lang, meta, [[r[0], r[1], r[2], r[3], extra]]);
    });
  };

  /* correção gramatical: [enunciado, resposta ou lista, explicação, extra?] */
  Bank.correction = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const q = lead(meta, Object.assign({ area: 'grammar', skill: 'grammar-correction' }, r[3] || {}));
      q.type = 'correction';
      q.prompt = r[0];
      q.accept = Array.isArray(r[1]) ? r[1].slice() : [String(r[1])];
      q.answer = q.accept[0];
      q.explanation = r[2];
      add(lang, q);
    });
  };

  /* tipos específicos de mandarim */
  function zhType(type, defaults) {
    return function (lang, meta, rows) {
      rows.forEach(function (r) {
        const extra = Object.assign({}, defaults, r[4] || {}, { type: type });
        Bank.mcq(lang, meta, [[r[0], r[1], r[2], r[3], extra]]);
      });
    };
  }
  Bank.tone = zhType('tone', { area: 'pinyin-tones', skill: 'pronunciation' });
  Bank.character = zhType('character', { area: 'characters', skill: 'characters' });
  Bank.radical = zhType('radical', { area: 'stroke-order', skill: 'characters' });
  Bank.stroke = zhType('stroke-order', { area: 'stroke-order', skill: 'stroke-order' });
  Bank.pinyinQ = zhType('pinyin', { area: 'pinyin-tones', skill: 'pronunciation' });

  /* leitura: um texto e várias perguntas de múltipla escolha */
  Bank.reading = function (lang, meta, passage, rows) {
    rows.forEach(function (r) {
      const extra = Object.assign({}, r[4] || {}, { passage: passage, type: 'reading', skill: 'reading' });
      if (!extra.area) extra.area = 'reading';
      Bank.mcq(lang, meta, [[r[0], r[1], r[2], r[3], extra]]);
    });
  };

  /* diálogo: [enunciado com o diálogo, opções, índice, explicação, extra?] */
  Bank.dialogue = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const extra = Object.assign({}, r[4] || {}, { type: 'dialogue' });
      Bank.mcq(lang, meta, [[r[0], r[1], r[2], r[3], extra]]);
    });
  };

  /* vocabulário: entradas [termo, significado em PT, frase de exemplo, extra?] */
  Bank.vocab = function (lang, meta, rows) {
    rows.forEach(function (r) {
      const extra = r[3] || {};
      vocabQueue[lang].push({
        term: String(r[0]).trim(),
        meaning: String(r[1]).trim(),
        example: String(r[2] || '').trim(),
        pinyin: extra.pinyin || '',
        pos: extra.pos || '',
        level: meta.level,
        unitId: meta.unitId || null,
        topic: meta.topic,
        area: meta.area || 'vocabulary',
        difficulty: meta.difficulty,
        formats: extra.formats || meta.formats || null
      });
    });
    if (meta.note !== false && !NOTES[lang][meta.topic]) {
      const n = rows.length;
      Bank.note(lang, meta.topic, {
        title: meta.topic,
        kind: meta.kind || 'vocab',
        level: meta.level,
        unitId: meta.unitId || null,
        area: meta.area || 'vocabulary',
        objective: meta.objective || ('Aprender ' + n + ' palavras e expressões de ' + meta.topic.toLowerCase() + ' e usá-las em frases.'),
        explanation: meta.explanation || ('Nesta aula você amplia o vocabulário de ' + meta.topic.toLowerCase() + '. Leia cada expressão em voz alta, ouça a pronúncia e observe como ela aparece na frase de exemplo. Depois, pratique com as atividades: reconhecer o significado, lembrar o termo, completar frases e ouvir.'),
        examples: rows.slice(0, 5).map(function (r) { return [r[0] + (r[3] && r[3].pinyin ? ' (' + r[3].pinyin + ')' : ''), r[1]]; }),
        vocab: rows.slice(0, 8).map(function (r) { return [r[0] + (r[3] && r[3].pinyin ? ' (' + r[3].pinyin + ')' : ''), r[1]]; }),
        application: meta.application || 'Use as palavras novas em frases suas, em voz alta, e depois nos exercícios e na avaliação do assunto.',
        tip: meta.tip || 'Não decore listas: associe cada palavra a uma imagem ou situação e revise em voz alta. As palavras desta aula entram na sua revisão espaçada.',
        review: meta.review || [
          'Explique em voz alta, com suas palavras, a ideia principal da aula.',
          'Releia os exemplos e crie uma frase nova usando cada expressão principal.',
          'Faça os exercícios da aula e revise os erros na Central de Revisão.'
        ]
      });
    }
  };

  /* Ajustes em lote em questões já registradas */
  Bank.retag = function (lang, predicate, patch) {
    BANK[lang].forEach(function (q) {
      const hit = typeof predicate === 'function' ? predicate(q) : q.topic === predicate;
      if (hit) Object.assign(q, patch);
    });
  };

  Bank.flagVocabBuilt = function () { vocabBuilt = true; };
  Bank.isVocabBuilt = function () { return vocabBuilt; };
  Bank.queue = vocabQueue;
  Bank.topicCounts = topicCounts;
  Bank.counters = counters;

  Bank.getQuestion = function (lang, id) {
    return (qIndex[lang] && qIndex[lang][id]) || null;
  };

  /* normalização de texto para correção */
  function stripAccents(s) {
    return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function expandEn(s) {
    return s
      .replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not')
      .replace(/n't\b/g, ' not').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have')
      .replace(/'ll\b/g, ' will').replace(/'m\b/g, ' am').replace(/'d\b/g, ' would').replace(/'s\b/g, ' is');
  }

  Bank.norm = function (s, lang) {
    let v = String(s == null ? '' : s).toLowerCase().trim();
    v = v.replace(/[’‘`´]/g, "'").replace(/[.,!?;:"“”()\[\]{}…¿¡，。！？；：、]/g, ' ');
    if (lang !== 'zh') v = stripAccents(v);
    if (lang === 'en') v = expandEn(v);
    v = v.replace(/\s+/g, ' ').trim();
    if (lang === 'zh') v = v.replace(/\s+/g, '');
    return v;
  };

  function isOpenType(q) { return q.type === 'writing' || q.type === 'speaking' || q.type === 'discursive'; }
  Bank.isOpenType = isOpenType;

  Bank.isAnswered = function (q, r) {
    if (r == null) return false;
    if (isOpenType(q)) {
      if (typeof r === 'string') return r.trim().length > 0;
      return !!(r && ((r.text && String(r.text).trim()) || (r.transcript && String(r.transcript).trim()) || (r.checks && r.checks.some(Boolean)) || r.spoken));
    }
    if (q.type === 'truefalse') return typeof r === 'boolean';
    if (q.type === 'order' || q.type === 'build') return Array.isArray(r) ? r.length === q.tokens.length : (typeof r === 'string' && r.trim().length > 0);
    if (q.type === 'match') return Array.isArray(r) && r.length === q.pairs.length && r.every(function (x) { return x != null && x !== ''; });
    if (isOptionQuestion(q)) return r !== '' && Number(r) >= 0 && Number(r) < q.options.length;
    if (q.options && q.options.length && (q.type === 'truefalse')) return typeof r === 'boolean';
    if (typeof r === 'string') return r.trim().length > 0;
    return r != null;
  };

  /* Retorna { score (0..1), correct, partial } */
  Bank.grade = function (q, r) {
    const type = q.type;
    let score = 0;
    if (isOpenType(q)) {
      if (r && Array.isArray(r.checks) && r.checks.length) {
        score = r.checks.filter(Boolean).length / r.checks.length;
      } else if (typeof r === 'string' && r.trim()) {
        score = 0; /* aguardando autoavaliação guiada */
      }
      return { score: score, correct: score >= 0.999, partial: score > 0 && score < 0.999 };
    }
    if (type === 'truefalse') {
      if (r == null) return { score: 0, correct: false, partial: false };
      const val = typeof r === 'string' ? r === 'true' : !!r;
      const ok = val === !!q.answer;
      return { score: ok ? 1 : 0, correct: ok, partial: false };
    }
    if (type === 'order' || type === 'build') {
      if (!Array.isArray(r) || !r.length) return { score: 0, correct: false, partial: false };
      const ok = Bank.norm(r.join(' '), q.lang) === Bank.norm(q.tokens.join(' '), q.lang);
      return { score: ok ? 1 : 0, correct: ok, partial: false };
    }
    if (type === 'match') {
      if (!Array.isArray(r) || r.length !== q.pairs.length) return { score: 0, correct: false, partial: false };
      let hits = 0;
      q.pairs.forEach(function (p, i) {
        if (Bank.norm(r[i], q.lang) === Bank.norm(p.r, q.lang)) hits += 1;
      });
      score = q.pairs.length ? hits / q.pairs.length : 0;
      return { score: score, correct: hits === q.pairs.length, partial: hits > 0 && hits < q.pairs.length };
    }
    if (isOptionQuestion(q)) {
      if (r === '' || r == null) return { score: 0, correct: false, partial: false };
      const ok = Number(r) === Number(q.answer);
      return { score: ok ? 1 : 0, correct: ok, partial: false };
    }
    if (q.accept) {
      if (typeof r !== 'string' || !r.trim()) return { score: 0, correct: false, partial: false };
      const given = Bank.norm(r, q.lang);
      const ok = q.accept.some(function (a) { return Bank.norm(a, q.lang) === given; });
      return { score: ok ? 1 : 0, correct: ok, partial: false };
    }
    return { score: 0, correct: false, partial: false };
  };

  /* Resposta considerada correta (para exibição no gabarito) */
  Bank.answerText = function (q) {
    if (isOptionQuestion(q)) return q.options[q.answer] != null ? String(q.options[q.answer]) : '';
    if (q.type === 'truefalse') return q.answer ? 'Verdadeiro' : 'Falso';
    if (q.accept) return q.accept.join(' / ');
    if (q.type === 'order' || q.type === 'build') return q.tokens.join(' ');
    if (q.type === 'match') return q.pairs.map(function (p) { return p.l + ' → ' + p.r; }).join(' · ');
    if (isOpenType(q)) return q.model || '';
    return '';
  };

  /* Resposta do usuário em texto legível */
  Bank.responseText = function (q, r) {
    if (!Bank.isAnswered(q, r)) return '(sem resposta)';
    if (q.type === 'truefalse') return r ? 'Verdadeiro' : 'Falso';
    if (q.type === 'order') return Array.isArray(r) ? r.join(' ') : String(r);
    if (q.type === 'match') return Array.isArray(r) ? r.map(function (x, i) { return q.pairs[i].l + ' → ' + x; }).join(' · ') : String(r);
    if (isOpenType(q)) {
      if (typeof r === 'string') return r;
      const parts = [];
      if (r && r.text) parts.push(String(r.text));
      if (r && r.transcript) parts.push('Transcrição: ' + r.transcript);
      if (r && r.checks && r.checks.length) parts.push('Autoavaliação: ' + r.checks.filter(Boolean).length + '/' + r.checks.length + ' critérios');
      if (r && r.spoken && !r.transcript) parts.push('(resposta oral registrada, sem transcrição)');
      return parts.join(' · ') || '(sem texto)';
    }
    if (isOptionQuestion(q)) {
      return q.options[Number(r)] != null ? String(q.options[Number(r)]) : String(r);
    }
    return String(r);
  };
})();
