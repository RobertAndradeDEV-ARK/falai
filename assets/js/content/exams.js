/* AOBA — Geração das provas: assunto, unidade, nível, simulados completos e preparação para exames.
   Carregado depois de todo o conteúdo. Não cria provas curtas: cada contagem é ajustada ao pool real. */
(function () {
  'use strict';
  const Bank = window.AOBA_Bank;
  const EXAMS = Bank.EXAMS;
  const LANGS = window.AOBA_LANGS;

  if (!Bank || !EXAMS) return;

  Bank.ensureVocab();

  function pad(n) { return String(n).padStart(2, '0'); }

  /* Cambridge C1/C2: aproveita questões C1/C2 do banco como material inspirado, etiquetando por habilidade. */
  function subFor(q) {
    if (q.skill === 'reading') return 'reading';
    if (q.skill === 'listening' || q.type === 'listen' || q.type === 'dictation') return 'listening';
    if (q.skill === 'speaking' || q.type === 'speaking') return 'speaking';
    if (q.skill === 'writing' || q.type === 'writing' || q.type === 'discursive') return 'writing';
    return 'use-of-english';
  }
  (Bank.BANK.en || []).forEach(function (q) {
    if ((q.level === 'C1' || q.level === 'C2') && (q.tags || []).indexOf('prep:cambridge') < 0 && q.unitId) {
      const sub = subFor(q);
      q.tags = (q.tags || []).concat(['prep:cambridge', 'sub:' + sub]);
      q.prep = 'cambridge';
      q.sub = q.sub || sub;
    }
  });

  /* 1) Provas por assunto */
  Bank.autoTopicExams('en', 100);
  Bank.autoTopicExams('es', 40);
  Bank.autoTopicExams('zh', 40);

  function safeCount(lang, def, desired) {
    const f = Bank.filterFromDef(def);
    const pool = Bank.query(lang, f).length;
    return Math.min(desired, pool);
  }

  /* 2) Provas de unidade */
  ['en', 'es', 'zh'].forEach(function (lang) {
    (Bank.UNITS[lang] || []).forEach(function (unit, idx) {
      const count = safeCount(lang, { unitId: unit.id }, 10);
      if (count < 4) return;
      Bank.exam(lang, {
        id: lang + '-unit-' + unit.id, kind: 'unit', unitId: unit.id, level: unit.level,
        title: 'Prova da unidade · ' + unit.title,
        subtitle: unit.level + ' · ' + unit.lessons.length + ' aulas · ' + count + ' questões',
        count: count, passScore: 70, seedOffset: 100 + idx
      });
    });
  });

  /* 3) Exames de nível */
  ['en', 'es', 'zh'].forEach(function (lang) {
    const cfg = LANGS[lang] || {};
    (cfg.levels || []).forEach(function (lv, idx) {
      const desired = lang === 'en' ? 25 : 20;
      const count = safeCount(lang, { level: lv }, desired);
      if (count < 8) return;
      const label = (cfg.levelLabels && cfg.levelLabels[lv]) || lv;
      Bank.exam(lang, {
        id: lang + '-level-' + lv.toLowerCase(), kind: 'level', level: lv,
        title: 'Exame de nível ' + lv + ' · ' + label,
        subtitle: 'Avaliação de conclusão de nível · ' + count + ' questões',
        count: count, passScore: 70, seedOffset: 300 + idx
      });
    });
  });

  /* 4) Simulados completos */
  (function () {
    const plans = { en: { total: 30, count: 30 }, es: { total: 15, count: 25 }, zh: { total: 15, count: 25 } };
    ['en', 'es', 'zh'].forEach(function (lang) {
      const p = plans[lang];
      const cfg = LANGS[lang] || {};
      const pool = (Bank.BANK[lang] || []).length;
      const count = Math.min(p.count, pool);
      for (let n = 1; n <= p.total; n++) {
        Bank.exam(lang, {
          id: lang + '-mock-' + pad(n), kind: 'mock',
          title: 'Simulado completo · ' + cfg.name + ' #' + pad(n),
          subtitle: count + ' questões · todas as habilidades e níveis',
          count: count, passScore: 60, seedOffset: 1000 + n * 13
        });
      }
    });
  })();

  /* 4b) Avaliações por área (uma por área com pool mínimo) */
  ['en', 'es', 'zh'].forEach(function (lang) {
    (Bank.AREAS[lang] || []).forEach(function (area, i) {
      const pool = Bank.count(lang, { areas: [area.id] });
      if (pool < 5) return;
      const count = Math.min(12, pool);
      Bank.exam(lang, {
        id: lang + '-area-' + area.id, kind: 'area', area: area.id, level: null,
        title: 'Avaliação de ' + area.name,
        subtitle: 'Avaliação da área · ' + area.name + ' · ' + count + ' questões',
        count: count, passScore: 70, seedOffset: 700 + i
      });
    });
  });

  /* 5) Preparação para exames internacionais */
  function prepExam(lang, o) {
    const def = Object.assign({ kind: 'prep', passScore: 60 }, o);
    const count = safeCount(lang, def, o.count || 10);
    if (count < 1) return null;
    def.count = count;
    return Bank.exam(lang, def);
  }

  /* Cambridge */
  prepExam('en', { id: 'en-prep-cambridge-mock', prep: 'cambridge', body: 'cambridge', title: 'Cambridge · Simulado integrado', subtitle: 'Reading, Listening, Writing, Speaking e Use of English', count: 30, seedOffset: 5001 });
  [
    ['reading', 'Reading', 10], ['listening', 'Listening', 10], ['writing', 'Writing', 10],
    ['speaking', 'Speaking', 10], ['use-of-english', 'Use of English', 10]
  ].forEach(function (s, i) {
    prepExam('en', { id: 'en-prep-cambridge-' + s[0], prep: 'cambridge', body: 'cambridge', tags: ['sub:' + s[0]], title: 'Cambridge · Prática de ' + s[1], subtitle: 'Treino por habilidade', count: s[2], seedOffset: 5100 + i });
  });
  [
    ['A2', 'A2 Key'], ['B1', 'B1 Preliminary'], ['B2', 'B2 First'], ['C1', 'C1 Advanced'], ['C2', 'C2 Proficiency']
  ].forEach(function (lv, i) {
    prepExam('en', { id: 'en-prep-cambridge-' + lv[0].toLowerCase(), prep: 'cambridge', body: 'cambridge', levels: [lv[0]], level: lv[0], title: 'Cambridge ' + lv[1] + ' · Simulado', subtitle: 'Simulado adaptado ao nível ' + lv[0], count: 20, seedOffset: 5200 + i });
  });

  /* IELTS */
  prepExam('en', { id: 'en-prep-ielts-mock', prep: 'ielts', body: 'ielts', title: 'IELTS · Simulado integrado', subtitle: 'Listening, Reading, Writing e Speaking', count: 15, seedOffset: 5301 });
  [['listening', 'Listening', 4], ['reading', 'Reading', 5], ['writing', 'Writing', 3], ['speaking', 'Speaking', 3]].forEach(function (s, i) {
    prepExam('en', { id: 'en-prep-ielts-' + s[0], prep: 'ielts', body: 'ielts', tags: ['sub:' + s[0]], title: 'IELTS · Prática de ' + s[1], subtitle: 'Treino por habilidade', count: s[2], seedOffset: 5400 + i });
  });

  /* TOEFL iBT */
  prepExam('en', { id: 'en-prep-toefl-mock', prep: 'toefl', body: 'toefl', title: 'TOEFL iBT · Simulado integrado', subtitle: 'Reading, Listening, Speaking e Writing', count: 15, seedOffset: 5501 });
  [['reading', 'Reading', 5], ['listening', 'Listening', 4], ['speaking', 'Speaking', 3], ['writing', 'Writing', 3]].forEach(function (s, i) {
    prepExam('en', { id: 'en-prep-toefl-' + s[0], prep: 'toefl', body: 'toefl', tags: ['sub:' + s[0]], title: 'TOEFL iBT · Prática de ' + s[1], subtitle: 'Treino por habilidade', count: s[2], seedOffset: 5600 + i });
  });

  /* Duolingo English Test */
  prepExam('en', { id: 'en-prep-det-mock', prep: 'det', body: 'det', title: 'Duolingo English Test · Simulado integrado', subtitle: 'Reading, Vocabulary, Comprehension, Writing e Speaking', count: 20, seedOffset: 5701 });
  [['reading', 'Reading', 5], ['vocabulary', 'Vocabulary', 5], ['comprehension', 'Comprehension', 4], ['writing', 'Writing', 3], ['speaking', 'Speaking', 3]].forEach(function (s, i) {
    prepExam('en', { id: 'en-prep-det-' + s[0], prep: 'det', body: 'det', tags: ['sub:' + s[0]], title: 'Duolingo English Test · Prática de ' + s[1], subtitle: 'Treino por habilidade', count: s[2], seedOffset: 5800 + i });
  });
})();
