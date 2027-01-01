/* AOBA — Expansão: shell final — rotas, navegação, chrome e ações globais.
   Carregado por último; sobrescreve o roteador/chrome legados sem remover as views antigas. */
(function () {
  'use strict';
  const X = window.AOBAX;
  const F = window.AOBA;
  const Exp = window.AOBAExp;
  const Bank = window.AOBA_Bank;
  const icon = F.icon, esc = F.esc;

  const ROUTES = ['inicio', 'idiomas', 'trilha', 'areas', 'provas', 'exames', 'revisao', 'progresso', 'conversar', 'ajustes', 'trilha-antiga'];
  const TITLES = {
    inicio: 'Início', idiomas: 'Meus idiomas', trilha: 'Trilha', areas: 'Áreas',
    provas: 'Provas', exames: 'Preparação para exames', revisao: 'Central de Revisão',
    progresso: 'Progresso', conversar: 'Conversar', ajustes: 'Ajustes', 'trilha-antiga': 'Trilha antiga (inglês)'
  };
  const NAV = [
    { id: 'inicio', label: 'Início', icon: 'home' },
    { id: 'idiomas', label: 'Meus idiomas', icon: 'globe' },
    { id: 'trilha', label: 'Trilha', icon: 'map' },
    { id: 'areas', label: 'Áreas', icon: 'layers' },
    { id: 'provas', label: 'Provas', icon: 'clipboard' },
    { id: 'exames', label: 'Exames', icon: 'graduation' },
    { id: 'revisao', label: 'Revisão', icon: 'repeat', badge: 'due' },
    { id: 'progresso', label: 'Progresso', icon: 'chart' },
    { id: 'conversar', label: 'Conversar', icon: 'message', enOnly: true },
    { id: 'ajustes', label: 'Ajustes', icon: 'settings' }
  ];
  const BOTTOM = ['inicio', 'trilha', 'provas', 'revisao', 'progresso'];

  let current = 'inicio';
  F.currentView = function () { return current; };

  function viewFromHash() {
    const raw = (location.hash || '').replace(/^#\/?/, '').split('?')[0].toLowerCase();
    return ROUTES.indexOf(raw) >= 0 ? raw : 'inicio';
  }

  /* ---------------- Chrome ---------------- */

  F.refreshChrome = function () {
    const st = F.S.load();
    if (!st) return;
    const lang = Exp.active();
    const cfg = X.cfg(lang);
    const due = Exp.dueItems(lang).length;
    const streak = Exp.langStreak(lang);
    const initial = esc((st.user.name || 'V').trim().charAt(0).toUpperCase());

    const sideNav = F.$('#sideNav');
    if (sideNav) {
      sideNav.innerHTML = NAV.filter(function (n) { return !n.enOnly || lang === 'en'; }).map(function (item) {
        const active = item.id === current;
        const badge = item.badge === 'due' && due > 0 ? '<span class="nav-count">' + due + '</span>' : '';
        return '<a class="side-link' + (active ? ' is-active' : '') + '" href="#' + item.id + '" data-ax="nav" data-href="#' + item.id + '"' + (active ? ' aria-current="page"' : '') + '>' +
          icon(item.icon) + '<span>' + item.label + '</span>' + badge + '</a>';
      }).join('');
    }

    const tipEl = F.$('#sideTip');
    if (tipEl && F.D && F.D.tips) {
      const now = new Date();
      const start = new Date(now.getFullYear(), 0, 0);
      const day = Math.floor((now - start) / 86400000);
      const tip = F.D.tips[day % F.D.tips.length];
      tipEl.innerHTML = '<span class="tip-label">' + icon('lightbulb') + ' Dica do dia</span>' + esc(tip);
    }

    const userEl = F.$('#sideUser');
    if (userEl) {
      userEl.innerHTML =
        '<a href="#idiomas" data-ax="nav" data-href="#idiomas" class="side-user" aria-label="Meus idiomas">' +
          '<span class="avatar">' + initial + '</span>' +
          '<div><strong>' + esc(st.user.name) + '</strong><span>' + esc(cfg.flag + ' ' + cfg.name + ' · ' + X.levelLabel(lang, Exp.ls(lang).level)) + '</span></div>' +
        '</a>';
      userEl.className = '';
    }

    const titleEl = F.$('#topTitle');
    if (titleEl) titleEl.textContent = TITLES[current] || 'AOBA';
    document.title = (TITLES[current] || 'Início') + ' · AOBA';

    const actionsEl = F.$('#topActions');
    if (actionsEl) {
      actionsEl.innerHTML =
        '<a class="top-chip ax-lang-chip" href="#idiomas" data-ax="nav" data-href="#idiomas" title="Trocar idioma">' + esc(cfg.flag) + ' <span>' + esc(cfg.name) + '</span></a>' +
        '<a class="top-chip streak" href="#progresso" data-ax="nav" data-href="#progresso" title="Sequência de prática">' + icon('flame') + ' <span>' + streak + '</span></a>' +
        '<a class="top-chip review' + (due > 0 ? ' has-due' : '') + '" href="#revisao" data-ax="nav" data-href="#revisao" title="Itens para revisar">' + icon('repeat') + ' <span>' + (due > 0 ? due + ' revisar' : 'Revisão em dia') + '</span></a>' +
        '<a class="top-avatar" href="#ajustes" data-ax="nav" data-href="#ajustes" aria-label="Ajustes">' + initial + '</a>';
    }

    const banner = F.$('#demoBanner');
    if (banner) {
      if (st.isDemo) {
        banner.hidden = false;
        banner.innerHTML = icon('sparkles') +
          '<p><strong>Modo demonstração.</strong> Dados de exemplo (Marina, A2) para explorar o app. O progresso multilíngue também é salvo neste navegador.</p>' +
          '<button type="button" class="btn btn-ink" data-action="create-own">Criar meu plano</button>';
        const btn = F.$('[data-action="create-own"]', banner);
        if (btn) btn.addEventListener('click', function () { F.openOnboarding(); });
      } else {
        banner.hidden = true;
        banner.innerHTML = '';
      }
    }

    const bottomEl = F.$('#bottomNav');
    if (bottomEl) {
      bottomEl.innerHTML = BOTTOM.map(function (id) {
        const item = NAV.find(function (n) { return n.id === id; });
        const active = id === current;
        const badge = id === 'revisao' && due > 0 ? '<span class="bottom-count">' + due + '</span>' : '';
        return '<a class="bottom-link' + (active ? ' is-active' : '') + '" href="#' + id + '" data-ax="nav" data-href="#' + id + '"' + (active ? ' aria-current="page"' : '') + '>' +
          '<span class="bottom-ico">' + icon(item.icon) + badge + '</span><span>' + item.label + '</span></a>';
      }).join('');
    }
  };

  /* ---------------- Roteador ---------------- */

  F.renderRoute = function (opts) {
    const st = F.S.load();
    if (!st) return;
    let view = viewFromHash();
    if (opts && opts.view && ROUTES.indexOf(opts.view) >= 0) view = opts.view;
    const prev = current;
    current = view;
    F.refreshChrome();
    const main = F.$('#main');
    if (!main) return;
    const renderer = F.views[view] || F.views.inicio;
    try {
      renderer(main, { changed: prev !== view || (opts && opts.force) });
    } catch (err) {
      console.error('Erro ao renderizar a rota', view, err);
      main.innerHTML = '<div class="ax-route-error"><span class="ax-empty-ico">' + icon('alert') + '</span><h2>Não consegui abrir esta tela.</h2><p>' + esc(err && err.message ? err.message : String(err)) + '</p><button class="btn btn-primary" data-ax="nav" data-href="#inicio">Voltar ao início</button></div>';
    }
    if (opts && opts.scroll) window.scrollTo(0, 0);
  };

  F.navigate = function (view) {
    if (ROUTES.indexOf(view) < 0) view = 'inicio';
    go('#' + view);
  };

  function go(hash) {
    const target = (hash || '#inicio').startsWith('#') ? hash : '#' + hash;
    const name = target.replace(/^#/, '');
    if (F.isFocusOpen && F.isFocusOpen()) F.closeFocus();
    if ((location.hash || '') === target) {
      if (ROUTES.indexOf(name) >= 0) { current = name; F.renderRoute({ force: true, scroll: true }); }
    } else {
      location.hash = target;
    }
  }
  X.go = go;

  /* Onboarding: após criar o plano, cai no novo início (sem abrir a missão legada automaticamente). */
  F.finishOnboarding = function (st) {
    try { history.replaceState(null, '', location.pathname + location.search + '#inicio'); } catch (err) { location.hash = 'inicio'; }
    F.enterApp(st);
    F.toast('Plano criado! Bons estudos, ' + (st && st.user ? st.user.name : '') + '. Escolha um idioma em “Meus idiomas”.');
  };

  /* ---------------- Ações globais (data-ax) ---------------- */

  document.addEventListener('click', function (e) {
    const el = e.target.closest ? e.target.closest('[data-ax]') : null;
    if (!el) return;
    const act = el.getAttribute('data-ax');
    if (!act) return;
    e.preventDefault();

    const lang = el.getAttribute('data-lang') || Exp.active();
    switch (act) {
      case 'nav':
        go(el.getAttribute('data-href') || el.getAttribute('href') || '#inicio');
        break;
      case 'lang': {
        const l = el.getAttribute('data-lang');
        if (l && l !== Exp.active()) {
          Exp.setActive(l);
          F.toast('Idioma alterado para ' + X.cfg(l).name + '. Progresso preservado.');
        }
        if (F.isFocusOpen && F.isFocusOpen()) F.closeFocus();
        go('#inicio');
        break;
      }
      case 'lesson':
        X.startCurriculumLesson(lang, el.getAttribute('data-id'));
        break;
      case 'note':
        X.startNoteLesson(lang, el.getAttribute('data-id'), {});
        break;
      case 'exam':
        X.startExam(lang, el.getAttribute('data-id'));
        break;
      case 'exam-resume':
        X.startExam(lang, el.getAttribute('data-id'), { resume: true });
        break;
      case 'exam-discard':
        F.confirm({
          title: 'Descartar rascunho?',
          message: 'As respostas salvas desta prova serão apagadas. O histórico de provas concluídas não é afetado.',
          confirmLabel: 'Descartar', cancelLabel: 'Manter', danger: true
        }).then(function (ok) {
          if (!ok) return;
          Exp.clearDraft(lang);
          F.toast('Rascunho removido.');
          F.renderRoute({ force: true });
        });
        break;
      case 'attempt':
        X.openAttempt(lang, el.getAttribute('data-id'));
        break;
      case 'area-practice': {
        const area = el.getAttribute('data-area');
        X.startPractice(lang, { areas: [area] }, { title: 'Prática da área · ' + X.areaName(lang, area), eyebrow: 'Áreas' });
        break;
      }
      case 'practice-topic': {
        const topic = el.getAttribute('data-topic');
        X.startPractice(lang, { topics: [topic] }, { title: 'Prática · ' + topic, eyebrow: 'Tópico' });
        break;
      }
      case 'practice-skill': {
        const skill = el.getAttribute('data-skill');
        X.startPractice(lang, { skills: [skill] }, { title: 'Prática de ' + X.skillName(lang, skill), eyebrow: 'Habilidade' });
        break;
      }
      case 'review-due':
        X.startReview(lang, 'due');
        break;
      case 'review-all':
        X.startReview(lang, 'all');
        break;
      default:
        break;
    }
  });

  /* Garante que o hash inicial seja uma rota válida após o boot legado. */
  window.addEventListener('load', function () {
    const raw = (location.hash || '').replace(/^#\/?/, '').split('?')[0].toLowerCase();
    if (raw && ROUTES.indexOf(raw) < 0) {
      try { history.replaceState(null, '', location.pathname + location.search + '#inicio'); } catch (e) { /* file:// */ }
    }
  });
})();
