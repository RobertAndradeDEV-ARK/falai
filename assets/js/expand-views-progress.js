/* AOBA — Expansão: Progresso por idioma — domínio, habilidades, tópicos, gráfico e histórico. */
(function () {
  'use strict';
  const X = window.AOBAX, F = X.F, Exp = X.Exp, Bank = X.Bank;
  const icon = X.icon, esc = X.esc;

  function statusChips(m) {
    return '<span class="ax-status ' + (m.studied ? 'is-on' : '') + '">Estudado</span>' +
      '<span class="ax-status ' + (m.practiced ? 'is-on' : '') + '">Praticado</span>' +
      '<span class="ax-status ' + (m.reviewed ? 'is-on' : '') + '">Revisado</span>' +
      '<span class="ax-status ' + (m.mastered ? 'is-master' : '') + '">Dominado</span>';
  }

  F.views.progresso = function (main) {
    const lang = X.lang();
    const cfg = X.cfg(lang);
    const l = Exp.ls(lang);
    const s = Exp.summary(lang);
    const skills = Exp.skillStats(lang);
    const weak = Exp.weakTopics(lang, 5);
    const strong = Exp.strongTopics(lang, 5);
    const week = Exp.last7(lang);
    const exams = (l.exams || []).slice(0, 30);
    const topics = Exp.curriculumTopics(lang).map(function (t) {
      return Object.assign({}, t, { m: Exp.topicMastery(lang, t.topic) });
    });
    const recs = Exp.recommendations(lang).slice(0, 3);
    const maxQ = Math.max(10, Math.max.apply(null, week.map(function (d) { return d.questions || 0; })));
    const weekQuestions = week.reduce(function (a, d) { return a + (d.questions || 0); }, 0);
    const weekActive = week.filter(function (d) { return (d.questions || 0) + (d.reviews || 0) + (d.exams || 0) > 0; }).length;

    const masteryCards = [
      ['Estudado', s.studiedPct, s.studied + ' de ' + s.topicsTotal + ' tópicos', 'is-study', 'book'],
      ['Praticado', s.practicedPct, s.practiced + ' tópicos com exercícios', 'is-practice', 'edit'],
      ['Revisado', s.reviewedPct, s.reviewed + ' tópicos revisados no SRS', 'is-review', 'repeat'],
      ['Dominado', s.masteredPct, s.mastered + ' tópicos no critério de domínio', 'is-master', 'award']
    ].map(function (c) {
      return '<div class="ax-mastery-card ' + c[3] + '"><span class="ax-mastery-ico">' + icon(c[4]) + '</span>' +
        '<strong>' + c[1] + '%</strong><span class="ax-mastery-label">' + c[0] + '</span><small>' + c[2] + '</small>' +
        X.progressBar(c[1]) + '</div>';
    }).join('');

    const statCards = [
      [icon('edit'), l.stats.questions || 0, 'questões respondidas'],
      [icon('target'), s.accuracy + '%', 'aproveitamento geral'],
      [icon('book'), s.lessonsDone, 'aulas concluídas'],
      [icon('award'), s.exams, 'provas registradas'],
      [icon('clock'), Math.round(s.minutes || 0) + ' min', 'minutos de prática'],
      [icon('repeat'), l.stats.reviews || 0, 'revisões SRS'],
      [icon('flame'), Exp.langStreak(lang) + ' dias', 'sequência no idioma'],
      [icon('message'), l.stats.speaking || 0, 'atividades de fala']
    ].map(function (c) {
      return '<div class="stat-card"><span class="stat-ico sky">' + c[0] + '</span><div><strong>' + c[1] + '</strong><span>' + c[2] + '</span></div></div>';
    }).join('');

    const chartBars = week.map(function (d, i) {
      const parts = d.date.split('-').map(Number);
      const label = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' }).format(new Date(parts[0], parts[1] - 1, parts[2])).replace('.', '').slice(0, 3);
      const h = d.questions ? Math.max(8, Math.round((d.questions / maxQ) * 100)) : 0;
      return '<div class="bar-col' + (i === 6 ? ' is-today' : '') + '" title="' + d.date + ': ' + d.questions + ' questões, ' + d.reviews + ' revisões">' +
        '<span class="bar-val">' + (d.questions || '') + '</span><div class="bar-track"><i style="height:' + h + '%"></i></div><span class="bar-label">' + (i === 6 ? 'hoje' : label) + '</span></div>';
    }).join('');

    const levelBlocks = cfg.levels.map(function (lv) {
      const lvUnits = (Bank.UNITS[lang] || []).filter(function (u) { return u.level === lv; });
      if (!lvUnits.length) return '';
      let lessonsTotal = 0, lessonsDone = 0;
      lvUnits.forEach(function (u) {
        lessonsTotal += u.lessons.length;
        u.lessons.forEach(function (les) { if (l.lessons[les.id] && l.lessons[les.id].done) lessonsDone += 1; });
      });
      const lvTopics = topics.filter(function (t) { return t.level === lv; });
      const mastered = lvTopics.filter(function (t) { return t.m.mastered; }).length;
      const practiced = lvTopics.filter(function (t) { return t.m.practiced; }).length;
      return '<div class="ax-level-progress"><div class="ax-lp-head"><span class="ax-level-badge">' + esc(lv) + '</span>' +
        '<strong>' + X.text(X.levelLabel(lang, lv)) + '</strong>' +
        '<span>' + lessonsDone + '/' + lessonsTotal + ' aulas · ' + practiced + ' praticados · ' + mastered + ' dominados</span></div>' +
        X.progressBar(X.pct(lessonsDone, lessonsTotal)) + '</div>';
    }).join('');

    const skillRows = skills.length ? skills.slice(0, 10).map(function (sk) {
      return '<div class="ax-break-row"><span>' + X.text(X.skillName(lang, sk.skill)) + '</span>' + X.progressBar(sk.accuracy, sk.accuracy < 60 ? 'is-warn' : sk.accuracy >= 80 ? 'is-good' : '') + '<strong>' + sk.accuracy + '%</strong><small>' + sk.attempts + '</small></div>';
    }).join('') : '<p class="empty-mini">Sem dados de habilidade ainda — faça uma prática ou prova.</p>';

    function topicRow(t) {
      const m = t.m;
      return '<div class="ax-topic-row">' +
        '<div class="ax-topic-main"><strong>' + X.text(t.topic) + '</strong><small>' + esc(t.level || '') + (m.area ? ' · ' + X.areaName(lang, m.area) : '') + ' · ' + m.attempts + ' tentativa(s)</small></div>' +
        '<div class="ax-topic-bar">' + X.progressBar(Math.round(m.accuracy * 100), m.accuracy < 0.6 ? 'is-warn' : m.accuracy >= 0.8 ? 'is-good' : '') + '</div>' +
        '<span class="ax-topic-pct">' + (m.attempts ? Math.round(m.accuracy * 100) + '%' : '—') + '</span>' +
        '<div class="ax-topic-status">' + statusChips(m) + '</div>' +
        '<button type="button" class="btn btn-soft btn-sm" data-ax="practice-topic" data-topic="' + esc(t.topic) + '" data-lang="' + lang + '">Praticar</button>' +
      '</div>';
    }

    const weakHtml = weak.length ? weak.map(function (w) {
      return '<button type="button" class="ax-weak-row" data-ax="practice-topic" data-topic="' + esc(w.topic) + '" data-lang="' + lang + '">' +
        '<span class="ax-weak-ico">' + icon('alert') + '</span><span><strong>' + X.text(w.topic) + '</strong><small>' + Math.round(w.accuracy * 100) + '% em ' + w.attempts + ' tentativas</small></span>' + icon('arrow-right') + '</button>';
    }).join('') : '<p class="empty-mini">Nenhuma dificuldade recorrente registrada (são necessárias pelo menos 2 tentativas com menos de 75%).</p>';

    const strongHtml = strong.length ? strong.map(function (t) {
      return '<div class="ax-strong-row">' + icon('check-circle') + '<span>' + X.text(t.topic) + '</span><strong>' + Math.round(t.accuracy * 100) + '%</strong></div>';
    }).join('') : '<p class="empty-mini">Tópicos com ≥3 tentativas e ≥80% aparecem aqui.</p>';

    const historyHtml = exams.length ? exams.map(function (a) {
      return '<button type="button" class="ax-attempt-row" data-ax="attempt" data-id="' + esc(a.id) + '">' +
        '<span class="ax-attempt-ico ' + (a.pass ? 'is-pass' : 'is-low') + '">' + icon(a.pass ? 'check-circle' : 'alert') + '</span>' +
        '<span class="ax-attempt-main"><strong>' + X.text(a.title) + '</strong><small>' + X.dateTime(a.at) + ' · ' + X.kindLabel(a.kind) + (a.mode === 'study' ? ' · estudo' : ' · prova') + ' · ' + (a.correct || 0) + '/' + a.total + '</small></span>' +
        '<span class="ax-attempt-score ' + (a.pass ? 'is-pass' : 'is-low') + '">' + a.score + '%</span>' + icon('chevron-right') + '</button>';
    }).join('') : X.emptyState('award', 'Nenhuma prova realizada ainda', 'Comece por uma prova de assunto ou um simulado na aba Provas.', '<a class="btn btn-primary" href="#provas" data-ax="nav" data-href="#provas">Ver provas</a>');

    main.innerHTML =
      '<div class="view-head ax-view-head"><div>' +
        '<span class="eyebrow">Progresso · ' + esc(cfg.name) + '</span>' +
        '<h1 class="page-title">Seu domínio <span class="serif-accent">em dados reais</span></h1>' +
        '<p class="page-sub">Indicadores separados de estudo, prática, revisão e domínio. Nada aqui é estimativa de fluência: cada número vem das suas respostas, aulas e revisões neste idioma.</p>' +
      '</div><a class="btn btn-soft" href="#idiomas" data-ax="nav" data-href="#idiomas">' + icon('globe') + ' Trocar idioma</a></div>' +

      (recs.length ? '<section class="ax-progress-recs">' + X.recsHtml(recs) + '</section>' : '') +

      '<div class="ax-mastery-grid">' + masteryCards + '</div>' +
      '<p class="ax-mastery-def">' + icon('info') + ' <strong>Critério de domínio (referência interna):</strong> o tópico precisa ter pelo menos 4 tentativas, 3 questões distintas, ≥80% de acerto e pelo menos uma revisão concluída. Uma única nota alta não marca domínio.</p>' +

      '<div class="stat-grid">' + statCards + '</div>' +

      '<div class="ax-progress-cols">' +
        '<section class="panel"><div class="section-head"><h2 class="section-title">Atividade · últimos 7 dias</h2><span class="chip">' + weekQuestions + ' questões · ' + weekActive + ' dias ativos</span></div>' +
          '<div class="chart" role="img" aria-label="Questões por dia nos últimos 7 dias">' + chartBars + '</div>' +
          '<p class="chart-foot">As barras mostram questões respondidas por dia; revisões e provas também entram no histórico.</p>' +
        '</section>' +
        '<section class="panel"><div class="section-head"><h2 class="section-title">Níveis e unidades</h2></div>' + levelBlocks +
          '<a class="btn btn-soft btn-block" href="#trilha" data-ax="nav" data-href="#trilha" style="margin-top:12px">' + icon('map') + ' Abrir trilha completa</a>' +
        '</section>' +
      '</div>' +

      '<div class="ax-progress-cols">' +
        '<section class="panel"><div class="section-head"><h2 class="section-title">Habilidades</h2></div>' + (skillRows || '') + '</section>' +
        '<section class="panel"><div class="section-head"><h2 class="section-title">Dificuldades recorrentes</h2></div>' + weakHtml +
          '<div class="section-head" style="margin-top:18px"><h2 class="section-title sm">Pontos fortes</h2></div>' + strongHtml +
        '</section>' +
      '</div>' +

      '<section class="panel"><div class="section-head"><h2 class="section-title">Histórico de provas</h2><a class="section-link" href="#provas" data-ax="nav" data-href="#provas">Nova prova ' + icon('arrow-right') + '</a></div><div class="ax-attempt-list">' + historyHtml + '</div></section>' +

      '<details class="panel ax-topics-details"><summary class="section-title" style="cursor:pointer">Todos os tópicos do currículo (' + topics.length + ')</summary>' +
        '<div class="ax-topic-list">' + topics.map(topicRow).join('') + '</div></details>';
  };
})();
