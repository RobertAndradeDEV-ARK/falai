/* AOBA — Expansão: tela "Meus idiomas" (seleção, níveis, sotaques, metas, independência total). */
(function () {
  'use strict';
  const X = window.AOBAX, F = X.F, Exp = X.Exp, Bank = X.Bank;
  const icon = X.icon, esc = X.esc;

  function masteryBar(label, pct, cls) {
    return '<div class="lg-mastery"><span>' + label + '</span>' + X.progressBar(pct, cls || '') + '<strong>' + pct + '%</strong></div>';
  }

  function langCard(lang) {
    const cfg = X.cfg(lang);
    const card = Exp.languageCard(lang);
    const l = card.state;
    const s = card.summary;
    const active = Exp.active() === lang;
    const voice = X.voiceInfo(lang);
    const levelOptions = cfg.levels.map(function (lv) {
      return '<option value="' + esc(lv) + '"' + (l.level === lv ? ' selected' : '') + '>' + esc(X.levelLabel(lang, lv)) + '</option>';
    }).join('');
    const accentOptions = (cfg.accents || []).map(function (a) {
      return '<option value="' + esc(a.id) + '"' + (l.accent === a.id ? ' selected' : '') + '>' + esc(a.label) + '</option>';
    }).join('');
    const due = Exp.dueItems(lang).length;
    const examCount = l.exams.length;
    const bestMock = l.exams.filter(function (e) { return e.kind === 'mock'; }).reduce(function (m, e) { return Math.max(m, e.score || 0); }, 0);

    return '<article class="panel lg-card' + (active ? ' is-active' : '') + '" data-lang-card="' + lang + '">' +
      (active ? '<span class="lg-active-badge">' + icon('check-circle') + ' Idioma atual</span>' : '') +
      '<header class="lg-head">' +
        '<span class="lg-flag" aria-hidden="true">' + cfg.flag + '</span>' +
        '<div class="lg-title"><h2>' + esc(cfg.name) + ' <small>' + esc(cfg.native) + '</small></h2>' +
        '<p>' + esc(cfg.levelSystem) + ' · ' + cfg.levels.length + ' níveis · ' + card.units + ' unidades · ' + card.totalLessons + ' aulas</p></div>' +
        '<span class="lg-streak">' + icon('flame') + ' ' + card.streak + ' dia' + (card.streak === 1 ? '' : 's') + '</span>' +
      '</header>' +

      '<div class="lg-grid-stats">' +
        '<div><strong>' + s.lessonsDone + '/' + card.totalLessons + '</strong><span>aulas concluídas</span></div>' +
        '<div><strong>' + (l.stats.questions || 0) + '</strong><span>questões feitas · ' + s.accuracy + '% acerto</span></div>' +
        '<div><strong>' + due + '</strong><span>itens para revisar</span></div>' +
        '<div><strong>' + examCount + '</strong><span>provas feitas' + (bestMock ? ' · melhor simulado ' + bestMock + '%' : '') + '</span></div>' +
      '</div>' +

      '<div class="lg-mastery-grid">' +
        masteryBar('Estudado', s.studiedPct, 'is-study') +
        masteryBar('Praticado', s.practicedPct, 'is-practice') +
        masteryBar('Revisado', s.reviewedPct, 'is-review') +
        masteryBar('Dominado', s.masteredPct, 'is-master') +
      '</div>' +
      '<p class="lg-mastery-note">Domínio é uma referência: exige pelo menos 4 tentativas, 3 questões distintas, 80% de acerto e revisão no tópico — não é garantia de fluência.</p>' +

      '<div class="lg-settings">' +
        '<div class="field"><label for="lgLevel-' + lang + '">Nível atual na trilha</label>' +
          '<select class="field-input" id="lgLevel-' + lang + '" data-lg-level="' + lang + '">' + levelOptions + '</select></div>' +
        '<div class="field"><label for="lgAccent-' + lang + '">Voz / sotaque do áudio</label>' +
          '<select class="field-input" id="lgAccent-' + lang + '" data-lg-accent="' + lang + '">' + accentOptions + '</select>' +
          '<span class="field-hint">' + (voice.tts ? (voice.voices > 0 ? voice.voices + ' voz(es) do sistema para este idioma.' : 'O navegador tentará usar uma voz compatível; a qualidade varia.') : 'Síntese de voz indisponível neste navegador.') + ' Reconhecimento de voz: ' + (voice.recognition ? 'disponível.' : 'indisponível — use o teclado.') + '</span></div>' +
        '<div class="field-row">' +
          '<div class="field"><label for="lgGoalQ-' + lang + '">Meta diária de questões</label>' +
            '<input type="number" min="3" max="100" class="field-input" id="lgGoalQ-' + lang + '" data-lg-goal-q="' + lang + '" value="' + Number(l.goals.dailyQuestions || 10) + '"></div>' +
          '<div class="field"><label for="lgGoalE-' + lang + '">Meta semanal de provas</label>' +
            '<input type="number" min="0" max="14" class="field-input" id="lgGoalE-' + lang + '" data-lg-goal-e="' + lang + '" value="' + Number(l.goals.weeklyExams || 1) + '"></div>' +
        '</div>' +
      '</div>' +

      (lang === 'en' && card.legacy && card.legacy.total ? '<div class="lg-legacy">' + icon('history') +
        '<div><strong>Curso antigo de conversação preservado</strong><p>' + card.legacy.done + ' de ' + card.legacy.total + ' etapas do curso original. O progresso antigo continua intacto.</p></div>' +
        '<a class="btn btn-soft btn-sm" href="#trilha-antiga" data-ax="nav" data-href="#trilha-antiga">Abrir trilha antiga</a></div>' : '') +

      '<footer class="lg-actions">' +
        (active
          ? '<a class="btn btn-primary" href="#trilha" data-ax="nav" data-href="#trilha">' + icon('map') + ' Ver trilha</a><a class="btn btn-soft" href="#provas" data-ax="nav" data-href="#provas">' + icon('clipboard') + ' Provas</a>'
          : '<button type="button" class="btn btn-primary" data-ax="lang" data-lang="' + lang + '">' + icon('globe') + ' Ativar ' + esc(cfg.name) + '</button>') +
        (active ? '<a class="btn btn-ghost" href="#inicio" data-ax="nav" data-href="#inicio">Ir ao início</a>' : '<span class="lg-switch-note">O progresso de ' + esc(cfg.name) + ' é independente e fica salvo.</span>') +
      '</footer>' +
    '</article>';
  }

  F.views.idiomas = function (main) {
    main.innerHTML =
      '<div class="view-head ax-view-head"><div>' +
        '<span class="eyebrow">Meus idiomas</span>' +
        '<h1 class="page-title">Três idiomas, <span class="serif-accent">três jornadas independentes</span></h1>' +
        '<p class="page-sub">Inglês (A0–C2), Espanhol (A1–C2) e Mandarim (HSK 1–6). Cada idioma tem currículo, questões, provas, revisão, histórico e metas separados. Trocar de idioma não mistura nem apaga seu progresso.</p>' +
      '</div></div>' +
      '<div class="lg-grid">' + Exp.LANG_IDS.map(langCard).join('') + '</div>' +
      '<section class="panel lg-privacy">' + icon('info') + '<p>Tudo funciona sem servidor: as preferências e o progresso ficam apenas no localStorage deste navegador. Não há gravação de áudio nem pagamento; a fala é processada pelo próprio navegador quando suportado.</p></section>';

    F.$$('[data-lg-level]', main).forEach(function (sel) {
      sel.addEventListener('change', function () {
        const lang = sel.getAttribute('data-lg-level');
        Exp.setLevel(lang, sel.value);
        F.toast('Nível da trilha de ' + X.cfg(lang).name + ' atualizado para ' + X.levelLabel(lang, sel.value) + '.');
      });
    });
    F.$$('[data-lg-accent]', main).forEach(function (sel) {
      sel.addEventListener('change', function () {
        const lang = sel.getAttribute('data-lg-accent');
        Exp.setAccent(lang, sel.value);
        F.toast('Sotaque padrão de ' + X.cfg(lang).name + ' atualizado.');
      });
    });
    F.$$('[data-lg-goal-q]', main).forEach(function (inp) {
      inp.addEventListener('change', function () {
        const lang = inp.getAttribute('data-lg-goal-q');
        const v = Math.max(3, Math.min(100, Number(inp.value) || 10));
        inp.value = v;
        Exp.setGoals(lang, { dailyQuestions: v });
        F.toast('Meta diária salva.');
      });
    });
    F.$$('[data-lg-goal-e]', main).forEach(function (inp) {
      inp.addEventListener('change', function () {
        const lang = inp.getAttribute('data-lg-goal-e');
        const v = Math.max(0, Math.min(14, Number(inp.value) || 1));
        inp.value = v;
        Exp.setGoals(lang, { weeklyExams: v });
        F.toast('Meta semanal de provas salva.');
      });
    });
  };
})();
