/* AOBA — Expansão: núcleo compartilhado da nova UI (helpers, áudio multilíngue, metadados).
   Carregado depois de app-core.js e expand-store.js. Não renderiza views. */
(function () {
  'use strict';

  const F = window.AOBA;
  const Exp = window.AOBAExp;
  const Bank = window.AOBA_Bank;
  const LANGS = window.AOBA_LANGS;
  const X = window.AOBAX = window.AOBAX || {};

  X.F = F; X.Exp = Exp; X.Bank = Bank; X.LANGS = LANGS;
  X.esc = F.esc;
  X.icon = F.icon;

  X.lang = function () { return Exp.active(); };
  X.cfg = function (l) { return LANGS[l || Exp.active()] || LANGS.en; };
  X.ls = function (l) { return Exp.ls(l || Exp.active()); };

  /* Converte escapes literais de \n e quebras reais em <br> com escape seguro. */
  X.text = function (value) {
    let s = String(value == null ? '' : value);
    s = s.replace(/\r\n?/g, '\n').replace(/\\n/g, '\n');
    return F.esc(s).replace(/\n/g, '<br>');
  };

  X.plain = function (value) {
    return String(value == null ? '' : value).replace(/\\n/g, '\n').replace(/\s+/g, ' ').trim();
  };

  X.difficultyLabel = function (d) {
    return ({ 1: 'Fácil', 2: 'Médio', 3: 'Desafiador' })[Number(d)] || 'Médio';
  };

  X.TYPE_META = {
    mcq: ['Múltipla escolha', 'list'],
    truefalse: ['Verdadeiro ou falso', 'check-circle'],
    fill: ['Preencher lacuna', 'edit'],
    order: ['Ordenar palavras', 'list'],
    build: ['Construção de frases', 'edit'],
    error: ['Identificar o erro', 'alert'],
    match: ['Associação', 'repeat'],
    translate: ['Tradução contextual', 'globe'],
    dialogue: ['Diálogo', 'message'],
    listen: ['Compreensão auditiva', 'headphones'],
    dictation: ['Ditado', 'volume'],
    short: ['Resposta curta', 'edit'],
    rewrite: ['Reescrever frase', 'edit'],
    writing: ['Produção escrita', 'pen'],
    discursive: ['Resposta discursiva', 'pen'],
    speaking: ['Resposta oral', 'mic'],
    pronunciation: ['Pronúncia', 'waves'],
    reading: ['Interpretação de texto', 'book'],
    correction: ['Correção gramatical', 'check'],
    tone: ['Tons do mandarim', 'waves'],
    pinyin: ['Pinyin', 'volume'],
    character: ['Caracteres', 'pen'],
    radical: ['Radicais', 'layers'],
    'stroke-order': ['Ordem dos traços', 'route']
  };

  X.typeLabel = function (t) { return (X.TYPE_META[t] || ['Exercício', 'edit'])[0]; };
  X.typeIcon = function (t) { return (X.TYPE_META[t] || ['Exercício', 'edit'])[1]; };

  X.KIND_META = {
    topic: { label: 'Assunto', icon: 'book', tone: 'sky' },
    unit: { label: 'Unidade', icon: 'layers', tone: 'teal' },
    level: { label: 'Nível', icon: 'award', tone: 'lilac' },
    mock: { label: 'Simulado completo', icon: 'clipboard', tone: 'coral' },
    area: { label: 'Avaliação de área', icon: 'target', tone: 'teal' },
    prep: { label: 'Preparação para exame', icon: 'graduation', tone: 'lemon' }
  };
  X.kindLabel = function (k) { return (X.KIND_META[k] || { label: 'Prova' }).label; };
  X.kindIcon = function (k) { return (X.KIND_META[k] || { icon: 'clipboard' }).icon; };

  X.areaName = function (lang, id) {
    const a = (Bank.AREAS[lang] || []).find(function (x) { return x.id === id; });
    return a ? a.name : (id || 'Geral');
  };
  X.skillName = function (lang, id) {
    const c = X.cfg(lang);
    return (c.skillLabels && c.skillLabels[id]) || X.areaName(lang, id) || id || 'Geral';
  };
  X.levelLabel = function (lang, lv) {
    const c = X.cfg(lang);
    return (c.levelLabels && c.levelLabels[lv]) || lv || '';
  };

  X.fmtClock = function (sec) {
    sec = Math.max(0, Math.round(Number(sec) || 0));
    const m = Math.floor(sec / 60), s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };
  X.fmtMin = function (sec) {
    const m = Math.round((Number(sec) || 0) / 60);
    return m <= 0 ? 'menos de 1 min' : m + ' min';
  };
  X.pct = function (n, d) { return d > 0 ? Math.round((n / d) * 100) : 0; };

  X.uid = function (p) { return (p || 'ax') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7); };

  /* ---------- Áudio multilíngue ---------- */

  function legacyView() {
    try {
      const v = F.currentView ? F.currentView() : '';
      return ['conversar', 'ajustes', 'trilha-antiga'].indexOf(v) >= 0;
    } catch (e) { return false; }
  }

  X.speak = function (text, opts) {
    const options = opts || {};
    if (!text) { if (options.onend) options.onend(); return; }
    const lang = options.lang || (legacyView() ? 'en' : X.lang());
    const accent = options.accent || (Exp.ls(lang) && Exp.ls(lang).accent) || X.cfg(lang).ttsLang || 'en-US';
    if (!F.speechAvailable()) {
      F.toast('Leitura em voz alta indisponível neste navegador. O texto e a transcrição ficam visíveis.');
      if (options.onend) options.onend();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = accent;
      const st = F.S.load();
      u.rate = options.rate || (st && st.settings && st.settings.rate) || 0.92;
      u.pitch = options.pitch || 1;
      const voices = window.speechSynthesis.getVoices() || [];
      const exact = voices.filter(function (v) { return v.lang && v.lang.toLowerCase() === accent.toLowerCase(); });
      const prefix = accent.split('-')[0].toLowerCase();
      const preferred = exact.find(function (v) { return /Google|Natural|Microsoft|Aria|Jenny|Yunxi|Yunyang|Ting|Mei|Luciana|Monica/i.test(v.name); })
        || exact[0]
        || voices.find(function (v) { return v.lang && v.lang.toLowerCase().indexOf(prefix) === 0; });
      if (preferred) u.voice = preferred;
      let done = false;
      const finish = function () { if (!done) { done = true; if (options.onend) options.onend(); } };
      u.onend = finish;
      u.onerror = finish;
      window.speechSynthesis.speak(u);
    } catch (err) {
      F.toast('Não consegui tocar o áudio agora. Tente de novo em instantes.');
      if (options.onend) options.onend();
    }
  };

  /* Sobrescreve o F.speak legado para respeitar o idioma ativo (e o inglês nas telas antigas). */
  F.speak = X.speak;

  /* Reconhecimento de voz com idioma configurável. */
  const origCreateRecognizer = F.createRecognizer;
  F.createRecognizer = function (handlers) {
    const h = handlers || {};
    const lang = h.lang || (legacyView() ? 'en-US' : ((Exp.ls() && Exp.ls().accent) || X.cfg().recognitionLang || 'en-US'));
    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Ctor) return null;
    let rec;
    try { rec = new Ctor(); } catch (e) { return null; }
    rec.lang = lang;
    rec.interimResults = !!h.interimResults;
    rec.continuous = !!h.continuous;
    rec.maxAlternatives = 3;
    rec.onresult = function (ev) { if (h.onResult) h.onResult(ev); };
    rec.onerror = function (ev) { if (h.onError) h.onError(ev); };
    rec.onend = function () { if (h.onEnd) h.onEnd(); };
    return rec;
  };

  X.voiceInfo = function (lang) {
    const l = lang || X.lang();
    const cfg = X.cfg(l);
    let voices = [];
    try { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch (e) { voices = []; }
    const prefix = (cfg.ttsLang || 'en').split('-')[0].toLowerCase();
    const matching = voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(prefix) === 0; });
    return {
      tts: F.speechAvailable(),
      voices: matching.length,
      recognition: F.recognitionSupported(),
      lang: cfg.ttsLang
    };
  };

  /* Botão de áudio padronizado (delegação global em expand-shell). */
  X.speakBtn = function (text, lang, label, extraClass) {
    if (!text) return '';
    return '<button type="button" class="ax-audio-btn ' + (extraClass || '') + '" data-ax-speak="' + F.esc(String(text)) + '" data-lang="' + F.esc(lang || X.lang()) + '" aria-label="Ouvir: ' + F.esc(String(text).slice(0, 60)) + '">' +
      X.icon('volume') + '<span>' + F.esc(label || 'Ouvir') + '</span></button>';
  };

  X.audioBlock = function (q, lang) {
    if (!q.audio) return '';
    const slow = X.speakBtn(q.audio, lang, 'Ouvir', 'ax-audio-main');
    const slowBtn = '<button type="button" class="ax-audio-btn is-slow" data-ax-speak="' + F.esc(q.audio) + '" data-lang="' + F.esc(lang) + '" data-rate="0.62" aria-label="Ouvir devagar">' + X.icon('headphones') + '<span>Devagar</span></button>';
    return '<div class="ax-audio-bar">' + slow + slowBtn +
      (q.hideTranscript ? '<span class="ax-audio-hint">' + X.icon('eye-off') + ' Transcrição oculta até responder</span>' : '') +
      '</div>';
  };

  /* ---------- Pequenos componentes HTML ---------- */

  X.chip = function (text, iconName, tone) {
    return '<span class="ax-chip' + (tone ? ' ax-chip-' + tone : '') + '">' + (iconName ? X.icon(iconName) : '') + F.esc(text) + '</span>';
  };

  X.progressBar = function (pct, extraClass) {
    const p = Math.max(0, Math.min(100, Math.round(pct || 0)));
    return '<div class="ax-bar ' + (extraClass || '') + '" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><i style="width:' + p + '%"></i></div>';
  };

  X.emptyState = function (iconName, title, text, actionsHtml) {
    return '<div class="ax-empty">' +
      '<span class="ax-empty-ico">' + X.icon(iconName || 'book') + '</span>' +
      '<h3>' + F.esc(title) + '</h3>' +
      (text ? '<p>' + text + '</p>' : '') +
      (actionsHtml ? '<div class="ax-empty-actions">' + actionsHtml + '</div>' : '') +
      '</div>';
  };

  /* Data/hora curta pt-BR */
  X.dateTime = function (iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' }).format(d);
  };
  X.dateShort = function (iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(d).replace('.', '');
  };

  /* Agrupa questões por tópico/habilidade para relatórios. */
  X.aggregate = function (items, keyFn) {
    const map = {};
    items.forEach(function (it) {
      const key = keyFn(it) || 'Geral';
      if (!map[key]) map[key] = { key: key, total: 0, score: 0, correct: 0 };
      map[key].total += 1;
      map[key].score += Number(it.score) || 0;
      if (it.correct) map[key].correct += 1;
    });
    return Object.keys(map).map(function (k) {
      const m = map[k];
      m.pct = m.total ? Math.round((m.score / m.total) * 100) : 0;
      return m;
    }).sort(function (a, b) { return a.pct - b.pct; });
  };

  /* Escuta global de cliques em botões de áudio (uma única vez). */
  document.addEventListener('click', function (e) {
    const btn = e.target.closest ? e.target.closest('[data-ax-speak]') : null;
    if (!btn) return;
    e.preventDefault();
    const text = btn.getAttribute('data-ax-speak');
    const lang = btn.getAttribute('data-lang') || X.lang();
    const rate = btn.getAttribute('data-rate');
    X.speak(text, { lang: lang, rate: rate ? Number(rate) : null });
  });
})();
