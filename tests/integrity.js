/* AOBA — Testes de integridade do banco de conteúdo, provas, wiring do app e store.
   Uso: node tests/integrity.js   (exit code 0 = tudo ok) */
'use strict';
const fs = require('fs');
const path = require('path');
const { loadBank, ROOT } = require('./bank-sandbox');

let failures = 0;
let warnings = 0;
const fail = (m) => { failures += 1; console.log('  ✗ ' + m); };
const warn = (m) => { warnings += 1; console.log('  ! ' + m); };
const ok = (m) => console.log('  ✓ ' + m);
const section = (m) => console.log('\n=== ' + m + ' ===');
let wiringFail = 0;
const failW = (m) => { wiringFail += 1; fail(m); };

const w = loadBank({ inclStore: true });
const B = w.AOBA_Bank;
const LANGS = w.AOBA_LANGS;
const EXP = w.AOBAExp;
const STORE = w.AOBAStore;

const LANG_IDS = ['en', 'es', 'zh'];
const TARGETS = {
  en: { questions: 1200, topic: 100, unit: 30, level: 7, mock: 30 },
  es: { questions: 400, topic: 40, unit: 15, level: 6, mock: 15 },
  zh: { questions: 400, topic: 40, unit: 15, level: 6, mock: 15 }
};
/* Os 20 formatos pedagógicos exigidos; "diálogo" cobre interpretação E completação. */
const REQUIRED_FORMATS = [
  ['múltipla escolha', 'mcq'], ['verdadeiro/falso', 'truefalse'], ['lacuna', 'fill'],
  ['ordenação de palavras', 'order'], ['construção de frases', 'build'], ['tradução contextual', 'translate'],
  ['identificação de erro', 'error'], ['correção gramatical', 'correction'], ['associação', 'match'],
  ['interpretação de texto', 'reading'], ['interpretação de diálogo', 'dialogue'],
  ['compreensão auditiva', 'listen'], ['ditado', 'dictation'], ['resposta curta', 'short'],
  ['produção escrita', 'writing'], ['discursiva', 'discursive'], ['resposta oral', 'speaking'],
  ['identificação de pronúncia', 'pronunciation'], ['completação de diálogo', 'dialogue'],
  ['reescrita de frase', 'rewrite']
];
const REQUIRED_TYPES = [...new Set(REQUIRED_FORMATS.map(f => f[1]))];

/* ---------------- 1. Questões ---------------- */

section('1. Integridade das questões');
const allIds = new Set();
const typeCoverage = { en: new Set(), es: new Set(), zh: new Set() };

