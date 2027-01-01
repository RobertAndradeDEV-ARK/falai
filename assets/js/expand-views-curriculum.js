/* AOBA — Expansão: Trilha curricular (níveis → unidades → aulas) e Áreas de conhecimento. */
(function () {
  'use strict';
  const X = window.AOBAX, F = X.F, Exp = X.Exp, Bank = X.Bank;
  const icon = X.icon, esc = X.esc;

  /* Preserva a trilha legada do curso de conversação (inglês) antes de sobrescrever. */
  if (F.views.trilha && !F.views['trilha-antiga']) F.views['trilha-antiga'] = F.views.trilha;

  /* ============================== TRILHA ============================== */

  F.views.trilha = function (main) {
    const lang = X.lang();
    const cfg = X.cfg(lang);
    const l = Exp.ls(lang);
    const units = Bank.UNITS[lang] || [];
    const next = Exp.nextLesson(lang);
    let totalLessons = 0, doneLessons = 0;
    units.forEach(function (u) {
      totalLessons += u.lessons.length;
      u.lessons.forEach(function (les) { if (l.lessons[les.id] && l.lessons[les.id].done) doneLessons += 1; });
    });
    const overallPct = X.pct(doneLessons, totalLessons);

    const levelBlocks = cfg.levels.map(function (lv) {
      const lvUnits = units.filter(function (u) { return u.level === lv; });
      if (!lvUnits.length) return '';
      let lvTotal = 0, lvDone = 0;
      lvUnits.forEach(function (u) {
        lvTotal += u.lessons.length;
        u.lessons.forEach(function (les) { if (l.lessons[les.id] && l.lessons[les.id].done) lvDone += 1; });
      });
      const open = lv === l.level;
      const unitHtml = lvUnits.map(function (u, ui) {
        const unitExam = Bank.EXAMS[lang].find(function (e) { return e.kind === 'unit' && e.unitId === u.id; });
        const rows = u.lessons.map(function (les, i) {
          const rec = l.lessons[les.id];
          const done = rec && rec.done;
          const isNext = next && next.lesson.id === les.id;
          const cls = 'ax-lesson-row' + (done ? ' is-done' : isNext ? ' is-next' : '');
          const state = done
            ? '<span class="ax-lesson-state is-done">' + icon('check-circle') + (rec.bestScore != null ? ' ' + rec.bestScore + '%' : ' Concluída') + '</span>'
            : isNext ? '<span class="ax-lesson-state is-next">Começar ' + icon('arrow-right') + '</span>'
            : '<span class="ax-lesson-state">' + icon('play') + ' Aula ' + (i + 1) + '</span>';
          return '<button type="button" class="' + cls + '" data-ax="lesson" data-id="' + esc(les.id) + '" data-lang="' + lang + '">' +
            '<span class="ax-lesson-num">' + (done ? icon('check') : String(i + 1).padStart(2, '0')) + '</span>' +
            '<span class="ax-lesson-body"><strong>' + X.text(les.title) + '</strong>' +
            '<small>' + icon('edit') + ' Aula completa + ' + (les.practice || 6) + ' exercícios' + (les.note ? ' · explicação e vocabulário' : '') + '</small></span>' +
            state +
          '</button>';
        }).join('');
        const unitDone = u.lessons.filter(function (les) { return l.lessons[les.id] && l.lessons[les.id].done; }).length;
        return '<section class="ax-unit panel">' +
          '<header class="ax-unit-head"><span class="ax-unit-index">' + String(ui + 1).padStart(2, '0') + '</span>' +
            '<div class="ax-unit-title"><h3>' + X.text(u.title) + '</h3><p>' + X.text(u.description || '') + '</p>' +
              '<div class="ax-unit-meta"><span>' + icon('layers') + ' ' + u.lessons.length + ' aulas</span><span>' + icon('check-circle') + ' ' + unitDone + ' concluídas</span>' +
              (u.canDo ? '<span class="ax-unit-cando">' + icon('target') + ' ' + X.text(u.canDo) + '</span>' : '') + '</div></div>' +
            '<div class="ax-unit-side">' +
              '<div class="ax-unit-ring" style="--p:' + X.pct(unitDone, u.lessons.length) + '"><span>' + X.pct(unitDone, u.lessons.length) + '%</span></div>' +
              (unitExam ? '<button type="button" class="btn btn-soft btn-sm" data-ax="exam" data-id="' + esc(unitExam.id) + '">' + icon('award') + ' Prova da unidade</button>' : '') +
            '</div>' +
          '</header>' +
          '<div class="ax-lesson-list">' + rows + '</div>' +
        '</section>';
      }).join('');

      return '<details class="ax-level"' + (open ? ' open' : '') + '>' +
        '<summary class="ax-level-head"><span class="ax-level-badge">' + esc(lv) + '</span>' +
          '<span class="ax-level-text"><strong>' + X.text(X.levelLabel(lang, lv)) + '</strong><small>' + X.text(cfg.levelDescriptions[lv] || '') + '</small></span>' +
          '<span class="ax-level-progress"><strong>' + lvDone + '/' + lvTotal + '</strong>' + X.progressBar(X.pct(lvDone, lvTotal)) + '</span>' +
          icon('chevron-down') + '</summary>' +
        '<div class="ax-level-units">' + unitHtml + '</div>' +
      '</details>';
    }).join('');

    main.innerHTML =
      '<div class="view-head ax-view-head"><div>' +
        '<span class="eyebrow">Trilha · ' + esc(cfg.name) + ' · ' + esc(cfg.levelSystem) + '</span>' +
        '<h1 class="page-title">Do primeiro contato ao <span class="serif-accent">' + (lang === 'en' ? 'C2' : lang === 'es' ? 'C2' : 'HSK6') + '</span></h1>' +
        '<p class="page-sub">Cada aula tem objetivo, explicação, exemplos, vocabulário, aplicação prática, exercícios e revisão. Abra uma aula, estude o conteúdo e pratique no mesmo fluxo.</p>' +
      '</div></div>' +
      '<div class="ax-trail-summary panel"><div class="ax-trail-ring" style="--p:' + overallPct + '"><span>' + overallPct + '%</span></div>' +
        '<div class="ax-trail-summary-body"><strong>' + doneLessons + ' de ' + totalLessons + ' aulas concluídas</strong>' + X.progressBar(overallPct) +
        '<p>O progresso é salvo neste idioma. As provas de unidade e nível ficam na aba <a href="#provas" data-ax="nav" data-href="#provas">Provas</a>.</p></div>' +
        (next ? '<button type="button" class="btn btn-primary btn-lg" data-ax="lesson" data-id="' + esc(next.lesson.id) + '" data-lang="' + lang + '">' + icon('play') + ' Continuar: ' + X.text(next.lesson.title) + '</button>' : '') +
      '</div>' +
      levelBlocks;
  };

  /* ============================== ÁREAS ============================== */

  F.views.areas = function (main) {
    const lang = X.lang();
    const areas = Bank.AREAS[lang] || [];
    const notes = Bank.NOTES[lang] || {};
    const cards = areas.map(function (area) {
      const count = Bank.count(lang, { areas: [area.id] });
      const st = Exp.areaStats(lang, area.id);
      const areaNotes = Object.keys(notes).map(function (id) { return notes[id]; }).filter(function (n) { return n.area === area.id; });
      const exam = Bank.EXAMS[lang].find(function (e) { return e.kind === 'area' && e.area === area.id; });
      const noteLinks = areaNotes.slice(0, 5).map(function (n) {
        return '<button type="button" class="ax-note-chip" data-ax="note" data-id="' + esc(n.id) + '" data-lang="' + lang + '">' + icon('book') + ' ' + X.text(n.title) + '</button>';
      }).join('');
      const moreNotes = areaNotes.length > 5 ? '<details class="ax-more-notes"><summary>Ver todas as ' + areaNotes.length + ' aulas</summary><div>' +
        areaNotes.slice(5).map(function (n) {
          return '<button type="button" class="ax-note-chip" data-ax="note" data-id="' + esc(n.id) + '" data-lang="' + lang + '">' + icon('book') + ' ' + X.text(n.title) + '</button>';
        }).join('') + '</div></details>' : '';
      return '<article class="panel ax-area-card">' +
        '<header class="ax-area-head"><span class="ax-area-ico">' + icon(area.icon || 'book') + '</span>' +
          '<div><h3>' + X.text(area.name) + '</h3><p>' + X.text(area.desc || '') + '</p></div></header>' +
        '<div class="ax-area-stats"><span>' + icon('list') + ' ' + count + ' questões</span>' +
          '<span>' + icon('target') + ' ' + (st.attempts ? st.accuracy + '% de acerto em ' + st.attempts : 'sem prática ainda') + '</span>' +
          '<span>' + icon('book') + ' ' + areaNotes.length + ' aula' + (areaNotes.length === 1 ? '' : 's') + '</span></div>' +
        (noteLinks ? '<div class="ax-area-notes">' + noteLinks + moreNotes + '</div>' : '<p class="ax-area-empty">Aulas em texto desta área aparecem aqui; enquanto isso, pratique as questões.</p>') +
        '<footer class="ax-area-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-ax="area-practice" data-area="' + esc(area.id) + '" data-lang="' + lang + '">' + icon('play') + ' Praticar área</button>' +
          (exam ? '<button type="button" class="btn btn-soft btn-sm" data-ax="exam" data-id="' + esc(exam.id) + '">' + icon('award') + ' Avaliação</button>' : '') +
        '</footer>' +
      '</article>';
    }).join('');

    main.innerHTML =
      '<div class="view-head ax-view-head"><div>' +
        '<span class="eyebrow">Áreas de conhecimento · ' + esc(X.cfg(lang).name) + '</span>' +
        '<h1 class="page-title">' + areas.length + ' áreas para <span class="serif-accent">praticar</span></h1>' +
        '<p class="page-sub">Cada área reúne aulas, vocabulário, exercícios de vários tipos e avaliação própria. A prática é independente da trilha linear: você pode explorar o que precisa agora.</p>' +
      '</div></div>' +
      '<div class="ax-area-grid">' + cards + '</div>';
  };
})();
