/* AOBA — Expansão: Central de Provas (assunto/unidade/nível/simulados)
   e Preparação para Exames Internacionais (Cambridge, IELTS, TOEFL, DET). */
(function () {
  'use strict';
  const X = window.AOBAX, F = X.F, Exp = X.Exp, Bank = X.Bank;
  const icon = X.icon, esc = X.esc;

  let examTab = 'topic';
  let examQuery = '';

  function historyMap(lang) {
    const m = {};
    (Exp.ls(lang).exams || []).forEach(function (a) {
      if (!m[a.examId]) m[a.examId] = { best: a.score, count: 0, last: a };
      const e = m[a.examId];
      e.count += 1;
      e.best = Math.max(e.best, a.score);
      e.last = a;
    });
    return m;
  }
  X.examHistoryMap = historyMap;

  function diffDots(d) {
    return '<span class="ax-dots" aria-label="Dificuldade ' + X.difficultyLabel(d) + '">' + [1, 2, 3].map(function (i) {
      return '<i class="' + (i <= (d || 2) ? 'is-on' : '') + '"></i>';
    }).join('') + '</span>';
  }

  function examCard(lang, e, hm) {
    const h = hm[e.id];
    const tone = ({ topic: 'sky', unit: 'teal', level: 'lilac', mock: 'coral', prep: 'lemon' })[e.kind] || 'sky';
    const searchText = (e.title + ' ' + (e.subtitle || '') + ' ' + X.kindLabel(e.kind)).toLowerCase();
    return '<article class="ax-exam-card" data-search="' + esc(searchText) + '">' +
      '<div class="ax-exam-top"><span class="ax-exam-ico ax-tone-' + tone + '">' + icon(X.kindIcon(e.kind)) + '</span>' +
        '<span class="ax-chip ax-chip-' + tone + '">' + X.kindLabel(e.kind) + '</span>' +
        (h ? '<span class="ax-exam-best ' + (h.best >= (e.passScore || 70) ? 'is-pass' : 'is-low') + '">' + icon('award') + ' ' + h.best + '%</span>' : '') +
      '</div>' +
      '<h3>' + X.text(e.title) + '</h3>' +
      (e.subtitle ? '<p>' + X.text(e.subtitle) + '</p>' : '<p class="ax-exam-sub">Avaliação do banco de ' + X.cfg(lang).nameLower + '.</p>') +
      '<div class="ax-exam-meta"><span>' + icon('list') + ' ' + e.count + ' questões</span><span>' + icon('clock') + ' ~' + (e.minutes || 10) + ' min</span><span>' + diffDots(e.difficulty) + '</span></div>' +
      (h ? '<div class="ax-exam-history"><span>' + icon('check-circle') + ' ' + h.count + ' ' + (h.count === 1 ? 'tentativa' : 'tentativas') + '</span>' +
        '<button type="button" class="ax-link-btn" data-ax="attempt" data-id="' + esc(h.last.id) + '">Ver última</button></div>' : '') +
      '<div class="ax-exam-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-ax="exam" data-id="' + esc(e.id) + '">' + icon('play') + (h ? 'Fazer de novo' : 'Abrir prova') + '</button>' +
        (e.kind === 'mock' ? '<span class="ax-exam-tag">Simulado</span>' : '') +
      '</div>' +
    '</article>';
  }

  function resumeBanner(lang) {
    const d = Exp.ls(lang).examDraft;
    if (!d) return '';
    const e = Bank.getExam(lang, d.examId);
    if (!e) return '';
    const answered = Object.keys(d.answers || {}).filter(function (id) {
      const q = Bank.getQuestion(lang, id);
      return q && Bank.isAnswered(q, d.answers[id]);
    }).length;
    return '<div class="ax-resume-banner">' +
      '<span class="ax-resume-ico">' + icon('bookmark') + '</span>' +
      '<div><strong>Prova em andamento: ' + X.text(e.title) + '</strong><p>' + answered + ' de ' + d.qids.length + ' respondidas · salva automaticamente neste idioma.</p></div>' +
      '<div class="ax-resume-actions"><button type="button" class="btn btn-primary btn-sm" data-ax="exam-resume" data-id="' + esc(e.id) + '">' + icon('play') + ' Continuar</button>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-ax="exam-discard" data-id="' + esc(e.id) + '">Descartar</button></div>' +
    '</div>';
  }

  F.views.provas = function (main) {
    const lang = X.lang();
    const all = Bank.EXAMS[lang] || [];
    const hm = historyMap(lang);
    const tabs = [
      ['topic', 'Assuntos', 'book', all.filter(function (e) { return e.kind === 'topic'; }).length],
      ['unit', 'Unidades', 'layers', all.filter(function (e) { return e.kind === 'unit'; }).length],
      ['level', 'Níveis', 'award', all.filter(function (e) { return e.kind === 'level'; }).length],
      ['mock', 'Simulados', 'clipboard', all.filter(function (e) { return e.kind === 'mock'; }).length]
    ];
    const list = all.filter(function (e) { return e.kind === examTab; });
    const recent = (Exp.ls(lang).exams || []).slice(0, 6);

    main.innerHTML =
      '<div class="view-head ax-view-head"><div>' +
        '<span class="eyebrow">Avaliações · ' + esc(X.cfg(lang).name) + '</span>' +
        '<h1 class="page-title">Provas e <span class="serif-accent">simulados</span></h1>' +
        '<p class="page-sub">Provas por assunto, unidade e nível, além de simulados completos. Tudo é gerado a partir do banco real de questões do idioma selecionado — sem provas fictícias.</p>' +
      '</div></div>' +
      resumeBanner(lang) +
      (lang === 'en' ? '<a class="ax-prep-banner" href="#exames" data-ax="nav" data-href="#exames"><span class="ax-prep-banner-ico">' + icon('graduation') + '</span><div><strong>Preparação para exames internacionais</strong><p>Cambridge, IELTS, TOEFL iBT e Duolingo English Test — material autoral inspirado nos formatos.</p></div>' + icon('arrow-right') + '</a>' : '') +
      '<div class="ax-tabs" role="tablist">' + tabs.map(function (t) {
        return '<button type="button" role="tab" class="ax-tab' + (examTab === t[0] ? ' is-active' : '') + '" data-exam-tab="' + t[0] + '">' + icon(t[2]) + '<span>' + t[1] + '</span><em>' + t[3] + '</em></button>';
      }).join('') + '</div>' +
      '<div class="ax-toolbar"><label class="ax-search">' + icon('search') + '<input type="search" id="examSearch" placeholder="Buscar prova por nome…" value="' + esc(examQuery) + '" aria-label="Buscar provas"></label>' +
        '<span class="ax-count" id="examCount">' + list.length + ' ' + (list.length === 1 ? 'prova' : 'provas') + '</span></div>' +
      '<div class="ax-exam-grid" id="examGrid">' + list.map(function (e) { return examCard(lang, e, hm); }).join('') + '</div>' +
      (list.length === 0 ? X.emptyState('clipboard', 'Nenhuma prova nesta categoria', 'As provas são geradas a partir das questões disponíveis.') : '') +
      (recent.length ? '<section class="panel ax-history-panel"><div class="section-head"><h2 class="section-title">Histórico recente</h2><a class="section-link" href="#progresso" data-ax="nav" data-href="#progresso">Ver tudo ' + icon('arrow-right') + '</a></div>' +
        '<div class="ax-attempt-list">' + recent.map(function (a) {
          return '<button type="button" class="ax-attempt-row" data-ax="attempt" data-id="' + esc(a.id) + '">' +
            '<span class="ax-attempt-ico ' + (a.pass ? 'is-pass' : 'is-low') + '">' + icon(a.pass ? 'check-circle' : 'alert') + '</span>' +
            '<span class="ax-attempt-main"><strong>' + X.text(a.title) + '</strong><small>' + X.dateTime(a.at) + ' · ' + X.kindLabel(a.kind) + (a.mode === 'study' ? ' · estudo' : '') + '</small></span>' +
            '<span class="ax-attempt-score ' + (a.pass ? 'is-pass' : 'is-low') + '">' + a.score + '%</span>' + icon('chevron-right') + '</button>';
        }).join('') + '</div></section>' : '');

    F.$$('[data-exam-tab]', main).forEach(function (btn) {
      btn.addEventListener('click', function () {
        examTab = btn.getAttribute('data-exam-tab');
        examQuery = '';
        F.views.provas(main);
      });
    });
    const search = F.$('#examSearch', main);
    if (search) {
      search.addEventListener('input', function () {
        examQuery = search.value;
        const q = examQuery.trim().toLowerCase();
        let visible = 0;
        F.$$('#examGrid .ax-exam-card', main).forEach(function (card) {
          const hit = !q || card.getAttribute('data-search').indexOf(q) >= 0;
          card.style.display = hit ? '' : 'none';
          if (hit) visible += 1;
        });
        const c = F.$('#examCount', main);
        if (c) c.textContent = visible + ' ' + (visible === 1 ? 'prova' : 'provas');
      });
    }
  };

  /* ================= PREP — EXAMES INTERNACIONAIS ================= */

  function prepExamButton(lang, id, label, ico) {
    const e = Bank.getExam(lang, id);
    if (!e) return '';
    const h = historyMap(lang)[id];
    return '<button type="button" class="ax-prep-skill" data-ax="exam" data-id="' + esc(id) + '">' +
      icon(ico || 'target') + '<span>' + X.text(label) + '</span>' +
      (h ? '<em class="is-pass">' + h.best + '%</em>' : '<em>' + e.count + 'q</em>') +
    '</button>';
  }

  F.views.exames = function (main) {
    const lang = X.lang();
    if (lang !== 'en') {
      main.innerHTML =
        '<div class="view-head ax-view-head"><div><span class="eyebrow">Preparação para exames</span>' +
        '<h1 class="page-title">Exames internacionais de <span class="serif-accent">inglês</span></h1>' +
        '<p class="page-sub">A preparação para Cambridge, IELTS, TOEFL e Duolingo English Test está disponível no ambiente de Inglês. Os outros idiomas têm suas próprias avaliações por nível e simulados na aba Provas.</p></div></div>' +
        X.emptyState('graduation', 'Mude para o Inglês para acessar esta área', 'Seu progresso em ' + X.cfg(lang).nameLower + ' está salvo e independente.',
          '<button type="button" class="btn btn-primary btn-lg" data-ax="lang" data-lang="en">' + icon('globe') + ' Ir para Inglês</button>' +
          '<button type="button" class="btn btn-ghost" data-ax="nav" data-href="#provas">Ver provas de ' + X.cfg(lang).nameLower + '</button>');
      return;
    }

    const preps = window.AOBA_PREP || [];
    const hm = historyMap('en');
    const prepAttempts = (Exp.ls('en').exams || []).filter(function (a) { return a.kind === 'prep'; });

    /* análise de pontos fracos por habilidade a partir do histórico real */
    const skillAgg = {};
    prepAttempts.forEach(function (a) {
      (a.items || []).forEach(function (it) {
        const k = it.skill || 'geral';
        if (!skillAgg[k]) skillAgg[k] = { skill: k, score: 0, total: 0 };
        skillAgg[k].score += Number(it.score) || 0;
        skillAgg[k].total += 1;
      });
    });
    const weak = Object.keys(skillAgg).map(function (k) {
      const s = skillAgg[k];
      return { skill: k, pct: Math.round((s.score / s.total) * 100), total: s.total };
    }).filter(function (s) { return s.total >= 2 && s.pct < 75; }).sort(function (a, b) { return a.pct - b.pct; }).slice(0, 4);

    const weakHtml = weak.length ? '<section class="panel ax-weak-panel"><div class="section-head"><h2 class="section-title">Pontos fracos em exames (histórico real)</h2><span class="chip coral">' + icon('chart') + ' ' + prepAttempts.length + ' simula' + (prepAttempts.length === 1 ? 'ção' : 'ções') + '</span></div>' +
      weak.map(function (s) {
        const examId = 'en-prep-' + guessBody(s.skill) + '-' + s.skill;
        const has = Bank.getExam('en', examId);
        return '<div class="ax-break-row"><span>' + X.text(X.skillName('en', s.skill)) + '</span>' + X.progressBar(s.pct, s.pct < 60 ? 'is-warn' : '') + '<strong>' + s.pct + '%</strong>' +
          (has ? '<button type="button" class="btn btn-soft btn-sm" data-ax="exam" data-id="' + esc(examId) + '">Treinar</button>' : '');
      }).join('') + '</section>' : '';

    main.innerHTML =
      '<div class="view-head ax-view-head"><div><span class="eyebrow">Preparação para Exames · Inglês</span>' +
        '<h1 class="page-title">Treine para <span class="serif-accent">Cambridge, IELTS, TOEFL e DET</span></h1>' +
        '<p class="page-sub">Atividades originais do AOBA, inspiradas nos formatos e nas habilidades cobradas. Não há cópia de provas oficiais nem qualquer vínculo com as bancas.</p></div></div>' +
      '<div class="ax-honest-banner">' + icon('info') + '<p><strong>Material autoral e independente.</strong> Os nomes dos exames pertencem aos seus titulares; o AOBA não é afiliado, patrocinado ou endossado por Cambridge, IELTS Partners, ETS/TOEFL ou Duolingo. Os simulados medem seu desempenho neste banco de atividades — não preveem a nota oficial.</p></div>' +
      resumeBanner('en') +
      weakHtml +
      '<div class="ax-prep-grid">' + preps.map(function (p) {
        const mockId = 'en-prep-' + p.id + '-mock';
        const mock = Bank.getExam('en', mockId);
        const mockH = hm[mockId];
        const skills = p.skills.map(function (s) {
          return prepExamButton('en', 'en-prep-' + p.id + '-' + s.id, s.label, s.icon || 'target');
        }).join('');
        const cambridgeLevels = p.id === 'cambridge' ? ['a2', 'b1', 'b2', 'c1', 'c2'].map(function (lv) {
          const id = 'en-prep-cambridge-' + lv;
          const e = Bank.getExam('en', id);
          return e ? '<button type="button" class="ax-prep-level" data-ax="exam" data-id="' + esc(id) + '">' + lv.toUpperCase() + '</button>' : '';
        }).join('') : '';
        return '<article class="panel ax-prep-card">' +
          '<header class="ax-prep-head"><span class="ax-prep-ico">' + icon(p.icon || 'award') + '</span><div><h2>' + X.text(p.name) + '</h2><p>' + X.text(p.tagline) + '</p></div></header>' +
          '<p class="ax-prep-about">' + X.text(p.about) + '</p>' +
          '<div class="ax-prep-skills">' + skills + '</div>' +
          (cambridgeLevels ? '<div class="ax-prep-levels"><small>Simulados por nível CEFR:</small><div>' + cambridgeLevels + '</div></div>' : '') +
          '<div class="ax-prep-foot">' +
            (mock ? '<button type="button" class="btn btn-primary" data-ax="exam" data-id="' + esc(mockId) + '">' + icon('clipboard') + ' Simulado integrado · ' + mock.count + 'q</button>' : '') +
            (mockH ? '<button type="button" class="btn btn-ghost btn-sm" data-ax="attempt" data-id="' + esc(mockH.last.id) + '">Último: ' + mockH.best + '%</button>' : '') +
          '</div>' +
          '<p class="ax-prep-disclaimer">' + X.text(p.disclaimer) + '</p>' +
        '</article>';
      }).join('') + '</div>' +
      (prepAttempts.length ? '<section class="panel ax-history-panel"><div class="section-head"><h2 class="section-title">Histórico da preparação</h2></div><div class="ax-attempt-list">' +
        prepAttempts.slice(0, 10).map(function (a) {
          return '<button type="button" class="ax-attempt-row" data-ax="attempt" data-id="' + esc(a.id) + '">' +
            '<span class="ax-attempt-ico ' + (a.pass ? 'is-pass' : 'is-low') + '">' + icon(a.pass ? 'check-circle' : 'alert') + '</span>' +
            '<span class="ax-attempt-main"><strong>' + X.text(a.title) + '</strong><small>' + X.dateTime(a.at) + ' · ' + a.total + ' questões</small></span>' +
            '<span class="ax-attempt-score ' + (a.pass ? 'is-pass' : 'is-low') + '">' + a.score + '%</span>' + icon('chevron-right') + '</button>';
        }).join('') + '</div></section>' : '');

    function guessBody() { return 'cambridge'; }
  };

  /* Mapeia habilidade agregada para o corpo do exame com prova de habilidade. */
  function guessBody(skill) {
    if (['listening', 'reading', 'writing', 'speaking'].indexOf(skill) >= 0) return 'cambridge';
    if (skill === 'vocabulary' || skill === 'comprehension') return 'det';
    return 'cambridge';
  }
})();
