/* AOBA — Onboarding + diagnóstico */
(function () {
  'use strict';

  const F = window.AOBA;
  const S = F.S;
  const D = F.D;
  const icon = F.icon;
  const esc = F.esc;

  const root = F.$('#onboarding');
  const TOTAL = 5;

  let step = 1;
  let data = null;
  let answers = [null, null];
  let hadExisting = false;
  let committed = null;

  function resetData() {
    step = 1;
    data = { name: '', goal: '', selfLevel: '', dailyMinutes: 10 };
    answers = [null, null];
    committed = null;
    hadExisting = S.exists();
  }

  function placementScore() {
    let correct = 0;
    let answered = 0;
    D.placement.forEach(function (q, i) {
      if (answers[i] !== null) {
        answered += 1;
        if (answers[i] === q.answer) correct += 1;
      }
    });
    return answered ? correct / D.placement.length : 0;
  }

  function placementDone() {
    return answers[0] !== null && answers[1] !== null;
  }

  function previewLevel() {
    return S.levelFor(data.selfLevel || 'basic', placementScore());
  }

  /* ---------- Render ---------- */

  function renderTop() {
    return (
      '<header class="ob-top">' +
        '<a class="ob-brand" href="index.html" aria-label="AOBA — página inicial">' +
          '<span class="brand-slot">' + (window.AOBAIcons ? window.AOBAIcons.brandMark() : '') + '</span>' +
          '<span class="brand-word">aoba<span class="brand-dot">.</span></span>' +
        '</a>' +
        (hadExisting
          ? '<a class="ob-top-link" href="app.html">' + icon('arrow-left') + ' Voltar ao app</a>'
          : '<a class="ob-top-link" href="index.html">' + icon('arrow-left') + ' Voltar ao site</a>') +
      '</header>'
    );
  }

  function renderProgress() {
    if (step > TOTAL) return '';
    let bars = '';
    for (let i = 1; i <= TOTAL; i++) bars += '<span class="' + (i <= step ? 'is-on' : '') + '"></span>';
    return (
      '<div class="ob-progress">' +
        '<div class="ob-bars" aria-hidden="true">' + bars + '</div>' +
        '<span class="ob-step-label">Passo ' + step + ' de ' + TOTAL + '</span>' +
      '</div>'
    );
  }

  function actions(primary, opts) {
    const o = opts || {};
    return (
      '<div class="ob-actions">' +
        (o.back ? '<button type="button" class="btn btn-soft" data-ob-back>' + icon('arrow-left') + (o.backLabel || 'Voltar') + '</button>' : '') +
        (o.extra || '') +
        '<span class="ob-spacer"></span>' +
        (o.skip ? '<button type="button" class="ob-skip" data-ob-skip>' + o.skip + '</button>' : '') +
        '<button type="button" class="btn btn-primary btn-lg" data-ob-next id="obNext"' + (o.disabled ? ' disabled' : '') + '>' + primary + ' ' + icon('arrow-right', 'arrow') + '</button>' +
      '</div>'
    );
  }

  function stepName() {
    return (
      '<div class="ob-card" tabindex="-1">' +
        '<span class="ob-kicker">Seu plano</span>' +
        '<h1 class="ob-title">Vamos destravar o seu <em>inglês</em>.</h1>' +
        '<p class="ob-sub">Sem vidas, sem energia, sem XP. Aqui você fala desde o primeiro dia — e nós só pedimos uma coisa: seu nome.</p>' +
        '<div class="ob-body">' +
          '<label class="ob-kicker" for="obName" style="display:block;margin-bottom:8px;color:var(--ink-soft)">Como podemos te chamar?</label>' +
          '<input class="ob-input" id="obName" type="text" maxlength="30" autocomplete="given-name" placeholder="Seu primeiro nome" value="' + esc(data.name) + '">' +
          '<p class="ob-field-hint">Só pra deixar o app com a sua cara. Nada é enviado pra internet.</p>' +
        '</div>' +
        actions('Continuar', { disabled: !data.name.trim() }) +
      '</div>'
    );
  }

  function stepGoal() {
    const cards = D.goals.map(function (g) {
      const sel = data.goal === g.id;
      return (
        '<button type="button" class="choice-card' + (sel ? ' is-selected' : '') + '" data-ob-goal="' + g.id + '" aria-pressed="' + sel + '">' +
          '<span class="choice-check" aria-hidden="true">' + icon('check') + '</span>' +
          '<span class="choice-emoji" aria-hidden="true">' + g.emoji + '</span>' +
          '<strong>' + esc(g.label) + '</strong>' +
          '<span>' + esc(g.desc) + '</span>' +
        '</button>'
      );
    }).join('');
    return (
      '<div class="ob-card" tabindex="-1">' +
        '<span class="ob-kicker">Objetivo</span>' +
        '<h1 class="ob-title">Pra que você quer falar inglês?</h1>' +
        '<p class="ob-sub">A trilha é a mesma pra todo mundo, mas o app puxa exemplos e conversas pro seu contexto.</p>' +
        '<div class="ob-body"><div class="ob-grid">' + cards + '</div></div>' +
        actions('Continuar', { back: true, disabled: !data.goal }) +
      '</div>'
    );
  }

  function stepLevel() {
    const cards = D.levels.map(function (lv) {
      const sel = data.selfLevel === lv.id;
      return (
        '<button type="button" class="choice-card' + (sel ? ' is-selected' : '') + '" data-ob-level="' + lv.id + '" aria-pressed="' + sel + '">' +
          '<span class="choice-check" aria-hidden="true">' + icon('check') + '</span>' +
          '<strong>' + esc(lv.label) + '</strong>' +
          '<span>' + esc(lv.desc) + '</span>' +
        '</button>'
      );
    }).join('');
    return (
      '<div class="ob-card" tabindex="-1">' +
        '<span class="ob-kicker">Seu momento</span>' +
        '<h1 class="ob-title">Onde você está hoje?</h1>' +
        '<p class="ob-sub">Sem pegadinha: escolha como você se sente falando. O diagnóstico no final ajusta o ponto de partida.</p>' +
        '<div class="ob-body"><div class="ob-grid">' + cards + '</div></div>' +
        actions('Continuar', { back: true, disabled: !data.selfLevel }) +
      '</div>'
    );
  }

  function stepMinutes() {
    const cards = D.minutesOptions.map(function (m) {
      const sel = Number(data.dailyMinutes) === m.value;
      return (
        '<button type="button" class="choice-card center' + (sel ? ' is-selected' : '') + '" data-ob-minutes="' + m.value + '" aria-pressed="' + sel + '">' +
          '<span class="choice-check" aria-hidden="true">' + icon('check') + '</span>' +
          '<span class="choice-emoji" aria-hidden="true">' + icon('clock') + '</span>' +
          '<span class="choice-num">' + m.value + ' <small>min</small></span>' +
          '<span>' + esc(m.desc) + '</span>' +
        '</button>'
      );
    }).join('');
    return (
      '<div class="ob-card" tabindex="-1">' +
        '<span class="ob-kicker">Rotina</span>' +
        '<h1 class="ob-title">Quanto tempo por dia?</h1>' +
        '<p class="ob-sub">A gente monta um plano de acordo com o seu tempo real. Dá pra mudar quando quiser.</p>' +
        '<div class="ob-body"><div class="ob-grid four">' + cards + '</div>' +
          '<p class="ob-field-hint" style="margin-top:16px">Constância bate intensidade: 10 minutinhos por dia já mudam a chave da fala.</p>' +
        '</div>' +
        actions('Continuar', { back: true }) +
      '</div>'
    );
  }

  function placementQuestion(q, i) {
    const chosen = answers[i];
    const locked = chosen !== null;
    const letters = ['A', 'B', 'C', 'D'];
    const opts = q.options.map(function (opt, oi) {
      let cls = 'pq-option';
      if (locked) {
        if (oi === q.answer) cls += ' is-correct';
        else if (oi === chosen) cls += ' is-wrong';
      }
      return (
        '<button type="button" class="' + cls + '" data-pq="' + i + '" data-opt="' + oi + '"' + (locked ? ' disabled' : '') + '>' +
          '<span class="pq-letter">' + letters[oi] + '</span>' +
          '<span>' + esc(opt) + '</span>' +
        '</button>'
      );
    }).join('');
    let feedback = '';
    if (locked) {
      const ok = chosen === q.answer;
      const fb = q.explain || '';
      feedback = '<p class="pq-feedback' + (ok ? '' : ' is-wrong') + '">' + (ok ? '<strong>Isso! </strong>' : '<strong>Quase. </strong>') + esc(fb) + '</p>';
    }
    return (
      '<div class="pq">' +
        '<span class="pq-label">Pergunta ' + (i + 1) + ' de ' + D.placement.length + '</span>' +
        (q.audio
          ? '<div class="pq-audio">' +
              '<button type="button" class="btn btn-soft btn-sm" data-speak="' + esc(q.audio) + '">' + icon('volume') + ' Ouvir em inglês</button>' +
              '<button type="button" class="btn-icon" data-speak="' + esc(q.audio) + '" data-slow="1" aria-label="Ouvir devagar" title="Ouvir devagar">' + icon('headphones') + '</button>' +
            '</div>'
          : '') +
        '<p class="pq-q">' + esc(q.question) + '</p>' +
        '<div class="pq-options">' + opts + '</div>' +
        feedback +
      '</div>'
    );
  }

  function stepPlacement() {
    const done = placementDone();
    const score = placementScore();
    const correct = Math.round(score * D.placement.length);
    return (
      '<div class="ob-card" tabindex="-1">' +
        '<span class="ob-kicker">Diagnóstico rápido</span>' +
        '<h1 class="ob-title">Duas perguntinhas pra calibrar.</h1>' +
        '<p class="ob-sub">Não vale nota. Se errar, o app explica e você já aprende uma expressão aqui mesmo.</p>' +
        '<div class="ob-body">' +
          D.placement.map(placementQuestion).join('') +
          (done
            ? '<div class="ob-result">' +
                '<span class="level-badge">' + previewLevel() + '</span>' +
                '<div><strong>Seu ponto de partida: ' + previewLevel() + '</strong>' +
                '<p>' + correct + ' de ' + D.placement.length + ' no diagnóstico. ' + esc(F.levelLong(previewLevel())) + '</p></div>' +
              '</div>'
            : '') +
        '</div>' +
        actions(done ? 'Ver meu plano' : 'Responda as duas', { back: true, skip: done ? '' : 'Pular diagnóstico', disabled: !done }) +
      '</div>'
    );
  }

  function stepFinish() {
    const st = committed || S.load();
    const user = st.user;
    const next = S.nextNode();
    const nextInfo = next ? S.getNodeInfo(next.id) : null;
    const goal = F.goalById(user.goal);
    return (
      '<div class="ob-card ob-finish" tabindex="-1">' +
        '<span class="ob-finish-icon" aria-hidden="true">' + icon('check') + '</span>' +
        '<span class="ob-kicker">Tudo pronto' + (user.name ? ', ' + esc(user.name) : '') + '</span>' +
        '<h1 class="ob-title">Seu plano tá <em>no ar</em>.</h1>' +
        '<p class="ob-sub">' + esc(D.minutesOptions.find(function (m) { return Number(m.value) === Number(user.dailyMinutes); })?.desc || 'No seu ritmo') + ': cerca de ' + user.dailyMinutes + ' min por dia, com ponto de partida em ' + esc(user.level) + '.</p>' +
        '<div class="ob-summary">' +
          '<span class="chip ink">' + icon('target') + ' ' + esc(goal.label) + '</span>' +
          '<span class="chip teal">' + icon('chart') + ' Ponto de partida ' + esc(user.level) + '</span>' +
          '<span class="chip lemon">' + icon('clock') + ' ' + user.dailyMinutes + ' min/dia</span>' +
        '</div>' +
        (next
          ? '<div class="ob-next">' +
              '<span class="ob-next-emoji" aria-hidden="true">' + nextInfo.unit.emoji + '</span>' +
              '<div><small>Sua primeira missão</small><strong>' + esc(next.title) + '</strong><span>' + esc(next.subtitle || next.canDo) + '</span></div>' +
            '</div>'
          : '') +
        '<div class="ob-actions" style="justify-content:center;width:100%">' +
          '<button type="button" class="btn btn-ghost btn-lg" data-ob-enter>Ver meu painel</button>' +
          '<button type="button" class="btn btn-primary btn-lg" data-ob-start ' + (next ? '' : 'disabled') + '>' + icon('mic') + ' Começar minha primeira missão</button>' +
        '</div>' +
        '<p class="ob-tail">Tudo fica salvo somente neste navegador (localStorage). Sem cadastro, sem e-mail, sem senha.</p>' +
      '</div>'
    );
  }

  function render(focusName) {
    if (!root) return;
    let body = '';
    if (step === 1) body = stepName();
    else if (step === 2) body = stepGoal();
    else if (step === 3) body = stepLevel();
    else if (step === 4) body = stepMinutes();
    else if (step === 5) body = stepPlacement();
    else body = stepFinish();

    root.innerHTML =
      renderTop() +
      '<div class="ob-wrap">' +
        (hadExisting && step <= TOTAL
          ? '<div class="ob-existing">' + icon('info') + '<span>Você já tem um plano salvo. Concluir este diagnóstico vai <strong>substituir</strong> seus dados atuais.</span> <a href="app.html">Voltar ao app</a></div>'
          : '') +
        renderProgress() +
        body +
      '</div>';

    const card = F.$('.ob-card', root);
    if (card && !focusName) card.focus({ preventScroll: true });
    if (focusName) {
      const input = F.$('#obName', root);
      if (input) {
        input.focus({ preventScroll: true });
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }
    bind();
  }

  /* ---------- Events (rebound after each render) ---------- */

  function bind() {
    const next = F.$('#obNext', root);
    if (next) next.addEventListener('click', onNext);

    F.$$('[data-ob-back]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (step > 1) { step -= 1; render(); }
      });
    });

    const nameInput = F.$('#obName', root);
    if (nameInput) {
      nameInput.addEventListener('input', function () {
        data.name = nameInput.value;
        const btn = F.$('#obNext', root);
        if (btn) btn.disabled = !data.name.trim();
      });
      nameInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          onNext();
        }
      });
    }

    F.$$('[data-ob-goal]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        data.goal = btn.getAttribute('data-ob-goal');
        render();
      });
    });

    F.$$('[data-ob-level]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        data.selfLevel = btn.getAttribute('data-ob-level');
        render();
      });
    });

    F.$$('[data-ob-minutes]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        data.dailyMinutes = Number(btn.getAttribute('data-ob-minutes'));
        render();
      });
    });

    F.$$('[data-pq]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        const qi = Number(btn.getAttribute('data-pq'));
        if (answers[qi] !== null) return;
        answers[qi] = Number(btn.getAttribute('data-opt'));
        render();
        const fb = F.$$('.pq', root)[qi];
        if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    });

    F.$$('[data-speak]', root).forEach(function (btn) {
      btn.addEventListener('click', function () {
        F.speak(btn.getAttribute('data-speak'), { rate: btn.getAttribute('data-slow') ? 0.62 : null });
      });
    });

    const skip = F.$('[data-ob-skip]', root);
    if (skip) {
      skip.addEventListener('click', function () {
        answers = [null, null];
        commit();
      });
    }

    const enter = F.$('[data-ob-enter]', root);
    if (enter) enter.addEventListener('click', function () { leave(false); });

    const start = F.$('[data-ob-start]', root);
    if (start) start.addEventListener('click', function () { leave(true); });
  }

  function onNext() {
    if (step === 1) {
      if (!data.name.trim()) return;
      data.name = data.name.trim().slice(0, 30);
      step = 2;
      render();
    } else if (step === 2) {
      if (!data.goal) return;
      step = 3;
      render();
    } else if (step === 3) {
      if (!data.selfLevel) return;
      step = 4;
      render();
    } else if (step === 4) {
      step = 5;
      render();
    } else if (step === 5) {
      if (!placementDone()) return;
      commit();
    }
  }

  function commit() {
    if (hadExisting) S.reset();
    committed = S.create({
      name: data.name || 'Você',
      goal: data.goal || 'daily',
      dailyMinutes: data.dailyMinutes || 10,
      selfLevel: data.selfLevel || 'basic',
      placementScore: placementScore(),
      level: previewLevel()
    });
    step = TOTAL + 1;
    render();
    window.scrollTo(0, 0);
  }

  function leave(startFirst) {
    const st = committed || S.load();
    F.finishOnboarding(st, { startFirst: !!startFirst });
  }

  /* ---------- Public API ---------- */

  F.openOnboarding = function () {
    resetData();
    if (root) root.hidden = false;
    const shell = F.$('#shell');
    if (shell) shell.hidden = true;
    F.stopSpeaking();
    render(true);
    window.scrollTo(0, 0);
  };

  F.hideOnboarding = function () {
    if (root) root.hidden = true;
  };
})();
