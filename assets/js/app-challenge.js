/* Falaí — Prova de fala (speaking challenge): timer, reconhecimento ou digitação, autoavaliação */
(function () {
  'use strict';

  const F = window.Falai;
  const S = F.S;
  const icon = F.icon;
  const esc = F.esc;

  const CUES = {
    u1c: [/my name is|i'?m\s+[a-z]+|i am/i, /from/i, /live|i'?m in/i, /work as|i'?m a|i am a|i work|study/i, /nice to meet/i],
    u2c: [/(wake up|get up).*(at|around|\d|six|seven|eight|nine|ten|eleven)/i, /start (work|school|studying|my day)|begin|i work|i study|i start/i, /usually/i, /after|then|in the (evening|afternoon|morning)|go to/i],
    u3c: [/reservation|booked|check-?in/i, /noisy|loud|isn'?t working|doesn'?t work|problem|broken/i, /quieter|another room|change|fix|help|move/i, /could (i|you)/i],
    u4c: [/i'?ve (worked|been)|i'?m a|i work|experience/i, /i'?ve (worked|been)/i, /proud|achieved|finished|led|launched|built|created|improved|reduced|managed|delivered/i, /what i enjoy most/i],
    u5c: [/i'?m a|i'?ve (worked|been)|experience/i, /result|impact|reduced|increased|improved|delivered|launched|because|so that/i, /proud|achieved|finished|led|launched|built|reduced|increased/i, /could you tell me|what does success|what are the next steps|\?/i]
  };

  let C = null;

  function stopRec() {
    if (C && C.rec) {
      const rec = C.rec;
      C.rec = null;
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      try { rec.abort(); } catch (err) { try { rec.stop(); } catch (e2) { /* noop */ } }
    }
    if (C) C.listening = false;
  }

  function stopTimer() {
    if (C && C.timerId) {
      clearInterval(C.timerId);
      C.timerId = null;
    }
  }

  F.startChallenge = function (nodeId) {
    const info = S.getNodeInfo(nodeId);
    if (!info || info.node.type !== 'challenge') return;
    if (S.nodeStatus(nodeId) === 'locked') {
      F.toast('Conclua as missões da unidade para desbloquear a prova de fala.');
      return;
    }
    F.stopSpeaking();
    const node = info.node;
    C = {
      nodeId: nodeId,
      info: info,
      node: node,
      unit: info.unit,
      phase: 'intro',
      typed: false,
      limit: node.seconds || 30,
      startedAt: 0,
      timerId: null,
      elapsed: 0,
      finalText: '',
      interimText: '',
      transcript: '',
      rec: null,
      listening: false,
      checked: node.checklist.map(function () { return false; }),
      suggested: node.checklist.map(function () { return false; }),
      note: '',
      done: null
    };
    F.setFocusStopper(function () { if (C) { C.listening = false; stopRec(); } stopTimer(); });
    F.setFocusEscape(tryExit);
    renderChallenge();
  };

  /* ---------- Render ---------- */

  function header(label, countText) {
    return (
      '<header class="player-top">' +
        '<button type="button" class="player-exit" data-action="exit" aria-label="Sair da prova">' + icon('x') + '</button>' +
        '<div class="player-progress"><span class="seg is-current" style="grid-column: span ' + (countText ? 5 : 5) + '"></span></div>' +
        '<span class="player-count">' + (countText || label) + '</span>' +
      '</header>'
    );
  }

  function renderChallenge() {
    if (!C) return;
    if (C.phase === 'intro') renderIntro();
    else if (C.phase === 'running') renderRunning();
    else if (C.phase === 'review') renderReview();
    else renderDone();
  }

  function renderIntro() {
    const n = C.node;
    const u = C.unit;
    const speechOn = F.recognitionSupported();
    const starters = n.starters.map(function (s) {
      return '<button type="button" class="starter-chip" data-speak="' + esc(s) + '">' + icon('volume') + ' ' + esc(s) + '</button>';
    }).join('');
    const checklist = n.checklist.map(function (c) {
      return '<li>' + icon('circle-dot') + ' ' + esc(c) + '</li>';
    }).join('');

    F.openFocus(
      header('Prova de fala', 'Prova de fala') +
      '<div class="player-scroll"><div class="player-body">' +
        '<div class="challenge-card tone-' + u.color + '">' +
          '<div class="challenge-top">' +
            '<span class="challenge-emoji" aria-hidden="true">' + u.emoji + '</span>' +
            '<div>' +
              '<span class="done-kicker">Prova de fala · Unidade ' + u.order + ' · ' + esc(u.level) + '</span>' +
              '<h1 class="challenge-title">' + esc(n.subtitle) + '</h1>' +
            '</div>' +
          '</div>' +
          '<div class="challenge-prompt">' +
            '<span class="prompt-tag">' + icon('mic') + ' Sua missão</span>' +
            '<p>' + esc(n.prompt) + '</p>' +
          '</div>' +
          '<div class="challenge-meta">' +
            '<span class="meta-chip">' + icon('clock') + ' ' + n.seconds + ' segundos</span>' +
            '<span class="meta-chip">' + icon('check-circle') + ' ' + n.checklist.length + ' critérios</span>' +
            '<span class="meta-chip">' + icon('eye-off') + ' Não gravamos áudio</span>' +
          '</div>' +
          '<div class="challenge-cols">' +
            '<div class="challenge-box">' +
              '<h3>' + icon('target') + ' O que precisa aparecer</h3>' +
              '<ul class="criteria-list">' + checklist + '</ul>' +
            '</div>' +
            '<div class="challenge-box">' +
              '<h3>' + icon('volume') + ' Frases de apoio</h3>' +
              '<div class="starter-list">' + starters + '</div>' +
              '<p class="challenge-note">São só muletas: ouça, solte a voz e tente emendar com suas palavras.</p>' +
            '</div>' +
          '</div>' +
          '<div class="challenge-actions">' +
            (speechOn
              ? '<button type="button" class="btn btn-primary btn-lg" data-action="begin-voice">' + icon('mic') + ' Começar a falar</button>'
              : '') +
            '<button type="button" class="btn ' + (speechOn ? 'btn-soft' : 'btn-primary btn-lg') + '" data-action="begin-type">' + icon('edit') + ' Escrever minha resposta</button>' +
          '</div>' +
          (speechOn
            ? '<p class="challenge-footnote">' + icon('info') + ' O reconhecimento de voz é feito pelo seu navegador e pode pedir permissão do microfone. Nada é gravado nem enviado para nós. Se preferir, escreva ou fale em voz alta e marque os critérios.</p>'
            : '<p class="challenge-footnote">' + icon('info') + ' Este navegador não tem reconhecimento de voz. Você pode falar em voz alta, ouvir as frases de apoio e escrever o que disse — ou pedir para alguém ouvir. Nada é gravado.</p>') +
        '</div>' +
      '</div></div>'
    );
    bindIntro();
  }

  function timerMarkup() {
    return (
      '<div class="timer-box">' +
        '<div class="timer-row">' +
          '<span class="timer-label">' + icon('clock') + ' Tempo restante</span>' +
          '<span class="timer-num"><strong id="timerNum">' + Math.ceil(C.limit - C.elapsed) + '</strong><small>s</small></span>' +
        '</div>' +
        '<div class="timer-track"><i id="timerFill" style="width:' + Math.max(0, Math.min(100, ((C.limit - C.elapsed) / C.limit) * 100)) + '%"></i></div>' +
      '</div>'
    );
  }

  function renderRunning() {
    const n = C.node;
    const u = C.unit;
    const speechOn = F.recognitionSupported();
    const starters = n.starters.map(function (s) {
      return '<button type="button" class="starter-chip sm" data-speak="' + esc(s) + '">' + icon('volume') + ' ' + esc(s) + '</button>';
    }).join('');

    let zone = '';
    if (C.typed) {
      zone =
        '<div class="challenge-zone">' +
          '<label class="zone-label" for="challengeText">' + icon('edit') + ' Sua resposta em inglês</label>' +
          '<textarea id="challengeText" class="challenge-textarea" rows="6" spellcheck="false" placeholder="Write your answer in English here...">' + esc(C.transcript) + '</textarea>' +
          '<p class="challenge-note">Escreva como você falaria. Se o microfone não funcionou, pode ditar o que você falou em voz alta.</p>' +
          (C.note ? '<p class="mic-error">' + icon('alert') + ' ' + esc(C.note) + '</p>' : '') +
          '<div class="challenge-run-actions">' +
            (speechOn ? '<button type="button" class="btn btn-soft" data-action="switch-voice">' + icon('mic') + ' Tentar pelo microfone</button>' : '') +
            '<button type="button" class="btn btn-primary btn-lg" data-action="finish">' + icon('check') + ' Terminar e revisar</button>' +
          '</div>' +
        '</div>';
    } else {
      const live = (C.finalText + ' ' + C.interimText).trim();
      zone =
        '<div class="challenge-zone is-voice">' +
          '<button type="button" class="mic-big is-listening" data-action="finish" aria-label="Terminar de falar">' + icon('mic') + '</button>' +
          '<p class="mic-status">' + (C.listening ? 'Pode falar! Toque no microfone quando terminar.' : 'Preparando o microfone…') + '</p>' +
          '<div class="live-transcript" id="liveTranscript">' + (live ? esc(live) + '<span class="live-interim"> ' + esc(C.interimText) + '</span>' : '<span class="live-empty">Seu texto aparece aqui conforme você fala…</span>') + '</div>' +
          '<div class="challenge-run-actions">' +
            '<button type="button" class="btn btn-soft" data-action="switch-type">' + icon('edit') + ' Preferir digitar</button>' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="finish">' + icon('check') + ' Terminar e revisar</button>' +
          '</div>' +
        '</div>';
    }

    F.openFocus(
      '<header class="player-top">' +
        '<button type="button" class="player-exit" data-action="exit" aria-label="Sair da prova">' + icon('x') + '</button>' +
        '<div class="player-progress"><span class="seg is-current"></span></div>' +
        '<span class="player-count">' + esc(u.title) + '</span>' +
      '</header>' +
      '<div class="player-scroll"><div class="player-body">' +
        '<div class="challenge-card is-running tone-' + u.color + '">' +
          '<div class="challenge-run-head">' +
            '<div>' +
              '<span class="done-kicker">Prova de fala · ' + esc(n.subtitle) + '</span>' +
              '<p class="challenge-run-prompt">' + esc(n.prompt) + '</p>' +
            '</div>' +
          '</div>' +
          timerMarkup() +
          '<div class="starter-list">' + starters + '</div>' +
          zone +
        '</div>' +
      '</div></div>'
    );

    bindRunning();
    updateTimerDom();
    if (!C.typed) startMic();
  }

  function renderReview() {
    const n = C.node;
    const u = C.unit;
    const checks = n.checklist.map(function (text, i) {
      const on = C.checked[i];
      return (
        '<label class="check-item' + (on ? ' is-on' : '') + '">' +
          '<input type="checkbox" data-check="' + i + '"' + (on ? ' checked' : '') + '>' +
          '<span class="check-box" aria-hidden="true">' + icon('check') + '</span>' +
          '<span class="check-text">' + esc(text) + '</span>' +
          (C.suggested[i] ? '<span class="check-tag">sugerido pelo texto</span>' : '') +
        '</label>'
      );
    }).join('');
    const count = C.checked.filter(Boolean).length;

    F.openFocus(
      '<header class="player-top">' +
        '<button type="button" class="player-exit" data-action="exit" aria-label="Sair da prova">' + icon('x') + '</button>' +
        '<div class="player-progress"><span class="seg is-done"></span><span class="seg is-done"></span><span class="seg is-done"></span><span class="seg is-done"></span><span class="seg is-current"></span></div>' +
        '<span class="player-count">Autoavaliação</span>' +
      '</header>' +
      '<div class="player-scroll"><div class="player-body">' +
        '<div class="challenge-card tone-' + u.color + '">' +
          '<span class="done-kicker">Prova de fala · ' + esc(u.title) + '</span>' +
          '<h1 class="challenge-title" style="margin-top:10px">Sua fala</h1>' +
          '<p class="challenge-run-prompt">Respire. Confira o que ficou registrado e marque com honestidade o que você conseguiu fazer.</p>' +
          '<div class="transcript-box">' +
            '<div class="transcript-head">' +
              '<span>' + icon(C.typed ? 'edit' : 'mic') + ' ' + (C.typed ? 'O que você escreveu' : 'O que o navegador entendeu') + '</span>' +
              '<span class="transcript-meta">' + Math.round(C.elapsed) + 's · ' + (C.typed ? 'digitado' : 'voz') + '</span>' +
            '</div>' +
            '<textarea id="challengeReviewText" class="challenge-textarea" rows="4" spellcheck="false" placeholder="Se o microfone não captou tudo, ajuste ou escreva o que você falou em voz alta.">' + esc(C.transcript) + '</textarea>' +
            '<p class="challenge-note">O texto é só um apoio: o que vale é o que saiu da sua boca. Pode corrigir se o navegador não entendeu direito.</p>' +
          '</div>' +
          '<div class="review-checks">' +
            '<div class="review-checks-head"><strong>' + icon('target') + ' Marque o que você fez</strong><span id="checkCount">' + count + ' de ' + n.checklist.length + '</span></div>' +
            checks +
          '</div>' +
          '<div class="challenge-actions">' +
            '<button type="button" class="btn btn-ghost" data-action="restart">' + icon('repeat') + ' Tentar de novo</button>' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="conclude">' + icon('check') + ' Concluir prova</button>' +
          '</div>' +
        '</div>' +
      '</div></div>'
    );
    bindReview();
  }

  function renderDone() {
    const n = C.node;
    const u = C.unit;
    const d = C.done;
    const st = S.load();
    const next = S.nextNode();
    const nextInfo = next ? S.getNodeInfo(next.id) : null;
    const nextLabel = !next ? 'Ver meu progresso' : (nextInfo.unit.id !== u.id ? 'Começar próxima unidade' : (next.type === 'challenge' ? 'Próxima prova de fala' : 'Próxima missão'));
    let title = 'Prova concluída!';
    if (d.score >= 80) title = 'Mandou muito bem!';
    else if (d.score < 50) title = 'Prova concluída — e tem próximo passo.';
    const newBadges = (d.badges || []).map(function (id) {
      const b = F.D.badges.find(function (x) { return x.id === id; });
      return b ? '<span class="chip lemon">' + icon('award') + ' ' + esc(b.title) + '</span>' : '';
    }).join('');
    const unitDone = S.unitProgress(u.id).done === S.unitProgress(u.id).total;

    F.openFocus(
      '<header class="player-top">' +
        '<button type="button" class="player-exit" data-action="exit" aria-label="Fechar">' + icon('x') + '</button>' +
        '<div class="player-progress"><span class="seg is-done"></span><span class="seg is-done"></span><span class="seg is-done"></span><span class="seg is-done"></span><span class="seg is-done"></span></div>' +
        '<span class="player-count">Concluída</span>' +
      '</header>' +
      '<div class="player-scroll"><div class="player-body done-body">' +
        '<div class="done-hero">' +
          '<span class="done-emoji" aria-hidden="true">' + (unitDone ? '🏆' : '🎤') + '</span>' +
          '<span class="done-kicker">Prova de fala · ' + esc(u.title) + '</span>' +
          '<h1 class="done-title">' + esc(title) + '</h1>' +
          '<p class="done-sub">' + (unitDone ? 'Unidade completa! Você provou que consegue: ' : 'Você encarou a prova de fala. Agora é manter o ritmo: ') + '<strong>' + esc(n.canDo) + '</strong></p>' +
        '</div>' +
        '<div class="done-stats">' +
          '<div class="done-score">' +
            '<div class="score-ring" style="--p:' + d.score + '"><span><strong>' + d.score + '</strong><small>%</small></span></div>' +
            '<div><strong>Critérios</strong><span>' + d.checked + ' de ' + d.total + ' cumpridos</span></div>' +
          '</div>' +
          '<div class="done-stat"><span class="stat-ico coral">' + icon('clock') + '</span><div><strong>' + Math.round(d.seconds) + 's de fala</strong><span>' + (d.typed ? 'Resposta escrita' : 'Reconhecimento de voz') + '</span></div></div>' +
          '<div class="done-stat"><span class="stat-ico teal">' + icon('target') + '</span><div><strong>' + esc(u.title) + '</strong><span>' + esc(u.canDo) + '</span></div></div>' +
        '</div>' +
        (newBadges ? '<div class="done-badges"><span class="done-badges-label">' + icon('award') + ' Nova conquista</span>' + newBadges + '</div>' : '') +
        (C.transcript
          ? '<div class="said-box"><small>O que ficou registrado da sua fala</small><p>“' + esc(C.transcript) + '”</p></div>'
          : '') +
        '<p class="challenge-footnote center">' + icon('info') + ' A pontuação é a sua autoavaliação guiada pelos critérios — não é uma nota oficial de proficiência.</p>' +
        '<div class="done-actions">' +
          '<button type="button" class="btn btn-ghost" data-action="done-path">Voltar à trilha</button>' +
          '<button type="button" class="btn btn-primary btn-lg" data-action="done-next" data-next="' + (next ? next.id : '') + '">' + esc(nextLabel) + ' ' + icon('arrow-right', 'arrow') + '</button>' +
        '</div>' +
      '</div></div>'
    );
    bindDone();
    if (st && typeof F.onLessonFinished === 'function') F.onLessonFinished();
  }

  /* ---------- Bindings ---------- */

  function bindSpeakButtons(root) {
    F.$$('[data-speak]', root).forEach(function (btn) {
      btn.addEventListener('click', function () { F.speak(btn.getAttribute('data-speak')); });
    });
  }

  function bindExit(root) {
    const btn = F.$('[data-action="exit"]', root);
    if (btn) btn.addEventListener('click', tryExit);
  }

  function bindIntro() {
    const root = F.$('#focus');
    bindSpeakButtons(root);
    bindExit(root);
    const voice = F.$('[data-action="begin-voice"]', root);
    if (voice) voice.addEventListener('click', function () { beginSpeaking(false); });
    const type = F.$('[data-action="begin-type"]', root);
    if (type) type.addEventListener('click', function () { beginSpeaking(true); });
  }

  function bindRunning() {
    const root = F.$('#focus');
    bindSpeakButtons(root);
    bindExit(root);
    const finishBtn = F.$$('[data-action="finish"]', root);
    finishBtn.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (C.typed) {
          const ta = F.$('#challengeText', root);
          if (ta) C.transcript = ta.value;
        }
        finishSpeaking();
      });
    });
    const swType = F.$('[data-action="switch-type"]', root);
    if (swType) {
      swType.addEventListener('click', function () {
        C.typed = true;
        C.transcript = (C.finalText + ' ' + C.interimText).trim();
        C.listening = false;
        stopRec();
        renderChallenge();
        setTimeout(function () { const ta = F.$('#challengeText'); if (ta) ta.focus(); }, 40);
      });
    }
    const swVoice = F.$('[data-action="switch-voice"]', root);
    if (swVoice) {
      swVoice.addEventListener('click', function () {
        const ta = F.$('#challengeText', root);
        if (ta) C.transcript = ta.value;
        C.typed = false;
        C.note = '';
        C.finalText = C.transcript;
        C.interimText = '';
        renderChallenge();
      });
    }
    const ta = F.$('#challengeText', root);
    if (ta) {
      ta.addEventListener('input', function () { C.transcript = ta.value; });
    }
  }

  function bindReview() {
    const root = F.$('#focus');
    bindExit(root);
    F.$$('[data-check]', root).forEach(function (input) {
      input.addEventListener('change', function () {
        const i = Number(input.getAttribute('data-check'));
        C.checked[i] = input.checked;
        input.closest('.check-item').classList.toggle('is-on', input.checked);
        const cnt = F.$('#checkCount', root);
        if (cnt) cnt.textContent = C.checked.filter(Boolean).length + ' de ' + C.node.checklist.length;
      });
    });
    const restart = F.$('[data-action="restart"]', root);
    if (restart) {
      restart.addEventListener('click', function () {
        resetForRetry();
        C.phase = 'intro';
        renderChallenge();
      });
    }
    const conclude = F.$('[data-action="conclude"]', root);
    if (conclude) conclude.addEventListener('click', concludeChallenge);
  }

  function bindDone() {
    const root = F.$('#focus');
    bindExit(root);
    const path = F.$('[data-action="done-path"]', root);
    if (path) path.addEventListener('click', function () { F.closeFocus(); F.navigate('trilha'); });
    const next = F.$('[data-action="done-next"]', root);
    if (next) {
      next.addEventListener('click', function () {
        const id = next.getAttribute('data-next');
        F.closeFocus();
        if (!id) { F.navigate('progresso'); return; }
        const info = S.getNodeInfo(id);
        if (!info) return;
        if (info.node.type === 'challenge') F.startChallenge(id);
        else F.startLesson(id);
      });
    }
  }

  /* ---------- Flow ---------- */

  function resetForRetry() {
    stopRec();
    stopTimer();
    C.phase = 'intro';
    C.typed = false;
    C.startedAt = 0;
    C.elapsed = 0;
    C.finalText = '';
    C.interimText = '';
    C.transcript = '';
    C.rec = null;
    C.listening = false;
    C.note = '';
    C.checked = C.node.checklist.map(function () { return false; });
    C.suggested = C.node.checklist.map(function () { return false; });
  }

  function beginSpeaking(typed) {
    if (!C) return;
    C.phase = 'running';
    C.typed = !!typed;
    C.startedAt = Date.now();
    C.elapsed = 0;
    C.finalText = '';
    C.interimText = '';
    C.transcript = '';
    C.note = '';
    C.listening = false;
    renderChallenge();
    stopTimer();
    C.timerId = setInterval(tick, 200);
    if (typed) {
      setTimeout(function () { const ta = F.$('#challengeText'); if (ta) ta.focus(); }, 50);
    }
  }

  function tick() {
    if (!C || C.phase !== 'running') { stopTimer(); return; }
    C.elapsed = (Date.now() - C.startedAt) / 1000;
    if (C.elapsed >= C.limit) {
      C.elapsed = C.limit;
      if (C.typed) {
        const ta = F.$('#challengeText');
        if (ta) C.transcript = ta.value;
      }
      finishSpeaking();
      return;
    }
    updateTimerDom();
  }

  function updateTimerDom() {
    if (!C) return;
    const remaining = Math.max(0, C.limit - C.elapsed);
    const num = F.$('#timerNum');
    const fill = F.$('#timerFill');
    if (num) num.textContent = Math.ceil(remaining);
    if (fill) fill.style.width = Math.max(0, Math.min(100, (remaining / C.limit) * 100)) + '%';
    const box = F.$('.timer-box');
    if (box) box.classList.toggle('is-urgent', remaining <= 10);
  }

  function updateLiveTranscript() {
    const el = F.$('#liveTranscript');
    if (!el) return;
    const finalPart = (C.finalText || '').trim();
    const interim = (C.interimText || '').trim();
    el.innerHTML = (finalPart || interim)
      ? esc(finalPart) + (interim ? ' <span class="live-interim">' + esc(interim) + '</span>' : '')
      : '<span class="live-empty">Seu texto aparece aqui conforme você fala…</span>';
  }

  function startMic() {
    if (!C || C.typed || C.phase !== 'running') return;
    if (!F.recognitionSupported()) {
      C.typed = true;
      C.note = 'Reconhecimento de voz indisponível neste navegador. Escreva o que você falou em voz alta.';
      renderChallenge();
      return;
    }
    stopRec();
    F.stopSpeaking();
    const current = C;
    const baseFinal = (current.finalText || '').trim();
    current.finalText = baseFinal;
    current.interimText = '';
    const rec = F.createRecognizer({
      interimResults: true,
      continuous: true,
      onResult: function (event) {
        if (C !== current) return;
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const txt = (res[0] && res[0].transcript ? res[0].transcript : '').trim();
          if (!txt) continue;
          if (res.isFinal) current.finalText = (current.finalText ? current.finalText + ' ' : '') + txt;
          else interim += (interim ? ' ' : '') + txt;
        }
        current.interimText = interim;
        updateLiveTranscript();
      },
      onError: function (event) {
        if (C !== current) return;
        if (event.error === 'aborted') return;
        const msg = F.recognitionErrorMessage(event.error) || 'Não consegui ouvir agora.';
        current.listening = false;
        current.rec = null;
        current.typed = true;
        current.transcript = (current.finalText + ' ' + current.interimText).trim();
        current.interimText = '';
        current.note = msg + ' Você pode continuar digitando ou tentar o microfone de novo.';
        if (C === current && current.phase === 'running') renderChallenge();
      },
      onEnd: function () {
        if (C !== current) return;
        if (!current.listening) return;
        current.listening = false;
        current.rec = null;
        current.transcript = (current.finalText + ' ' + current.interimText).trim();
        current.interimText = '';
        if (current.phase === 'running' && !current.typed) {
          current.typed = true;
          current.note = 'O reconhecimento parou (às vezes ele encerra sozinho quando fica em silêncio). O que você já falou foi mantido — continue digitando ou tente o microfone de novo.';
          renderChallenge();
        }
      }
    });
    if (!rec) {
      C.typed = true;
      C.note = 'Não consegui acessar o microfone. Escreva o que você falou em voz alta.';
      renderChallenge();
      return;
    }
    current.rec = rec;
    current.listening = true;
    try {
      rec.start();
    } catch (err) {
      current.listening = false;
      current.rec = null;
      current.typed = true;
      current.note = 'Não consegui iniciar o microfone agora. Escreva o que você falou em voz alta.';
      renderChallenge();
    }
  }

  function finishSpeaking() {
    if (!C || C.phase !== 'running') return;
    stopTimer();
    const wasTyped = C.typed;
    if (!wasTyped) {
      C.listening = false;
      stopRec();
      C.transcript = (C.finalText + ' ' + C.interimText).trim();
      C.interimText = '';
    } else {
      const ta = F.$('#challengeText');
      if (ta) C.transcript = ta.value;
    }
    C.elapsed = Math.min(C.limit, Math.max(1, (Date.now() - C.startedAt) / 1000));
    C.phase = 'review';
    C.suggested = (CUES[C.nodeId] || []).map(function (re) { return re.test(C.transcript || ''); });
    C.checked = C.suggested.slice();
    renderChallenge();
  }

  function concludeChallenge() {
    if (!C || C.phase !== 'review') return;
    const ta = F.$('#challengeReviewText');
    if (ta) C.transcript = ta.value.trim();
    const checked = C.checked.filter(Boolean).length;
    const total = C.node.checklist.length;
    const minutes = Math.max(1, Math.round((Date.now() - C.startedAt) / 60000));
    const out = S.completeChallenge(C.nodeId, {
      checked: checked,
      total: total,
      seconds: C.elapsed,
      minutes: minutes
    });
    C.done = { score: out.score, checked: checked, total: total, seconds: C.elapsed, typed: C.typed, badges: out.badges || [] };
    C.phase = 'done';
    renderChallenge();
  }

  function tryExit() {
    if (!C) return;
    if (C.phase === 'intro' || C.phase === 'done') {
      F.closeFocus();
      return;
    }
    F.confirm({
      title: 'Sair da prova de fala?',
      message: C.phase === 'running' ? 'O tempo está correndo. Se sair agora, esta tentativa não será salva.' : 'Sua autoavaliação ainda não foi concluída. Se sair agora, esta tentativa não será salva.',
      cancelLabel: 'Continuar prova',
      confirmLabel: 'Sair mesmo assim',
      danger: true
    }).then(function (ok) {
      if (ok) F.closeFocus();
    });
  }

})();
