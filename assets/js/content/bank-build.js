/* AOBA — Construção do banco: vocabulário, seleção, provas, aulas e estatísticas. */
(function () {
  'use strict';

  const Bank = window.AOBA_Bank;
  const BANK = Bank.BANK, LANGS = window.AOBA_LANGS, EXAMS = Bank.EXAMS, NOTES = Bank.NOTES, LEXICON = Bank.LEXICON;
  const hash = Bank.hash, rng = Bank.rng, shuffle = Bank.shuffle;
  let building = false;
  const examCache = {};
  const lexMap = { en: {}, es: {}, zh: {} };

  function langName(lang) { return (LANGS[lang] && LANGS[lang].nameLower) || 'inglês'; }

  function dispTerm(e, lang) {
    if (lang === 'zh' && e.pinyin) return e.term + ' (' + e.pinyin + ')';
    return e.term;
  }

  function levelDifficulty(lang, level) {
    const cfg = LANGS[lang] || {};
    const d = cfg.difficultyByLevel || {};
    return d[level] || 2;
  }

  function escapeRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function blankExample(example, term, lang) {
    if (!example || !term || example.indexOf(term) < 0) return null;
    if (lang === 'zh') return example.replace(term, '_____');
    const re = new RegExp('(^|[^A-Za-zÀ-ÿ])(' + escapeRe(term) + ')(?=$|[^A-Za-zÀ-ÿ])', 'i');
    if (!re.test(example)) return null;
    return example.replace(re, function (m, pre) { return pre + '_____'; });
  }

  function makeOptions(correct, pool, n, seed) {
    const rand = rng(seed);
    const seen = {};
    seen[String(correct).toLowerCase()] = true;
    const cands = [];
    pool.forEach(function (d) {
      if (!d) return;
      const key = String(d).toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      cands.push(d);
    });
    const picked = shuffle(cands, rand).slice(0, n);
    if (picked.length < 2) return null;
    const opts = picked.slice();
    const idx = Math.floor(rand() * (opts.length + 1));
    opts.splice(idx, 0, correct);
    return { options: opts, answer: idx };
  }

  function poolFrom(entries, lang, kind, excludeTopic) {
    const out = [];
    const seen = {};
    entries.forEach(function (e) {
      if (excludeTopic && e.topic === excludeTopic) return;
      const v = kind === 'term' ? dispTerm(e, lang) : e.meaning;
      const key = String(v).toLowerCase();
      if (seen[key]) return;
      seen[key] = true; out.push(v);
    });
    return out;
  }

  function mergedPool(arrs, correct) {
    const ck = String(correct).toLowerCase();
    for (let i = 0; i < arrs.length; i++) {
      const p = arrs[i].filter(function (x) { return String(x).toLowerCase() !== ck; });
      if (p.length >= 3) return p;
    }
    return arrs[arrs.length - 1] || [];
  }

  /* ---------- Vocabulário: gera questões a partir do léxico autoral ---------- */

  function buildVocab() {
    if (building) return;
    building = true;
    Object.keys(Bank.queue).forEach(function (lang) {
      const entries = Bank.queue[lang].map(function (e, i) {
        return Object.assign({}, e, { lexId: lang + '-lex-' + String(i + 1).padStart(4, '0'), index: i });
      });
      entries.forEach(function (e) {
        LEXICON[lang].push({
          id: e.lexId, lang: lang, term: e.term, meaning: e.meaning, example: e.example,
          pinyin: e.pinyin || '', pos: e.pos || '', level: e.level, unitId: e.unitId,
          topic: e.topic, area: e.area, difficulty: e.difficulty
        });
        lexMap[lang][e.lexId] = e;
      });
      const byTopic = {}, byLevel = {};
      entries.forEach(function (e) {
        (byTopic[e.topic] = byTopic[e.topic] || []).push(e);
        (byLevel[e.level] = byLevel[e.level] || []).push(e);
      });
      let seq = 0;
      entries.forEach(function (e) {
        const formats = e.formats || ['meaning', 'reverse', 'gap', 'listen'];
        const sameTopic = byTopic[e.topic] || [];
        const sameLevel = byLevel[e.level] || entries;
        const meaningsPool = [poolFrom(sameTopic, lang, 'meaning', e.topic), poolFrom(sameLevel, lang, 'meaning', e.topic), poolFrom(entries, lang, 'meaning', e.topic)];
        const termsPool = [poolFrom(sameTopic, lang, 'term', e.topic), poolFrom(sameLevel, lang, 'term', e.topic), poolFrom(entries, lang, 'term', e.topic)];
        const termDisp = dispTerm(e, lang);
        const diff = e.difficulty || levelDifficulty(lang, e.level);
        const base = {
          level: e.level, unitId: e.unitId, topic: e.topic, area: e.area,
          skill: 'vocabulary', difficulty: diff, lexId: e.lexId,
          tags: ['vocab', 'vocab-' + e.topic]
        };
        function nextId() { seq += 1; return lang + '-voc-' + String(seq).padStart(4, '0'); }
        formats.forEach(function (fmt) {
          const seed = hash(lang + ':voc:' + e.index + ':' + fmt + ':' + e.term);
          if (fmt === 'meaning') {
            const mk = makeOptions(e.meaning, mergedPool(meaningsPool, e.meaning), 3, seed);
            if (!mk) return;
            const qPrompt = lang === 'zh'
              ? 'O que significa “' + e.term + '” (' + e.pinyin + ')?'
              : 'O que significa “' + e.term + '” em português?';
            const expl = lang === 'zh'
              ? '“' + e.term + '” (' + e.pinyin + ') significa “' + e.meaning + '”. Ex.: “' + e.example + '”'
              : '“' + e.term + '” significa “' + e.meaning + '”. Ex.: “' + e.example + '”';
            Bank.add(lang, Object.assign({}, base, {
              id: nextId(), type: 'mcq', area: 'vocabulary', skill: 'vocabulary', prompt: qPrompt,
              options: mk.options, answer: mk.answer, explanation: expl, transcript: termDisp, estSec: 25
            }));
          } else if (fmt === 'reverse') {
            const mk = makeOptions(termDisp, mergedPool(termsPool, termDisp), 3, seed);
            if (!mk) return;
            Bank.add(lang, Object.assign({}, base, {
              id: nextId(), type: 'mcq', area: 'vocabulary', skill: 'vocabulary',
              prompt: 'Como se diz “' + e.meaning + '” em ' + langName(lang) + '?',
              options: mk.options, answer: mk.answer,
              explanation: '“' + e.meaning + '” em ' + langName(lang) + ' é “' + termDisp + '”. Ex.: “' + e.example + '”',
              transcript: termDisp, estSec: 25
            }));
          } else if (fmt === 'gap') {
            const blanked = blankExample(e.example, e.term, lang);
            if (!blanked) return;
            const mk = makeOptions(termDisp, mergedPool(termsPool, termDisp), 3, seed);
            if (!mk) return;
            Bank.add(lang, Object.assign({}, base, {
              id: nextId(), type: 'fill', skill: 'vocabulary',
              prompt: 'Complete a frase: “' + blanked + '”',
              options: mk.options, answer: mk.answer,
              accept: [e.term, termDisp],
              explanation: 'A palavra que completa a frase é “' + termDisp + '” (' + e.meaning + '): “' + e.example + '”.',
              transcript: termDisp
            }));
          } else if (fmt === 'listen') {
            const mk = makeOptions(e.meaning, mergedPool(meaningsPool, e.meaning), 3, seed);
            if (!mk) return;
            Bank.add(lang, Object.assign({}, base, {
              id: nextId(), type: 'listen', skill: 'listening', area: e.area || 'vocabulary',
              prompt: 'Ouça e escolha o significado do que você ouviu.',
              audio: e.term, audioFallback: termDisp,
              options: mk.options, answer: mk.answer,
              explanation: 'Você ouviu “' + termDisp + '”, que significa “' + e.meaning + '”. Ex.: “' + e.example + '”',
              transcript: termDisp, hideTranscript: true, estSec: 30
            }));
          }
        });
      });
      Bank.flagVocabBuilt();
    });
  }
  Bank.ensureVocab = buildVocab;

  Bank.lexEntry = function (lang, lexId) { return lexMap[lang][lexId] || null; };

  /* gap vocabulário com alternativas usa fill + options: a correção aceita índice OU texto */
  const baseGrade = Bank.grade;
  Bank.grade = function (q, r) {
    if (q.type === 'fill' && Array.isArray(q.options) && q.options.length) {
      if (r === '' || r == null) return { score: 0, correct: false, partial: false };
      if (typeof r === 'number' || (typeof r === 'string' && /^\d+$/.test(r) && Number(r) < q.options.length && q.accept && q.accept.indexOf(r) < 0)) {
        const ok = Number(r) === Number(q.answer);
        return { score: ok ? 1 : 0, correct: ok, partial: false };
      }
      if (q.accept) {
        const given = Bank.norm(r, q.lang);
        const ok = q.accept.some(function (a) { return Bank.norm(a, q.lang) === given; });
        return { score: ok ? 1 : 0, correct: ok, partial: false };
      }
    }
    return baseGrade(q, r);
  };
  Bank.isAnswered = (function (orig) {
    return function (q, r) {
      if (q.type === 'fill' && Array.isArray(q.options) && q.options.length) {
        if (r === '' || r == null) return false;
        if (typeof r === 'string' && /^\d+$/.test(r) && Number(r) < q.options.length && q.accept && q.accept.indexOf(r) < 0) return true;
        return typeof r === 'string' && r.trim().length > 0;
      }
      return orig(q, r);
    };
  })(Bank.isAnswered);

  /* ---------- Filtros e seleção ---------- */

  function filterFromDef(def) {
    const f = Object.assign({}, def.filter || {});
    if (def.level) f.levels = [def.level];
    if (def.levels) f.levels = def.levels;
    if (def.unitId) f.units = [def.unitId];
    if (def.units) f.units = def.units;
    if (def.topic) f.topics = [def.topic];
    if (def.topics) f.topics = def.topics;
    if (def.area) f.areas = [def.area];
    if (def.areas) f.areas = def.areas;
    if (def.skill) f.skills = [def.skill];
    if (def.skills) f.skills = def.skills;
    if (def.type) f.types = [def.type];
    if (def.types) f.types = def.types;
    if (def.prep) f.prep = [def.prep];
    if (def.tags) f.tags = def.tags.concat(f.tags || []);
    if (def.qids) f.ids = def.qids;
    return f;
  }

  function matchFilter(q, f) {
    if (f.levels && f.levels.indexOf(q.level) < 0) return false;
    if (f.units && (!q.unitId || f.units.indexOf(q.unitId) < 0)) return false;
    if (f.topics && f.topics.indexOf(q.topic) < 0) return false;
    if (f.areas && f.areas.indexOf(q.area) < 0) return false;
    if (f.skills && f.skills.indexOf(q.skill) < 0) return false;
    if (f.types && f.types.indexOf(q.type) < 0) return false;
    if (f.ids && f.ids.indexOf(q.id) < 0) return false;
    if (f.difficulty && Number(f.difficulty) !== Number(q.difficulty)) return false;
    if (f.prep) {
      const tags = q.tags || [];
      const okp = f.prep.some(function (p) { return tags.indexOf('prep:' + p) >= 0 || (q.prep && q.prep.indexOf(p) >= 0); });
      if (!okp) return false;
    }
    if (f.tags && f.tags.length) {
      const tags = q.tags || [];
      for (let i = 0; i < f.tags.length; i++) if (tags.indexOf(f.tags[i]) < 0) return false;
    }
    return true;
  }
  Bank.filterFromDef = filterFromDef;
  Bank.matchFilter = matchFilter;

  Bank.query = function (lang, def) {
    const f = filterFromDef(def || {});
    return BANK[lang].filter(function (q) { return matchFilter(q, f); });
  };

  Bank.select = function (lang, def) {
    const pool = Bank.query(lang, def);
    const count = def.count != null ? Math.min(Number(def.count), pool.length) : pool.length;
    if (!count) return [];
    if (def.qids) {
      const byId = {};
      pool.forEach(function (q) { byId[q.id] = q; });
      return def.qids.map(function (id) { return byId[id]; }).filter(Boolean).slice(0, count);
    }
    const seed = hash(lang + '|' + (def.id || def.title || 'sel') + '|' + (def.seedOffset || 0));
    const rand = rng(seed);
    /* agrupa por tópico e distribui em rodízio para equilibrar assuntos e dificuldades */
    const groups = [];
    const map = {};
    pool.forEach(function (q) {
      const key = q.topic + '#' + q.difficulty;
      if (!map[key]) { map[key] = []; groups.push(map[key]); }
      map[key].push(q);
    });
    const ordered = shuffle(groups, rand).map(function (g) { return shuffle(g, rand); });
    const out = [];
    let progress = true;
    while (out.length < count && progress) {
      progress = false;
      for (let i = 0; i < ordered.length && out.length < count; i++) {
        if (ordered[i].length) { out.push(ordered[i].shift()); progress = true; }
      }
    }
    return shuffle(out, rand);
  };

  Bank.count = function (lang, def) { return Bank.query(lang, def).length; };

  /* ---------- Provas ---------- */

  function uniqueExamId(lang, id) {
    let base = id, n = 1;
    while (EXAMS[lang].some(function (e) { return e.id === base; })) { n += 1; base = id + '-' + n; }
    return base;
  }

  Bank.exam = function (lang, def) {
    if (!EXAMS[lang]) EXAMS[lang] = [];
    def.lang = lang;
    def.kind = def.kind || 'topic';
    def.id = uniqueExamId(lang, def.id || (lang + '-' + def.kind + '-' + Bank.slug(def.title || 'prova')));
    if (!def.count) def.count = 10;
    const sel = Bank.select(lang, def);
    def.available = sel.length;
    if (sel.length < def.count) { def.short = true; def.count = sel.length; }
    if (!def.minutes) def.minutes = Math.max(3, Math.round(sel.reduce(function (a, q) { return a + (q.estSec || 30); }, 0) / 60));
    if (def.difficulty == null) {
      const d = sel.length ? sel.reduce(function (a, q) { return a + (q.difficulty || 2); }, 0) / sel.length : 2;
      def.difficulty = Math.max(1, Math.min(3, Math.round(d)));
    }
    EXAMS[lang].push(def);
    delete examCache[lang + '/' + def.id];
    return def;
  };

  Bank.getExam = function (lang, id) {
    return (EXAMS[lang] || []).find(function (e) { return e.id === id; }) || null;
  };

  Bank.examQuestions = function (lang, examId) {
    const key = lang + '/' + examId;
    if (examCache[key]) return examCache[key];
    const def = Bank.getExam(lang, examId);
    if (!def) return [];
    examCache[key] = Bank.select(lang, def);
    return examCache[key];
  };

  Bank.examsByKind = function (lang, kind) {
    return (EXAMS[lang] || []).filter(function (e) { return e.kind === kind; });
  };

  /* Gera provas por assunto a partir dos tópicos do banco até atingir a meta. */
  Bank.autoTopicExams = function (lang, target) {
    Bank.ensureVocab();
    const existing = EXAMS[lang].filter(function (e) { return e.kind === 'topic'; });
    if (existing.length >= target) return existing.length;
    const counts = {};
    const order = [];
    BANK[lang].forEach(function (q) {
      if (counts[q.topic] == null) { counts[q.topic] = 0; order.push(q.topic); }
      counts[q.topic] += 1;
    });
    const topics = order.filter(function (t) { return counts[t] >= 8; }).sort(function (a, b) { return counts[b] - counts[a]; });
    const letters = ['', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
    let total = existing.length;
    const series = {};
    for (let s = 0; s < letters.length && total < target; s++) {
      const minPool = s === 0 ? 8 : 8 + s * 4;
      topics.forEach(function (topic) {
        if (total >= target) return;
        const n = counts[topic];
        if (n < minPool) return;
        if ((series[topic] || 0) > s) return;
        while ((series[topic] || 0) < s) series[topic] = (series[topic] || 0) + 1;
        const count = s === 0 ? Math.min(12, n) : Math.min(10, Math.max(8, n - s * 2));
        Bank.exam(lang, {
          kind: 'topic', topic: topic, title: 'Prova de ' + topic + (s > 0 ? ' · Série ' + letters[s] : ''),
          subtitle: 'Avaliação por assunto · ' + n + ' questões no banco', level: null,
          count: count, seedOffset: s * 7 + 1
        });
        series[topic] = s + 1;
        total += 1;
      });
    }
    if (total < target) {
      const areas = Bank.AREAS[lang] || [];
      const levels = (LANGS[lang] && LANGS[lang].levels) || [];
      levels.forEach(function (lv) {
        areas.forEach(function (ar) {
          if (total >= target) return;
          const n = Bank.count(lang, { areas: [ar.id], levels: [lv] });
          if (n < 8) return;
          Bank.exam(lang, {
            kind: 'topic', title: 'Prova de ' + ar.name + ' · ' + lv,
            subtitle: 'Avaliação por assunto e nível', level: lv, area: ar.id, areas: [ar.id], levels: [lv],
            count: Math.min(10, n), seedOffset: total
          });
          total += 1;
        });
      });
    }
    return total;
  };

  /* ---------- Aulas do currículo ---------- */

  Bank.lessonQuestions = function (lang, lesson) {
    const count = lesson.practice || 6;
    let sel = Bank.select(lang, { id: 'lesson:' + lesson.id, topics: [lesson.note], count: count });
    return sel;
  };

  Bank.lessonFor = function (lang, lessonId) {
    const units = Bank.UNITS[lang] || [];
    for (let i = 0; i < units.length; i++) {
      for (let j = 0; j < units[i].lessons.length; j++) {
        if (units[i].lessons[j].id === lessonId) return { unit: units[i], lesson: units[i].lessons[j] };
      }
    }
    return null;
  };

  /* ---------- Estatísticas do banco ---------- */

  Bank.stats = function (lang) {
    const list = BANK[lang] || [];
    const byType = {}, bySkill = {}, byArea = {}, byLevel = {}, byTopic = {};
    list.forEach(function (q) {
      byType[q.type] = (byType[q.type] || 0) + 1;
      bySkill[q.skill] = (bySkill[q.skill] || 0) + 1;
      byArea[q.area] = (byArea[q.area] || 0) + 1;
      byLevel[q.level] = (byLevel[q.level] || 0) + 1;
      byTopic[q.topic] = (byTopic[q.topic] || 0) + 1;
    });
    const kinds = {};
    (EXAMS[lang] || []).forEach(function (e) { kinds[e.kind] = (kinds[e.kind] || 0) + 1; });
    return { total: list.length, byType: byType, bySkill: bySkill, byArea: byArea, byLevel: byLevel, byTopic: byTopic, exams: kinds, examsTotal: (EXAMS[lang] || []).length, notes: Object.keys(NOTES[lang] || {}).length, units: (Bank.UNITS[lang] || []).length };
  };

  Bank.ensure = function () { Bank.ensureVocab(); };
})();