LANG_IDS.forEach(function (lang) {
  const qs = B.BANK[lang];
  const areaIds = new Set((B.AREAS[lang] || []).map(a => a.id));
  const levels = new Set((LANGS[lang].levels || []));
  let langFail = 0;

  qs.forEach(function (q) {
    const where = lang + '/' + (q.id || '?');
    if (!q.id) { fail(where + ' sem id'); langFail++; return; }
    if (allIds.has(q.id)) { fail('ID duplicado global: ' + q.id); langFail++; }
    allIds.add(q.id);
    if (q.lang !== lang) { fail(where + ' com lang=' + q.lang); langFail++; }
    if (!q.type) { fail(where + ' sem tipo'); langFail++; }
    typeCoverage[lang].add(q.type);
    if (!q.prompt || !String(q.prompt).trim()) { fail(where + ' sem enunciado'); langFail++; }
    if (!q.explanation || !String(q.explanation).trim()) { fail(where + ' sem explicação'); langFail++; }
    if (!q.area || !areaIds.has(q.area)) { fail(where + ' área inválida: ' + q.area); langFail++; }
    if (!q.skill) { fail(where + ' sem skill'); langFail++; }
    if (!q.level || !levels.has(q.level)) { fail(where + ' nível inválido: ' + q.level); langFail++; }

    /* alternativas */
    if (Array.isArray(q.options) && q.options.length) {
      if (q.type === 'truefalse') {
        /* answer booleano validado em checagem própria */
      } else if (typeof q.answer === 'number') {
        if (q.answer < 0 || q.answer >= q.options.length) {
          fail(where + ' gabarito numérico fora das alternativas'); langFail++;
        }
      } else if (q.type === 'fill') {
        /* fill com alternativas: o gabarito é textual (accept), e uma das opções deve casar com algum accept */
        const accept = Array.isArray(q.accept) ? q.accept : [q.answer];
        const hasCorrectOption = q.options.some(function (o) {
          return accept.some(function (a) { return B.norm(a, lang) === B.norm(o, lang); });
        });
        if (!hasCorrectOption) { fail(where + ' fill com opções sem opção correspondente ao gabarito'); langFail++; }
      } else {
        fail(where + ' questão com opções e answer de tipo inesperado: ' + typeof q.answer); langFail++;
      }
      /* em "identificar erro", segmentos iguais (pronomes, artigos) podem se repetir de propósito */
      if (q.type !== 'error') {
        const keepCase = q.type === 'pronunciation' || q.type === 'pinyin' || q.type === 'tone';
        const norm = (x) => keepCase ? String(x).trim() : String(x).trim().toLowerCase();
        const seen = new Set();
        q.options.forEach(function (o) {
          const k = norm(o);
          if (seen.has(k)) { fail(where + ' alternativa repetida: ' + String(o).slice(0, 50)); langFail++; }
          seen.add(k);
        });
      }
    }

    /* verdadeiro/falso */
    if (q.type === 'truefalse' && typeof q.answer !== 'boolean') { fail(where + ' answer não booleano'); langFail++; }

    /* texto com gabarito */
    if (['fill', 'short', 'translate', 'rewrite', 'dictation', 'correction'].indexOf(q.type) >= 0) {
      if (!Array.isArray(q.accept) || !q.accept.length || !String(q.accept[0]).trim()) {
        fail(where + ' sem accept/gabarito textual'); langFail++;
      }
    }

    /* ordenação / construção */
    if (q.type === 'order' || q.type === 'build') {
      if (!Array.isArray(q.tokens) || q.tokens.length < 2) { fail(where + ' tokens insuficientes'); langFail++; }
      if (!Array.isArray(q.answer) || q.answer.length !== q.tokens.length) { fail(where + ' answer diverge dos tokens'); langFail++; }
    }

    /* associação */
    if (q.type === 'match') {
      if (!Array.isArray(q.pairs) || q.pairs.length < 2) { fail(where + ' pares insuficientes'); langFail++; }
      if (!Array.isArray(q.answer) || q.answer.length !== q.pairs.length) { fail(where + ' answer de match inconsistente'); langFail++; }
    }

    /* abertas */
    if (B.isOpenType(q)) {
      if (!q.model || !String(q.model).trim()) { fail(where + ' questão aberta sem modelo'); langFail++; }
      if (!Array.isArray(q.rubric) || q.rubric.length < 3) { fail(where + ' rubrica insuficiente'); langFail++; }
    }

    /* áudio / leitura */
    if (['listen', 'dictation'].indexOf(q.type) >= 0 && !q.audio) { fail(where + ' sem áudio'); langFail++; }
    if (q.type === 'reading' && !q.passage) { fail(where + ' reading sem texto'); langFail++; }

    /* correção do gabarito via grade (sanity) */
    try {
      let sample = q.answer;
      if (q.type === 'truefalse') sample = q.answer;
      else if (q.type === 'order' || q.type === 'build') sample = q.tokens.slice();
      else if (q.type === 'match') sample = q.pairs.map(p => p.r);
      else if (B.isOpenType(q)) sample = { text: q.model || 'resposta modelo', checks: (q.rubric || []).map(() => true) };
      else if (Array.isArray(q.options) && typeof q.answer === 'number') sample = q.answer;
      else if (q.accept) sample = q.accept[0];
      const g = B.grade(q, sample);
      if (!g || typeof g.score !== 'number') { fail(where + ' grade() não retornou score'); langFail++; }
      else if (!B.isOpenType(q) && g.score < 0.999) { fail(where + ' gabarito não é aceito pela correção automática'); langFail++; }
      else if (B.isOpenType(q) && g.score < 0.999) { fail(where + ' rubrica total não dá score 1'); langFail++; }
    } catch (e) {
      fail(where + ' erro ao gradear: ' + e.message); langFail++;
    }
  });

  if (!langFail) ok(lang.toUpperCase() + ': ' + qs.length + ' questões válidas, sem IDs/alternativas/gabaritos inválidos');
});

