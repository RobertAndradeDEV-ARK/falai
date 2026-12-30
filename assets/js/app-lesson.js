/* Falaí — Lesson player (focus mode): listen, choice, build, speak */
(function () {
  'use strict';

  const F = window.Falai;
  const S = F.S;
  const icon = F.icon;
  const esc = F.esc;

  const TYPE_META = {
    listen: { label: 'Ouvir & entender', icon: 'headphones', tone: 'lilac' },
    choice: { label: 'Escolha natural', icon: 'message', tone: 'lemon' },
    build: { label: 'Monte a frase', icon: 'edit', tone: 'teal' },
    speak: { label: 'Sua vez de falar', icon: 'mic', tone: 'coral' }
  };

  let L = null;
  let activeStopper = null;
  let focusEscapeHandler = null;

  /* ---------- Focus shell helpers (shared with challenge & conversation) ---------- */

  F.setFocusEscape = function (fn) { focusEscapeHandler = fn; };

  F.openFocus = function (html) {
    const el = F.$('#focus');
    if (!el) return;
    el.className = 'focus';
    el.innerHTML = html;
    el.hidden = false;
    document.body.classList.add('is-focus-open');
    window.scrollTo(0, 0);
  };

  F.closeFocus = function () {
    if (activeStopper) {
      try { activeStopper(); } catch (err) { /* noop */ }
      activeStopper = null;
    }
    F.stopSpeaking();
    const el = F.$('#focus');
    focusEscapeHandler = null;
    if (el) {
      const wasOpen = !el.hidden;
      el.hidden = true;
      el.innerHTML = '';
      el.className = 'focus';
      document.body.classList.remove('is-focus-open');
      if (wasOpen && typeof F.onFocusClosed === 'function') F.onFocusClosed();
    }
  };

  F.isFocusOpen = function () {
    const el = F.$('#focus');
    return !!el && !el.hidden;
  };

  F.setFocusStopper = function (fn) { activeStopper = fn; };

  function speakBtn(text, label, extraClass) {
    return '<button type="button" class="btn btn-soft btn-sm' + (extraClass ? ' ' + extraClass : '') + '" data-speak="' + esc(text) + '">' + icon('volume') + ' ' + (label || 'Ouvir') + '</button>';
  }

  /* ---------- Lesson lifecycle ---------- */

  F.startLesson = function (nodeId) {
    const info = S.getNodeInfo(nodeId);
    if (!info || info.node.type !== 'lesson') return;
    if (S.nodeStatus(nodeId) === 'locked') {
      F.toast('Conclua a etapa anterior para desbloquear esta missão.');
      return;
    }
    F.stopSpeaking();
    L = {
      kind: 'lesson',
      nodeId: nodeId,
      info: info,
      node: info.node,
      unit: info.unit,
      index: 0,
      total: info.node.exercises.length,
      selected: null,
      checked: false,
      placed: [],
      speak: null,
      speakError: '',
      listening: false,
      rec: null,
      results: [],
      startAt: Date.now(),
      done: null
    };
    F.setFocusStopper(function () { stopRecognition(); });
    F.setFocusEscape(function () {
      if (!L) { F.closeFocus(); return; }
      if (L.done) F.closeFocus();
      else tryExitLesson();
    });
    enterExercise();
  };

  function stopRecognition() {
    if (L && L.rec) {
      try { L.rec.onend = null; L.rec.onresult = null; L.rec.onerror = null; L.rec.abort(); } catch (err) { /* noop */ }
      L.rec = null;
    }
    if (L) L.listening = false;
  }

  function enterExercise() {
    L.selected = null;
    L.checked = false;
    L.placed = [];
    L.speak = null;
    L.speakError = '';
    L.listening = false;
    renderLesson();
    const ex = L.node.exercises[L.index];
    const st = S.load();
    if (ex.type === 'listen' && st && st.settings.autoplay) {
      const current = L;
      setTimeout(function () { if (L === current && !L.checked) F.speak(ex.audio); }, 380);
    }
  }

  /* ---------- Render ---------- */

  function lessonHeader() {
    const total = L.total;
    let segs = '';
    for (let i = 0; i < total; i++) {
      const cls = i < L.index ? 'is-done' : i === L.index ? 'is-current' : '';
      segs += '<span class="seg ' + cls + '"></span>';
    }
    return (
      '<header class="player-top">' +
        '<button type="button" class="player-exit" data-action="exit" aria-label="Sair da missão">' + icon('x') + '</button>' +
        '<div class="player-progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + (L.index + 1) + '" aria-label="Progresso da missão">' + segs + '</div>' +
        '<span class="player-count">' + (L.index + 1) + ' de ' + total + '</span>' +
      '</header>'
    );
  }

  function renderLesson() {
    const ex = L.node.exercises[L.index];
    const meta = TYPE_META[ex.type];
    let inner = '';
    if (ex.type === 'listen') inner = bodyListen(ex);
    else if (ex.type === 'choice') inner = bodyChoice(ex);
    else if (ex.type === 'build') inner = bodyBuild(ex);
    else inner = bodySpeak(ex);

    const html =
      lessonHeader() +
      '<div class="player-scroll">' +
        '<div class="player-body">' +
          '<div class="ex-unit">' + L.unit.emoji + ' ' + esc(L.unit.title) + ' <span>·</span> ' + esc(L.node.title) + '</div>' +
          '<div class="ex-card">' +
            '<div class="ex-head">' +
              '<span class="ex-type tone-' + meta.tone + '">' + icon(meta.icon) + ' ' + meta.label + '</span>' +
              '<span class="ex-step">Etapa ' + (L.index + 1) + '</span>' +
            '</div>' +
            '<h2 class="ex-instruction">' + esc(ex.instruction) + '</h2>' +
            inner +
            (L.checked ? feedbackBlock(ex) : '') +
            '<div class="ex-actions">' + actionButton(ex) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    F.openFocus(html);
    bindLesson(ex);
  }

  function optionsList(ex) {
    const letters = ['A', 'B', 'C', 'D'];
    return '<div class="options">' + ex.options.map(function (opt, i) {
      let cls = 'option-btn';
      if (L.checked) {
        if (i === ex.answer) cls += ' is-correct';
        else if (i === L.selected) cls += ' is-wrong';
        else cls += ' is-dim';
      } else if (i === L.selected) {
        cls += ' is-selected';
      }
      return (
        '<button type="button" class="' + cls + '" data-option="' + i + '"' + (L.checked ? ' disabled' : '') + ' aria-pressed="' + (i === L.selected) + '">' +
          '<span class="option-letter">' + letters[i] + '</span>' +
          '<span class="option-text">' + esc(opt) + '</span>' +
          '<span class="option-mark" aria-hidden="true">' + (L.checked && i === ex.answer ? icon('check') : L.checked && i === L.selected ? icon('x') : '') + '</span>' +
        '</button>'
      );
    }).join('') + '</div>';
  }

  function bodyListen(ex) {
    return (
      '<div class="audio-hero' + (L.checked ? ' is-off' : '') + '">' +
        '<button type="button" class="audio-big" data-play-audio ' + (L.checked ? 'disabled' : '') + ' aria-label="Ouvir frase em inglês">' + icon('volume') + '</button>' +
        '<div class="audio-hero-text">' +
          '<strong>Ouça com atenção</strong>' +
          '<span>Pode ouvir quantas vezes quiser antes de responder.</span>' +
        '</div>' +
        '<button type="button" class="btn btn-soft btn-sm" data-play-slow ' + (L.checked ? 'disabled' : '') + '>' + icon('headphones') + ' Devagar</button>' +
      '</div>' +
      optionsList(ex)
    );
  }

  function bodyChoice(ex) {
    return (
      '<div class="prompt-bubble">' +
        '<span class="prompt-tag">' + icon('message') + ' Contexto</span>' +
        '<p>' + esc(ex.prompt).replace(/\n/g, '<br>') + '</p>' +
      '</div>' +
      optionsList(ex)
    );
  }

  function bodyBuild(ex) {
    const placedTokens = L.placed.map(function (bankIdx) {
      return (
        '<button type="button" class="tok tok-placed" data-unplace="' + bankIdx + '"' + (L.checked ? ' disabled' : '') + '>' + esc(ex.bank[bankIdx]) + '</button>'
      );
    }).join('');
    const bankTokens = ex.bank.map(function (tok, i) {
      if (L.placed.indexOf(i) >= 0) return '';
      return '<button type="button" class="tok" data-place="' + i + '"' + (L.checked ? ' disabled' : '') + '>' + esc(tok) + '</button>';
    }).join('');

    let answerCls = 'build-answer';
    if (L.checked) answerCls += L.results[L.index] && L.results[L.index].correct ? ' is-correct' : ' is-wrong';
    else if (L.placed.length) answerCls += ' has-tokens';

    return (
      '<div class="build-prompt">' +
        '<span class="build-prompt-tag">' + icon('globe') + ' Em português</span>' +
        '<p>' + esc(ex.pt) + '</p>' +
      '</div>' +
      '<div class="' + answerCls + '" data-build-answer>' +
        (placedTokens || '<span class="build-placeholder">Toque nas palavras abaixo, na ordem certa.</span>') +
      '</div>' +
      '<div class="build-bank">' + bankTokens + '</div>' +
      (L.placed.length && !L.checked ? '<p class="build-hint">Toque numa palavra montada para tirá-la.</p>' : '')
    );
  }

  function bodySpeak(ex) {
    const speechOn = F.recognitionSupported();
    const s = L.speak;
    let controls = '';

    if (L.listening) {
      controls =
        '<button type="button" class="mic-big is-listening" data-mic aria-label="Parar de ouvir">' + icon('mic') + '</button>' +
        '<p class="mic-status">Ouvindo… fale a frase em voz alta.</p>' +
        '<button type="button" class="btn btn-soft btn-sm" data-mic>' + icon('pause') + ' Parar de ouvir</button>';
    } else if (s) {
      const ok = s.ok;
      controls =
        '<div class="speak-result ' + (ok ? 'is-ok' : 'is-almost') + '">' +
          '<span class="speak-result-ico">' + icon(ok ? 'check' : 'repeat') + '</span>' +
          '<div>' +
            '<strong>' + (s.self ? 'Repetição em voz alta confirmada' : (ok ? 'Mandou bem!' : 'Quase lá!') + ' · ' + s.percent + '% de semelhança') + '</strong>' +
            '<p>' + (s.self ? 'O importante é o som ter saído. Você pode seguir em frente.' : 'O navegador entendeu: <em>“' + esc(s.transcript) + '”</em>') + '</p>' +
          '</div>' +
        '</div>' +
        (s.self ? '' :
          '<div class="speak-try">' +
            '<button type="button" class="btn btn-soft btn-sm" data-mic>' + icon('repeat') + ' Tentar de novo</button>' +
            (!ok ? '<button type="button" class="btn btn-soft btn-sm" data-action="self-done">' + icon('check') + ' Já repeti em voz alta</button>' : '') +
          '</div>');
    } else if (speechOn) {
      controls =
        '<button type="button" class="btn btn-primary btn-lg btn-block mic-cta" data-mic>' + icon('mic') + ' Falar agora</button>' +
        (L.speakError ? '<p class="mic-error">' + icon('alert') + ' ' + esc(L.speakError) + '</p>' : '') +
        '<p class="mic-status">Toque para falar e repita a frase em voz alta. Ou, se preferir, ouça o modelo e confirme abaixo.</p>' +
        '<button type="button" class="btn btn-soft btn-sm" data-action="self-done">' + icon('check') + ' Já repeti em voz alta</button>';
    } else {
      controls =
        '<p class="mic-status">Seu navegador não tem reconhecimento de voz. Ouça o modelo, repita em voz alta e confirme abaixo.</p>' +
        '<button type="button" class="btn btn-primary btn-lg btn-block" data-action="self-done">' + icon('check') + ' Já repeti em voz alta</button>';
    }

    return (
      '<div class="speak-card">' +
        '<div class="speak-target">' +
          '<span class="speak-target-tag">' + icon('volume') + ' Ouça o modelo e repita</span>' +
          '<p class="speak-en">' + esc(ex.target) + '</p>' +
          '<p class="speak-pt">' + esc(ex.pt) + '</p>' +
          '<div class="speak-audio-row">' +
            '<button type="button" class="btn btn-ink btn-sm" data-speak="' + esc(ex.target) + '">' + icon('volume') + ' Ouvir modelo</button>' +
            '<button type="button" class="btn btn-soft btn-sm" data-speak-slow="' + esc(ex.target) + '">' + icon('headphones') + ' Devagar</button>' +
          '</div>' +
        '</div>' +
        '<div class="speak-mic-zone">' + controls + '</div>' +
        '<div class="tip-box">' + icon('lightbulb') + '<p><strong>Dica de pronúncia:</strong> ' + esc(ex.tip) + '</p></div>' +
      '</div>'
    );
  }

  function actionButton(ex) {
    if (L.checked) {
      const last = L.index >= L.total - 1;
      return '<button type="button" class="btn btn-primary btn-lg" data-action="next">' + (last ? 'Ver resultado' : 'Continuar') + ' ' + icon('arrow-right', 'arrow') + '</button>';
    }
    if (ex.type === 'speak') {
      if (L.speak && L.speak.ok) {
        return '<button type="button" class="btn btn-primary btn-lg" data-action="speak-next">' + icon('arrow-right', 'arrow') + ' Continuar</button>';
      }
      return '<span class="ex-hint">' + (L.speak && L.speak.self ? 'Pronto! Toque em “Continuar” para seguir.' : 'Faça sua tentativa em voz alta para continuar.') + '</span>';
    }
    let disabled = true;
    if (ex.type === 'build') disabled = L.placed.length === 0;
    else disabled = L.selected === null;
    return '<button type="button" class="btn btn-primary btn-lg" data-action="check"' + (disabled ? ' disabled' : '') + '>' + icon('check') + ' Verificar</button>';
  }

  function feedbackBlock(ex) {
    const res = L.results[L.index] || { correct: L.selected === ex.answer };
    const ok = res.correct;
    let correctHtml = '';
    if (ex.type === 'build') {
      correctHtml = '<div class="feedback-answer"><small>Frase correta</small><strong>' + esc(ex.full) + '</strong>' + speakBtn(ex.full, 'Ouvir') + '</div>';
    } else if (ex.type === 'listen') {
      correctHtml = '<div class="feedback-answer"><small>Você ouviu</small><strong>' + esc(ex.audio) + '</strong>' + speakBtn(ex.audio, 'Ouvir de novo') + '</div>';
    } else if (ex.type === 'choice' && !ok) {
      correctHtml = '<div class="feedback-answer"><small>Resposta mais natural</small><strong>' + esc(ex.options[ex.answer]) + '</strong></div>';
    }
    return (
      '<div class="feedback ' + (ok ? 'is-ok' : 'is-no') + '" role="status">' +
        '<div class="feedback-head">' +
          '<span class="feedback-ico">' + icon(ok ? 'check' : 'repeat') + '</span>' +
          '<strong>' + (ok ? 'Isso! Mandou bem.' : 'Quase! Olha o ajuste:') + '</strong>' +
        '</div>' +
        (correctHtml || '') +
        '<p class="feedback-text">' + esc(ex.explanation) + '</p>' +
      '</div>'
    );
  }

  /* ---------- Interaction ---------- */

  function bindLesson(ex) {
    const root = F.$('#focus');
    const exit = F.$('[data-action="exit"]', root);
    if (exit) exit.addEventListener('click', tryExitLesson);

    const play = F.$('[data-play-audio]', root);
    if (play) play.addEventListener('click', function () { F.speak(ex.audio); });
    const slow = F.$('[data-play-slow]', root);
    if (slow) slow.addEventListener('click', function () { F.speak(ex.audio, { rate: 0.62 }); });

    F.$$('[data-option]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (L.checked) return;
        L.selected = Number(btn.getAttribute('data-option'));
        renderLesson();
      });
    });

    F.$$('[data-place]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (L.checked) return;
        L.placed.push(Number(btn.getAttribute('data-place')));
        renderLesson();
      });
    });
    F.$$('[data-unplace]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (L.checked) return;
        const idx = Number(btn.getAttribute('data-unplace'));
        L.placed = L.placed.filter(function (x) { return x !== idx; });
        renderLesson();
      });
    });

    F.$$('[data-action="check"]', root).forEach(function (btn) { btn.addEventListener('click', checkCurrent); });
    F.$$('[data-action="next"]', root).forEach(function (btn) { btn.addEventListener('click', nextExercise); });
    F.$$('[data-action="speak-next"]', root).forEach(function (btn) { btn.addEventListener('click', nextExercise); });

    F.$$('[data-speak-slow]', root).forEach(function (btn) {
      btn.addEventListener('click', function () { F.speak(btn.getAttribute('data-speak-slow'), { rate: 0.62 }); });
    });
    F.$$('[data-speak]', root).forEach(function (btn) {
      btn.addEventListener('click', function () { F.speak(btn.getAttribute('data-speak')); });
    });

    F.$$('[data-action="self-done"]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!L || L.checked) return;
        stopRecognition();
        L.speak = { ok: true, percent: 0, transcript: 'Repetição em voz alta confirmada por você', self: true };
        L.results[L.index] = { type: 'speak', correct: true, self: true };
        renderLesson();
      });
    });

    F.$$('[data-mic]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!L) return;
        if (L.listening) {
          stopRecognition();
          renderLesson();
          return;
        }
        startSpeakRecognition(ex);
      });
    });
  }

  function startSpeakRecognition(ex) {
    if (!L || L.checked || L.listening) return;
    if (!F.recognitionSupported()) {
      L.speakError = 'Reconhecimento de voz indisponível neste navegador. Repita em voz alta e confirme abaixo.';
      renderLesson();
      return;
    }
    stopRecognition();
    F.stopSpeaking();
    const current = L;
    L.speakError = '';
    L.speak = null;
    L.listening = true;
    renderLesson();

    const rec = F.createRecognizer({
      onResult: function (event) {
        if (L !== current) return;
        const results = event.results[0];
        let best = { transcript: '', score: -1 };
        for (let i = 0; i < results.length; i++) {
          const sim = F.similarity(results[i].transcript, ex.target);
          if (sim > best.score) best = { transcript: results[i].transcript.trim(), score: sim };
        }
        const percent = Math.max(30, Math.min(99, Math.round(best.score * 100)));
        current.listening = false;
        current.rec = null;
        current.speak = { ok: best.score >= 0.6, percent: percent, transcript: best.transcript || '…' };
        current.results[current.index] = { type: 'speak', correct: true, percent: percent, mic: true };
        if (L === current) renderLesson();
      },
      onError: function (event) {
        if (L !== current) return;
        current.listening = false;
        current.rec = null;
        const msg = F.recognitionErrorMessage(event.error);
        if (msg) current.speakError = msg;
        if (L === current) renderLesson();
      },
      onEnd: function () {
        if (L !== current) return;
        const wasListening = current.listening;
        current.listening = false;
        current.rec = null;
        if (wasListening && !current.speak && L === current) renderLesson();
      }
    });
    if (!rec) {
      L.listening = false;
      L.speakError = 'Não consegui acessar o microfone agora. Repita em voz alta e confirme abaixo.';
      renderLesson();
      return;
    }
    L.rec = rec;
    try {
      rec.start();
    } catch (err) {
      L.listening = false;
      L.rec = null;
      L.speakError = 'Não consegui acessar o microfone agora. Repita em voz alta e confirme abaixo.';
      renderLesson();
    }
  }

  function normToken(t) {
    return String(t)
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[.,!?;:]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function checkCurrent() {
    if (!L || L.checked) return;
    const ex = L.node.exercises[L.index];
    let correct = false;
    if (ex.type === 'build') {
      const built = L.placed.map(function (i) { return normToken(ex.bank[i]); }).join(' ');
      const target = ex.answer.map(normToken).join(' ');
      correct = built === target;
    } else {
      correct = L.selected === ex.answer;
    }
    L.results[L.index] = { type: ex.type, correct: correct };
    L.checked = true;
    renderLesson();
    const fb = F.$('.feedback', F.$('#focus'));
    if (fb) setTimeout(function () { fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60);
  }

  function nextExercise() {
    if (!L) return;
    if (L.index >= L.total - 1) {
      finishLesson();
      return;
    }
    L.index += 1;
    enterExercise();
  }

  function tryExitLesson() {
    if (!L) return;
    stopRecognition();
    const untouched = L.index === 0 && L.results.length === 0 && !L.checked;
    if (untouched) {
      F.closeFocus();
      return;
    }
    const current = L;
    F.confirm({
      title: 'Sair da missão?',
      message: 'O progresso desta missão não será salvo se você sair agora.',
      cancelLabel: 'Continuar treinando',
      confirmLabel: 'Sair mesmo assim',
      danger: true
    }).then(function (ok) {
      if (ok && L === current) F.closeFocus();
    });
  }

  /* ---------- Completion ---------- */

  function finishLesson() {
    if (!L) return;
    stopRecognition();
    const exs = L.node.exercises;
    const objective = L.results.filter(function (r) { return r && r.type !== 'speak'; });
    const correct = objective.filter(function (r) { return r.correct; }).length;
    const totalObj = exs.filter(function (e) { return e.type !== 'speak'; }).length;
    const score = totalObj ? Math.round((correct / totalObj) * 100) : 100;
    const speaks = L.results.filter(function (r) { return r && r.type === 'speak'; }).length || 1;
    const elapsedMin = Math.max(1, Math.round((Date.now() - L.startAt) / 60000));
    const micResult = L.results.find(function (r) { return r && r.type === 'speak' && r.mic; });

    const outcome = S.completeLesson(L.nodeId, {
      score: score,
      minutes: elapsedMin,
      exercises: exs.length,
      speaks: speaks
    });
    const currentInfo = L.info;
    const currentNode = L.node;
    L.done = { outcome: outcome, score: score, elapsedMin: elapsedMin, speaks: speaks, correct: correct, totalObj: totalObj, mic: micResult || null };
    renderLessonDone(currentInfo, currentNode);
  }

  function renderLessonDone(info, node) {
    const d = L.done;
    const st = S.load();
    const next = S.nextNode();
    const outcome = d.outcome || { badges: [] };
    const newBadges = (outcome.badges || []).map(function (id) {
      const b = F.D.badges.find(function (x) { return x.id === id; });
      return b ? '<span class="chip lemon">' + icon('award') + ' ' + esc(b.title) + '</span>' : '';
    }).join('');

    const vocab = node.vocab.map(function (v) {
      return (
        '<li class="vocab-item">' +
          '<div><strong>' + esc(v.en) + '</strong><span>' + esc(v.pt) + '</span></div>' +
          '<button type="button" class="btn-icon" data-speak="' + esc(v.en) + '" aria-label="Ouvir ' + esc(v.en) + '">' + icon('volume') + '</button>' +
        '</li>'
      );
    }).join('');

    const html =
      '<header class="player-top">' +
        '<button type="button" class="player-exit" data-action="done-close" aria-label="Fechar">' + icon('x') + '</button>' +
        '<div class="player-progress">' +
          '<span class="seg is-done"></span><span class="seg is-done"></span><span class="seg is-done"></span><span class="seg is-done"></span><span class="seg is-done"></span>' +
        '</div>' +
        '<span class="player-count">Concluída</span>' +
      '</header>' +
      '<div class="player-scroll">' +
        '<div class="player-body done-body">' +
          '<div class="done-hero">' +
            '<span class="done-emoji" aria-hidden="true">' + info.unit.emoji + '</span>' +
            '<span class="done-kicker">Missão concluída · ' + esc(info.unit.title) + '</span>' +
            '<h1 class="done-title">' + esc(node.title) + '</h1>' +
            '<p class="done-sub">Você acaba de praticar: <strong>' + esc(node.canDo) + '</strong></p>' +
          '</div>' +
          '<div class="done-stats">' +
            '<div class="done-score">' +
              '<div class="score-ring" style="--p:' + d.score + '"><span><strong>' + d.score + '</strong><small>%</small></span></div>' +
              '<div><strong>Acerto</strong><span>' + d.correct + ' de ' + d.totalObj + ' exercícios</span></div>' +
            '</div>' +
            '<div class="done-stat"><span class="stat-ico teal">' + icon('clock') + '</span><div><strong>' + d.elapsedMin + ' min</strong><span>Tempo de prática</span></div></div>' +
            '<div class="done-stat"><span class="stat-ico coral">' + icon('mic') + '</span><div><strong>' + (d.mic ? d.mic.percent + '% no microfone' : 'Fala em voz alta') + '</strong><span>' + d.speaks + ' ' + F.plural(d.speaks, 'repetição', 'repetições') + ' · ' + node.vocab.length + ' expressões novas</span></div></div>' +
          '</div>' +
          (newBadges ? '<div class="done-badges"><span class="done-badges-label">' + icon('award') + ' Nova conquista</span>' + newBadges + '</div>' : '') +
          '<div class="takeaway-box">' +
            '<span class="takeaway-ico">' + icon('lightbulb') + '</span>' +
            '<div><small>O que fica dessa missão</small><p>' + esc(node.takeaway) + '</p></div>' +
          '</div>' +
          '<div class="vocab-box">' +
            '<div class="vocab-head"><h3>Para levar pra conversa</h3><span>' + icon('repeat') + ' vão cair na sua revisão</span></div>' +
            '<ul class="vocab-list">' + vocab + '</ul>' +
          '</div>' +
          '<div class="done-actions">' +
            '<button type="button" class="btn btn-ghost" data-action="done-home">Voltar ao início</button>' +
            (next
              ? '<button type="button" class="btn btn-primary btn-lg" data-action="done-next">' + (next.type === 'challenge' ? 'Fazer prova de fala' : 'Próxima missão') + ' ' + icon('arrow-right', 'arrow') + '</button>'
              : '<button type="button" class="btn btn-primary btn-lg" data-action="done-progress">Ver meu progresso ' + icon('arrow-right', 'arrow') + '</button>') +
          '</div>' +
        '</div>' +
      '</div>';

    F.openFocus(html);
    const root = F.$('#focus');
    F.$$('[data-speak]', root).forEach(function (btn) {
      btn.addEventListener('click', function () { F.speak(btn.getAttribute('data-speak')); });
    });
    F.$$('[data-action="done-close"]', root).forEach(function (btn) {
      btn.addEventListener('click', function () { F.closeFocus(); });
    });
    F.$$('[data-action="done-home"]', root).forEach(function (btn) {
      btn.addEventListener('click', function () { F.closeFocus(); F.navigate('inicio'); });
    });
    F.$$('[data-action="done-next"]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = S.nextNode();
        F.closeFocus();
        if (!target) return;
        if (target.type === 'challenge') F.startChallenge(target.id);
        else F.startLesson(target.id);
      });
    });
    F.$$('[data-action="done-progress"]', root).forEach(function (btn) {
      btn.addEventListener('click', function () { F.closeFocus(); F.navigate('progresso'); });
    });
    if (st && typeof F.onLessonFinished === 'function') F.onLessonFinished();
  }

  /* Escape closes focus politely */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !F.isFocusOpen()) return;
    if (F.$('#modalRoot .modal-card')) return;
    if (focusEscapeHandler) focusEscapeHandler();
  });
})();
