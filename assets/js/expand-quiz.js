/* AOBA — Expansão: motor de aulas, práticas, provas, simulados e revisão SRS.
   Usa o #focus legado como overlay, mas com estado próprio (Q). */
(function () {
  'use strict';

  const X = window.AOBAX;
  const F = X.F, Exp = X.Exp, Bank = X.Bank;
  const icon = X.icon, esc = X.esc;
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

  let Q = null;
  X.quizState = function () { return Q; };

  const focusEl = function () { return document.getElementById('focus'); };

  function stableShuffle(arr, seedStr) {
    return Bank.shuffle(arr.slice(), Bank.rng(Bank.hash(seedStr)));
  }

  /* ---------------- Timer e rascunho ---------------- */

  function stopTimer() {
    if (Q && Q.timer) { clearInterval(Q.timer); Q.timer = null; }
  }

  function saveDraft(force) {
    if (!Q || Q.kind !== 'exam' || !Q.exam) return;
    const now = Date.now();
    if (!force && Q._lastSave && now - Q._lastSave < 4000) return;
    Q._lastSave = now;
    const draft = {
      examId: Q.examId, lang: Q.lang, qids: Q.qids.slice(),
      answers: Q.answers, flags: Q.flags, idx: Q.idx,
      elapsedSec: Q.elapsedSec || 0, mode: Q.mode,
      startedAt: Q.startedAtISO || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    Q.draft = draft;
    try { Exp.saveDraft(Q.lang, draft); } catch (e) { /* quota: sessão segue */ }
  }

  function startTimer(baseSec) {
    stopTimer();
    Q.baseElapsed = baseSec || 0;
    Q.startedAt = Date.now();
    Q.startedAtISO = Q.startedAtISO || new Date().toISOString();
    Q.elapsedSec = Q.baseElapsed;
    Q.timer = setInterval(function () {
      if (!Q) return;
      Q.elapsedSec = Q.baseElapsed + Math.floor((Date.now() - Q.startedAt) / 1000);
      const el = document.getElementById('qzTimer');
      if (el) el.textContent = X.fmtClock(Q.elapsedSec);
      if (Q.kind === 'exam') saveDraft(false);
    }, 1000);
  }

  /* ---------------- Fechamento / escape ---------------- */

  function cleanup() {
    stopTimer();
    if (Q && Q.rec) {
      try { Q.rec.onend = null; Q.rec.onresult = null; Q.rec.onerror = null; Q.rec.abort(); } catch (e) { /* noop */ }
      Q.rec = null;
    }
    Q = null;
  }

  const origClose = F.closeFocus;
  F.closeFocus = function () { cleanup(); origClose(); };
  X.closeQuiz = function () { F.closeFocus(); };

  function requestExit() {
    if (!Q) { F.closeFocus(); return; }
    if (Q.phase === 'result' || Q.phase === 'attempt' || Q.phase === 'note' || Q.phase === 'intro') {
      if (Q.kind === 'exam' && Q.phase === 'run') { /* nunca aqui */ }
      F.closeFocus();
      return;
    }
    if (Q.kind === 'exam') {
      F.confirm({
        title: 'Sair da prova?',
        message: 'Suas respostas e o tempo ficam salvos como rascunho neste idioma. Você pode continuar depois pelo botão “Continuar prova”.',
        confirmLabel: 'Sair e salvar',
        cancelLabel: 'Continuar prova'
      }).then(function (ok) { if (ok) { saveDraft(true); F.closeFocus(); } });
      return;
    }
    if (Q.kind === 'srs') {
      F.confirm({
        title: 'Pausar a revisão?',
        message: 'Os itens já avaliados ficam salvos. Os demais continuam na fila.',
        confirmLabel: 'Sair da revisão',
        cancelLabel: 'Continuar revisando'
      }).then(function (ok) { if (ok) F.closeFocus(); });
      return;
    }
    F.closeFocus();
  }
  X.requestQuizExit = requestExit;

  /* ---------------- Abertura de sessões ---------------- */

  function openSession(cfg) {
    stopTimer();
    Q = Object.assign({
      active: true, idx: 0, answers: {}, flags: {}, checks: {}, results: {},
      recorded: {}, openStage: {}, modelOpen: {}, timeSpent: {}, mapOpen: false,
      mode: 'study', phase: 'run', elapsedSec: 0
    }, cfg);
    F.stopSpeaking();
    F.openFocus('<div class="qz-root" id="qzRoot"></div>');
    F.setFocusStopper(function () { if (Q && Q.rec) { try { Q.rec.abort(); } catch (e) {} Q.rec = null; } });
    F.setFocusEscape(requestExit);
    render();
  }

  X.startCurriculumLesson = function (lang, lessonId) {
    const found = Bank.lessonFor(lang, lessonId);
    if (!found) { F.toast('Aula não encontrada neste idioma.'); return; }
    const note = Bank.NOTES[lang][found.lesson.note] || null;
    const qs = Bank.lessonQuestions(lang, found.lesson);
    openSession({
      kind: 'lesson', lang: lang, lesson: found.lesson, unit: found.unit,
      noteId: found.lesson.note, note: note, questions: qs, qids: qs.map(function (q) { return q.id; }),
      phase: 'note', mode: 'study', source: 'lesson',
      title: found.lesson.title, eyebrow: found.unit.title + ' · ' + found.unit.level
    });
  };

  X.startNoteLesson = function (lang, noteId, opts) {
    opts = opts || {};
    const note = Bank.NOTES[lang][noteId] || null;
    let qs = Bank.select(lang, { id: 'note:' + noteId, topics: [noteId], count: 10 });
    if (qs.length < 3 && opts.area) {
      qs = Bank.select(lang, { id: 'note-area:' + noteId, areas: [opts.area], count: 10 });
    }
    openSession({
      kind: 'note', lang: lang, noteId: noteId, note: note, areaId: opts.area || (note && note.area),
      questions: qs, qids: qs.map(function (q) { return q.id; }),
      phase: 'note', mode: 'study', source: 'lesson',
      title: note ? note.title : noteId, eyebrow: opts.eyebrow || 'Aula da área'
    });
  };

  X.startPractice = function (lang, def, meta) {
    meta = meta || {};
    const qs = Bank.select(lang, Object.assign({ count: 10 }, def || {}));
    if (!qs.length) { F.toast('Ainda não há questões suficientes para esta prática.'); return; }
    openSession({
      kind: 'practice', lang: lang, questions: qs, qids: qs.map(function (q) { return q.id; }),
      phase: 'run', mode: 'study', source: meta.source || 'practice',
      title: meta.title || 'Prática rápida', eyebrow: meta.eyebrow || 'Prática'
    });
  };

  X.startExam = function (lang, examId, opts) {
    opts = opts || {};
    const def = Bank.getExam(lang, examId);
    if (!def) { F.toast('Prova não encontrada.'); return; }
    const qs = Bank.examQuestions(lang, examId);
    if (!qs.length) { F.toast('Esta prova ainda não tem questões disponíveis.'); return; }
    const draft = Exp.ls(lang).examDraft;
    const sameDraft = draft && draft.examId === examId ? draft : null;
    if (opts.resume && sameDraft) { resumeExam(lang, def, sameDraft); return; }
    openSession({
      kind: 'exam', lang: lang, exam: def, examId: def.id,
      questions: qs, qids: qs.map(function (q) { return q.id; }),
      phase: 'intro', mode: def.kind === 'topic' ? 'study' : 'exam',
      introMode: def.kind === 'topic' ? 'study' : 'exam',
      draftCandidate: opts.fresh ? null : sameDraft,
      title: def.title, eyebrow: X.kindLabel(def.kind) + (def.level ? ' · ' + def.level : '')
    });
  };

  function resumeExam(lang, def, draft) {
    const byId = {};
    Bank.examQuestions(lang, def.id).forEach(function (q) { byId[q.id] = q; });
    const qs = draft.qids.map(function (id) { return byId[id] || Bank.getQuestion(lang, id); }).filter(Boolean);
    if (!qs.length) { Exp.clearDraft(lang); X.startExam(lang, def.id, { fresh: true }); return; }
    openSession({
      kind: 'exam', lang: lang, exam: def, examId: def.id,
      questions: qs, qids: qs.map(function (q) { return q.id; }),
      answers: draft.answers || {}, flags: draft.flags || {}, idx: Math.min(draft.idx || 0, qs.length - 1),
      phase: 'run', mode: 'exam', source: 'exam',
      title: def.title, eyebrow: X.kindLabel(def.kind),
      elapsedSec: draft.elapsedSec || 0, baseElapsed: draft.elapsedSec || 0,
      startedAtISO: draft.startedAt, draft: draft
    });
    startTimer(draft.elapsedSec || 0);
  }
  X.resumeDraft = function (lang) {
    const d = Exp.ls(lang || X.lang()).examDraft;
    if (!d) return false;
    X.startExam(d.lang || lang || X.lang(), d.examId, { resume: true });
    return true;
  };

  /* ---------------- Shell ---------------- */

  function answeredCount() {
    if (!Q.questions) return 0;
    return Q.questions.filter(function (q) { return Bank.isAnswered(q, Q.answers[q.id]); }).length;
  }

  function progressPct() {
    if (Q.phase === 'result' || Q.phase === 'attempt') return 100;
    if (Q.kind === 'srs') {
      const total = Q.rvTotal || (Q.reviewQueue && Q.reviewQueue.length) || 1;
      return Math.min(100, Math.round(((Q.rvDone || 0) / total) * 100));
    }
    if (!Q.questions || !Q.questions.length) return 0;
    return Math.round((answeredCount() / Q.questions.length) * 100);
  }

  function shellTop() {
    const q = Q.questions && Q.questions[Q.idx];
    const showTimer = Q.phase === 'run' || Q.phase === 'assess' || Q.phase === 'result' || Q.phase === 'attempt' || Q.kind === 'srs';
    const flagBtn = (Q.kind === 'exam' && Q.phase === 'run' && q)
      ? '<button type="button" class="qz-flag' + (Q.flags[q.id] ? ' is-on' : '') + '" data-qz="flag" aria-pressed="' + !!Q.flags[q.id] + '">' + icon('flag') + '<span>Marcar</span></button>'
      : '';
    const countLabel = Q.kind === 'srs'
      ? ((Q.rvDone || 0) + ' de ' + (Q.rvTotal || 0))
      : (Q.questions && Q.questions.length ? (Math.min(Q.idx + 1, Q.questions.length) + ' / ' + Q.questions.length) : '');
    return '<header class="player-top qz-top">' +
      '<button type="button" class="player-exit" data-qz="exit" aria-label="Sair da sessão">' + icon('x') + '</button>' +
      '<div class="qz-top-main">' +
        (Q.eyebrow ? '<span class="qz-top-kicker">' + esc(Q.eyebrow) + '</span>' : '') +
        '<strong class="qz-top-title">' + esc(Q.title || '') + '</strong>' +
        '<span class="qz-top-progress">' + X.progressBar(progressPct()) + '<small>' + countLabel + '</small></span>' +
      '</div>' +
      flagBtn +
      (showTimer ? '<span class="qz-timer" id="qzTimer" aria-label="Tempo decorrido">' + X.fmtClock(Q.elapsedSec || 0) + '</span>' : '') +
    '</header>';
  }

  function render() {
    const root = document.getElementById('qzRoot');
    if (!root || !Q) return;
    let body = '', bottom = '';
    if (Q.phase === 'note') { body = renderNote(); bottom = noteBottom(); }
    else if (Q.phase === 'intro') { body = renderIntro(); bottom = introBottom(); }
    else if (Q.phase === 'assess') { body = renderAssess(); bottom = assessBottom(); }
    else if (Q.phase === 'result') { body = renderResult(); bottom = resultBottom(); }
    else if (Q.phase === 'attempt') { body = renderAttempt(); bottom = attemptBottom(); }
    else if (Q.kind === 'srs') { body = renderReviewBody(); bottom = renderReviewBottom(); }
    else { body = renderRunBody(); bottom = renderRunBottom(); }
    root.innerHTML = shellTop() +
      '<div class="player-scroll qz-scroll"><div class="player-body qz-body">' + body + '</div></div>' +
      '<footer class="qz-bottom">' + bottom + '</footer>';
    const t = document.getElementById('qzTimer');
    if (t) t.textContent = X.fmtClock(Q.elapsedSec || 0);
    const sc = root.querySelector('.qz-scroll');
    if (sc) sc.scrollTop = 0;
  }

  /* ---------------- Aula (nota) ---------------- */

  function speakTerm(term, lang) {
    const clean = Q.lang === 'zh' ? String(term).replace(/\s*\([^)]*\)\s*$/, '') : term;
    return X.speakBtn(clean, lang, '', 'ax-mini-audio');
  }

  function renderNote() {
    const n = Q.note;
    if (!n) return X.emptyState('book', 'Conteúdo da aula indisponível', 'Esta aula não tem o texto de apoio cadastrado, mas a prática pode estar disponível.', '');
    const vocab = (n.vocab || []).filter(function (v) { return v && v[0]; }).map(function (v) {
      return '<li class="qz-vocab-row"><div class="qz-vocab-term"><strong>' + X.text(v[0]) + '</strong><span>' + X.text(v[1] || '') + '</span></div>' + speakTerm(v[0], Q.lang) + '</li>';
    }).join('');
    const examples = (n.examples || []).filter(function (e) { return e && e[0]; }).map(function (e) {
      return '<li class="qz-example"><div class="qz-ex-head"><p class="qz-ex-foreign">' + X.text(e[0]) + '</p>' + X.speakBtn(X.plain(e[0]), Q.lang, 'Ouvir', 'ax-mini-audio') + '</div>' +
        (e[1] ? '<p class="qz-ex-pt">' + X.text(e[1]) + '</p>' : '') + '</li>';
    }).join('');
    const review = (n.review || []).filter(Boolean).map(function (r) { return '<li>' + X.text(r) + '</li>'; }).join('');
    return '<article class="qz-note">' +
      '<div class="qz-note-head">' +
        X.chip(X.levelLabel(Q.lang, n.level || (Q.lesson && Q.lesson.level) || ''), 'award', 'sky') +
        X.chip(X.areaName(Q.lang, n.area), X.typeIcon('mcq'), '') +
        '<span class="qz-note-time">' + icon('clock') + ' Leitura de 3–5 min</span>' +
      '</div>' +
      '<h1 class="qz-note-title">' + X.text(n.title) + '</h1>' +
      (n.objective ? '<div class="qz-note-objective"><span>' + icon('target') + '</span><p><strong>Objetivo: </strong>' + X.text(n.objective) + '</p></div>' : '') +
      (n.explanation ? '<section class="qz-note-sec"><h2>Explicação</h2><div class="qz-prose">' + X.text(n.explanation) + '</div></section>' : '') +
      (examples ? '<section class="qz-note-sec"><h2>Exemplos</h2><ul class="qz-examples">' + examples + '</ul></section>' : '') +
      (vocab ? '<section class="qz-note-sec"><h2>Vocabulário da aula</h2><ul class="qz-vocab">' + vocab + '</ul></section>' : '') +
      (n.application ? '<section class="qz-note-sec qz-apply"><h2>Na prática</h2><p>' + X.text(n.application) + '</p></section>' : '') +
      (n.tip ? '<section class="qz-note-sec qz-tip"><h2>' + icon('lightbulb') + ' Dica</h2><p>' + X.text(n.tip) + '</p></section>' : '') +
      (review ? '<section class="qz-note-sec"><h2>Para revisar</h2><ul class="qz-review-list">' + review + '</ul></section>' : '') +
      '<div class="qz-note-cta-note">Ao concluir a prática, a aula é marcada como estudada e os erros vão para a Central de Revisão.</div>' +
    '</article>';
  }

  function noteBottom() {
    const n = Q.questions.length;
    if (n > 0) {
      return '<button type="button" class="btn btn-ghost" data-qz="exit">Voltar</button>' +
        '<button type="button" class="btn btn-primary btn-lg" data-qz="start-practice">' + icon('play') + ' Fazer ' + n + ' exercício' + (n === 1 ? '' : 's') + '</button>';
    }
    return '<button type="button" class="btn btn-ghost" data-qz="exit">Voltar</button>' +
      '<button type="button" class="btn btn-primary" data-qz="mark-read">' + icon('check') + ' Marcar como lida</button>';
  }

  /* ---------------- Intro de provas ---------------- */

  function introModeCard(mode, title, desc, ico) {
    const active = Q.introMode === mode;
    return '<button type="button" class="qz-mode-card' + (active ? ' is-active' : '') + '" data-qz="intro-mode" data-mode="' + mode + '" aria-pressed="' + active + '">' +
      '<span class="qz-mode-ico">' + icon(ico) + '</span><strong>' + title + '</strong><span>' + desc + '</span>' +
      '<span class="qz-mode-radio">' + (active ? icon('check-circle') : '') + '</span></button>';
  }

  function renderIntro() {
    const e = Q.exam;
    const draft = Q.draftCandidate;
    const prep = e && e.prep ? (window.AOBA_PREP || []).find(function (p) { return p.id === e.prep; }) : null;
    const diffDots = [1, 2, 3].map(function (i) { return '<i class="' + (i <= (e.difficulty || 2) ? 'is-on' : '') + '"></i>'; }).join('');
    const meta = [
      [icon('list'), (e.count || Q.questions.length) + ' questões'],
      [icon('clock'), 'Cerca de ' + (e.minutes || 10) + ' min'],
      [icon('chart'), 'Dificuldade ' + X.difficultyLabel(e.difficulty) + ' <span class="qz-dots">' + diffDots + '</span>'],
      [icon('award'), 'Aprovação: ' + (e.passScore || 70) + '%'],
      [X.kindIcon(e.kind), X.kindLabel(e.kind)]
    ].map(function (m) { return '<li>' + m[0] + '<span>' + m[1] + '</span></li>'; }).join('');

    let draftHtml = '';
    if (draft) {
      const answered = Object.keys(draft.answers || {}).filter(function (id) {
        const q = Bank.getQuestion(draft.lang, id);
        return q && Bank.isAnswered(q, draft.answers[id]);
      }).length;
      draftHtml = '<div class="qz-draft-banner">' +
        '<span class="qz-draft-ico">' + icon('bookmark') + '</span>' +
        '<div><strong>Você tem um rascunho salvo</strong><p>' + answered + ' de ' + draft.qids.length + ' respondidas · retome de onde parou.</p></div>' +
        '<div class="qz-draft-actions"><button type="button" class="btn btn-primary btn-sm" data-qz="resume-draft">' + icon('play') + ' Continuar</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-qz="discard-draft">Recomeçar</button></div></div>';
    }

    return '<div class="qz-intro">' +
      '<span class="ax-chip ax-chip-sky">' + icon(X.kindIcon(e.kind)) + X.kindLabel(e.kind) + '</span>' +
      '<h1 class="qz-intro-title">' + X.text(e.title) + '</h1>' +
      (e.subtitle ? '<p class="qz-intro-sub">' + X.text(e.subtitle) + '</p>' : '') +
      draftHtml +
      '<ul class="qz-intro-meta">' + meta + '</ul>' +
      (prep ? '<div class="qz-disclaimer"><strong>' + icon('info') + ' Material autoral e independente</strong><p>' + X.text(prep.disclaimer) + '</p></div>' : '') +
      '<div class="qz-mode-grid">' +
        introModeCard('study', 'Modo estudo', 'Feedback e explicação após cada questão. Ideal para aprender o assunto.', 'book') +
        introModeCard('exam', 'Modo prova', 'Feedback só depois de enviar. Você pode navegar, marcar questões e o rascunho é salvo.', 'clipboard') +
      '</div>' +
      '<div class="qz-instructions"><h2>Como funciona</h2><ul>' +
        '<li>Leia cada enunciado com atenção; em áudios, use “Ouvir” e, se precisar, “Devagar”.</li>' +
        '<li>No modo prova, marque questões para revisar depois e use o mapa de questões.</li>' +
        '<li>Questões de escrita e fala usam autoavaliação por rubrica: seja honesto com os critérios.</li>' +
        '<li>Ao final, você vê nota, gabarito, explicações e recomendações baseadas no seu histórico.</li>' +
      '</ul></div>' +
    '</div>';
  }

  function introBottom() {
    if (Q.draftCandidate) {
      return '<button type="button" class="btn btn-ghost" data-qz="exit">Depois</button>' +
        '<button type="button" class="btn btn-primary btn-lg" data-qz="resume-draft">' + icon('play') + ' Continuar rascunho</button>';
    }
    return '<button type="button" class="btn btn-ghost" data-qz="exit">Cancelar</button>' +
      '<button type="button" class="btn btn-primary btn-lg" data-qz="begin">' + icon('play') + ' Começar no modo ' + (Q.introMode === 'exam' ? 'prova' : 'estudo') + '</button>';
  }

  /* ---------------- Questão: enunciado ---------------- */

  function errorParts(q) {
    let raw = String(q.prompt || '');
    let instruction = '';
    /* separa a instrução final antes de quebrar os segmentos */
    const m = raw.match(/^(.*?)\s+[—–]\s+(.+)$/);
    if (m) { raw = m[1]; instruction = m[2]; }
    let segs = raw.split('|').map(function (s) { return s.trim(); }).filter(Boolean);
    /* se o último segmento acumulou a instrução, descarta a parte após o travessão */
    if (segs.length && instruction) {
      segs = segs.map(function (s) { return s.split(/\s+[—–]\s+/)[0].trim(); }).filter(Boolean);
    }
    return { segs: segs.length ? segs : (q.options || []), instruction: instruction };
  }

  function promptHtml(q) {
    if (q.type === 'error') {
      const ep = errorParts(q);
      return '<div class="q-prompt"><span class="q-prompt-label">Toque no trecho que contém o erro</span>' +
        '<div class="q-error-sentence">' + ep.segs.map(function (s, i) {
          const sel = Q.answers[q.id] === i;
          const checked = !!Q.results[q.id];
          let cls = 'q-error-token';
          if (sel) cls += ' is-selected';
          if (checked) {
            if (i === q.answer) cls += ' is-correct';
            else if (sel) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          return '<button type="button" class="' + cls + '" data-qz="err-token" data-i="' + i + '"' + (checked ? ' disabled' : '') + '>' + X.text(s) + '</button>';
        }).join(' ') + '</div>' +
        (ep.instruction ? '<p class="q-error-instruction">' + X.text(ep.instruction) + '</p>' : '') + '</div>';
    }
    return '<div class="q-prompt">' + X.text(q.prompt) + '</div>';
  }

  function questionMeta(q) {
    return '<div class="q-meta">' +
      X.chip(X.typeLabel(q.type), X.typeIcon(q.type), 'sky') +
      (q.level ? X.chip(q.level, 'award', '') : '') +
      X.chip(X.difficultyLabel(q.difficulty), 'chart', '') +
      (q.skill ? X.chip(X.skillName(Q.lang, q.skill), 'target', '') : '') +
    '</div>';
  }

  /* ---------------- Questão: entradas ---------------- */

  function isFillOptions(q) { return q.type === 'fill' && Array.isArray(q.options) && q.options.length > 0; }

  function correctOptionIndex(q) {
    if (isFillOptions(q)) {
      const target = Bank.norm((q.accept && q.accept[0]) || q.answer, Q.lang);
      for (let i = 0; i < q.options.length; i++) if (Bank.norm(q.options[i], Q.lang) === target) return i;
      return -1;
    }
    return Number(q.answer);
  }

  function optionState(q, i) {
    const checked = !!Q.results[q.id];
    const ci = correctOptionIndex(q);
    let selected;
    if (isFillOptions(q)) selected = Q.answers[q.id] === q.options[i];
    else selected = Number(Q.answers[q.id]) === i;
    let cls = 'option-btn';
    if (selected) cls += ' is-selected';
    if (checked) {
      if (i === ci) cls += ' is-correct';
      else if (selected) cls += ' is-wrong';
      else cls += ' is-dim';
    }
    return { cls: cls, selected: selected, checked: checked, ci: ci };
  }

  function renderOptions(q) {
    const checked = !!Q.results[q.id];
    return '<div class="options qz-options" role="group" aria-label="Alternativas">' + q.options.map(function (opt, i) {
      const st = optionState(q, i);
      const mark = st.checked && i === st.ci ? icon('check') : (st.checked && st.selected && i !== st.ci ? icon('x') : '');
      return '<button type="button" class="' + st.cls + '" data-qz="opt" data-i="' + i + '"' + (checked ? ' disabled' : '') + '>' +
        '<span class="option-letter">' + LETTERS[i] + '</span>' +
        '<span class="option-text">' + X.text(opt) + '</span>' +
        '<span class="option-mark">' + mark + '</span>' +
      '</button>';
    }).join('') + '</div>';
  }

  function renderTrueFalse(q) {
    const checked = !!Q.results[q.id];
    const val = Q.answers[q.id];
    return '<div class="qz-tf">' + [true, false].map(function (v) {
      let cls = 'qz-tf-btn';
      if (val === v) cls += ' is-selected';
      if (checked) {
        if (q.answer === v) cls += ' is-correct';
        else if (val === v) cls += ' is-wrong';
      }
      return '<button type="button" class="' + cls + '" data-qz="tf" data-v="' + (v ? '1' : '0') + '"' + (checked ? ' disabled' : '') + '>' +
        icon(v ? 'check-circle' : 'x') + '<span>' + (v ? 'Verdadeiro' : 'Falso') + '</span></button>';
    }).join('') + '</div>';
  }

  function orderKeys(q) {
    if (!Array.isArray(Q.answers[q.id])) Q.answers[q.id] = [];
    return Q.answers[q.id];
  }

  function renderOrder(q) {
    const keys = orderKeys(q);
    const pieces = q.tokens.map(function (t, i) { return { i: i, t: t }; });
    const used = {};
    keys.forEach(function (k) { used[k] = 1; });
    const bank = stableShuffle(pieces.filter(function (p) { return !used[p.i]; }), q.id + ':order');
    const checked = !!Q.results[q.id];
    return '<div class="qz-order">' +
      '<div class="qz-order-slots' + (keys.length ? '' : ' is-empty') + '" aria-label="Frase montada">' +
        (keys.length ? keys.map(function (k, pos) {
          const p = pieces[k];
          return '<button type="button" class="qz-token is-placed" data-qz="order-remove" data-pos="' + pos + '"' + (checked ? ' disabled' : '') + '>' + X.text(p ? p.t : '') + '</button>';
        }).join('') : '<span class="qz-order-placeholder">Toque nas palavras abaixo para montar a frase</span>') +
      '</div>' +
      '<div class="qz-order-bank">' + bank.map(function (p) {
        return '<button type="button" class="qz-token" data-qz="order-add" data-key="' + p.i + '"' + (checked ? ' disabled' : '') + '>' + X.text(p.t) + '</button>';
      }).join('') + '</div>' +
      (checked ? '<p class="qz-order-correct"><small>Ordem correta:</small> ' + X.text(q.tokens.join(' ')) + '</p>' : '') +
    '</div>';
  }

  function renderMatch(q) {
    if (!Array.isArray(Q.answers[q.id]) || Q.answers[q.id].length !== q.pairs.length) Q.answers[q.id] = q.pairs.map(function () { return ''; });
    const rights = stableShuffle(q.pairs.map(function (p) { return p.r; }), q.id + ':match');
    const checked = !!Q.results[q.id];
    return '<div class="qz-match">' + q.pairs.map(function (p, i) {
      const val = Q.answers[q.id][i] || '';
      let state = '';
      if (checked) state = Bank.norm(val, Q.lang) === Bank.norm(p.r, Q.lang) ? ' is-correct' : ' is-wrong';
      return '<div class="qz-match-row' + state + '"><span class="qz-match-left">' + X.text(p.l) + '</span>' +
        '<select class="field-input qz-match-select" data-qz-input="match" data-i="' + i + '"' + (checked ? ' disabled' : '') + ' aria-label="Associar ' + esc(p.l) + '">' +
          '<option value="">Escolha…</option>' +
          rights.map(function (r) { return '<option value="' + esc(r) + '"' + (r === val ? ' selected' : '') + '>' + X.text(r) + '</option>'; }).join('') +
        '</select></div>';
    }).join('') + '</div>';
  }

  function renderTextInput(q) {
    const val = typeof Q.answers[q.id] === 'string' ? Q.answers[q.id] : '';
    const long = q.type === 'translate' || q.type === 'rewrite';
    const checked = !!Q.results[q.id];
    const common = ' data-qz-input="text" data-qid="' + q.id + '"' + (checked ? ' disabled' : '') + ' autocomplete="off" autocapitalize="off" spellcheck="false"';
    if (long) {
      return '<textarea class="field-input qz-textarea" rows="3" placeholder="Escreva aqui…"' + common + '>' + esc(val) + '</textarea>';
    }
    return '<input type="text" class="field-input qz-input" value="' + esc(val) + '" placeholder="Digite sua resposta…"' + common + '>';
  }

  function renderOpen(q) {
    const val = typeof Q.answers[q.id] === 'string' ? Q.answers[q.id] : '';
    const stage = Q.openStage[q.id];
    const isSpeaking = q.type === 'speaking';
    const modelOpen = !!Q.modelOpen[q.id];
    const listening = Q.listening === q.id;
    const recogOk = F.recognitionSupported();
    /* Em modo prova, modelo e rubrica só aparecem na etapa de autoavaliação após enviar. */
    const canReveal = Q.mode !== 'exam' || Q.phase === 'assess';
    let mic = '';
    if (isSpeaking) {
      mic = '<div class="qz-speak-box">' +
        (canReveal ? '<div class="qz-model-bar"><span class="qz-model-label">' + icon('volume') + ' Modelo para ouvir e repetir</span>' +
          '<div class="qz-model-actions">' + X.speakBtn(q.model || '', Q.lang, 'Ouvir modelo', 'ax-mini-audio') +
          '<button type="button" class="ax-audio-btn ax-mini-audio" data-qz="toggle-model">' + icon(modelOpen ? 'eye-off' : 'eye') + '<span>' + (modelOpen ? 'Ocultar texto' : 'Ler modelo') + '</span></button></div>' +
          (modelOpen ? '<p class="qz-model-text">' + X.text(q.model || '') + '</p>' : '') +
        '</div>' : '<p class="qz-honest-note">' + icon('info') + ' Na prova, o modelo e a rubrica ficam disponíveis apenas após o envio.</p>') +
        '<div class="qz-mic-row">' +
          (recogOk
            ? '<button type="button" class="btn ' + (listening ? 'btn-danger' : 'btn-soft') + '" data-qz="mic">' + icon(listening ? 'mic-off' : 'mic') + (listening ? ' Parar' : ' Falar') + '</button>'
            : '<span class="qz-mic-unavailable">' + icon('mic-off') + ' Reconhecimento de voz indisponível neste navegador.</span>') +
          '<span class="qz-mic-hint">' + (listening ? 'Ouvindo… fale agora.' : 'Você pode falar em voz alta e usar o campo abaixo como registro.') + '</span>' +
        '</div>' +
        '<p class="qz-interim" id="qzInterim" aria-live="polite">' + X.text(Q.interim && Q.interim[q.id] || '') + '</p>' +
        '<p class="qz-honest-note">' + icon('info') + ' O reconhecimento do navegador apenas transcreve a fala (quando disponível); ele não avalia pronúncia. A avaliação usa a rubrica abaixo, de forma honesta e guiada.</p>' +
      '</div>';
    }
    const rubric = (q.rubric || []);
    const checks = Q.checks[q.id] || [];
    let rubricHtml = '';
    if (stage === 'rubric' || stage === 'done') {
      rubricHtml = '<div class="qz-rubric"><h3>' + icon('check-circle') + ' Autoavaliação por rubrica</h3>' +
        '<p class="qz-rubric-hint">Compare sua resposta com o modelo e marque apenas os critérios que você realmente atendeu.</p>' +
        rubric.map(function (r, i) {
          return '<label class="qz-rubric-item"><input type="checkbox" data-qz-input="rubric" data-qid="' + q.id + '" data-i="' + i + '"' + (checks[i] ? ' checked' : '') + (stage === 'done' ? ' disabled' : '') + '><span>' + X.text(r) + '</span></label>';
        }).join('') +
        (stage !== 'done' ? '<button type="button" class="btn btn-primary" data-qz="open-confirm" data-qid="' + q.id + '">' + icon('check') + ' Confirmar autoavaliação</button>' : '') +
      '</div>';
    }
    return '<div class="qz-open">' + mic +
      '<textarea class="field-input qz-textarea qz-open-text" rows="' + (isSpeaking ? 3 : 7) + '" data-qz-input="text" data-qid="' + q.id + '" placeholder="' + (isSpeaking ? 'Escreva aqui o que você disse (ou um rascunho da sua fala)…' : 'Escreva sua resposta…') + '"' + (stage === 'done' ? ' disabled' : '') + '>' + esc(val) + '</textarea>' +
      (canReveal && stage !== 'rubric' && stage !== 'done'
        ? '<button type="button" class="btn btn-soft" data-qz="open-reveal" data-qid="' + q.id + '">' + icon(isSpeaking ? 'mic' : 'eye') + (isSpeaking ? ' Ver rubrica e autoavaliar' : ' Ver modelo e critérios') + '</button>'
        : '') +
      (q.model && !isSpeaking && canReveal && (stage === 'rubric' || stage === 'done') ? '<div class="qz-model-box"><small>Resposta modelo</small><p>' + X.text(q.model) + '</p></div>' : '') +
      (canReveal ? rubricHtml : '') +
    '</div>';
  }

  function inputHtml(q) {
    if (q.type === 'truefalse') return renderTrueFalse(q);
    if (q.type === 'order' || q.type === 'build') return renderOrder(q);
    if (q.type === 'match') return renderMatch(q);
    if (q.type === 'writing' || q.type === 'speaking' || q.type === 'discursive') return renderOpen(q);
    if (q.type === 'error') return ''; /* enunciado já renderiza os tokens */
    if (Array.isArray(q.options) && q.options.length && (typeof q.answer === 'number' || isFillOptions(q))) return renderOptions(q);
    return renderTextInput(q);
  }

  /* ---------------- Feedback (modo estudo) ---------------- */

  function feedbackHtml(q) {
    const r = Q.results[q.id];
    if (!r) return '';
    const ok = r.correct;
    const isOpen = Bank.isOpenType(q);
    const answer = Bank.answerText(q);
    let correctLine = '';
    if (!isOpen) {
      correctLine = '<div class="feedback-answer"><small>' + (q.type === 'error' && q.correction ? 'Correção' : 'Resposta correta') + '</small>' +
        '<strong>' + X.text(q.type === 'error' && q.correction ? q.correction : answer) + '</strong></div>';
    } else {
      correctLine = '<div class="feedback-answer"><small>Resposta modelo</small><strong>' + X.text(answer || q.model || '') + '</strong></div>';
    }
    const scoreLine = isOpen ? '<span class="qz-fb-score">' + Math.round(r.score * 100) + '% dos critérios</span>'
      : (r.partial ? '<span class="qz-fb-score">Acerto parcial</span>' : '');
    return '<div class="feedback ' + (ok ? 'is-ok' : 'is-no') + ' qz-feedback" role="status">' +
      '<div class="feedback-head"><span class="feedback-ico">' + icon(ok ? 'check' : 'x') + '</span>' +
      '<strong>' + (isOpen ? 'Autoavaliação registrada' : ok ? 'Resposta correta!' : 'Quase lá — veja o gabarito') + '</strong>' + scoreLine + '</div>' +
      correctLine +
      (q.explanation ? '<p class="feedback-text">' + X.text(q.explanation) + '</p>' : '') +
      '<div class="qz-fb-tags">' + X.chip(X.typeLabel(q.type), X.typeIcon(q.type), '') + X.chip(X.skillName(Q.lang, q.skill), 'target', '') + X.chip(q.level || '', 'award', '') + '</div>' +
    '</div>';
  }

  /* ---------------- Corpo da execução ---------------- */

  function renderMap() {
    return '<div class="qz-map"><div class="qz-map-head"><strong>' + icon('list') + ' Mapa de questões</strong><button type="button" class="btn-icon" data-qz="toggle-map" aria-label="Fechar mapa">' + icon('x') + '</button></div>' +
      '<div class="qz-map-grid">' + Q.questions.map(function (q, i) {
        let cls = 'qz-map-cell';
        if (i === Q.idx) cls += ' is-current';
        if (Bank.isAnswered(q, Q.answers[q.id])) cls += ' is-answered';
        if (Q.flags[q.id]) cls += ' is-flagged';
        return '<button type="button" class="' + cls + '" data-qz="map-jump" data-i="' + i + '" aria-label="Questão ' + (i + 1) + '">' + (i + 1) + (Q.flags[q.id] ? '<i class="qz-map-dot"></i>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="qz-map-legend"><span><i class="lg-current"></i> Atual</span><span><i class="lg-answered"></i> Respondida</span><span><i class="lg-flag"></i> Marcada</span></div>' +
      '<button type="button" class="btn btn-primary btn-block" data-qz="submit">' + icon('check') + ' Revisar e enviar</button>' +
    '</div>';
  }

  function renderRunBody() {
    const q = Q.questions[Q.idx];
    if (!q) return X.emptyState('alert', 'Questão indisponível', 'Tente abrir a atividade novamente.', '');
    return (Q.mapOpen ? renderMap() : '') +
      '<section class="q-card" data-qid="' + q.id + '">' +
        questionMeta(q) +
        (q.passage ? '<div class="q-passage"><span class="q-passage-label">' + icon('book') + ' Texto para interpretação</span><div>' + X.text(q.passage) + '</div></div>' : '') +
        X.audioBlock(q, Q.lang) +
        promptHtml(q) +
        inputHtml(q) +
      '</section>' +
      (Q.mode === 'study' ? feedbackHtml(q) : '<p class="qz-exam-hint">' + icon('info') + ' Modo prova: o gabarito e as explicações aparecem após o envio. Suas respostas ficam salvas neste dispositivo.</p>');
  }

  function renderRunBottom() {
    const q = Q.questions[Q.idx];
    const isLast = Q.idx === Q.questions.length - 1;
    const prev = Q.idx > 0 ? '<button type="button" class="btn btn-ghost" data-qz="prev">' + icon('arrow-left') + ' Anterior</button>' : '<span class="qz-bottom-hint">' + (Q.mode === 'exam' ? 'Modo prova' : 'Modo estudo') + '</span>';
    let center = '';
    let right = '';
    if (Q.mode === 'exam') {
      center = '<button type="button" class="btn btn-soft btn-sm" data-qz="toggle-map">' + icon('list') + ' Mapa</button>' +
        '<button type="button" class="btn btn-soft btn-sm qz-flag-btn' + (Q.flags[q.id] ? ' is-on' : '') + '" data-qz="flag">' + icon('flag') + ' Marcar</button>';
      right = isLast
        ? '<button type="button" class="btn btn-primary btn-lg" data-qz="submit">' + icon('check') + ' Enviar prova</button>'
        : '<button type="button" class="btn btn-primary" data-qz="next">Próxima ' + icon('arrow-right') + '</button>';
    } else {
      const checked = Q.results[q.id];
      right = !checked
        ? '<button type="button" class="btn btn-primary btn-lg" data-qz="check">' + icon('check') + ' Verificar</button>'
        : (isLast
          ? '<button type="button" class="btn btn-primary btn-lg" data-qz="finish-study">Concluir ' + icon('check-circle') + '</button>'
          : '<button type="button" class="btn btn-primary" data-qz="next">Próxima ' + icon('arrow-right') + '</button>');
    }
    return '<div class="qz-bottom-row">' + prev + '<div class="qz-bottom-center">' + center + '</div>' + right + '</div>';
  }

  /* ---------------- Autoavaliação das abertas (prova) ---------------- */

  function openQuestions() { return Q.questions.filter(function (q) { return Bank.isOpenType(q); }); }

  function ensureChecks() {
    openQuestions().forEach(function (q) {
      if (!Array.isArray(Q.checks[q.id])) Q.checks[q.id] = (q.rubric || []).map(function () { return false; });
    });
  }

  function renderAssess() {
    ensureChecks();
    const qs = openQuestions();
    return '<div class="qz-assess-head">' +
      '<span class="ax-chip ax-chip-lemon">' + icon('pen') + ' Correção das questões abertas</span>' +
      '<h1>Autoavaliação guiada</h1>' +
      '<p>Para cada produção escrita ou oral, compare sua resposta com o modelo e marque os critérios atendidos. A nota dessas questões vem da sua autoavaliação honesta; o app não finge corrigir estilo ou pronúncia automaticamente.</p></div>' +
      qs.map(function (q, i) {
        const checks = Q.checks[q.id] || [];
        const userText = (Q.answers[q.id] && typeof Q.answers[q.id] === 'object') ? (Q.answers[q.id].text || '') : (Q.answers[q.id] || '');
        return '<article class="qz-assess-card" data-qid="' + q.id + '">' +
          '<header><span class="qz-assess-num">' + (i + 1) + '</span><div><strong>' + X.text(q.prompt) + '</strong><span>' + X.typeLabel(q.type) + '</span></div></header>' +
          '<div class="qz-ri-answer"><small>Sua resposta</small><p>' + (userText ? X.text(userText) : '<em>(sem resposta registrada)</em>') + '</p></div>' +
          '<div class="qz-model-box"><small>Resposta modelo</small><p>' + X.text(q.model || '') + '</p>' + X.speakBtn(q.model || '', Q.lang, 'Ouvir modelo', 'ax-mini-audio') + '</div>' +
          '<div class="qz-rubric">' + (q.rubric || []).map(function (r, ri) {
            return '<label class="qz-rubric-item"><input type="checkbox" data-qz-input="rubric" data-qid="' + q.id + '" data-i="' + ri + '"' + (checks[ri] ? ' checked' : '') + '><span>' + X.text(r) + '</span></label>';
          }).join('') + '</div>' +
        '</article>';
      }).join('');
  }

  function assessBottom() {
    return '<button type="button" class="btn btn-ghost" data-qz="assess-back">' + icon('arrow-left') + ' Voltar</button>' +
      '<button type="button" class="btn btn-primary btn-lg" data-qz="assess-finish">' + icon('check-circle') + ' Concluir correção e ver resultado</button>';
  }

  /* ---------------- Resultado e gabarito ---------------- */

  function buildSummary(rows) {
    let scoreSum = 0, correct = 0, partial = 0;
    rows.forEach(function (r) {
      scoreSum += Number(r.grade.score) || 0;
      if (r.grade.correct) correct += 1;
      else if (r.grade.partial) partial += 1;
    });
    const total = rows.length || 1;
    const score = Math.round((scoreSum / total) * 100);
    const byTopic = X.aggregate(rows.map(function (r) { return { key: r.q.topic, score: r.grade.score, correct: r.grade.correct }; }), function (x) { return x.key; });
    const bySkill = X.aggregate(rows.map(function (r) { return { key: r.q.skill || r.q.area, score: r.grade.score, correct: r.grade.correct }; }), function (x) { return x.key; });
    return { total: rows.length, score: score, correct: correct, partial: partial, scoreSum: scoreSum, byTopic: byTopic, bySkill: bySkill, durationSec: Q.elapsedSec || 0 };
  }

  function reviewItemHtml(q, resp, grade, index) {
    const ok = grade && grade.correct;
    const partial = grade && grade.partial;
    const isOpen = Bank.isOpenType(q);
    const userText = Bank.responseText(q, resp);
    const correctText = isOpen ? (q.model || Bank.answerText(q)) : Bank.answerText(q);
    return '<article class="qz-review-item ' + (ok ? 'is-ok' : partial ? 'is-partial' : 'is-no') + '">' +
      '<header class="qz-ri-head"><span class="qz-ri-status">' + icon(ok ? 'check-circle' : partial ? 'alert' : 'x') + '</span>' +
        '<div class="qz-ri-title"><strong>Questão ' + (index + 1) + ' · ' + X.typeLabel(q.type) + '</strong><span>' + X.text(q.topic) + '</span></div>' +
        (grade ? '<span class="qz-ri-score">' + Math.round((Number(grade.score) || 0) * 100) + '%</span>' : '') +
      '</header>' +
      '<div class="qz-ri-prompt">' + X.text(q.prompt) + '</div>' +
      (q.passage ? '<div class="qz-ri-passage">' + X.text(q.passage) + '</div>' : '') +
      '<div class="qz-ri-answer"><small>Sua resposta</small><p>' + X.text(userText) + '</p></div>' +
      '<div class="qz-ri-correct"><small>' + (isOpen ? 'Resposta modelo' : 'Resposta correta') + '</small><p>' + X.text(correctText) + '</p></div>' +
      (q.explanation ? '<div class="qz-ri-expl">' + icon('info') + '<span>' + X.text(q.explanation) + '</span></div>' : '') +
    '</article>';
  }

  function resultActionsHtml() {
    const lang = Q.lang;
    const recs = Exp.recommendations(lang).slice(0, 3);
    const recHtml = recs.map(function (r) {
      const a = r.action || {};
      let attrs = '';
      if (a.kind === 'goto') attrs = 'data-ax="nav" data-href="' + esc(a.href) + '"';
      else if (a.kind === 'lesson') attrs = 'data-ax="lesson" data-id="' + esc(a.id) + '" data-lang="' + esc(a.lang || lang) + '"';
      else if (a.kind === 'practice-topic') attrs = 'data-ax="practice-topic" data-topic="' + esc(a.topic) + '" data-lang="' + esc(a.lang || lang) + '"';
      else if (a.kind === 'practice-skill') attrs = 'data-ax="practice-skill" data-skill="' + esc(a.skill) + '" data-lang="' + esc(a.lang || lang) + '"';
      else return '';
      return '<button type="button" class="qz-rec" ' + attrs + '><span class="qz-rec-ico">' + icon(r.icon || 'target') + '</span><span class="qz-rec-body"><strong>' + X.text(r.title) + '</strong><small>' + X.text(r.text) + '</small></span>' + icon('arrow-right') + '</button>';
    }).join('');
    let buttons = '';
    if (Q.kind === 'lesson' || Q.kind === 'note') {
      const next = Q.kind === 'lesson' ? Exp.nextLesson(lang) : null;
      buttons = '<button type="button" class="btn btn-ghost" data-qz="nav" data-href="#trilha">' + icon('map') + ' Ver trilha</button>' +
        '<button type="button" class="btn btn-soft" data-qz="nav" data-href="#revisao">' + icon('repeat') + ' Revisar erros</button>' +
        (next ? '<button type="button" class="btn btn-primary" data-qz="next-lesson">' + icon('arrow-right') + ' Próxima aula</button>'
          : '<button type="button" class="btn btn-primary" data-qz="nav" data-href="#inicio">Concluir</button>');
    } else {
      buttons = '<button type="button" class="btn btn-ghost" data-qz="nav" data-href="#provas">' + icon('clipboard') + ' Provas</button>' +
        '<button type="button" class="btn btn-soft" data-qz="nav" data-href="#revisao">' + icon('repeat') + ' Revisão</button>' +
        (Q.exam ? '<button type="button" class="btn btn-soft" data-qz="retry">' + icon('rotate') + ' Refazer</button>' : '') +
        '<button type="button" class="btn btn-primary" data-qz="toggle-review">' + icon('book') + (Q.showReview ? ' Ocultar gabarito' : 'Ver gabarito') + '</button>';
    }
    return '<div class="qz-result-actions">' + buttons + '</div>' +
      (recHtml ? '<section class="qz-recs"><h3>Recomendado para você (com base no seu histórico)</h3><div class="qz-rec-list">' + recHtml + '</div></section>' : '');
  }

  function renderResult() {
    const r = Q.result;
    if (!r) return '';
    const pass = Q.exam ? r.score >= (Q.exam.passScore || 70) : r.score >= 60;
    const ring = '<div class="qz-ring ' + (pass ? 'is-pass' : 'is-fail') + '" style="--p:' + r.score + '"><span>' + r.score + '<small>%</small></span></div>';
    const title = Q.kind === 'lesson' ? (r.score >= 80 ? 'Aula concluída com ótimo aproveitamento!' : 'Aula concluída!')
      : Q.kind === 'note' ? 'Prática da área concluída!'
      : pass ? 'Parabéns, você foi aprovado!' : 'Prova concluída — use o gabarito para evoluir';
    const skillBars = r.bySkill.slice(0, 6).map(function (s) {
      return '<div class="qz-break-row"><span>' + X.text(X.skillName(Q.lang, s.key)) + '</span>' + X.progressBar(s.pct) + '<strong>' + s.pct + '%</strong></div>';
    }).join('');
    const weakTopics = r.byTopic.filter(function (t) { return t.pct < 80; }).slice(0, 5).map(function (t) {
      return '<div class="qz-break-row"><span>' + X.text(t.key) + '</span>' + X.progressBar(t.pct, t.pct < 60 ? 'is-warn' : '') + '<strong>' + t.pct + '%</strong></div>';
    }).join('');
    const review = Q.showReview ? '<section class="qz-review-list"><h2>Gabarito e explicações</h2>' + Q.resultRows.map(function (row, i) {
      return reviewItemHtml(row.q, row.resp, row.grade, i);
    }).join('') + '</section>' : '';
    return '<div class="qz-result">' +
      '<div class="qz-result-hero ' + (pass ? 'is-pass' : 'is-fail') + '">' + ring +
        '<div class="qz-result-head"><span class="ax-chip ' + (pass ? 'ax-chip-teal' : 'ax-chip-coral') + '">' + icon(pass ? 'check-circle' : 'alert') + (Q.exam ? (pass ? 'Aprovado' : 'Abaixo da aprovação') : 'Prática finalizada') + '</span>' +
        '<h1>' + X.text(title) + '</h1>' +
        '<p>' + X.text(Q.title) + '</p></div>' +
      '</div>' +
      '<div class="qz-stat-row">' +
        '<div><strong>' + r.correct + '</strong><span>corretas</span></div>' +
        '<div><strong>' + r.partial + '</strong><span>parciais</span></div>' +
        '<div><strong>' + r.total + '</strong><span>questões</span></div>' +
        '<div><strong>' + X.fmtClock(r.durationSec) + '</strong><span>tempo</span></div>' +
      '</div>' +
      (Q.kind === 'lesson' ? '<p class="qz-lesson-saved">' + icon('check-circle') + ' Aula marcada como concluída no seu progresso deste idioma. Os erros e palavras novas foram para a Central de Revisão.</p>' : '') +
      (skillBars ? '<section class="qz-break"><h2>Desempenho por habilidade</h2>' + skillBars + '</section>' : '') +
      (weakTopics ? '<section class="qz-break"><h2>Pontos para reforçar</h2>' + weakTopics + '</section>' : '') +
      resultActionsHtml() +
      review +
    '</div>';
  }

  function resultBottom() {
    if (Q.showReview) return '<button type="button" class="btn btn-ghost" data-qz="toggle-review">' + icon('arrow-left') + ' Voltar ao resumo</button><span></span>';
    return '<button type="button" class="btn btn-ghost" data-qz="exit">Fechar</button>' +
      '<button type="button" class="btn btn-primary" data-qz="toggle-review">' + icon('book') + ' Ver gabarito</button>';
  }

  /* ---------------- Tentativa salva (histórico) ---------------- */

  function renderAttempt() {
    const a = Q.attempt;
    const rows = (a.items || []).map(function (it, i) {
      const q = Bank.getQuestion(a.lang, it.qid);
      if (!q) return '';
      const grade = { score: it.score, correct: it.correct, partial: !it.correct && it.score > 0 };
      return reviewItemHtml(q, it.response, grade, i);
    }).filter(Boolean).join('');
    return '<div class="qz-result"><span class="ax-chip ax-chip-sky">' + icon(X.kindIcon(a.kind)) + X.kindLabel(a.kind) + '</span>' +
      '<h1 class="qz-attempt-title">' + X.text(a.title) + '</h1>' +
      '<p class="qz-attempt-meta">' + X.dateTime(a.at) + ' · ' + (a.mode === 'study' ? 'Modo estudo' : 'Modo prova') + ' · ' + X.fmtClock(a.durationSec) + '</p>' +
      '<div class="qz-stat-row"><div><strong>' + a.score + '%</strong><span>aproveitamento</span></div><div><strong>' + (a.correct || 0) + '</strong><span>corretas</span></div><div><strong>' + a.total + '</strong><span>questões</span></div></div>' +
      '<section class="qz-review-list"><h2>Gabarito da tentativa</h2>' + rows + '</section></div>';
  }

  function attemptBottom() {
    return '<button type="button" class="btn btn-primary" data-qz="exit">Fechar</button><span></span>';
  }

  /* ---------------- Helpers de resposta ---------------- */

  function cur() { return Q.questions ? Q.questions[Q.idx] : null; }
  function activeQ() {
    if (!Q) return null;
    if (Q.kind === 'srs') {
      const it = Q.rvQueue[Q.rvIdx];
      return it && it.kind === 'question' ? (Exp.reviewQuestion(Q.lang, it) || Bank.getQuestion(Q.lang, it.qid)) : null;
    }
    return cur();
  }

  function gradeResponse(q, resp) {
    if ((q.type === 'order' || q.type === 'build') && Array.isArray(resp)) {
      return resp.map(function (k) { return q.tokens[k] != null ? q.tokens[k] : k; });
    }
    return resp;
  }

  function markTime(qid) {
    if (!Q.qEnterAt || !qid) return;
    Q.timeSpent[qid] = (Q.timeSpent[qid] || 0) + Math.max(1, Math.round((Date.now() - Q.qEnterAt) / 1000));
    Q.qEnterAt = Date.now();
  }

  function recordStudy(q, grade, source) {
    if (Q.recorded[q.id]) return;
    Q.recorded[q.id] = 1;
    Exp.recordAnswer(Q.lang, q, {
      correct: grade.correct, partial: grade.partial, score: grade.score,
      timeSec: Q.timeSpent[q.id] || 25
    }, { source: source || Q.source || 'practice', minutes: 0.2 });
  }

  /* ---------------- Ações de questão ---------------- */

  function chooseOption(i) {
    const q = activeQ();
    if (!q || Q.results[q.id]) return;
    if (isFillOptions(q)) Q.answers[q.id] = q.options[i];
    else Q.answers[q.id] = i;
    if (Q.kind === 'exam') saveDraft();
    render();
  }

  function chooseTf(v) {
    const q = activeQ();
    if (!q || Q.results[q.id]) return;
    Q.answers[q.id] = v;
    if (Q.kind === 'exam') saveDraft();
    render();
  }

  function orderAdd(key) {
    const q = activeQ();
    if (!q || Q.results[q.id]) return;
    const keys = orderKeys(q);
    if (keys.indexOf(Number(key)) < 0) keys.push(Number(key));
    render();
  }
  function orderRemove(pos) {
    const q = activeQ();
    if (!q || Q.results[q.id]) return;
    const keys = orderKeys(q);
    keys.splice(Number(pos), 1);
    render();
  }

  function revealOpen(qid) {
    const q = Bank.getQuestion(Q.lang, qid) || activeQ();
    if (!q) return;
    const val = typeof Q.answers[q.id] === 'string' ? Q.answers[q.id] : '';
    if (val.trim().length < 3 && !(Q.interim && Q.interim[q.id])) {
      F.toast('Escreva ou dite sua resposta antes de comparar com o modelo.');
      return;
    }
    if (!Array.isArray(Q.checks[q.id])) Q.checks[q.id] = (q.rubric || []).map(function () { return false; });
    Q.openStage[q.id] = 'rubric';
    render();
  }

  function confirmOpen(qid) {
    const q = Bank.getQuestion(Q.lang, qid) || activeQ();
    if (!q) return;
    const text = typeof Q.answers[q.id] === 'string' ? Q.answers[q.id] : ((Q.answers[q.id] && Q.answers[q.id].text) || '');
    const checks = Q.checks[q.id] || (q.rubric || []).map(function () { return false; });
    const resp = { text: text, checks: checks };
    const grade = Bank.grade(q, resp);
    Q.answers[q.id] = text;
    Q.results[q.id] = { score: grade.score, correct: grade.correct, partial: grade.partial };
    Q.openStage[q.id] = 'done';
    recordStudy(q, grade, Q.kind === 'srs' ? 'review' : (Q.source || 'practice'));
    render();
  }

  function checkCurrent() {
    const q = activeQ();
    if (!q) return;
    if (Bank.isOpenType(q)) { revealOpen(q.id); return; }
    const resp = Q.answers[q.id];
    if (!Bank.isAnswered(q, resp)) { F.toast('Responda a questão antes de verificar.'); return; }
    const grade = Bank.grade(q, gradeResponse(q, resp));
    Q.results[q.id] = { score: grade.score, correct: grade.correct, partial: grade.partial };
    recordStudy(q, grade, Q.kind === 'srs' ? 'review' : (Q.source || 'practice'));
    render();
  }

  function gotoQuestion(i) {
    if (!Q.questions) return;
    const q = Q.questions[Q.idx];
    if (q) markTime(q.id);
    Q.idx = Math.max(0, Math.min(Q.questions.length - 1, i));
    Q.mapOpen = false;
    Q.qEnterAt = Date.now();
    render();
  }

  function toggleFlag() {
    const q = cur();
    if (!q) return;
    Q.flags[q.id] = !Q.flags[q.id];
    saveDraft(true);
    render();
  }

  /* ---------------- Microfone ---------------- */

  function stopMic() {
    if (Q.rec) {
      try { Q.rec.onend = null; Q.rec.onresult = null; Q.rec.onerror = null; Q.rec.abort(); } catch (e) {}
      Q.rec = null;
    }
    Q.listening = null;
  }

  function toggleMic() {
    const q = activeQ();
    if (!q) return;
    if (Q.listening) { stopMic(); render(); return; }
    const rec = F.createRecognizer({
      lang: Q.lang,
      interimResults: true,
      onResult: function (ev) {
        let interim = '', finalText = '';
        for (let i = 0; i < ev.results.length; i++) {
          const txt = ev.results[i][0].transcript;
          if (ev.results[i].isFinal) finalText += txt + ' ';
          else interim += txt;
        }
        Q.interim = Q.interim || {};
        Q.interim[q.id] = interim;
        const el = document.getElementById('qzInterim');
        if (el) el.textContent = interim;
        if (finalText.trim()) {
          const prev = typeof Q.answers[q.id] === 'string' ? Q.answers[q.id] : '';
          Q.answers[q.id] = (prev ? prev.replace(/\s+$/, '') + ' ' : '') + finalText.trim();
          const ta = document.querySelector('.qz-open-text');
          if (ta) ta.value = Q.answers[q.id];
        }
      },
      onError: function (ev) {
        stopMic();
        F.toast(F.recognitionErrorMessage((ev && ev.error) || ''));
        render();
      },
      onEnd: function () { stopMic(); render(); }
    });
    if (!rec) { F.toast('Reconhecimento de voz indisponível. Use o campo de texto como fallback.'); return; }
    Q.rec = rec;
    Q.listening = q.id;
    Q.interim = Q.interim || {};
    try { rec.start(); } catch (e) { stopMic(); F.toast('Não consegui iniciar o microfone agora.'); }
    render();
  }

  /* ---------------- Início de prática da aula ---------------- */

  function beginLessonPractice() {
    if (!Q.questions.length) {
      Exp.markNoteStudied(Q.lang, Q.noteId);
      F.toast('Aula marcada como lida.');
      F.closeFocus();
      return;
    }
    Q.phase = 'run';
    Q.mode = 'study';
    Q.qEnterAt = Date.now();
    startTimer(0);
    render();
  }

  /* ---------------- Prova: início, envio, resultado ---------------- */

  function beginExam() {
    Q.mode = Q.introMode || 'exam';
    Q.phase = 'run';
    Q.qEnterAt = Date.now();
    if (Q.mode === 'exam') {
      Q.answers = Q.answers || {};
      saveDraft(true);
    }
    startTimer(0);
    render();
  }

  function requestSubmit() {
    if (!Q.questions) return;
    const unanswered = Q.questions.filter(function (q) { return !Bank.isAnswered(q, Q.answers[q.id]); }).length;
    const msg = unanswered
      ? 'Ainda há ' + unanswered + ' ' + (unanswered === 1 ? 'questão sem resposta' : 'questões sem resposta') + '. Você pode voltar e completar, ou enviar mesmo assim.'
      : 'Todas as questões estão respondidas. Confirme para enviar e ver o resultado.';
    F.confirm({
      title: 'Enviar prova?', message: msg,
      confirmLabel: 'Enviar agora', cancelLabel: 'Revisar'
    }).then(function (ok) {
      if (!ok) return;
      if (openQuestions().length) { ensureChecks(); Q.phase = 'assess'; render(); }
      else finishExam();
    });
  }

  function finishExam() {
    stopTimer();
    const rows = Q.questions.map(function (q) {
      let resp = Q.answers[q.id];
      if (Bank.isOpenType(q)) {
        const text = typeof resp === 'string' ? resp : ((resp && resp.text) || '');
        const checks = Q.checks[q.id] || (q.rubric || []).map(function () { return false; });
        resp = { text: text, checks: checks };
      }
      const grade = Bank.grade(q, gradeResponse(q, resp));
      return { q: q, resp: resp, grade: grade };
    });
    rows.forEach(function (r) {
      Exp.recordAnswer(Q.lang, r.q, {
        correct: r.grade.correct, partial: r.grade.partial, score: r.grade.score,
        timeSec: Q.timeSpent[r.q.id] || 20
      }, { source: 'exam', minutes: 0.2 });
    });
    const summary = buildSummary(rows);
    const attempt = {
      id: X.uid('att'), examId: Q.examId, title: Q.title, kind: Q.exam ? Q.exam.kind : 'practice',
      lang: Q.lang, at: new Date().toISOString(), mode: Q.mode,
      total: summary.total, correct: summary.correct, partial: summary.partial, score: summary.score,
      passScore: Q.exam ? (Q.exam.passScore || 70) : 60,
      pass: Q.exam ? summary.score >= (Q.exam.passScore || 70) : summary.score >= 60,
      durationSec: summary.durationSec, byTopic: summary.byTopic, bySkill: summary.bySkill,
      items: rows.map(function (r) {
        return {
          qid: r.q.id, type: r.q.type, topic: r.q.topic, skill: r.q.skill, area: r.q.area, level: r.q.level,
          correct: r.grade.correct, score: r.grade.score,
          response: r.resp && typeof r.resp === 'object' ? { text: String(r.resp.text || '').slice(0, 800), checks: r.resp.checks } : r.resp
        };
      })
    };
    Exp.recordExam(Q.lang, attempt);
    Exp.clearDraft(Q.lang);
    Q.attemptId = attempt.id;
    Q.result = summary;
    Q.resultRows = rows;
    Q.phase = 'result';
    Q.showReview = false;
    render();
  }

  function finishStudy() {
    const done = Q.questions.filter(function (q) { return Q.results[q.id]; });
    if (!done.length) { F.toast('Verifique pelo menos uma questão antes de concluir.'); return; }
    stopTimer();
    const rows = done.map(function (q) { return { q: q, resp: Q.answers[q.id], grade: Q.results[q.id] }; });
    const summary = buildSummary(rows);
    Q.result = summary;
    Q.resultRows = rows;
    Q.phase = 'result';
    Q.showReview = false;
    if (Q.kind === 'lesson' && !Q.completed) {
      Q.completed = true;
      Exp.completeLesson(Q.lang, Q.lesson, {
        score: summary.score, correct: summary.correct, total: summary.total,
        minutes: Math.max(1, Math.round(summary.durationSec / 60) || 4)
      });
    } else if (Q.kind === 'note') {
      Exp.markNoteStudied(Q.lang, Q.noteId);
      Exp.pushRecent(Q.lang, { type: 'note', title: Q.title, detail: 'Prática de área · ' + summary.score + '%', color: 'sky' });
    }
    render();
  }

  function retryExam() {
    if (!Q.exam) { F.closeFocus(); return; }
    const id = Q.examId;
    F.closeFocus();
    setTimeout(function () { X.startExam(Q.lang, id, { fresh: true }); }, 60);
  }

  function nextLesson() {
    const n = Exp.nextLesson(Q.lang);
    F.closeFocus();
    if (n && n.lesson) setTimeout(function () { X.startCurriculumLesson(Q.lang, n.lesson.id); }, 60);
    else location.hash = '#trilha';
  }

  /* ---------------- Revisão SRS ---------------- */

  X.startReview = function (lang, mode) {
    const l = lang || X.lang();
    let items = mode === 'all' ? Exp.allReviewItems(l) : Exp.dueItems(l);
    if (mode === 'all') items = items.slice(0, 30);
    if (!items.length) {
      F.toast(mode === 'all' ? 'Não há itens de revisão neste idioma ainda.' : 'Nenhum item vencido agora. Pratique uma aula ou prova para alimentar a revisão.');
      return false;
    }
    openSession({
      kind: 'srs', lang: l,
      rvQueue: items.slice(), rvIdx: 0, rvTotal: items.length, rvDone: 0,
      rvRequeued: {}, rvResults: { again: 0, hard: 0, good: 0, easy: 0 },
      rvRevealed: false, rvFinished: false,
      phase: 'run', title: 'Central de Revisão', eyebrow: 'Repetição espaçada · ' + X.cfg(l).name
    });
    startTimer(0);
    return true;
  };

  function rvItem() { return Q.rvQueue[Q.rvIdx]; }

  function gradeButtonsHtml(item) {
    const grades = [
      ['again', 'De novo', 'rotate', 'grade-again'],
      ['hard', 'Difícil', 'repeat', 'grade-hard'],
      ['good', 'Bom', 'check', 'grade-good'],
      ['easy', 'Fácil', 'zap', 'grade-easy']
    ];
    return '<div class="grade-grid qz-grade-grid">' + grades.map(function (g) {
      const days = Exp.intervalFor(Q.lang, item.box || 0, g[0]);
      return '<button type="button" class="grade-btn ' + g[3] + '" data-qz="rv-grade" data-g="' + g[0] + '">' + icon(g[2]) +
        '<strong>' + g[1] + '</strong><small>' + (days === 0 ? 'hoje' : days === 1 ? '1 dia' : days + ' dias') + '</small></button>';
    }).join('') + '</div>';
  }

  function renderReviewBody() {
    if (Q.rvFinished) {
      const r = Q.rvResults;
      const total = r.again + r.hard + r.good + r.easy;
      return '<div class="qz-result"><div class="qz-result-hero is-pass"><span class="qz-result-big-ico">' + icon('check-circle') + '</span>' +
        '<div><span class="ax-chip ax-chip-teal">Revisão concluída</span><h1>Boa sessão de memória!</h1><p>Itens avaliados: ' + total + '. Os que você marcou como “De novo” voltam para hoje.</p></div></div>' +
        '<div class="qz-stat-row"><div><strong>' + r.again + '</strong><span>de novo</span></div><div><strong>' + r.hard + '</strong><span>difícil</span></div><div><strong>' + r.good + '</strong><span>bom</span></div><div><strong>' + r.easy + '</strong><span>fácil</span></div></div>' +
        '<div class="qz-result-actions"><button type="button" class="btn btn-ghost" data-qz="nav" data-href="#revisao">Voltar à Central</button>' +
        '<button type="button" class="btn btn-primary" data-qz="rv-more">' + icon('repeat') + ' Revisar mais</button></div></div>';
    }
    const item = rvItem();
    if (!item) return '';
    const progress = Math.round((Q.rvIdx / Q.rvQueue.length) * 100);
    let card = '';
    if (item.kind === 'word' || item.legacy) {
      const term = item.term || item.en || '';
      const meaning = item.meaning || item.pt || '';
      card = '<article class="flashcard qz-flash' + (Q.rvRevealed ? ' is-revealed' : '') + '">' +
        '<div class="flash-top"><span class="chip lilac">' + icon('book') + ' Palavra</span><span class="flash-box">Caixa ' + (item.box || 0) + '</span></div>' +
        '<div class="flash-prompt"><span class="flash-kicker">Tente lembrar em ' + X.cfg(Q.lang).nameLower + '</span><p class="flash-pt">' + X.text(meaning) + '</p>' +
        (!Q.rvRevealed ? '<p class="flash-hint">' + icon('mic') + ' Diga a palavra em voz alta antes de revelar.</p>' : '') + '</div>' +
        (Q.rvRevealed ? '<div class="flash-reveal"><span class="flash-kicker ok">' + icon('check') + ' Resposta</span><p class="flash-en">' + X.text(term) + (item.pinyin ? ' <small>' + X.text(item.pinyin) + '</small>' : '') + '</p>' +
          (item.example ? '<p class="flash-example">“' + X.text(item.example) + '”</p>' : '') + X.speakBtn(term, Q.lang, 'Ouvir palavra', 'ax-mini-audio') + '</div>'
          : '<button type="button" class="btn btn-ink btn-lg flash-reveal-btn" data-qz="rv-reveal">' + icon('eye') + ' Mostrar resposta</button>') +
      '</article>' + (Q.rvRevealed ? gradeButtonsHtml(item) : '');
    } else if (item.kind === 'rule') {
      const note = Bank.NOTES[Q.lang][item.topic];
      card = '<article class="flashcard qz-flash' + (Q.rvRevealed ? ' is-revealed' : '') + '">' +
        '<div class="flash-top"><span class="chip">' + icon('lightbulb') + ' Regra / resumo</span><span class="flash-box">Caixa ' + (item.box || 0) + '</span></div>' +
        '<div class="flash-prompt"><span class="flash-kicker">Explique em voz alta</span><p class="flash-pt">' + X.text(item.topic) + '</p>' +
        (!Q.rvRevealed ? '<p class="flash-hint">Tente explicar a ideia principal antes de abrir o resumo.</p>' : '') + '</div>' +
        (Q.rvRevealed && note ? '<div class="flash-reveal"><div class="qz-prose">' + X.text(note.objective || '') + '</div>' +
          (note.explanation ? '<p class="qz-rule-expl">' + X.text(String(note.explanation).slice(0, 700)) + (note.explanation.length > 700 ? '…' : '') + '</p>' : '') +
          '<button type="button" class="btn btn-soft btn-sm" data-qz="rv-open-note">' + icon('book') + ' Abrir aula completa</button></div>'
          : !Q.rvRevealed ? '<button type="button" class="btn btn-ink btn-lg flash-reveal-btn" data-qz="rv-reveal">' + icon('eye') + ' Mostrar resumo</button>' : '') +
      '</article>' + (Q.rvRevealed ? gradeButtonsHtml(item) : '');
    } else {
      const q = Exp.reviewQuestion(Q.lang, item);
      if (!q) {
        card = X.emptyState('alert', 'Questão não encontrada', 'Este item de revisão referencia uma questão que não existe mais.', '<button type="button" class="btn btn-primary" data-qz="rv-skip">Pular item</button>');
      } else {
        const checked = !!Q.results[q.id];
        card = '<article class="q-card qz-rv-question">' + questionMeta(q) +
          (q.passage ? '<div class="q-passage">' + X.text(q.passage) + '</div>' : '') +
          X.audioBlock(q, Q.lang) + promptHtml(q) + inputHtml(q) +
          (checked ? feedbackHtml(q) : '') +
          (!checked ? '<div class="qz-rv-check"><button type="button" class="btn btn-primary" data-qz="check">' + icon('check') + ' Verificar resposta</button></div>' : gradeButtonsHtml(item)) +
        '</article>';
      }
    }
    return '<div class="qz-rv-head"><span class="ax-chip ax-chip-lilac">' + icon('repeat') + ' Item ' + (Q.rvIdx + 1) + ' de ' + Q.rvQueue.length + '</span>' + X.progressBar(progress) + '</div>' + card;
  }

  function renderReviewBottom() {
    if (Q.rvFinished) return '<span></span><button type="button" class="btn btn-primary" data-qz="nav" data-href="#revisao">Concluir</button>';
    return '<button type="button" class="btn btn-ghost" data-qz="exit">Sair</button><span class="qz-bottom-hint">A autoavaliação alimenta o espaçamento</span>';
  }

  function gradeCurrentReview(g) {
    const item = rvItem();
    if (!item) return;
    Exp.gradeReview(Q.lang, item, g);
    Q.rvResults[g] = (Q.rvResults[g] || 0) + 1;
    Q.rvDone += 1;
    if (g === 'again') {
      const key = item.uid || item.id;
      if (!Q.rvRequeued[key]) { Q.rvRequeued[key] = 1; Q.rvQueue.push(item); Q.rvTotal += 1; }
    }
    Q.rvIdx += 1;
    Q.rvRevealed = false;
    if (Q.rvIdx >= Q.rvQueue.length) { Q.rvFinished = true; stopTimer(); }
    render();
  }

  /* ---------------- Eventos delegados ---------------- */

  const root = document.getElementById('focus');

  root.addEventListener('click', function (e) {
    if (!Q) return;
    const el = e.target.closest ? e.target.closest('[data-qz]') : null;
    if (!el || !root.contains(el)) return;
    const act = el.getAttribute('data-qz');
    if (!act) return;
    e.preventDefault();
    switch (act) {
      case 'exit': requestExit(); break;
      case 'intro-mode': Q.introMode = el.getAttribute('data-mode'); Q.mode = Q.introMode; render(); break;
      case 'begin': beginExam(); break;
      case 'resume-draft': X.startExam(Q.lang, Q.examId, { resume: true }); break;
      case 'discard-draft': Exp.clearDraft(Q.lang); Q.draftCandidate = null; F.toast('Rascunho descartado.'); render(); break;
      case 'start-practice': beginLessonPractice(); break;
      case 'mark-read': Exp.markNoteStudied(Q.lang, Q.noteId); F.toast('Aula marcada como lida.'); F.closeFocus(); break;
      case 'opt': chooseOption(Number(el.getAttribute('data-i'))); break;
      case 'err-token': chooseOption(Number(el.getAttribute('data-i'))); break;
      case 'tf': chooseTf(el.getAttribute('data-v') === '1'); break;
      case 'order-add': orderAdd(el.getAttribute('data-key')); break;
      case 'order-remove': orderRemove(el.getAttribute('data-pos')); break;
      case 'toggle-model': Q.modelOpen = Q.modelOpen || {}; { const q = activeQ(); if (q) Q.modelOpen[q.id] = !Q.modelOpen[q.id]; } render(); break;
      case 'mic': toggleMic(); break;
      case 'open-reveal': revealOpen(el.getAttribute('data-qid')); break;
      case 'open-confirm': confirmOpen(el.getAttribute('data-qid')); break;
      case 'check': checkCurrent(); break;
      case 'next': gotoQuestion(Q.idx + 1); break;
      case 'prev': gotoQuestion(Q.idx - 1); break;
      case 'toggle-map': Q.mapOpen = !Q.mapOpen; render(); break;
      case 'map-jump': gotoQuestion(Number(el.getAttribute('data-i'))); break;
      case 'flag': toggleFlag(); break;
      case 'submit': requestSubmit(); break;
      case 'assess-back': Q.phase = 'run'; render(); break;
      case 'assess-finish': finishExam(); break;
      case 'finish-study': finishStudy(); break;
      case 'toggle-review': Q.showReview = !Q.showReview; render(); break;
      case 'retry': retryExam(); break;
      case 'next-lesson': nextLesson(); break;
      case 'rv-reveal': Q.rvRevealed = true; render(); break;
      case 'rv-grade': gradeCurrentReview(el.getAttribute('data-g')); break;
      case 'rv-skip': Q.rvIdx += 1; if (Q.rvIdx >= Q.rvQueue.length) { Q.rvFinished = true; stopTimer(); } render(); break;
      case 'rv-more': Q.rvFinished = false; X.startReview(Q.lang, 'due'); break;
      case 'rv-open-note': {
        const item = rvItem();
        if (item && item.topic) { const id = item.topic; F.closeFocus(); setTimeout(function () { X.startNoteLesson(Q.lang, id, {}); }, 60); }
        break;
      }
      case 'nav': {
        const href = el.getAttribute('data-href');
        F.closeFocus();
        if (href) setTimeout(function () { location.hash = href; }, 40);
        break;
      }
      default: break;
    }
  });

  root.addEventListener('input', function (e) {
    if (!Q) return;
    const t = e.target;
    if (!t || !t.getAttribute) return;
    const kind = t.getAttribute('data-qz-input');
    if (kind === 'text') {
      const qid = t.getAttribute('data-qid');
      if (qid) Q.answers[qid] = t.value;
      if (Q.kind === 'exam') saveDraft(false);
    }
  });

  root.addEventListener('change', function (e) {
    if (!Q) return;
    const t = e.target;
    if (!t || !t.getAttribute) return;
    const kind = t.getAttribute('data-qz-input');
    if (kind === 'match') {
      const card = t.closest('[data-qid]');
      const qid = card && card.getAttribute('data-qid');
      const i = Number(t.getAttribute('data-i'));
      if (qid) {
        if (!Array.isArray(Q.answers[qid])) Q.answers[qid] = [];
        Q.answers[qid][i] = t.value;
        if (Q.kind === 'exam') saveDraft(false);
      }
    } else if (kind === 'rubric') {
      const qid = t.getAttribute('data-qid');
      const i = Number(t.getAttribute('data-i'));
      if (qid) {
        if (!Array.isArray(Q.checks[qid])) Q.checks[qid] = [];
        Q.checks[qid][i] = t.checked;
      }
    }
  });

  /* Abre tentativa salva no histórico. */
  X.openAttempt = function (lang, attemptId) {
    const a = Exp.getAttempt(lang || X.lang(), attemptId);
    if (!a) { F.toast('Tentativa não encontrada.'); return; }
    stopTimer();
    Q = { active: true, idx: 0, answers: {}, flags: {}, checks: {}, results: {}, recorded: {}, openStage: {}, modelOpen: {},
      kind: 'attempt', lang: a.lang, attempt: a, phase: 'attempt', title: a.title, eyebrow: 'Histórico de prova', elapsedSec: a.durationSec || 0 };
    F.stopSpeaking();
    F.openFocus('<div class="qz-root" id="qzRoot"></div>');
    F.setFocusEscape(requestExit);
    render();
  };
})();
