/* Falaí — Conversation trainer (simulador pedagógico roteirizado) */
(function () {
  'use strict';

  const F = window.Falai;
  const S = F.S;
  const icon = F.icon;
  const esc = F.esc;

  let V = null;

  function showTranslations() {
    const st = S.load();
    return !st || !st.settings || st.settings.translations !== false;
  }

  function qualityLabel(q) {
    if (q === 2) return { label: 'Soou natural', icon: 'check-circle' };
    if (q === 1) return { label: 'Dá pra melhorar', icon: 'info' };
    return { label: 'Não combinou aqui', icon: 'repeat' };
  }

  function bestOption(turn) {
    let best = turn.options[0];
    turn.options.forEach(function (o) { if (o.quality > best.quality) best = o; });
    return best;
  }

  F.startConversation = function (scenarioId) {
    const sc = S.getScenario(scenarioId);
    if (!sc) return;
    F.stopSpeaking();
    V = {
      sc: sc,
      turn: 0,
      phase: 'choose',
      picks: [],
      spoken: -1,
      startAt: Date.now(),
      done: null
    };
    F.setFocusStopper(function () { F.stopSpeaking(); });
    F.setFocusEscape(function () { tryExitConversation(); });
    renderChat();
  };

  /* ---------- Chat player ---------- */

  function coachBubble(turn, opts) {
    const o = opts || {};
    const tr = showTranslations();
    return (
      '<div class="msg msg-coach' + (o.latest ? ' is-latest' : '') + '">' +
        '<span class="msg-avatar" aria-hidden="true">' + V.sc.coach.emoji + '</span>' +
        '<div class="bubble bubble-coach">' +
          '<p class="bubble-en">' + esc(turn.bot) + '</p>' +
          (tr ? '<p class="bubble-pt">' + esc(turn.botPt) + '</p>' : '') +
          '<button type="button" class="bubble-audio" data-speak="' + esc(turn.bot) + '" aria-label="Ouvir ' + esc(V.sc.coach.name) + '">' + icon('volume') + '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function userBubble(text) {
    return (
      '<div class="msg msg-user">' +
        '<div class="bubble bubble-user">' +
          '<p>' + esc(text) + '</p>' +
          '<button type="button" class="bubble-audio" data-speak="' + esc(text) + '" aria-label="Ouvir sua frase">' + icon('volume') + '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function feedbackBubble(turn, pick) {
    const q = pick.quality;
    const meta = qualityLabel(q);
    const best = bestOption(turn);
    const better = q < 2 && best && best.text !== pick.text
      ? '<div class="fb-better">' +
          '<span class="fb-better-label">Mais natural</span>' +
          '<div class="fb-better-row"><strong>' + esc(best.text) + '</strong>' +
          '<button type="button" class="bubble-audio dark" data-speak="' + esc(best.text) + '" aria-label="Ouvir sugestão">' + icon('volume') + '</button></div>' +
        '</div>'
      : '';
    return (
      '<div class="msg msg-coach msg-feedback-wrap">' +
        '<span class="msg-avatar ghost" aria-hidden="true">' + icon('sparkles') + '</span>' +
        '<div class="coach-feedback q-' + q + '">' +
          '<span class="fb-tag">' + icon(meta.icon) + ' ' + meta.label + '</span>' +
          '<p>' + esc(pick.feedback) + '</p>' +
          better +
        '</div>' +
      '</div>'
    );
  }

  function renderChat() {
    if (!V) return;
    const sc = V.sc;
    const total = sc.turns.length;
    let msgs = '';

    msgs +=
      '<div class="chat-scene">' +
        '<span class="chat-scene-emoji" aria-hidden="true">' + sc.emoji + '</span>' +
        '<div><strong>' + esc(sc.place) + '</strong><span>' + esc(sc.goal) + '</span></div>' +
      '</div>';

    for (let t = 0; t <= V.turn; t++) {
      const turn = sc.turns[t];
      const pickIdx = V.picks.findIndex(function (p) { return p.turn === t; });
      const isCurrentUnanswered = pickIdx < 0;
      if (isCurrentUnanswered && V.phase === 'choose') {
        msgs += coachBubble(turn, { latest: true });
      } else if (pickIdx >= 0) {
        const pick = turn.options[V.picks[pickIdx].optionIndex];
        msgs += coachBubble(turn, {});
        msgs += userBubble(pick.text);
        msgs += feedbackBubble(turn, pick);
      } else {
        msgs += coachBubble(turn, {});
      }
    }

    let composer = '';
    if (V.phase === 'choose') {
      const turn = sc.turns[V.turn];
      const tr = showTranslations();
      const opts = turn.options.map(function (o, i) {
        return (
          '<button type="button" class="convo-opt" data-pick="' + i + '">' +
            '<span class="convo-opt-letter">' + ['A', 'B', 'C'][i] + '</span>' +
            '<span class="convo-opt-body">' +
              '<strong>' + esc(o.text) + '</strong>' +
              (tr ? '<small>' + esc(o.pt) + '</small>' : '') +
            '</span>' +
            '<span class="convo-opt-go" aria-hidden="true">' + icon('arrow-right') + '</span>' +
          '</button>'
        );
      }).join('');
      composer =
        '<div class="composer">' +
          '<div class="composer-head"><strong>' + icon('mic') + ' O que você diz?</strong><span>Escolha a resposta mais natural — depois leia em voz alta.</span></div>' +
          '<div class="convo-opts">' + opts + '</div>' +
        '</div>';
    } else {
      const last = V.turn >= total - 1;
      composer =
        '<div class="composer composer-next">' +
          '<span class="composer-tip">' + icon('volume') + ' Toque no ícone de som para ouvir o modelo antes de seguir.</span>' +
          '<button type="button" class="btn btn-primary btn-lg" data-action="next-turn">' + (last ? 'Ver resultado' : 'Continuar conversa') + ' ' + icon('arrow-right', 'arrow') + '</button>' +
        '</div>';
    }

    const html =
      '<header class="convo-top">' +
        '<button type="button" class="player-exit" data-action="exit-convo" aria-label="Sair da conversa">' + icon('x') + '</button>' +
        '<div class="convo-coach">' +
          '<span class="convo-coach-avatar" aria-hidden="true">' + sc.coach.emoji + '</span>' +
          '<div><strong>' + esc(sc.coach.name) + '</strong><span>' + esc(sc.coach.role) + ' · ' + esc(sc.title) + '</span></div>' +
        '</div>' +
        '<div class="convo-turns" aria-label="Turno ' + (V.turn + 1) + ' de ' + total + '">' +
          Array.from({ length: total }, function (_, i) {
            return '<span class="turn-dot' + (i < V.turn ? ' is-done' : i === V.turn ? ' is-current' : '') + '"></span>';
          }).join('') +
        '</div>' +
      '</header>' +
      '<div class="chat-scroll thin-scroll" id="chatScroll">' +
        '<div class="chat-inner' + (V.phase === 'feedback' ? ' has-composer-next' : '') + '">' + msgs + '</div>' +
      '</div>' +
      composer;

    F.openFocus(html);
    const el = F.$('#focus');
    el.classList.add('is-chat');
    bindChat();
    scrollChat();
    if (V.phase === 'choose') maybeAutoSpeak();
  }

  function scrollChat() {
    requestAnimationFrame(function () {
      const scroller = F.$('#chatScroll');
      if (scroller) scroller.scrollTop = scroller.scrollHeight;
    });
  }

  function maybeAutoSpeak() {
    const st = S.load();
    if (!st || !st.settings || st.settings.autoplay === false) return;
    if (!V || V.phase !== 'choose' || V.spoken === V.turn) return;
    const turn = V.sc.turns[V.turn];
    V.spoken = V.turn;
    const current = V;
    setTimeout(function () {
      if (V === current && V.phase === 'choose' && V.turn === turn) F.speak(turn.bot);
    }, 420);
  }

  function bindChat() {
    const root = F.$('#focus');
    F.$$('[data-speak]', root).forEach(function (btn) {
      btn.addEventListener('click', function () { F.speak(btn.getAttribute('data-speak')); });
    });
    const exit = F.$('[data-action="exit-convo"]', root);
    if (exit) exit.addEventListener('click', tryExitConversation);
    F.$$('[data-pick]', root).forEach(function (btn) {
      btn.addEventListener('click', function () { chooseOption(Number(btn.getAttribute('data-pick'))); });
    });
    const next = F.$('[data-action="next-turn"]', root);
    if (next) next.addEventListener('click', nextTurn);
  }

  function chooseOption(idx) {
    if (!V || V.phase !== 'choose') return;
    const turn = V.sc.turns[V.turn];
    const opt = turn.options[idx];
    if (!opt) return;
    V.picks.push({ turn: V.turn, optionIndex: idx, quality: opt.quality });
    V.phase = 'feedback';
    renderChat();
  }

  function nextTurn() {
    if (!V || V.phase !== 'feedback') return;
    if (V.turn >= V.sc.turns.length - 1) {
      finishConversation();
      return;
    }
    V.turn += 1;
    V.phase = 'choose';
    renderChat();
  }

  function finishConversation() {
    const sc = V.sc;
    const maxScore = sc.turns.length * 2;
    const got = V.picks.reduce(function (sum, p) {
      return sum + (p.quality || 0);
    }, 0);
    const percent = Math.round((got / maxScore) * 100);
    const minutes = Math.max(1, Math.round((Date.now() - V.startAt) / 60000));
    const out = S.completeConversation(sc.id, { percent: percent, minutes: minutes, phrases: sc.phrases });
    V.done = { percent: percent, minutes: minutes, outcome: out };
    V.phase = 'done';
    renderDone();
  }

  function tryExitConversation() {
    if (!V) { F.closeFocus(); return; }
    if (V.phase === 'done' || V.picks.length === 0) {
      F.closeFocus();
      return;
    }
    F.confirm({
      title: 'Sair da conversa?',
      message: 'Esta conversa ainda não foi concluída, então seu progresso não será salvo.',
      cancelLabel: 'Continuar conversando',
      confirmLabel: 'Sair mesmo assim',
      danger: true
    }).then(function (ok) {
      if (ok) F.closeFocus();
    });
  }

  /* ---------- Result screen ---------- */

  function renderDone() {
    const sc = V.sc;
    const d = V.done;
    const fresh = F.$('#focus');
    if (fresh) fresh.classList.remove('is-chat');
    const pct = d.percent;
    let title = 'Boa! A base tá aí.';
    if (pct >= 85) title = 'Isso sim é conversa de verdade!';
    else if (pct >= 60) title = 'Mandou bem!';
    const st = S.load();
    const other = F.D.scenarios.filter(function (s) { return s.id !== sc.id; });
    const nextSc = other.find(function (s) { return !(st.conversations[s.id] && st.conversations[s.id].done); }) || other[0];
    const due = S.dueCards().length;
    const newBadges = (d.outcome && d.outcome.badges || []).map(function (id) {
      const b = F.D.badges.find(function (x) { return x.id === id; });
      return b ? '<span class="chip lemon">' + icon('award') + ' ' + esc(b.title) + '</span>' : '';
    }).join('');

    const breakdown = V.picks.map(function (p, i) {
      const turn = sc.turns[p.turn];
      const opt = turn.options[p.optionIndex];
      const best = bestOption(turn);
      const cls = opt.quality === 2 ? 'good' : opt.quality === 1 ? 'ok' : 'off';
      const tag = opt.quality === 2 ? 'Soou natural' : opt.quality === 1 ? 'Dá pra melhorar' : 'Não combinou aqui';
      return (
        '<li class="bd-item ' + cls + '">' +
          '<span class="bd-num">' + (i + 1) + '</span>' +
          '<div class="bd-body">' +
            '<small>' + esc(V.sc.coach.name) + ' disse: “' + esc(turn.bot) + '”</small>' +
            '<strong>Você: ' + esc(opt.text) + '</strong>' +
            '<span class="bd-tag">' + tag + '</span>' +
            (opt.quality < 2 && best && best.text !== opt.text
              ? '<p class="bd-better">Mais natural: <b>' + esc(best.text) + '</b> ' +
                '<button type="button" class="bubble-audio dark" data-speak="' + esc(best.text) + '" aria-label="Ouvir sugestão">' + icon('volume') + '</button></p>'
              : '') +
            '<p class="bd-fb">' + esc(opt.feedback) + '</p>' +
          '</div>' +
        '</li>'
      );
    }).join('');

    const phrases = sc.phrases.map(function (p) {
      return (
        '<li class="vocab-item">' +
          '<div><strong>' + esc(p.en) + '</strong><span>' + esc(p.pt) + '</span></div>' +
          '<button type="button" class="btn-icon" data-speak="' + esc(p.en) + '" aria-label="Ouvir ' + esc(p.en) + '">' + icon('volume') + '</button>' +
        '</li>'
      );
    }).join('');

    F.openFocus(
      '<header class="player-top">' +
        '<button type="button" class="player-exit" data-action="exit-done" aria-label="Fechar">' + icon('x') + '</button>' +
        '<div class="player-progress"><span class="seg is-done"></span><span class="seg is-done"></span><span class="seg is-done"></span><span class="seg is-done"></span></div>' +
        '<span class="player-count">Conversa concluída</span>' +
      '</header>' +
      '<div class="player-scroll"><div class="player-body done-body">' +
        '<div class="done-hero">' +
          '<span class="done-emoji" aria-hidden="true">' + sc.emoji + '</span>' +
          '<span class="done-kicker">Conversa · ' + esc(sc.title) + '</span>' +
          '<h1 class="done-title">' + esc(title) + '</h1>' +
          '<p class="done-sub">Você conduziu a conversa com <strong>' + pct + '% de escolhas naturais</strong>. ' + esc(sc.canDo) + '</p>' +
        '</div>' +
        '<div class="done-stats">' +
          '<div class="done-score">' +
            '<div class="score-ring" style="--p:' + pct + '"><span><strong>' + pct + '</strong><small>%</small></span></div>' +
            '<div><strong>Naturalidade</strong><span>das suas escolhas nesta conversa</span></div>' +
          '</div>' +
          '<div class="done-stat"><span class="stat-ico teal">' + icon('clock') + '</span><div><strong>' + d.minutes + ' min</strong><span>' + sc.turns.length + ' turnos de conversa</span></div></div>' +
          '<div class="done-stat"><span class="stat-ico lilac">' + icon('repeat') + '</span><div><strong>' + sc.phrases.length + ' frases novas</strong><span>entraram na sua revisão</span></div></div>' +
        '</div>' +
        (newBadges ? '<div class="done-badges"><span class="done-badges-label">' + icon('award') + ' Nova conquista</span>' + newBadges + '</div>' : '') +
        '<div class="breakdown-box">' +
          '<div class="vocab-head"><h3>Como você se saiu em cada turno</h3><span>' + icon('message') + ' feedback do treinador</span></div>' +
          '<ul class="bd-list">' + breakdown + '</ul>' +
        '</div>' +
        '<div class="vocab-box">' +
          '<div class="vocab-head"><h3>Frases para levar</h3><span>' + icon('repeat') + ' vão cair na sua revisão</span></div>' +
          '<ul class="vocab-list">' + phrases + '</ul>' +
        '</div>' +
        '<p class="challenge-footnote center">' + icon('info') + ' Treinador em versão beta: esta conversa é um simulador pedagógico com roteiro fixo, não uma IA generativa. As respostas foram avaliadas por naturalidade.</p>' +
        '<div class="done-actions">' +
          '<button type="button" class="btn btn-ghost" data-action="again">Treinar de novo</button>' +
          (due > 0
            ? '<button type="button" class="btn btn-soft" data-action="review">' + icon('repeat') + ' Revisar ' + due + ' ' + F.plural(due, 'carta', 'cartas') + '</button>'
            : '') +
          (nextSc
            ? '<button type="button" class="btn btn-primary btn-lg" data-action="next-convo" data-next="' + nextSc.id + '">Próxima conversa ' + icon('arrow-right', 'arrow') + '</button>'
            : '') +
        '</div>' +
      '</div></div>'
    );

    const root = F.$('#focus');
    F.$$('[data-speak]', root).forEach(function (btn) {
      btn.addEventListener('click', function () { F.speak(btn.getAttribute('data-speak')); });
    });
    const exit = F.$('[data-action="exit-done"]', root);
    if (exit) exit.addEventListener('click', function () { F.closeFocus(); F.navigate('conversar'); });
    const again = F.$('[data-action="again"]', root);
    if (again) again.addEventListener('click', function () { const id = sc.id; F.closeFocus(); F.startConversation(id); });
    const review = F.$('[data-action="review"]', root);
    if (review) review.addEventListener('click', function () { F.closeFocus(); F.navigate('revisao'); });
    const nextBtn = F.$('[data-action="next-convo"]', root);
    if (nextBtn) nextBtn.addEventListener('click', function () {
      const id = nextBtn.getAttribute('data-next');
      F.closeFocus();
      F.startConversation(id);
    });
    if (typeof F.onLessonFinished === 'function') F.onLessonFinished();
  }
})();
