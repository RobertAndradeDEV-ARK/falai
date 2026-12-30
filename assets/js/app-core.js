/* Falaí — App core helpers: DOM, toast, modal, speech, similarity */
(function () {
  'use strict';

  const S = window.FalaiStore;
  const D = window.FALAI_DATA;
  const icon = window.icon;

  const Falai = { S: S, D: D, icon: icon };

  /* ---------- DOM helpers ---------- */

  Falai.$ = function (sel, root) { return (root || document).querySelector(sel); };
  Falai.$$ = function (sel, root) { return Array.from((root || document).querySelectorAll(sel)); };

  Falai.esc = function (value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  Falai.icon = icon;

  Falai.hydrate = function (root) {
    if (window.FalaiIcons) window.FalaiIcons.hydrate(root || document);
  };

  /* ---------- Toast ---------- */

  let toastTimer = null;
  Falai.toast = function (message, kind) {
    const el = Falai.$('#toast');
    if (!el) return;
    el.textContent = message;
    el.className = 'app-toast is-visible' + (kind ? ' is-' + kind : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 4200);
  };

  /* ---------- Modal ---------- */

  Falai.closeModal = function () {
    const root = Falai.$('#modalRoot');
    if (root) root.innerHTML = '';
    document.body.classList.remove('has-modal');
  };

  Falai.modal = function (opts) {
    const root = Falai.$('#modalRoot');
    if (!root) return;
    const actions = (opts.actions || []).map(function (a, i) {
      return '<button type="button" class="btn ' + (a.kind || 'btn-ghost') + '" data-modal-action="' + i + '">' + Falai.esc(a.label) + '</button>';
    }).join('');
    root.innerHTML =
      '<div class="modal-backdrop" data-modal-close></div>' +
      '<div class="modal-card' + (opts.danger ? ' is-danger' : '') + '" role="dialog" aria-modal="true" aria-labelledby="modalTitle">' +
        (opts.emoji ? '<div class="modal-emoji" aria-hidden="true">' + opts.emoji + '</div>' : '') +
        '<h2 id="modalTitle" class="modal-title">' + Falai.esc(opts.title || '') + '</h2>' +
        (opts.body ? '<div class="modal-body">' + opts.body + '</div>' : '') +
        (actions ? '<div class="modal-actions">' + actions + '</div>' : '') +
      '</div>';
    document.body.classList.add('has-modal');

    Falai.$$('[data-modal-action]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        const action = (opts.actions || [])[Number(btn.getAttribute('data-modal-action'))];
        const keep = action && action.onClick ? action.onClick() : undefined;
        if (keep !== true) Falai.closeModal();
      });
    });
    Falai.$$('[data-modal-close]', root).forEach(function (el) {
      el.addEventListener('click', Falai.closeModal);
    });
    const first = Falai.$('[data-modal-action]', root);
    if (first) setTimeout(function () { first.focus(); }, 30);
  };

  Falai.confirm = function (opts) {
    return new Promise(function (resolve) {
      Falai.modal({
        title: opts.title,
        body: '<p>' + Falai.esc(opts.message || '') + '</p>',
        emoji: opts.emoji,
        danger: !!opts.danger,
        actions: [
          { label: opts.cancelLabel || 'Cancelar', kind: 'btn-ghost', onClick: function () { resolve(false); } },
          { label: opts.confirmLabel || 'Confirmar', kind: opts.danger ? 'btn-danger' : 'btn-primary', onClick: function () { resolve(true); } }
        ]
      });
    });
  };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && Falai.$('#modalRoot .modal-card')) Falai.closeModal();
  });

  /* ---------- Text & speech helpers ---------- */

  Falai.normalizeWords = function (text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[^a-z'\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .filter(Boolean);
  };

  Falai.similarity = function (a, b) {
    const A = Falai.normalizeWords(a);
    const B = Falai.normalizeWords(b);
    if (!A.length || !B.length) return 0;
    const m = A.length;
    const n = B.length;
    const dp = Array.from({ length: m + 1 }, function () { return new Array(n + 1).fill(0); });
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = A[i - 1] === B[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return Math.max(0, 1 - dp[m][n] / Math.max(m, n));
  };

  /* ---------- Speech synthesis (TTS) ---------- */

  Falai.speechAvailable = function () { return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; };

  Falai.stopSpeaking = function () {
    if (Falai.speechAvailable()) {
      try { window.speechSynthesis.cancel(); } catch (err) { /* noop */ }
    }
  };

  Falai.speak = function (text, opts) {
    const options = opts || {};
    if (!text) return;
    if (!Falai.speechAvailable()) {
      Falai.toast('Seu navegador não tem leitura em voz alta. Use Chrome, Edge ou Safari pra ouvir.');
      if (options.onend) options.onend();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      const st = S.load();
      utter.rate = options.rate || (st && st.settings && st.settings.rate) || 0.92;
      utter.pitch = 1;
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(function (v) { return /en-US/i.test(v.lang) && /Google|Samantha|Microsoft|Aria|Jenny|Zira/i.test(v.name); })
        || voices.find(function (v) { return /^en[-_]/i.test(v.lang); });
      if (preferred) utter.voice = preferred;
      if (options.onend) utter.onend = options.onend;
      utter.onerror = function () { if (options.onend) options.onend(); };
      window.speechSynthesis.speak(utter);
    } catch (err) {
      Falai.toast('Não consegui tocar o áudio agora. Tenta de novo em instantes.');
      if (options.onend) options.onend();
    }
  };

  if (Falai.speechAvailable()) {
    try {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = function () { window.speechSynthesis.getVoices(); };
    } catch (err) { /* noop */ }
  }

  /* ---------- Speech recognition (opt-in, browser-provided) ---------- */

  Falai.recognitionSupported = function () {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  };

  Falai.createRecognizer = function (handlers) {
    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Ctor) return null;
    let rec;
    try {
      rec = new Ctor();
    } catch (err) {
      return null;
    }
    rec.lang = 'en-US';
    rec.interimResults = !!handlers.interimResults;
    rec.continuous = !!handlers.continuous;
    rec.maxAlternatives = 3;
    rec.onresult = function (event) {
      if (handlers.onResult) handlers.onResult(event);
    };
    rec.onerror = function (event) {
      if (handlers.onError) handlers.onError(event);
    };
    rec.onend = function () {
      if (handlers.onEnd) handlers.onEnd();
    };
    return rec;
  };

  Falai.recognitionErrorMessage = function (code) {
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      return 'O microfone está bloqueado neste navegador. Sem problema: você pode digitar ou ouvir e repetir em voz alta.';
    }
    if (code === 'no-speech') return 'Não ouvi nada. Chega mais perto do microfone e tenta de novo.';
    if (code === 'network') return 'O reconhecimento de voz precisa de internet. Sem problema: digite ou ouça o modelo e repita em voz alta.';
    if (code === 'audio-capture') return 'Não encontrei um microfone. Digite ou ouça o modelo e repita em voz alta.';
    if (code === 'aborted') return '';
    return 'Não consegui ouvir agora. Tenta de novo ou use o modo digitando.';
  };

  /* ---------- Formatting ---------- */

  Falai.greeting = function () {
    const h = new Date().getHours();
    if (h < 5) return 'Boa madrugada';
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  Falai.plural = function (n, one, many) {
    return n === 1 ? one : (many || one);
  };

  Falai.relativeTime = function (iso) {
    if (!iso) return '';
    const then = new Date(iso);
    if (isNaN(then.getTime())) return '';
    const now = new Date();
    const diffMs = now - then;
    const mins = Math.round(diffMs / 60000);
    if (mins < 1) return 'agora mesmo';
    if (mins < 60) return 'há ' + mins + ' min';
    const hours = Math.round(mins / 60);
    if (hours < 24) return 'há ' + hours + ' h';
    const today = S.todayStr();
    const day = S.dateStr(then);
    const diffDays = S.daysBetween(day, today);
    if (diffDays === 1) return 'ontem';
    if (diffDays < 7) return 'há ' + diffDays + ' dias';
    const d = String(then.getDate()).padStart(2, '0') + '/' + String(then.getMonth() + 1).padStart(2, '0');
    return d;
  };

  Falai.formatMinutes = function (value) {
    const n = Math.round(Number(value) || 0);
    if (n < 60) return n + ' min';
    const h = Math.floor(n / 60);
    const m = n % 60;
    return h + 'h' + (m ? ' ' + m + 'min' : '');
  };

  Falai.goalById = function (id) {
    return D.goals.find(function (g) { return g.id === id; }) || D.goals[0];
  };

  Falai.levelLabel = function (level, selfLevel) {
    const names = { zero: 'Começando do zero', basic: 'Básico', intermediate: 'Intermediário', advanced: 'Avançado' };
    const map = { 'A1': 'A1 · Iniciante', 'A2': 'A2 · Básico', 'B1': 'B1 · Intermediário' };
    return (map[level] || level || 'A1') + (selfLevel && names[selfLevel] ? ' · ' + names[selfLevel] : '');
  };

  Falai.levelLong = function (level) {
    const map = {
      'A1': 'Você entende e usa expressões do dia a dia e está começando a montar frases próprias.',
      'A2': 'Você já se vira em situações conhecidas e agora está ganhando naturalidade e segurança.',
      'B1': 'Você consegue sustentar conversas sobre trabalho, estudos e planos com mais autonomia.'
    };
    return map[level] || map.A1;
  };

  Falai.unitColor = function (color) {
    const map = { coral: 'var(--coral)', teal: 'var(--teal)', lemon: '#e0a800', lilac: 'var(--lilac-deep)', sky: '#2b7bb9' };
    return map[color] || 'var(--ink)';
  };

  window.Falai = Falai;
})();