/* ---------------- 2. Currículo, notas e áreas ---------------- */

section('2. Currículo, aulas e áreas');
LANG_IDS.forEach(function (lang) {
  const units = B.UNITS[lang] || [];
  let lessons = 0, missingNotes = 0, emptyPractice = 0;
  units.forEach(function (u) {
    (u.lessons || []).forEach(function (les) {
      lessons += 1;
      if (!B.NOTES[lang][les.note]) { missingNotes += 1; fail(lang + ': aula sem nota: ' + les.note); }
      const qs = B.lessonQuestions(lang, les);
      if (!qs.length) { emptyPractice += 1; fail(lang + ': aula sem questões: ' + les.id); }
    });
  });
  if (!missingNotes && !emptyPractice) ok(lang.toUpperCase() + ': ' + units.length + ' unidades / ' + lessons + ' aulas com nota e prática');

  (B.AREAS[lang] || []).forEach(function (area) {
    const qCount = B.count(lang, { areas: [area.id] });
    const noteCount = Object.values(B.NOTES[lang]).filter(n => n.area === area.id).length;
    if (qCount < 1) fail(lang + ': área sem questões: ' + area.id);
    if (noteCount < 1) fail(lang + ': área sem aula/nota: ' + area.id);
  });
  const areaTotal = (B.AREAS[lang] || []).length;
  const covered = (B.AREAS[lang] || []).filter(a => B.count(lang, { areas: [a.id] }) > 0 &&
    Object.values(B.NOTES[lang]).some(n => n.area === a.id)).length;
  if (covered === areaTotal) ok(lang.toUpperCase() + ': todas as ' + areaTotal + ' áreas têm aula e exercícios');
});

/* formatos exigidos (inglês como referência dos 20 formatos pedagógicos) */
const missingFormats = REQUIRED_FORMATS.filter(f => !typeCoverage.en.has(f[1]));
missingFormats.forEach(f => fail('Inglês sem o formato exigido: ' + f[0] + ' (' + f[1] + ')'));
if (!missingFormats.length) ok('Inglês cobre os 20 formatos de questão exigidos (19 códigos de tipo; diálogo cobre 2 formatos)');
['es', 'zh'].forEach(function (lang) {
  const extra = [...typeCoverage[lang]].filter(t => ['tone', 'pinyin', 'character', 'radical', 'stroke-order'].indexOf(t) >= 0);
  ok(lang.toUpperCase() + ': ' + typeCoverage[lang].size + ' tipos presentes' + (extra.length ? ' (inclui ' + extra.join(', ') + ')' : ''));
});

/* ---------------- 3. Provas ---------------- */

section('3. Provas, simulados e metas');
const examIds = new Set();
LANG_IDS.forEach(function (lang) {
  const exams = B.EXAMS[lang] || [];
  const byKind = {};
  let bad = 0;
  exams.forEach(function (e) {
    byKind[e.kind] = (byKind[e.kind] || 0) + 1;
    if (examIds.has(e.id)) { fail('ID de prova duplicado: ' + e.id); bad++; }
    examIds.add(e.id);
    if (!e.title) { fail('prova sem título: ' + e.id); bad++; }
    if (e.short) { fail('prova marcada como curta (pool insuficiente): ' + e.id + ' ' + e.count + '/' + e.available); bad++; }
    if (!e.count || e.count < 1) { fail('prova sem questões: ' + e.id); bad++; }
    const qs = B.examQuestions(lang, e.id);
    if (qs.length !== e.count) { fail(e.id + ': examQuestions=' + qs.length + ' diferente de count=' + e.count); bad++; }
    qs.forEach(q => { if (q.lang !== lang) { fail(e.id + ' contém questão de outro idioma: ' + q.id); bad++; } });
  });

  const t = TARGETS[lang];
  const total = B.BANK[lang].length;
  if (total < t.questions) fail(lang + ': ' + total + ' questões < meta ' + t.questions);
  ['topic', 'unit', 'level', 'mock'].forEach(function (k) {
    const need = t[k];
    const have = byKind[k] || 0;
    if (have < need) fail(lang + ': provas ' + k + ' = ' + have + ' < meta ' + need);
  });
  if (!bad) ok(lang.toUpperCase() + ': ' + total + ' questões; provas ' + JSON.stringify(byKind) + ' — todas íntegras');
});

