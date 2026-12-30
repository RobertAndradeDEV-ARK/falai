/* Falaí — Conversar (lista) & Revisão espaçada */
(function () {
  'use strict';

  const F = window.Falai;
  const S = F.S;
  const D = F.D;
  const icon = F.icon;
  const esc = F.esc;

  /* ============================================================
     CONVERSAR — lista de cenários
     ============================================================ */

  F.views.conversar = function (main) {
    const st = S.load();
    const total = D.scenarios.length;
    const doneCount = D.scenarios.filter(function (s) { return st.conversations[s.id] && st.conversations[s.id].done; }).length;
    const suggested = D.scenarios.find(function (s) { return !(st.conversations[s.id] && st.conversations[s.id].done); }) || D.scenarios[0];

    const cards = D.scenarios.map(function (sc) {
      const rec = st.conversations[sc.id];
      const done = rec && rec.done;
      const unit = D.units.find(function (u) { return u.id === sc.unit; });
      return (
        '<article class="scenario-card">' +
          '<div class="scenario-top">' +
            '<span class="scenario-emoji tone-' + sc.color + '" aria-hidden="true">' + sc.emoji + '</span>' +
            '<div class="scenario-chips">' +
              '<span class="chip">' + esc(sc.level) + '</span>' +
              (done ? '<span class="chip teal">' + icon('check-circle') + ' ' + rec.best + '% melhor</span>' : '') +
              (sc.id === suggested.id && !done ? '<span class="chip coral">' + icon('sparkles') + ' Sugerida</span>' : '') +
            '</div>' +
          '</div>' +
          '<h3>' + esc(sc.title) + '</h3>' +
          '<p class="scenario-short">' + esc(sc.short) + '</p>' +
          '<p class="scenario-place">' + icon('map') + ' ' + esc(sc.place) + (unit ? ' · Unidade ' + unit.order + ' do curso' : '') + '</p>' +
          '<div class="scenario-foot">' +
            '<span class="scenario-meta">' + sc.turns.length + ' turnos · ' + sc.coach.name + ', ' + esc(sc.coach.role.toLowerCase()) + '</span>' +
            '<button type="button" class="btn ' + (done ? 'btn-soft' : 'btn-primary') + ' btn-sm" data-scenario="' + sc.id + '">' + (done ? icon('repeat') + ' Treinar de novo' : icon('play') + ' Conversar') + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    main.innerHTML =
      '<div class="view-head">' +
        '<div>' +
          '<span class="eyebrow">Treinador de conversa</span>' +
          '<h1 class="page-title" style="margin-top:10px">Situações reais, <span class="serif-accent">sem travar</span>.</h1>' +
          '<p class="page-sub">Seis conversas do dia a dia, da viagem e do trabalho. Você escolhe a resposta mais natural, ouve o modelo e recebe uma correção por vez.</p>' +
        '</div>' +
        '<span class="chip lilac">' + icon('message') + ' ' + doneCount + ' de ' + total + ' conversas vividas</span>' +
      '</div>' +
      '<div class="coach-note">' +
        '<span class="coach-note-ico">' + icon('info') + '</span>' +
        '<p><strong>Honestidade em primeiro lugar:</strong> estas conversas são um <strong>simulador pedagógico com roteiro fixo</strong> — não é uma IA generativa. As falas do treinador são pré-escritas e cada resposta sua é avaliada pela naturalidade no contexto. É ótimo para treinar sem medo; não substitui uma conversa livre com uma pessoa.</p>' +
      '</div>' +
      '<div class="scenario-grid">' + cards + '</div>' +
      '<div class="trail-foot" style="margin-top:20px">' +
        '<p><strong>Quer mais desafio?</strong> Depois de conversar, faça a prova de fala da unidade na trilha: você fala por 30 a 45 segundos sem opções prontas.</p>' +
        '<button type="button" class="btn btn-light" data-action="go-trail">Ir para a trilha ' + icon('arrow-right', 'arrow') + '</button>' +
      '</div>';

    F.$$('[data-scenario]', main).forEach(function (btn) {
      btn.addEventListener('click', function () { F.startConversation(btn.getAttribute('data-scenario')); });
    });
    const goTrail = F.$('[data-action="go-trail"]', main);
    if (goTrail) goTrail.addEventListener('click', function () { F.navigate('trilha'); });
  };

  /* ============================================================
     REVISÃO — repetição espaçada (autoavaliação em 4 botões)
     ============================================================ */

  let R = null;

  function fmtDateBR(dateStr) {
    const p = dateStr.split('-');
    return p[2] + '/' + p[1];
  }

  function dueLabel(card) {
    const today = S.todayStr();
    const diff = S.daysBetween(today, card.due);
    if (diff < 0) return { text: diff === -1 ? 'atrasada há 1 dia' : 'atrasada há ' + Math.abs(diff) + ' dias', cls: 'is-late' };
    if (diff === 0) return { text: 'para hoje', cls: 'is-today' };
    if (diff === 1) return { text: 'amanhã', cls: '' };
    return { text: 'em ' + diff + ' dias', cls: '' };
  }

  function intervalLabel(box, grade) {
    const days = [0, 1, 3, 7, 14, 30];
    let d;
    if (grade === 'again') return 'hoje';
    if (grade === 'hard') d = 1;
    else if (grade === 'easy') d = days[Math.min(5, (box || 0) + 2)];
    else d = days[Math.min(5, (box || 0) + 1)];
    return d === 1 ? '1 dia' : d + ' dias';
  }

  function allCards() {
    const st = S.load();
    return Object.keys(st.vocab).map(function (k) { return st.vocab[k]; }).sort(function (a, b) {
      return a.due < b.due ? -1 : a.due > b.due ? 1 : 0;
    });
  }

  function startReview(practice) {
    const st = S.load();
    let cards = S.dueCards();
    if (practice) cards = allCards().slice(0, 8);
    if (!cards.length) { F.toast('Nenhuma carta disponível para revisar agora.'); return; }
    R = {
      active: true,
      queue: cards.slice(),
      total: cards.length,
      uniqueDone: 0,
      graded: {},
      reAdded: {},
      revealed: false,
      results: { again: 0, hard: 0, good: 0, easy: 0 },
      badges: [],
      finished: null,
      startAt: Date.now()
    };
    renderCurrent();
  }

  function renderCurrent() {
    F.refreshChrome();
    F.views.revisao(F.$('#main'));
  }

  F.views.revisao = function (main) {
    /* se o estado foi zerado/trocado (reset, import, demo), a sessão antiga não vale mais */
    if (R) {
      const st = S.load();
      const orphan = !st || (R.active
        ? !R.queue.every(function (c) { return st.vocab[c.id]; })
        : Object.keys(st.vocab).length === 0);
      if (orphan) R = null;
    }
    if (R && R.active) { renderReviewSession(main); return; }
    if (R && R.finished) { renderReviewSummary(main); return; }
    renderReviewLanding(main);
  };

  function renderReviewLanding(main) {
    const st = S.load();
    const cards = allCards();
    const due = S.dueCards();
    const vocabCount = cards.length;
    const mastered = cards.filter(function (c) { return (c.box || 0) >= 4; }).length;
    const nextDue = S.nextDueDate();
    const overdue = due.filter(function (c) { return c.due < S.todayStr(); }).length;

    let hero = '';
    if (vocabCount === 0) {
      hero =
        '<div class="empty-card" style="box-shadow:none;border:0;padding:10px 0">' +
          '<span class="empty-emoji" aria-hidden="true">' + icon('repeat') + '</span>' +
          '<h2 class="section-title" style="font-size:26px">Sua revisão começa com a primeira missão.</h2>' +
          '<p>Cada expressão que aparece nas missões e conversas entra automaticamente nesta fila. Depois o app te pergunta de novo no momento certo — bem quando você está prestes a esquecer.</p>' +
          '<div class="empty-actions">' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="go-trail">' + icon('play') + ' Ir para a trilha</button>' +
            '<button type="button" class="btn btn-ghost" data-action="go-talk">' + icon('message') + ' Ver conversas</button>' +
          '</div>' +
        '</div>';
    } else if (due.length > 0) {
      hero =
        '<div class="review-due-hero">' +
          '<div class="review-due-num"><strong>' + due.length + '</strong><span>' + F.plural(due.length, 'carta pronta', 'cartas prontas') + ' hoje</span></div>' +
          '<div class="review-due-copy">' +
            '<h2 class="section-title" style="font-size:26px">Bora puxar da memória?</h2>' +
            '<p>São cerca de ' + Math.max(1, Math.ceil(due.length * 0.4)) + ' min. Tente dizer em voz alta antes de revelar — o esforço de lembrar é o que fixa.</p>' +
            (overdue > 0 ? '<span class="chip coral">' + icon('clock') + ' ' + overdue + ' ' + F.plural(overdue, 'atrasada', 'atrasadas') + '</span>' : '') +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-lg" data-action="start-review">' + icon('play') + ' Começar revisão</button>' +
        '</div>';
    } else {
      hero =
        '<div class="review-due-hero is-clear">' +
          '<span class="empty-emoji teal" aria-hidden="true">' + icon('check-circle') + '</span>' +
          '<div class="review-due-copy">' +
            '<h2 class="section-title" style="font-size:26px">Tudo em dia por aqui.</h2>' +
            '<p>Você revisou tudo o que estava vencido.' + (nextDue ? ' A próxima leva chega em <strong>' + fmtDateBR(nextDue) + '</strong>.' : '') + ' Se quiser adiantar, dá pra praticar as cartas mais próximas.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-soft btn-lg" data-action="start-practice">' + icon('repeat') + ' Revisar mesmo assim</button>' +
        '</div>';
    }

    const deck = vocabCount > 0
      ? '<section class="panel deck-panel">' +
          '<div class="section-head"><h2 class="section-title">Suas cartas <span style="font-family:var(--font-body);font-size:13px;font-weight:600;color:var(--muted);letter-spacing:0">(' + vocabCount + ')</span></h2><span class="chip">' + icon('chart') + ' <strong style="margin-right:3px">' + mastered + '</strong> consolidadas</span></div>' +
          '<div class="deck-list thin-scroll">' +
            cards.map(function (c) {
              const dl = dueLabel(c);
              return (
                '<div class="deck-row">' +
                  '<div class="deck-main"><strong>' + esc(c.en) + '</strong><span>' + esc(c.pt) + '</span></div>' +
                  '<div class="deck-side">' +
                    '<span class="deck-src">' + esc(c.source || 'Falaí') + ' · ' + S.vocabBoxLabel(c.box) + '</span>' +
                    '<span class="due-chip ' + dl.cls + '">' + dl.text + '</span>' +
                    '<button type="button" class="deck-audio" data-speak="' + esc(c.en) + '" aria-label="Ouvir ' + esc(c.en) + '">' + icon('volume') + '</button>' +
                  '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</section>'
      : '';

    main.innerHTML =
      '<div class="view-head">' +
        '<div>' +
          '<span class="eyebrow">Revisão inteligente</span>' +
          '<h1 class="page-title" style="margin-top:10px">Lembrar é <span class="serif-accent">treinar de novo</span>.</h1>' +
          '<p class="page-sub">Repetição espaçada de verdade: você revisa o que está prestes a esquecer. Quanto mais lembra, mais longe a carta volta — sem vidas, sem punição por errar.</p>' +
        '</div>' +
        '<div class="review-mini-stats">' +
          '<div><strong>' + vocabCount + '</strong><span>cartas no baralho</span></div>' +
          '<div><strong>' + mastered + '</strong><span>consolidadas</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="review-layout">' +
        '<section class="panel review-hero">' + hero + '</section>' +
        '<aside class="panel review-how">' +
          '<h2 class="section-title sm">Como a revisão funciona</h2>' +
          '<ol class="how-mini">' +
            '<li><span class="how-num">1</span><div><strong>Você tenta dizer em inglês</strong><p>Leia a frase em português e fale a versão em inglês em voz alta.</p></div></li>' +
            '<li><span class="how-num teal">2</span><div><strong>Revela e ouve a resposta</strong><p>Compare com a frase modelo e ouça a pronúncia quantas vezes quiser.</p></div></li>' +
            '<li><span class="how-num lilac">3</span><div><strong>Diz como foi e o app agenda</strong><p>“De novo” volta hoje; “Bom” e “Fácil” empurram a carta para 3, 7, 14 ou 30 dias.</p></div></li>' +
          '</ol>' +
          '<p class="review-note">' + icon('info') + ' A autoavaliação honesta é parte do método: o intervalo só funciona se você marcar com sinceridade.</p>' +
        '</aside>' +
      '</div>' +
      deck;

    const start = F.$('[data-action="start-review"]', main);
    if (start) start.addEventListener('click', function () { startReview(false); });
    const practice = F.$('[data-action="start-practice"]', main);
    if (practice) practice.addEventListener('click', function () { startReview(true); });
    const goTrail = F.$('[data-action="go-trail"]', main);
    if (goTrail) goTrail.addEventListener('click', function () { F.navigate('trilha'); });
    const goTalk = F.$('[data-action="go-talk"]', main);
    if (goTalk) goTalk.addEventListener('click', function () { F.navigate('conversar'); });
    F.$$('[data-speak]', main).forEach(function (btn) {
      btn.addEventListener('click', function () { F.speak(btn.getAttribute('data-speak')); });
    });
  }

  function renderReviewSession(main) {
    const card = R.queue[0];
    const pct = Math.round((R.uniqueDone / R.total) * 100);
    const box = card.box || 0;
    const remaining = R.queue.length;

    const gradeButtons = [
      { id: 'again', label: 'De novo', icon: 'rotate', sub: intervalLabel(box, 'again') },
      { id: 'hard', label: 'Difícil', icon: 'repeat', sub: intervalLabel(box, 'hard') },
      { id: 'good', label: 'Bom', icon: 'check', sub: intervalLabel(box, 'good') },
      { id: 'easy', label: 'Fácil', icon: 'zap', sub: intervalLabel(box, 'easy') }
    ].map(function (g) {
      return '<button type="button" class="grade-btn grade-' + g.id + '" data-grade="' + g.id + '">' + icon(g.icon) + '<strong>' + g.label + '</strong><small>' + g.sub + '</small></button>';
    }).join('');

    main.innerHTML =
      '<div class="review-stage">' +
        '<div class="review-top">' +
          '<button type="button" class="btn-icon" data-action="review-exit" aria-label="Sair da revisão">' + icon('x') + '</button>' +
          '<div class="trail-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + R.total + '" aria-valuenow="' + R.uniqueDone + '" aria-label="Progresso da revisão"><i style="width:' + pct + '%"></i></div>' +
          '<span class="review-count">' + R.uniqueDone + ' de ' + R.total + ' · restam ' + remaining + '</span>' +
        '</div>' +
        '<div class="flashcard' + (R.revealed ? ' is-revealed' : '') + '">' +
          '<div class="flash-top">' +
            '<span class="chip lilac">' + icon('book') + ' ' + esc(card.source || 'Falaí') + '</span>' +
            '<span class="flash-box">Caixa ' + box + ' · ' + S.vocabBoxLabel(box) + '</span>' +
          '</div>' +
          '<div class="flash-prompt">' +
            '<span class="flash-kicker">Diga em inglês</span>' +
            '<p class="flash-pt">' + esc(card.pt) + '</p>' +
            (!R.revealed ? '<p class="flash-hint">' + icon('mic') + ' Tente dizer em voz alta antes de revelar.</p>' : '') +
          '</div>' +
          (!R.revealed
            ? '<button type="button" class="btn btn-ink btn-lg flash-reveal-btn" data-action="reveal">' + icon('eye') + ' Mostrar resposta</button>'
            : '<div class="flash-reveal">' +
                '<span class="flash-kicker ok">' + icon('check') + ' Resposta</span>' +
                '<p class="flash-en">' + esc(card.en) + '</p>' +
                (card.example ? '<p class="flash-example">“' + esc(card.example) + '”</p>' : '') +
                '<button type="button" class="btn btn-soft btn-sm" data-speak="' + esc(card.en) + '">' + icon('volume') + ' Ouvir pronúncia</button>' +
              '</div>') +
          '<p class="flash-note">' + (R.revealed ? 'Com honestidade: você lembrou?' : 'Sem espiar! O esforço de lembrar é o que fixa.') + '</p>' +
        '</div>' +
        (R.revealed ? '<div class="grade-grid" aria-label="Como foi sua memória?">' + gradeButtons + '</div>' : '') +
      '</div>';

    const exit = F.$('[data-action="review-exit"]', main);
    if (exit) exit.addEventListener('click', exitReview);
    const reveal = F.$('[data-action="reveal"]', main);
    if (reveal) reveal.addEventListener('click', function () {
      if (!R) return;
      R.revealed = true;
      renderCurrent();
      const en = F.$('.flash-en', main);
      const st = S.load();
      if (en && st && st.settings.autoplay) F.speak(R.queue[0].en);
    });
    F.$$('[data-speak]', main).forEach(function (btn) {
      btn.addEventListener('click', function () { F.speak(btn.getAttribute('data-speak')); });
    });
    F.$$('[data-grade]', main).forEach(function (btn) {
      btn.addEventListener('click', function () { gradeCurrent(btn.getAttribute('data-grade')); });
    });
  }

  function gradeCurrent(grade) {
    if (!R || !R.active || !R.revealed) return;
    const card = R.queue.shift();
    if (!card) return;
    const out = S.gradeCard(card.id, grade);
    R.results[grade] = (R.results[grade] || 0) + 1;
    if (!R.graded[card.id]) {
      R.graded[card.id] = true;
      R.uniqueDone += 1;
    }
    if (grade === 'again' && !R.reAdded[card.id]) {
      R.reAdded[card.id] = true;
      R.queue.push(card);
    }
    if (out && out.badges) {
      out.badges.forEach(function (b) { if (R.badges.indexOf(b) < 0) R.badges.push(b); });
    }
    R.revealed = false;
    if (!R.queue.length) {
      R.active = false;
      R.finished = { total: R.total, results: Object.assign({}, R.results), badges: R.badges.slice() };
    }
    renderCurrent();
  }

  function exitReview() {
    if (!R) { F.navigate('revisao'); return; }
    const done = R.uniqueDone || 0;
    if (done === 0) {
      R = null;
      renderCurrent();
      return;
    }
    F.confirm({
      title: 'Sair da revisão?',
      message: 'O que você já revisou fica salvo. As cartas restantes continuam esperando na fila.',
      cancelLabel: 'Continuar revisando',
      confirmLabel: 'Sair da revisão'
    }).then(function (ok) {
      if (ok) {
        R = null;
        renderCurrent();
      }
    });
  }

  function renderReviewSummary(main) {
    const f = R.finished;
    const r = f.results;
    const total = f.total;
    const solid = (r.good || 0) + (r.easy || 0);
    const pct = total ? Math.round((solid / total) * 100) : 0;
    let title = 'Revisão concluída!';
    if (pct >= 80) title = 'Memória afiada!';
    else if (pct >= 50) title = 'Boa revisão!';
    const newBadges = (f.badges || []).map(function (id) {
      const b = D.badges.find(function (x) { return x.id === id; });
      return b ? '<span class="chip lemon">' + icon('award') + ' ' + esc(b.title) + '</span>' : '';
    }).join('');
    const dueLeft = S.dueCards().length;
    const nextDue = S.nextDueDate();

    main.innerHTML =
      '<div class="review-stage">' +
        '<div class="panel review-done">' +
          '<span class="done-emoji" aria-hidden="true">🧠</span>' +
          '<span class="done-kicker">Revisão espaçada · ' + new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' }).format(new Date()) + '</span>' +
          '<h1 class="done-title" style="text-align:center">' + esc(title) + '</h1>' +
          '<p class="done-sub" style="text-align:center;margin-inline:auto">Você revisou <strong>' + total + ' ' + F.plural(total, 'carta', 'cartas') + '</strong>. ' +
            (dueLeft > 0 ? 'Ainda restam ' + dueLeft + ' vencidas para hoje.' : nextDue ? 'Próxima leva em ' + fmtDateBR(nextDue) + '.' : '') +
          '</p>' +
          '<div class="review-summary-grid">' +
            '<div class="sum-tile again"><strong>' + (r.again || 0) + '</strong><span>De novo</span><small>voltam hoje</small></div>' +
            '<div class="sum-tile hard"><strong>' + (r.hard || 0) + '</strong><span>Difícil</span><small>amanhã</small></div>' +
            '<div class="sum-tile good"><strong>' + (r.good || 0) + '</strong><span>Bom</span><small>mais espaçadas</small></div>' +
            '<div class="sum-tile easy"><strong>' + (r.easy || 0) + '</strong><span>Fácil</span><small>bem longe</small></div>' +
          '</div>' +
          (newBadges ? '<div class="done-badges" style="justify-content:center"><span class="done-badges-label">' + icon('award') + ' Nova conquista</span>' + newBadges + '</div>' : '') +
          '<div class="done-actions" style="justify-content:center">' +
            '<button type="button" class="btn btn-ghost" data-action="review-landing">Voltar à revisão</button>' +
            (dueLeft > 0
              ? '<button type="button" class="btn btn-primary btn-lg" data-action="review-more">' + icon('repeat') + ' Revisar mais ' + dueLeft + '</button>'
              : '<button type="button" class="btn btn-primary btn-lg" data-action="go-home">Voltar ao início ' + icon('arrow-right', 'arrow') + '</button>') +
          '</div>' +
        '</div>' +
      '</div>';

    const landing = F.$('[data-action="review-landing"]', main);
    if (landing) landing.addEventListener('click', function () { R = null; renderCurrent(); });
    const more = F.$('[data-action="review-more"]', main);
    if (more) more.addEventListener('click', function () { R = null; startReview(false); });
    const home = F.$('[data-action="go-home"]', main);
    if (home) home.addEventListener('click', function () { R = null; F.navigate('inicio'); });
  }
})();
