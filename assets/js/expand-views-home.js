/* AOBA — Expansão: nova Início (dashboard do idioma ativo, dados reais). */
(function () {
  'use strict';
  const X = window.AOBAX, F = X.F, Exp = X.Exp, Bank = X.Bank;
  const icon = X.icon, esc = X.esc;

  function actionAttrs(a) {
    a = a || {};
    if (a.kind === 'goto') return 'data-ax="nav" data-href="' + esc(a.href) + '"';
    if (a.kind === 'lesson') return 'data-ax="lesson" data-id="' + esc(a.id) + '" data-lang="' + esc(a.lang || X.lang()) + '"';
    if (a.kind === 'practice-topic') return 'data-ax="practice-topic" data-topic="' + esc(a.topic) + '" data-lang="' + esc(a.lang || X.lang()) + '"';
    if (a.kind === 'practice-skill') return 'data-ax="practice-skill" data-skill="' + esc(a.skill) + '" data-lang="' + esc(a.lang || X.lang()) + '"';
    return 'data-ax="nav" data-href="#areas"';
  }

  X.recCardHtml = function (r) {
    return '<button type="button" class="ax-rec-card" ' + actionAttrs(r.action) + '>' +
      '<span class="ax-rec-ico ax-tone-' + (r.tone || 'sky') + '">' + icon(r.icon || 'target') + '</span>' +
      '<span class="ax-rec-body"><strong>' + X.text(r.title) + '</strong><small>' + X.text(r.text) + '</small></span>' +
      '<span class="ax-rec-cta">' + esc(r.cta || 'Abrir') + ' ' + icon('arrow-right') + '</span>' +
    '</button>';
  };
  X.recsHtml = function (recs) {
    if (!recs || !recs.length) return '';
    return '<div class="ax-rec-grid">' + recs.map(X.recCardHtml).join('') + '</div>';
  };

  function langStrip(active) {
    return '<div class="home-lang-strip">' + Exp.LANG_IDS.map(function (lang) {
      const c = X.cfg(lang);
      const s = Exp.summary(lang);
      const on = lang === active;
      return '<button type="button" class="home-lang-pill' + (on ? ' is-active' : '') + '" data-ax="lang" data-lang="' + lang + '" aria-pressed="' + on + '">' +
        '<span class="home-lang-flag">' + c.flag + '</span><span class="home-lang-name">' + esc(c.name) + '</span>' +
        '<span class="home-lang-pct">' + s.masteredPct + '%</span>' +
      '</button>';
    }).join('') + '</div>';
  }

  function recentIcon(type) {
    return ({ lesson: 'book', exam: 'award', note: 'edit', conversation: 'message', challenge: 'mic' })[type] || 'check-circle';
  }

  F.views.inicio = function (main) {
    const lang = X.lang();
    const cfg = X.cfg(lang);
    const l = Exp.ls(lang);
    const s = Exp.summary(lang);
    const next = Exp.nextLesson(lang);
    const due = Exp.dueItems(lang).length;
    const streak = Exp.langStreak(lang);
    const today = l.activity[Exp.today()] || {};
    const qToday = today.questions || 0;
    const goalQ = Number(l.goals.dailyQuestions) || 10;
    const week = Exp.last7(lang);
    const examsWeek = week.reduce(function (a, d) { return a + (d.exams || 0); }, 0);
    const goalE = Number(l.goals.weeklyExams) || 1;
    const recs = Exp.recommendations(lang);
    const recent = (l.recent || []).slice(0, 6);
    const levelExam = Bank.EXAMS[lang].find(function (e) { return e.kind === 'level' && e.level === l.level; });
    const mock = Bank.EXAMS[lang].find(function (e) { return e.kind === 'mock'; });
    const userName = (F.S.load().user && F.S.load().user.name) || 'Você';
    const dateLabel = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());

    const continueCard = next ? (function () {
      const les = next.lesson, u = next.unit;
      const done = l.lessons[les.id] && l.lessons[les.id].done;
      return '<article class="continue-card ax-continue">' +
        '<div class="continue-top"><span class="continue-eyebrow">' + icon('zap') + (done ? 'Revisar aula' : 'Próxima aula') + '</span>' +
          '<span class="unit-pill tone-sky">' + esc(u.level) + ' · ' + esc(u.title) + '</span></div>' +
        '<h2 class="continue-title">' + X.text(les.title) + '</h2>' +
        '<p class="continue-cando">' + icon('target') + '<span>' + X.text(u.description || 'Continue sua trilha de ' + cfg.nameLower + '.') + '</span></p>' +
        '<div class="continue-meta"><span class="meta-chip">' + icon('book') + ' Aula + ' + (les.practice || 6) + ' exercícios</span>' +
          '<span class="meta-chip">' + icon('clock') + ' ~' + Math.max(4, Math.round((les.practice || 6) * 0.7) + 3) + ' min</span>' +
          '<span class="meta-chip">' + icon('layers') + ' ' + esc(u.title) + '</span></div>' +
        '<div class="continue-actions">' +
          '<button type="button" class="btn btn-primary btn-lg" data-ax="lesson" data-id="' + esc(les.id) + '" data-lang="' + lang + '">' + icon('play') + (done ? 'Estudar de novo' : 'Abrir aula') + '</button>' +
          (levelExam ? '<button type="button" class="btn btn-ghost" data-ax="exam" data-id="' + esc(levelExam.id) + '">' + icon('award') + ' Exame de ' + esc(l.level) + '</button>' : '') +
        '</div></article>';
    })() : (
      '<article class="continue-card ax-continue"><div class="continue-top"><span class="continue-eyebrow">' + icon('trophy') + ' Trilha em dia</span></div>' +
      '<h2 class="continue-title">Você avançou por todas as aulas do nível atual.</h2>' +
      '<p class="continue-cando">' + icon('target') + '<span>Faça um simulado completo ou uma prova de nível para medir o domínio real.</span></p>' +
      '<div class="continue-actions">' + (mock ? '<button class="btn btn-primary btn-lg" data-ax="exam" data-id="' + esc(mock.id) + '">' + icon('clipboard') + ' Fazer simulado</button>' : '') +
      '<a class="btn btn-ghost btn-lg" href="#trilha" data-ax="nav" data-href="#trilha">Ver trilha</a></div></article>'
    );

    const todayCard = '<aside class="plan-card ax-today">' +
      '<div class="plan-head"><h2 class="section-title">Hoje em ' + esc(cfg.name) + '</h2><span class="plan-date">' + esc(dateLabel) + '</span></div>' +
      '<div class="ax-goal"><div class="ax-goal-top"><span>' + icon('edit') + ' Questões praticadas</span><strong>' + qToday + '/' + goalQ + '</strong></div>' + X.progressBar(X.pct(qToday, goalQ)) + '</div>' +
      '<div class="ax-goal"><div class="ax-goal-top"><span>' + icon('award') + ' Provas na semana</span><strong>' + examsWeek + '/' + goalE + '</strong></div>' + X.progressBar(X.pct(examsWeek, goalE)) + '</div>' +
      '<button type="button" class="plan-row" data-ax="nav" data-href="#revisao">' +
        '<span class="plan-ico lilac">' + icon('repeat') + '</span>' +
        '<span class="plan-text"><strong>' + (due ? due + ' ' + (due === 1 ? 'item para revisar' : 'itens para revisar') : 'Revisão em dia') + '</strong><span>Repetição espaçada com base nos seus erros</span></span>' +
        '<span class="plan-state">' + icon('chevron-right') + '</span></button>' +
      '<button type="button" class="plan-row" data-ax="nav" data-href="#provas">' +
        '<span class="plan-ico teal">' + icon('clipboard') + '</span>' +
        '<span class="plan-text"><strong>Provas e simulados</strong><span>Assunto, unidade, nível e simulado completo</span></span>' +
        '<span class="plan-state">' + icon('chevron-right') + '</span></button>' +
    '</aside>';

    const stats = [
      [icon('flame'), streak + ' ' + (streak === 1 ? 'dia' : 'dias'), 'Sequência em ' + cfg.name, 'coral'],
      [icon('target'), s.accuracy + '%', 'Acerto em ' + (l.stats.questions || 0) + ' questões', 'teal'],
      [icon('clock'), Math.round(s.minutes || 0) + ' min', 'Tempo de prática no idioma', 'lilac'],
      [icon('award'), s.exams, 'Provas registradas', 'lemon']
    ].map(function (c) {
      return '<div class="stat-card"><span class="stat-ico ' + c[3] + '">' + c[0] + '</span><div><strong>' + c[1] + '</strong><span>' + c[2] + '</span></div></div>';
    }).join('');

    const tiles = [
      ['trilha', 'Trilha', 'map', 'Unidades e aulas do currículo', '#trilha', ''],
      ['areas', 'Áreas', 'layers', lang === 'en' ? '20 áreas de inglês' : (Bank.AREAS[lang].length + ' áreas'), '#areas', ''],
      ['provas', 'Provas', 'clipboard', 'Assunto, unidade, nível e simulados', '#provas', ''],
      ['exames', 'Exames', 'graduation', lang === 'en' ? 'Cambridge · IELTS · TOEFL · DET' : 'Preparação em inglês', '#exames', ''],
      ['revisao', 'Revisão', 'repeat', due ? due + ' itens vencidos' : 'SRS inteligente', '#revisao', due ? 'ax-tile-badge' : ''],
      ['progresso', 'Progresso', 'chart', 'Domínio, habilidades e histórico', '#progresso', ''],
      ['conversar', 'Conversar', 'message', 'Treinador de conversa (inglês)', '#conversar', lang === 'en' ? '' : 'ax-tile-muted'],
      ['ajustes', 'Ajustes', 'settings', 'Perfil, dados e preferências', '#ajustes', '']
    ].map(function (t) {
      return '<button type="button" class="ax-tile ' + t[5] + '" data-ax="nav" data-href="' + t[4] + '">' +
        '<span class="ax-tile-ico">' + icon(t[2]) + '</span><strong>' + t[1] + '</strong><small>' + t[3] + '</small>' +
        (t[5] === 'ax-tile-badge' ? '<em class="ax-tile-count">' + due + '</em>' : '') +
      '</button>';
    }).join('');

    const recentHtml = recent.length ? recent.map(function (r) {
      return '<div class="recent-row"><span class="recent-ico tone-' + (r.color || 'coral') + '">' + icon(recentIcon(r.type)) + '</span>' +
        '<div style="min-width:0"><strong>' + X.text(r.title) + '</strong><span>' + X.text(r.detail || '') + '</span></div>' +
        '<span class="recent-time">' + F.relativeTime(r.at) + '</span></div>';
    }).join('') : '<p class="empty-mini">Suas aulas, provas e revisões neste idioma aparecem aqui.</p>';

    main.innerHTML =
      '<section class="home-greeting ax-home-greeting">' +
        '<span class="eyebrow">' + esc(cfg.flag) + ' ' + esc(cfg.name) + ' · ' + esc(X.levelLabel(lang, l.level)) + '</span>' +
        '<h1 class="page-title" style="margin-top:10px">' + F.greeting() + ', ' + esc(userName) + '. <span class="serif-accent">Bora evoluir em ' + esc(cfg.nameLower) + '?</span></h1>' +
        '<p class="page-sub">Cada idioma tem progresso separado. Você está em <strong>' + esc(cfg.name) + '</strong>; troque quando quiser sem perder nada.</p>' +
        langStrip(lang) +
      '</section>' +
      '<div class="home-grid ax-home-grid">' + continueCard + todayCard + '</div>' +
      '<div class="stat-grid">' + stats + '</div>' +
      (recs.length ? '<section class="ax-home-recs"><div class="section-head"><h2 class="section-title">Recomendações para você</h2><span class="chip">' + icon('sparkles') + ' Baseadas no seu histórico real</span></div>' + X.recsHtml(recs) + '</section>' : '') +
      '<section class="ax-quick"><div class="section-head"><h2 class="section-title">Acessos rápidos</h2></div><div class="ax-tile-grid">' + tiles + '</div></section>' +
      '<section class="panel"><div class="section-head"><h2 class="section-title">Atividade recente em ' + esc(cfg.name) + '</h2><a class="section-link" href="#progresso" data-ax="nav" data-href="#progresso">Ver progresso ' + icon('arrow-right') + '</a></div><div class="recent-list">' + recentHtml + '</div></section>';
  };
})();
