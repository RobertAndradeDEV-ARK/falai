/* Falaí — App shell, router, dashboard (início) & trilha */
(function () {
  'use strict';

  const F = window.Falai;
  const S = F.S;
  const D = F.D;
  const icon = F.icon;
  const esc = F.esc;

  F.views = {};

  const ROUTES = ['inicio', 'trilha', 'conversar', 'revisao', 'progresso', 'ajustes'];
  const TITLES = {
    inicio: 'Início',
    trilha: 'Sua trilha',
    conversar: 'Treinador de conversa',
    revisao: 'Revisão inteligente',
    progresso: 'Seu progresso',
    ajustes: 'Ajustes'
  };
  const NAV = [
    { id: 'inicio', label: 'Início', icon: 'home' },
    { id: 'trilha', label: 'Trilha', icon: 'map' },
    { id: 'conversar', label: 'Conversar', icon: 'message' },
    { id: 'revisao', label: 'Revisão', icon: 'repeat', badge: 'due' },
    { id: 'progresso', label: 'Progresso', icon: 'chart' },
    { id: 'ajustes', label: 'Ajustes', icon: 'settings' }
  ];
  const BOTTOM = ['inicio', 'trilha', 'conversar', 'revisao', 'progresso'];

  let currentView = 'inicio';

  function viewFromHash() {
    const raw = (location.hash || '').replace(/^#\/?/, '').split('?')[0].toLowerCase();
    return ROUTES.indexOf(raw) >= 0 ? raw : 'inicio';
  }

  F.currentView = function () { return currentView; };

  /* ---------- Chrome (sidebar, topbar, bottom nav, demo banner) ---------- */

  F.refreshChrome = function () {
    const st = S.load();
    if (!st) return;
    const due = S.dueCards().length;
    const streak = S.displayStreak();
    const initial = esc((st.user.name || 'V').trim().charAt(0).toUpperCase());

    /* side nav */
    const sideNav = F.$('#sideNav');
    if (sideNav) {
      sideNav.innerHTML = NAV.map(function (item) {
        const active = item.id === currentView;
        const badge = item.badge === 'due' && due > 0 ? '<span class="nav-count">' + due + '</span>' : '';
        return '<a class="side-link' + (active ? ' is-active' : '') + '" href="#' + item.id + '"' + (active ? ' aria-current="page"' : '') + '>' + icon(item.icon) + '<span>' + item.label + '</span>' + badge + '</a>';
      }).join('');
    }

    /* side tip of the day */
    const tipEl = F.$('#sideTip');
    if (tipEl) {
      const now = new Date();
      const start = new Date(now.getFullYear(), 0, 0);
      const dayOfYear = Math.floor((now - start) / 86400000);
      const tip = D.tips[dayOfYear % D.tips.length];
      tipEl.innerHTML = '<span class="tip-label">' + icon('lightbulb') + ' Dica do dia</span>' + esc(tip);
    }

    /* side user */
    const userEl = F.$('#sideUser');
    if (userEl) {
      userEl.innerHTML =
        '<a href="#ajustes" class="side-user" style="padding:0;background:none" aria-label="Abrir ajustes">' +
          '<span class="avatar">' + initial + '</span>' +
          '<div><strong>' + esc(st.user.name) + '</strong><span>' + esc(st.user.level) + ' · ' + esc(F.goalById(st.user.goal).label) + '</span></div>' +
        '</a>';
      userEl.className = '';
    }

    /* top bar */
    const titleEl = F.$('#topTitle');
    if (titleEl) titleEl.textContent = TITLES[currentView] || 'Falaí';
    document.title = (TITLES[currentView] || 'Início') + ' · Falaí';

    const actionsEl = F.$('#topActions');
    if (actionsEl) {
      actionsEl.innerHTML =
        '<a class="top-chip streak" href="#progresso" title="Sua sequência de dias praticando">' + icon('flame') + ' <span>' + streak + '</span></a>' +
        '<a class="top-chip review' + (due > 0 ? ' has-due' : '') + '" href="#revisao" title="Cartas para revisar hoje">' + icon('repeat') + ' <span>' + (due > 0 ? due + ' para revisar' : 'Revisão em dia') + '</span></a>' +
        '<a class="top-avatar" href="#ajustes" aria-label="Ajustes e perfil">' + initial + '</a>';
    }

    /* demo banner */
    const banner = F.$('#demoBanner');
    if (banner) {
      if (st.isDemo) {
        banner.hidden = false;
        banner.innerHTML =
          icon('sparkles') +
          '<p><strong>Modo demonstração.</strong> Estes dados são um exemplo (Marina, A2) para você explorar o app inteiro.</p>' +
          '<button type="button" class="btn btn-ink" data-action="create-own">Criar meu plano</button>';
        const btn = F.$('[data-action="create-own"]', banner);
        if (btn) btn.addEventListener('click', function () { F.openOnboarding(); });
      } else {
        banner.hidden = true;
        banner.innerHTML = '';
      }
    }

    /* bottom nav */
    const bottomEl = F.$('#bottomNav');
    if (bottomEl) {
      bottomEl.innerHTML = BOTTOM.map(function (id) {
        const item = NAV.find(function (n) { return n.id === id; });
        const active = id === currentView;
        const badge = id === 'revisao' && due > 0 ? '<span class="bottom-count">' + due + '</span>' : '';
        return '<a class="bottom-link' + (active ? ' is-active' : '') + '" href="#' + id + '"' + (active ? ' aria-current="page"' : '') + '>' +
          '<span class="bottom-ico">' + icon(item.icon) + badge + '</span><span>' + item.label + '</span></a>';
      }).join('');
    }
  };

  /* ---------- Router ---------- */

  F.renderRoute = function (opts) {
    const st = S.load();
    if (!st) return;
    let view = viewFromHash();
    if (opts && opts.view) view = opts.view;
    const prev = currentView;
    currentView = view;
    F.refreshChrome();
    const main = F.$('#main');
    if (!main) return;
    const renderer = F.views[view];
    if (renderer) renderer(main, { changed: prev !== view || (opts && opts.force) });
    if (opts && opts.scroll) window.scrollTo(0, 0);
  };

  F.navigate = function (view) {
    if (ROUTES.indexOf(view) < 0) view = 'inicio';
    if ((location.hash || '') === '#' + view) {
      F.renderRoute({ force: true, scroll: true });
    } else {
      location.hash = view;
    }
  };

  F.onFocusClosed = function () {
    const shell = F.$('#shell');
    if (!shell || shell.hidden) return;
    F.renderRoute({ force: true });
  };

  /* chamado pelos players ao registrar conclusão — mantém o chrome de fundo em dia */
  F.onLessonFinished = function () {
    if (F.isFocusOpen && F.isFocusOpen()) F.refreshChrome();
  };

  F.enterApp = function (st) {
    F.hideOnboarding();
    if (F.hydrate) F.hydrate(document);
    const shell = F.$('#shell');
    if (shell) shell.hidden = false;
    currentView = '';
    F.renderRoute({ force: true, scroll: true });
  };

  F.finishOnboarding = function (st, opts) {
    try { history.replaceState(null, '', location.pathname + location.search + '#inicio'); } catch (err) { location.hash = 'inicio'; }
    F.enterApp(st);
    F.toast('Plano criado! Bons estudos, ' + st.user.name + '.');
    if (opts && opts.startFirst) {
      const first = S.nextNode();
      if (first) {
        if (first.type === 'challenge') F.startChallenge(first.id);
        else F.startLesson(first.id);
      }
    }
  };

  /* ---------- Shared partial renderers ---------- */

  function recentRows(recent, limit) {
    const items = (recent || []).slice(0, limit || 4);
    if (!items.length) return '<p class="empty-mini">Sua primeira missão vai aparecer aqui.</p>';
    return items.map(function (r) {
      const ico = r.type === 'conversation' ? 'message' : r.type === 'challenge' ? 'mic' : 'book';
      const tone = r.color || 'coral';
      return (
        '<div class="recent-row">' +
          '<span class="recent-ico tone-' + tone + '">' + icon(ico) + '</span>' +
          '<div style="min-width:0"><strong>' + esc(r.title) + '</strong><span>' + esc(r.detail || r.unit || '') + '</span></div>' +
          '<span class="recent-time">' + F.relativeTime(r.at) + '</span>' +
        '</div>'
      );
    }).join('');
  }

  function nodeDuration(node) {
    return node.type === 'challenge' ? node.seconds + 's falando' : node.duration + ' min';
  }

  /* ---------- Home ---------- */

  F.views.inicio = function (main) {
    const st = S.load();
    const user = st.user;
    const due = S.dueCards().length;
    const vocabCount = Object.keys(st.vocab).length;
    const next = S.nextNode();
    const overall = S.overallProgress();
    const streak = S.displayStreak();
    const todayAct = st.activity[S.todayStr()] || {};
    const week = S.last7Days();
    const weekMinutes = Math.round(week.reduce(function (a, d) { return a + d.minutes; }, 0));
    const goal = F.goalById(user.goal);
    const convs = D.scenarios;
    const recSc = convs.find(function (s) { return !(st.conversations[s.id] && st.conversations[s.id].done); }) || convs[0];

    const missionDone = (todayAct.lessons || 0) > 0;
    const reviewDone = due === 0 && ((todayAct.reviews || 0) > 0 || vocabCount === 0);
    const convoDone = (todayAct.conversations || 0) > 0;
    const planDone = [missionDone, reviewDone && vocabCount > 0, convoDone].filter(Boolean).length;

    const subText = !next
      ? 'Você concluiu a trilha inteira! Continue revisando e puxando conversa pra manter a fala afiada.'
      : missionDone
        ? 'Você já praticou hoje. Se quiser, dá um gás na revisão ou puxa uma conversa — sem pressão.'
        : 'Seu plano de hoje leva cerca de ' + user.dailyMinutes + ' min: uma missão curta, revisão e uma conversa. ' + goal.emoji + ' Foco em ' + goal.label.toLowerCase() + '.';

    /* continue card */
    let continueHtml = '';
    if (next) {
      const info = S.getNodeInfo(next.id);
      const unit = info.unit;
      const up = S.unitProgress(unit.id);
      const isChallenge = next.type === 'challenge';
      const title = isChallenge ? next.subtitle : next.title;
      const cta = isChallenge ? 'Fazer prova de fala' : (overall.done === 0 ? 'Começar primeira missão' : 'Continuar missão');
      continueHtml =
        '<article class="continue-card">' +
          '<div class="continue-top">' +
            '<span class="continue-eyebrow">' + icon(isChallenge ? 'award' : 'zap') + (isChallenge ? ' Prova de fala' : ' Próxima missão') + '</span>' +
            '<span class="unit-pill tone-' + unit.color + '">' + unit.emoji + ' ' + esc(unit.title) + ' · ' + esc(unit.level) + '</span>' +
          '</div>' +
          '<h2 class="continue-title">' + esc(title) + '</h2>' +
          '<p class="continue-cando">' + icon('target') + '<span>Consigo: ' + esc(next.canDo) + '</span></p>' +
          '<div class="continue-meta">' +
            '<span class="meta-chip">' + icon('clock') + ' ' + nodeDuration(next) + '</span>' +
            '<span class="meta-chip">' + icon(isChallenge ? 'mic' : 'book') + ' ' + (isChallenge ? 'Prova de fala' : 'Missão de fala') + '</span>' +
            '<span class="meta-chip">' + icon('map') + ' Unidade ' + unit.order + ' de 5 · ' + up.done + ' de ' + up.total + ' feitas</span>' +
          '</div>' +
          '<div class="continue-actions">' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="start-next">' + icon(isChallenge ? 'mic' : 'play') + ' ' + cta + '</button>' +
          '</div>' +
        '</article>';
    } else {
      continueHtml =
        '<article class="continue-card">' +
          '<div class="continue-top">' +
            '<span class="continue-eyebrow">' + icon('trophy') + ' Trilha completa</span>' +
            '<span class="unit-pill tone-lemon">' + overall.done + ' de ' + overall.total + ' etapas</span>' +
          '</div>' +
          '<h2 class="continue-title">Você destravou a trilha inteira.</h2>' +
          '<p class="continue-cando">' + icon('target') + '<span>Agora é manter a voz viva: revise suas cartas e repita as conversas sempre que puder.</span></p>' +
          '<div class="continue-actions">' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="go-review">' + icon('repeat') + ' Revisar cartas</button>' +
            '<button type="button" class="btn btn-ghost btn-lg" style="--btn-fg:var(--paper);--btn-border:rgba(255,255,255,.3)" data-action="go-talk">' + icon('message') + ' Conversar</button>' +
          '</div>' +
        '</article>';
    }

    /* today plan */
    const planHtml =
      '<aside class="plan-card">' +
        '<div class="plan-head">' +
          '<h2 class="section-title">Seu plano de hoje</h2>' +
          '<span class="plan-date">' + new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date()).replace('.', '') + '</span>' +
        '</div>' +
        '<div class="plan-list">' +
          '<button type="button" class="plan-row' + (missionDone ? ' is-done' : '') + '" data-action="plan-mission">' +
            '<span class="plan-ico">' + icon('zap') + '</span>' +
            '<span class="plan-text"><strong>' + (next ? 'Missão: ' + esc(next.type === 'challenge' ? next.subtitle : next.title) : 'Trilha completa') + '</strong><span>' + (missionDone ? 'Missão de hoje feita' : next ? nodeDuration(next) + ' de prática de fala' : 'Continue praticando na revisão') + '</span></span>' +
            '<span class="plan-state">' + icon(missionDone ? 'check' : 'chevron-right') + '</span>' +
          '</button>' +
          '<button type="button" class="plan-row' + (reviewDone && vocabCount > 0 ? ' is-done' : '') + '" data-action="plan-review">' +
            '<span class="plan-ico lilac">' + icon('repeat') + '</span>' +
            '<span class="plan-text"><strong>' + (vocabCount === 0 ? 'Revisão espaçada' : due > 0 ? 'Revisar ' + due + ' ' + F.plural(due, 'carta', 'cartas') : 'Revisão em dia') + '</strong><span>' + (vocabCount === 0 ? 'Aparece depois da primeira missão' : due > 0 ? 'Cerca de ' + Math.max(1, Math.ceil(due * 0.4)) + ' min · repita e confira' : 'Nada vencido agora. Próxima revisão em breve.') + '</span></span>' +
            '<span class="plan-state">' + icon(reviewDone && vocabCount > 0 ? 'check' : 'chevron-right') + '</span>' +
          '</button>' +
          '<button type="button" class="plan-row' + (convoDone ? ' is-done' : '') + '" data-action="plan-talk">' +
            '<span class="plan-ico teal">' + icon('message') + '</span>' +
            '<span class="plan-text"><strong>' + (convoDone ? 'Conversa de hoje feita' : 'Conversa: ' + esc(recSc.title)) + '</strong><span>' + (convoDone ? 'Pode treinar outra ou repetir' : recSc.emoji + ' ' + esc(recSc.place) + ' · ' + recSc.level) + '</span></span>' +
            '<span class="plan-state">' + icon(convoDone ? 'check' : 'chevron-right') + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="plan-foot"><span><strong>' + planDone + ' de 3</strong> hábitos de hoje</span><span>' + (planDone >= 3 ? 'Dia completo! 🎉' : planDone > 0 ? 'Já começou — continue' : 'Comece pela missão') + '</span></div>' +
      '</aside>';

    /* stats */
    const statsHtml =
      '<div class="stat-grid">' +
        '<div class="stat-card"><span class="stat-ico coral">' + icon('flame') + '</span><div><strong>' + streak + ' ' + F.plural(streak, 'dia', 'dias') + '</strong><span>' + (streak > 0 && !S.doneToday() ? 'Pratique hoje pra manter' : 'Sequência de prática') + '</span></div></div>' +
        '<div class="stat-card"><span class="stat-ico teal">' + icon('clock') + '</span><div><strong>' + weekMinutes + ' min</strong><span>Últimos 7 dias</span></div></div>' +
        '<div class="stat-card"><span class="stat-ico lilac">' + icon('repeat') + '</span><div><strong>' + st.stats.reviewsTotal + '</strong><span>Cartas revisadas</span></div></div>' +
        '<div class="stat-card"><span class="stat-ico lemon">' + icon('message') + '</span><div><strong>' + st.stats.conversationsDone + '</strong><span>Conversas concluídas</span></div></div>' +
      '</div>';

    /* can-do list */
    const canDoRows = D.units.map(function (unit) {
      const p = S.unitProgress(unit.id);
      const complete = p.done === p.total;
      const started = p.done > 0;
      let statusIco = icon('lock');
      let statusTxt = 'Em breve';
      let cls = '';
      if (complete) { statusIco = icon('check-circle'); statusTxt = 'Consegui'; cls = ' is-done'; }
      else if (started) { statusIco = icon('trending-up'); statusTxt = p.done + ' de ' + p.total; cls = ' is-next'; }
      else if (next && S.getNodeInfo(next.id) && S.getNodeInfo(next.id).unit.id === unit.id) { statusIco = icon('play'); statusTxt = 'Próxima'; cls = ' is-next'; }
      return (
        '<div class="cando-row' + cls + '">' +
          '<span class="cando-emoji" aria-hidden="true">' + unit.emoji + '</span>' +
          '<div><strong>Unidade ' + unit.order + ' · ' + esc(unit.level) + '</strong><p>' + esc(unit.canDo) + '</p></div>' +
          '<span class="cando-status' + (complete ? ' ok' : '') + '">' + statusIco + statusTxt + '</span>' +
        '</div>'
      );
    }).join('');

    main.innerHTML =
      '<section class="home-greeting">' +
        '<span class="eyebrow">Sua área de prática</span>' +
        '<h1 class="page-title" style="margin-top:10px">' + F.greeting() + ', ' + esc(user.name) + '. <span class="serif-accent">Bora falar?</span></h1>' +
        '<p class="page-sub">' + esc(subText) + '</p>' +
      '</section>' +
      '<div class="home-grid">' + continueHtml + planHtml + '</div>' +
      statsHtml +
      '<div class="home-cols">' +
        '<section class="panel">' +
          '<div class="section-head"><h2 class="section-title">Consigo fazer</h2><a class="section-link" href="#progresso">Ver progresso ' + icon('arrow-right') + '</a></div>' +
          '<div class="cando-list">' + canDoRows + '</div>' +
        '</section>' +
        '<section class="panel">' +
          '<div class="section-head"><h2 class="section-title">Últimos passos</h2></div>' +
          '<div class="recent-list">' + recentRows(st.recent, 4) + '</div>' +
        '</section>' +
      '</div>';

    /* bind */
    const startBtn = F.$('[data-action="start-next"]', main);
    if (startBtn) startBtn.addEventListener('click', function () {
      const n = S.nextNode();
      if (!n) return;
      if (n.type === 'challenge') F.startChallenge(n.id);
      else F.startLesson(n.id);
    });
    const goReview = F.$('[data-action="go-review"]', main);
    if (goReview) goReview.addEventListener('click', function () { F.navigate('revisao'); });
    const goTalk = F.$('[data-action="go-talk"]', main);
    if (goTalk) goTalk.addEventListener('click', function () { F.navigate('conversar'); });

    const planMission = F.$('[data-action="plan-mission"]', main);
    if (planMission) planMission.addEventListener('click', function () {
      const n = S.nextNode();
      if (!n) { F.navigate('revisao'); return; }
      if (n.type === 'challenge') F.startChallenge(n.id);
      else F.startLesson(n.id);
    });
    const planReview = F.$('[data-action="plan-review"]', main);
    if (planReview) planReview.addEventListener('click', function () { F.navigate('revisao'); });
    const planTalk = F.$('[data-action="plan-talk"]', main);
    if (planTalk) planTalk.addEventListener('click', function () { F.startConversation(recSc.id); });
  };

  /* ---------- Trilha ---------- */

  F.views.trilha = function (main) {
    const st = S.load();
    const overall = S.overallProgress();
    const next = S.nextNode();

    const unitsHtml = D.units.map(function (unit) {
      const prog = S.unitProgress(unit.id);
      const nodes = S.unitNodes(unit.id).map(function (node, idx) {
        const info = S.getNodeInfo(node.id);
        const status = S.nodeStatus(node.id);
        const rec = st.nodes[node.id] || {};
        const isChallenge = node.type === 'challenge';
        const title = isChallenge ? node.subtitle : node.title;
        const sub = isChallenge ? 'Prova de fala: ' + node.prompt : node.subtitle;
        const kicker = isChallenge
          ? '<span class="kicker-type">' + icon('award') + ' Prova de fala</span><span class="dot"></span>' + node.seconds + 's falando'
          : '<span class="kicker-type">Missão ' + (idx + 1) + '</span><span class="dot"></span>' + node.duration + ' min';
        let num = idx + 1;
        let state = '';
        let numIcon = '';
        if (status === 'done') {
          numIcon = icon('check');
          state = '<span class="node-state">' + icon('check-circle') + (rec.bestScore != null ? rec.bestScore + '%' : 'Feita') + '</span>';
        } else if (status === 'current') {
          numIcon = icon('play');
          state = '<span class="node-state">' + (isChallenge ? 'Fazer prova' : 'Continuar') + ' ' + icon('arrow-right') + '</span>';
        } else {
          numIcon = icon('lock');
          state = '<span class="node-state">' + icon('lock') + ' Bloqueada</span>';
        }
        return (
          '<button type="button" class="node-row is-' + status + '" data-node="' + node.id + '" aria-label="' + esc(title) + (status === 'locked' ? ' (bloqueada)' : '') + '">' +
            '<span class="node-num">' + numIcon + '</span>' +
            '<span class="node-body">' +
              '<span class="node-kicker">' + kicker + '</span>' +
              '<strong>' + esc(title) + '</strong>' +
              '<p>' + esc(sub) + '</p>' +
            '</span>' +
            state +
          '</button>'
        );
      }).join('');

      return (
        '<section class="trail-unit tone-' + unit.color + '" aria-label="Unidade ' + unit.order + ': ' + esc(unit.title) + '">' +
          '<header class="unit-head">' +
            '<span class="unit-emoji" aria-hidden="true">' + unit.emoji + '</span>' +
            '<div class="unit-head-body">' +
              '<div class="unit-meta"><span class="unit-order">Unidade ' + unit.order + '</span><span class="unit-level">' + esc(unit.level) + '</span><span class="unit-level">' + prog.done + ' de ' + prog.total + '</span></div>' +
              '<h3>' + esc(unit.title) + '</h3>' +
              '<p>' + esc(unit.description) + '</p>' +
              '<span class="unit-cando">' + icon('target') + ' Consigo: ' + esc(unit.canDo) + '</span>' +
            '</div>' +
            '<div class="unit-progress"><div class="unit-ring" style="--p:' + prog.percent + '; background: conic-gradient(var(--unit) calc(' + prog.percent + ' * 1%), rgba(22,25,34,.1) 0)"><span>' + prog.percent + '%</span></div><small>' + prog.done + '/' + prog.total + '</small></div>' +
          '</header>' +
          '<div class="unit-nodes">' + nodes + '</div>' +
        '</section>'
      );
    }).join('');

    let footHtml = '';
    if (next) {
      const ni = S.getNodeInfo(next.id);
      footHtml =
        '<div class="trail-foot">' +
          '<p><strong>Próxima parada:</strong> ' + ni.unit.emoji + ' ' + esc(next.type === 'challenge' ? next.subtitle : next.title) + ' <span style="opacity:.7">· ' + esc(ni.unit.title) + '</span></p>' +
          '<button type="button" class="btn btn-primary" data-action="trail-next">' + (next.type === 'challenge' ? 'Fazer prova de fala' : 'Continuar trilha') + ' ' + icon('arrow-right', 'arrow') + '</button>' +
        '</div>';
    } else {
      footHtml =
        '<div class="trail-foot">' +
          '<p><strong>Trilha completa!</strong> Você concluiu as 15 etapas. Agora é revisar e conversar pra manter o inglês na ponta da língua.</p>' +
          '<button type="button" class="btn btn-primary" data-action="trail-progress">Ver meu progresso ' + icon('arrow-right', 'arrow') + '</button>' +
        '</div>';
    }

    main.innerHTML =
      '<div class="view-head">' +
        '<div>' +
          '<span class="eyebrow">Sua trilha</span>' +
          '<h1 class="page-title" style="margin-top:10px">Um passo de cada vez, <span class="serif-accent">falando</span>.</h1>' +
          '<p class="page-sub">São 15 etapas: 10 missões curtas e 5 provas de fala. Cada etapa concluída libera a próxima — sem pressa e sem punição.</p>' +
        '</div>' +
      '</div>' +
      '<div class="trail-summary">' +
        '<strong>' + overall.done + ' de ' + overall.total + ' etapas</strong>' +
        '<div class="trail-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + overall.total + '" aria-valuenow="' + overall.done + '" aria-label="Progresso da trilha"><i style="width:' + overall.percent + '%"></i></div>' +
        '<span>' + overall.percent + '%</span>' +
      '</div>' +
      unitsHtml +
      footHtml;

    const startNode = function (id) {
      const info = S.getNodeInfo(id);
      if (!info) return;
      if (info.node.type === 'challenge') F.startChallenge(id);
      else F.startLesson(id);
    };

    F.$$('[data-node]', main).forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-node');
        const status = S.nodeStatus(id);
        const info = S.getNodeInfo(id);
        if (status === 'locked') {
          const blocker = S.nextNode();
          const label = blocker ? S.nodeTitle(blocker.id) : 'a etapa anterior';
          F.toast('Complete “' + label + '” para desbloquear esta etapa.');
          return;
        }
        startNode(id);
      });
    });
    const trailNext = F.$('[data-action="trail-next"]', main);
    if (trailNext) trailNext.addEventListener('click', function () {
      const n = S.nextNode();
      if (n) startNode(n.id);
    });
    const trailProgress = F.$('[data-action="trail-progress"]', main);
    if (trailProgress) trailProgress.addEventListener('click', function () { F.navigate('progresso'); });
  };

  /* ---------- Boot ---------- */

  F.boot = function () {
    const params = new URLSearchParams(location.search);
    const wantDemo = params.get('demo') === '1';
    const wantOnboarding = params.get('onboarding') === '1';
    let st = S.load();
    let ignoredDemo = false;

    if (wantDemo) {
      if (!st || st.isDemo) st = S.seedDemo();
      else ignoredDemo = true;
    }

    if (wantDemo || wantOnboarding) {
      params.delete('demo');
      params.delete('onboarding');
      const qs = params.toString();
      try {
        history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
      } catch (err) { /* file:// may block — harmless */ }
    }

    if (wantOnboarding || !st) {
      const shell = F.$('#shell');
      if (shell) shell.hidden = true;
      F.openOnboarding();
      return;
    }

    F.enterApp(st);
    if (ignoredDemo) {
      F.toast('Você já tem um plano salvo, então abrimos o seu plano. Para explorar a demo sem perder progresso, use “Carregar dados de demonstração” em Ajustes.');
    }
  };

  document.addEventListener('DOMContentLoaded', F.boot);

  window.addEventListener('hashchange', function () {
    if (F.isFocusOpen()) {
      F.closeFocus();
    }
    if (!S.exists()) return;
    const shell = F.$('#shell');
    if (!shell || shell.hidden) return;
    F.closeModal();
    F.renderRoute({ force: true, scroll: true });
  });

  let lastScroll = 0;
  window.addEventListener('scroll', function () {
    const top = F.$('#topbar');
    if (!top) return;
    const y = window.scrollY || window.pageYOffset || 0;
    if (y > 8 !== lastScroll > 8) {
      top.classList.toggle('is-scrolled', y > 8);
      lastScroll = y;
    }
  }, { passive: true });
})();