/* ---------------- 4. Wiring do app.html ---------------- */

section('4. App.html, scripts e estilos');
const html = fs.readFileSync(path.join(ROOT, 'app.html'), 'utf8');
const srcs = [...html.matchAll(/<script\s+src="([^"]+)"><\/script>/g)].map(m => m[1]);
const css = [...html.matchAll(/<link[^>]+href="([^"]+\.css)"/g)].map(m => m[1]);

srcs.forEach(function (s) {
  if (!fs.existsSync(path.join(ROOT, s))) failW('script referenciado não existe: ' + s);
});
css.forEach(function (c) {
  if (!fs.existsSync(path.join(ROOT, c))) failW('css referenciado não existe: ' + c);
});
['assets/css/expand.css', 'assets/css/expand-views.css'].forEach(c => {
  if (css.indexOf(c) < 0) failW('CSS da expansão não incluído: ' + c);
});
const mustOrder = [
  'assets/js/content/bank-core.js', 'assets/js/content/bank-build.js', 'assets/js/content/languages.js',
  'assets/js/content/author.js', 'assets/js/content/en-prep.js', 'assets/js/content/exams.js',
  'assets/js/store.js', 'assets/js/expand-store.js', 'assets/js/app-core.js',
  'assets/js/expand-core.js', 'assets/js/expand-quiz.js', 'assets/js/expand-exams.js',
  'assets/js/expand-views-lang.js', 'assets/js/expand-views-home.js',
  'assets/js/expand-views-curriculum.js', 'assets/js/expand-views-review.js',
  'assets/js/expand-views-progress.js', 'assets/js/expand-shell.js'
];
let lastIdx = -1;
mustOrder.forEach(function (s) {
  const i = srcs.indexOf(s);
  if (i < 0) { failW('script ausente no app.html: ' + s); return; }
  if (i <= lastIdx) failW('ordem incorreta de scripts perto de: ' + s);
  lastIdx = i;
});
if (!wiringFail) ok('Todos os ' + srcs.length + ' scripts e ' + css.length + ' CSS existem e estão ordenados');

/* ---------------- 5. Store multilíngue / SRS / histórico ---------------- */

