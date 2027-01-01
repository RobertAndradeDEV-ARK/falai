/* AOBA — Expansão: Central de Revisão (SRS): fila, itens, intervalos e histórico. */
(function () {
  'use strict';
  const X = window.AOBAX, F = X.F, Exp = X.Exp, Bank = X.Bank;
  const icon = X.icon, esc = X.esc;

  function dueLabel(due) {
    const today = Exp.today();
    const diff = F.S.daysBetween(today, due);
    if (diff < 0) return { text: diff === -1 ? 'atrasada há 1 dia' : 'atrasada há ' + Math.abs(diff) + ' dias', cls: 'is-late' };
    if (diff === 0) return { text: 'para hoje', cls: 'is-today' };
    if (diff === 1) return { text: 'amanhã', cls: '' };
    return { text: 'em ' + diff + ' dias', cls: '' };
  }

  function itemTitle(lang, it) {
    if (it.kind === 'word' || it.legacy) {
      const term = it.term || it.en || '';
      const meaning = it.meaning || it.pt || '';
      return { main: term, sub: meaning, ico: 'book' };
    }
    if (it.kind === 'rule') return { main: it.topic, sub: 'Regra / resumo da aula', ico: 'lightbulb' };
    const q = Exp.reviewQuestion(lang, it);
    return { main: q ? X.plain(q.prompt).slice(0, 110) : it.topic, sub: 'Questão · ' + X.areaName(lang, it.area || (q && q.area)), ico: 'edit' };
  }

  F.views.revisao = function (main) {
    const lang = X.lang();
    const l = Exp.ls(lang);
    const due = Exp.dueItems(lang);
    const all = Exp.allReviewItems(lang);
    const nextDue = Exp.nextDueDate(lang);
    const intervals = l.settings.srsIntervals;
    const log = (l.reviewLog || []).slice(0, 18);
    const boxes = [0, 1, 2, 3, 4, 5].map(function (b) {
      return all.filter(function (it) { return (it.box || 0) === b; }).length;
    });
    const gradeLabel = { again: 'De novo', hard: 'Difícil', good: 'Bom', easy: 'Fácil' };

    const queueRows = all.slice().sort(function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : 0; }).slice(0, 24).map(function (it) {
      const t = itemTitle(lang, it);
      const dl = dueLabel(it.due);
      return '<div class="ax-rv-row">' +
        '<span class="ax-rv-ico">' + icon(t.ico) + '</span>' +
        '<div class="ax-rv-main"><strong>' + X.text(t.main) + '</strong><span>' + X.text(t.sub) + '</span></div>' +
        '<span class="ax-rv-kind">' + ({ word: 'Palavra', rule: 'Regra', question: 'Questão' }[it.kind] || 'Item') + '</span>' +
        '<span class="due-chip ' + dl.cls + '">' + dl.text + '</span>' +
      '</div>';
    }).join('');

    const logRows = log.length ? log.map(function (e) {
      return '<div class="ax-log-row"><span class="ax-log-grade g-' + esc(e.grade) + '">' + (gradeLabel[e.grade] || e.grade) + '</span>' +
        '<span class="ax-log-topic">' + X.text(e.topic || e.kind || 'Revisão') + '</span>' +
        '<span class="ax-log-time">' + F.relativeTime(e.at) + '</span></div>';
    }).join('') : '<p class="empty-mini">O histórico das suas avaliações de revisão aparece aqui.</p>';

    main.innerHTML =
      '<div class="view-head ax-view-head"><div>' +
        '<span class="eyebrow">Central de Revisão · ' + esc(X.cfg(lang).name) + '</span>' +
        '<h1 class="page-title">Revisão <span class="serif-accent">inteligente</span> de verdade</h1>' +
        '<p class="page-sub">Erros, acertos difíceis, palavras e regras entram na fila de repetição espaçada. Você avalia a memória com honestidade e o app agenda o retorno no intervalo certo.</p>' +
      '</div></div>' +

      '<div class="ax-rv-hero panel">' +
        '<div class="ax-rv-hero-num"><strong>' + due.length + '</strong><span>itens vencidos agora</span></div>' +
        '<div class="ax-rv-hero-copy"><h2>' + (due.length ? 'Bora puxar da memória?' : 'Tudo em dia por aqui') + '</h2>' +
          '<p>' + (due.length ? 'Sessão curta: tente lembrar em voz alta antes de revelar. Os itens “De novo” voltam para hoje.' : (nextDue ? 'Próxima revisão agendada para ' + nextDue.split('-').reverse().join('/') + '.' : 'Pratique aulas e provas para alimentar a revisão.')) + '</p>' +
          '<div class="ax-rv-hero-actions">' +
            '<button type="button" class="btn btn-primary btn-lg" data-ax="review-due" data-lang="' + lang + '"' + (due.length ? '' : ' disabled') + '>' + icon('play') + ' Revisar vencidos</button>' +
            '<button type="button" class="btn btn-soft" data-ax="review-all" data-lang="' + lang + '"' + (all.length ? '' : ' disabled') + '>' + icon('repeat') + ' Revisar tudo (' + Math.min(30, all.length) + ')</button>' +
          '</div></div>' +
      '</div>' +

      '<div class="ax-rv-grid">' +
        '<section class="panel"><div class="section-head"><h2 class="section-title">Fila de revisão</h2><span class="chip">' + all.length + ' itens no total</span></div>' +
          (queueRows ? '<div class="ax-rv-list thin-scroll">' + queueRows + '</div>' : X.emptyState('repeat', 'Sua fila começa com a primeira prática', 'Ao errar uma questão, revisar uma aula ou praticar vocabulário, os itens aparecem aqui.')) +
        '</section>' +
        '<aside class="ax-rv-side">' +
          '<section class="panel"><h2 class="section-title sm">Distribuição nas caixas</h2>' +
            '<div class="ax-boxes">' + boxes.map(function (n, i) {
              return '<div class="ax-box"><strong>' + n + '</strong><span>Caixa ' + i + '</span></div>';
            }).join('') + '</div>' +
            '<p class="field-hint">Caixas mais altas significam revisões mais espaçadas.</p>' +
          '</section>' +
          '<section class="panel"><h2 class="section-title sm">Intervalos do espaçamento</h2>' +
            '<p class="field-hint" style="margin-bottom:10px">Dias após “Bom” em cada caixa (a primeira caixa usa 0 e 1 dia).</p>' +
            '<div class="ax-intervals">' + intervals.map(function (v, i) {
              return '<label><span>' + i + '</span><input type="number" min="0" max="180" data-interval="' + i + '" value="' + Number(v) + '"></label>';
            }).join('') + '</div>' +
            '<button type="button" class="btn btn-primary btn-sm btn-block" id="saveIntervals">' + icon('check') + ' Salvar intervalos</button>' +
          '</section>' +
          '<section class="panel"><h2 class="section-title sm">Histórico recente</h2><div class="ax-log-list">' + logRows + '</div></section>' +
        '</aside>' +
      '</div>';

    const save = F.$('#saveIntervals', main);
    if (save) save.addEventListener('click', function () {
      const arr = F.$$('[data-interval]', main).map(function (inp) { return Math.max(0, Math.min(365, Number(inp.value) || 0)); });
      if (arr.length !== 6) return;
      Exp.setIntervals(lang, arr);
      F.toast('Intervalos de revisão salvos para ' + X.cfg(lang).name + '.');
    });
  };
})();
