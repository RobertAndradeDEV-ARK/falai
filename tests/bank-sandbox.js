/* AOBA — Carrega o banco de conteúdo em Node (sandbox) para os testes de integridade.
   Uso: node tests/bank-sandbox.js  (ou require('./bank-sandbox') nos testes) */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

const FALLBACK_CONTENT = [
  'assets/js/content/bank-core.js', 'assets/js/content/bank-build.js', 'assets/js/content/languages.js', 'assets/js/content/author.js',
  'assets/js/content/en-a0.js', 'assets/js/content/en-a1.js', 'assets/js/content/en-a2.js', 'assets/js/content/en-b1.js',
  'assets/js/content/en-b2.js', 'assets/js/content/en-c1.js', 'assets/js/content/en-c2.js',
  'assets/js/content/en-areas.js', 'assets/js/content/en-prep.js',
  'assets/js/content/es-a1.js', 'assets/js/content/es-a2.js', 'assets/js/content/es-b1.js', 'assets/js/content/es-b2.js',
  'assets/js/content/es-c1.js', 'assets/js/content/es-c2.js',
  'assets/js/content/zh-hsk1.js', 'assets/js/content/zh-hsk2.js', 'assets/js/content/zh-hsk3.js',
  'assets/js/content/zh-hsk4.js', 'assets/js/content/zh-hsk5.js', 'assets/js/content/zh-hsk6.js',
  'assets/js/content/zh-extra-notes.js', 'assets/js/content/build-sentences.js',
  'assets/js/content/exams.js'
];

function readOrder() {
  /* a ordem oficial é a do app.html — assim o teste valida exatamente o que o app carrega */
  const html = fs.readFileSync(path.join(ROOT, 'app.html'), 'utf8');
  const scripts = [];
  const re = /<script\s+src="([^"]+)"><\/script>/g;
  let m;
  while ((m = re.exec(html))) {
    const src = m[1];
    if (/^assets\/js\//.test(src) && !/landing/.test(src)) scripts.push(src);
  }
  if (!scripts.some(function (s) { return /content\/bank-core/.test(s); })) return FALLBACK_CONTENT.slice();
  return scripts;
}

function loadBank(opts) {
  const options = opts || {};
  const sandbox = {
    console: console,
    setTimeout: setTimeout, clearTimeout: clearTimeout,
    localStorage: { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} },
    location: { search: '', hash: '', pathname: '/app.html', href: 'http://localhost/app.html' },
    navigator: { language: 'pt-BR' },
    SpeechSynthesisUtterance: undefined,
    document: { addEventListener: function () {}, querySelector: function () { return null; }, querySelectorAll: function () { return []; }, documentElement: {}, body: { classList: { add: function () {}, remove: function () {}, toggle: function () {} } } },
    URLSearchParams: URLSearchParams,
    Intl: Intl, Date: Date, Math: Math, JSON: JSON
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  const ctx = vm.createContext(sandbox);
  const files = readOrder().filter(function (f) {
    return /^assets\/js\/(content\/|data\.js|data\/|icons\.js)/.test(f);
  });
  if (options.inclStore) files.push('assets/js/store.js', 'assets/js/expand-store.js');
  files.forEach(function (rel) {
    if (!fs.existsSync(path.join(ROOT, rel))) return;
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    try {
      vm.runInContext(code, ctx, { filename: rel });
    } catch (err) {
      if (options.inclStore && /app-core|AOBAStore/.test(rel)) return;
      throw new Error('Erro ao carregar ' + rel + ': ' + err.message);
    }
  });
  sandbox.AOBA_Bank.ensureVocab();
  return sandbox;
}

module.exports = { loadBank: loadBank, readOrder: readOrder, ROOT: ROOT };

if (require.main === module) {
  const w = loadBank();
  const B = w.AOBA_Bank;
  ['en', 'es', 'zh'].forEach(function (lang) {
    const s = B.stats(lang);
    console.log(lang.toUpperCase(), 'questões:', s.total, '| notas:', s.notes, '| unidades:', s.units, '| provas:', s.examsTotal);
    console.log('   por tipo:', JSON.stringify(s.byType));
  });
}