section('5. Store, SRS e independência de idiomas');
try {
  STORE.create({ name: 'Teste', goal: 'daily', dailyMinutes: 10, selfLevel: 'basic', placementScore: 0, level: 'A1' });
  EXP.setActive('en');
  if (EXP.active() !== 'en') fail('active não iniciou em en');
  EXP.setActive('es');
  if (EXP.active() !== 'es') fail('setActive es falhou');
  if (!EXP.ls('es') || !EXP.ls('en')) fail('estados de idioma não criados');

  /* independência: resposta errada em ES não cria item em EN */
  const esQ = B.BANK.es.find(q => q.type === 'mcq' && q.options.length >= 3);
  EXP.recordAnswer('es', esQ, { correct: false, score: 0, timeSec: 20 }, { source: 'practice' });
  const esDue = EXP.dueItems('es').some(i => i.qid === esQ.id);
  const enHas = EXP.allReviewItems('en').some(i => i.qid === esQ.id);
  if (!esDue) fail('questão errada em ES não entrou na revisão ES');
  if (enHas) fail('vazamento: questão ES apareceu na revisão EN');
  if (esDue && !enHas) ok('Revisão separada por idioma (ES vs EN)');

  /* grade SRS */
  const item = EXP.ls('es').review['q:' + esQ.id];
  const before = item.box;
  const g = EXP.gradeReview('es', Object.assign({ uid: 'q:' + esQ.id }, item), 'good');
  if (!g || g.box !== Math.min(5, before + 1)) fail('gradeReview good não avançou a caixa');
  else ok('SRS avança caixas e agenda datas');

  /* draft */
  EXP.saveDraft('es', { examId: 'es-mock-01', qids: ['a', 'b'], answers: { a: 1 }, idx: 1, elapsedSec: 60 });
  if (!EXP.ls('es').examDraft || EXP.ls('es').examDraft.examId !== 'es-mock-01') fail('draft não salvou');
  EXP.clearDraft('es');
  if (EXP.ls('es').examDraft) fail('draft não limpou');
  ok('Rascunho de prova salva e limpa');

  /* histórico de prova */
  const beforeExams = EXP.ls('es').exams.length;
  EXP.recordExam('es', { id: 'att-test-1', examId: 'es-mock-01', title: 'Simulado teste', kind: 'mock', score: 72, correct: 18, total: 25, pass: true, durationSec: 500, at: new Date().toISOString(), items: [] });
  if (EXP.ls('es').exams.length !== beforeExams + 1) fail('recordExam não adicionou ao histórico');
  else ok('Histórico de provas por idioma');

  /* domínio: 4+ tentativas, 3+ qids distintas, 80% e 1 revisão */
  const topic = esQ.topic;
  const others = B.BANK.es.filter(q => q.topic === topic && q.id !== esQ.id && !B.isOpenType(q)).slice(0, 4);
  /* garante que o item errado do tópico foi revisado (reviews > 0) */
  const wrongItem = EXP.ls('es').review['q:' + esQ.id];
  if (wrongItem) EXP.gradeReview('es', Object.assign({ uid: 'q:' + esQ.id }, wrongItem), 'good');
  if (others.length >= 3) {
    others.forEach(function (q) {
      EXP.recordAnswer('es', q, { correct: true, score: 1, timeSec: 12 }, { source: 'practice' });
    });
    const m = EXP.topicMastery('es', topic);
    if (m.attempts < 4) fail('mastery não contou tentativas: ' + m.attempts);
    if (m.distinct < 3) fail('mastery não contou qids distintos: ' + m.distinct);
    if (m.reviewed < 1) fail('mastery não contou revisão: ' + m.reviewed);
    if (m.accuracy < 0.8) fail('accuracy do cenário deveria ser >= 0.8: ' + m.accuracy);
    if (!m.mastered) fail('tópico deveria estar dominado no cenário controlado');
    if (m.mastered) ok('Domínio validado: ' + m.attempts + ' tentativas, ' + m.distinct + ' qids, ' + Math.round(m.accuracy * 100) + '%, revisão=' + m.reviewed);
  } else {
    warn('poucas questões distintas no tópico para testar domínio: ' + topic);
  }

  /* recomendações não quebram */
  ['en', 'es', 'zh'].forEach(l => {
    const recs = EXP.recommendations(l);
    if (!Array.isArray(recs)) fail('recommendations não retorna array para ' + l);
  });
  ok('Recomendações geradas para os 3 idiomas');
} catch (e) {
  fail('exceção nos testes de store: ' + e.stack);
}

/* ---------------- 6. Resumo para o relatório ---------------- */

section('6. Resumo quantitativo (números reais do banco)');
const report = {};
LANG_IDS.forEach(function (lang) {
  const s = B.stats(lang);
  const kinds = {};
  B.EXAMS[lang].forEach(e => { kinds[e.kind] = (kinds[e.kind] || 0) + 1; });
  report[lang] = {
    questions: s.total, notes: s.notes, units: s.units, areas: (B.AREAS[lang] || []).length,
    types: Object.keys(s.byType).length, byType: s.byType, exams: B.EXAMS[lang].length, examsByKind: kinds
  };
  console.log(lang.toUpperCase(), JSON.stringify(report[lang], null, 0));
});
fs.writeFileSync(path.join(ROOT, 'tests', 'integrity-report.json'), JSON.stringify({ at: new Date().toISOString(), report }, null, 2));

console.log('\n========================================');
console.log('FALHAS: ' + failures + ' | AVISOS: ' + warnings);
console.log(failures ? 'RESULTADO: REPROVADO' : 'RESULTADO: INTEGRIDADE OK');
process.exit(failures ? 1 : 0);
