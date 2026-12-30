/* Falaí — Progresso & Ajustes */
(function () {
  'use strict';

  const F = window.Falai;
  const S = F.S;
  const D = F.D;
  const icon = F.icon;
  const esc = F.esc;

  /* ============================================================
     PROGRESSO
     ============================================================ */

  F.views.progresso = function (main) {
    const st = S.load();
    const user = st.user;
    const overall = S.overallProgress();
    const totals = S.totals();
    const week = S.last7Days();
    const streak = S.displayStreak();
    const bestStreak = st.streak.best || 0;
    const weekMinutes = Math.round(week.reduce(function (a, d) { return a + d.minutes; }, 0));
    const weekActive = week.filter(function (d) { return d.minutes > 0 || d.lessons > 0 || d.reviews > 0 || d.conversations > 0; }).length;
    const maxMin = Math.max(10, Math.max.apply(null, week.map(function (d) { return d.minutes; })));

    /* level card */
    const levelCard =
      '<section class="level-card">' +
        '<div class="level-card-main">' +
          '<span class="chip lemon">' + icon('award') + ' Ponto de partida · ' + esc(user.level) + '</span>' +
          '<h2>Seu ponto de partida é o <span class="serif-accent">' + esc(user.level) + '</span>.</h2>' +
          '<p>' + esc(F.levelLong(user.level)) + '</p>' +
          '<p class="level-next">' + (user.level === 'B1'
            ? 'Esse é o nível mais alto da trilha. Agora o jogo é manter a fala viva: revise, repita conversas e encare as provas de fala de novo quando quiser.'
            : 'A trilha começa do começo de propósito: cada etapa concluída vira uma coisa nova que você consegue fazer — e o ritmo é seu.') + '</p>' +
        '</div>' +
        '<div class="level-ring">' +
          '<div class="unit-ring on-dark" style="--p:' + overall.percent + '"><span>' + overall.percent + '%</span></div>' +
          '<small>' + overall.done + ' de ' + overall.total + ' etapas</small>' +
        '</div>' +
      '</section>';

    /* stats */
    const statCards = [
      { ico: 'map', tone: 'coral', value: overall.done + '/' + overall.total, label: 'Etapas concluídas' },
      { ico: 'flame', tone: 'lemon', value: streak + ' ' + F.plural(streak, 'dia', 'dias'), label: 'Sequência atual · recorde ' + bestStreak },
      { ico: 'clock', tone: 'teal', value: F.formatMinutes(totals.minutes), label: 'Minutos de prática' },
      { ico: 'repeat', tone: 'lilac', value: String(st.stats.reviewsTotal), label: 'Revisões feitas' },
      { ico: 'message', tone: 'coral', value: String(st.stats.conversationsDone), label: 'Conversas concluídas' }
    ].map(function (s) {
      return '<div class="stat-card"><span class="stat-ico ' + s.tone + '">' + icon(s.ico) + '</span><div><strong>' + esc(s.value) + '</strong><span>' + esc(s.label) + '</span></div></div>';
    }).join('');

    /* can-do */
    const canDo = D.units.map(function (unit) {
      const prog = S.unitProgress(unit.id);
      const complete = prog.done === prog.total;
      const started = prog.done > 0;
      const available = S.unitNodes(unit.id).some(function (n) { return S.nodeStatus(n.id) === 'current'; });
      const chip = complete
        ? '<span class="chip teal">' + icon('check-circle') + ' Consegui</span>'
        : started
          ? '<span class="chip lemon">' + icon('trending-up') + ' Em andamento</span>'
          : available
            ? '<span class="chip coral">' + icon('play') + ' Disponível</span>'
            : '<span class="chip">' + icon('lock') + ' Em breve</span>';
      const nodes = S.unitNodes(unit.id).map(function (node, idx) {
        const status = S.nodeStatus(node.id);
        const rec = st.nodes[node.id] || {};
        const ico = status === 'done' ? 'check-circle' : status === 'current' ? 'play' : 'lock';
        const tag = node.type === 'challenge' ? 'Prova de fala' : 'Missão ' + (idx + 1);
        const suffix = status === 'done' && rec.bestScore != null ? ' <em>' + rec.bestScore + '%</em>' : '';
        return (
          '<li class="cd-node is-' + status + '">' +
            '<span class="cd-ico">' + icon(ico) + '</span>' +
            '<div><small>' + tag + '</small><span>' + esc(node.canDo) + suffix + '</span></div>' +
          '</li>'
        );
      }).join('');
      return (
        '<div class="cd-unit">' +
          '<div class="cd-unit-head">' +
            '<span class="unit-emoji sm" aria-hidden="true">' + unit.emoji + '</span>' +
            '<div><h3>Unidade ' + unit.order + ' · ' + esc(unit.title) + '</h3><p class="cd-statement">' + icon('target') + ' Consigo: ' + esc(unit.canDo) + '</p></div>' +
            chip +
          '</div>' +
          '<ul class="cd-nodes">' + nodes + '</ul>' +
        '</div>'
      );
    }).join('');

    /* activity chart */
    const bars = week.map(function (d, i) {
      const parts = d.date.split('-').map(Number);
      const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
      const label = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' }).format(dateObj).replace('.', '').slice(0, 3);
      const h = d.minutes > 0 ? Math.max(6, Math.round((d.minutes / maxMin) * 100)) : 0;
      const isToday = i === week.length - 1;
      const dayNum = parts[2] + '/' + parts[1];
      return (
        '<div class="bar-col' + (isToday ? ' is-today' : '') + '" title="' + dayNum + ': ' + d.minutes + ' min">' +
          '<span class="bar-val">' + (d.minutes > 0 ? Math.round(d.minutes) : '') + '</span>' +
          '<div class="bar-track"><i style="height:' + h + '%"></i></div>' +
          '<span class="bar-label">' + (isToday ? 'hoje' : label) + '</span>' +
        '</div>'
      );
    }).join('');

    /* badges */
    const earnedCount = D.badges.filter(function (b) { return st.badges.indexOf(b.id) >= 0; }).length;
    const badges = D.badges.map(function (b) {
      const earned = st.badges.indexOf(b.id) >= 0;
      return (
        '<div class="badge-card' + (earned ? ' is-earned' : '') + '">' +
          '<span class="badge-ico tone-' + b.color + '">' + icon(earned ? b.icon : 'lock') + '</span>' +
          '<div><strong>' + esc(b.title) + '</strong><p>' + esc(b.desc) + '</p></div>' +
          (earned ? '<span class="badge-check" aria-label="Conquistada">' + icon('check') + '</span>' : '') +
        '</div>'
      );
    }).join('');

    /* recent */
    const recent = (st.recent || []).slice(0, 6).map(function (r) {
      const ico = r.type === 'conversation' ? 'message' : r.type === 'challenge' ? 'mic' : 'book';
      return (
        '<div class="recent-row">' +
          '<span class="recent-ico tone-' + (r.color || 'coral') + '">' + icon(ico) + '</span>' +
          '<div style="min-width:0"><strong>' + esc(r.title) + '</strong><span>' + esc(r.detail || r.unit || '') + '</span></div>' +
          '<span class="recent-time">' + F.relativeTime(r.at) + '</span>' +
        '</div>'
      );
    }).join('') || '<p class="empty-mini">Seus passos concluídos vão aparecer aqui.</p>';

    main.innerHTML =
      '<div class="view-head">' +
        '<div>' +
          '<span class="eyebrow">Seu progresso</span>' +
          '<h1 class="page-title" style="margin-top:10px">O que você <span class="serif-accent">já consegue fazer</span>.</h1>' +
          '<p class="page-sub">Sem XP, sem vidas, sem ranking. Aqui o progresso é medido em coisas que você consegue falar — e em quanto você pratica de verdade.</p>' +
        '</div>' +
      '</div>' +
      levelCard +
      '<div class="stat-grid progress-stats">' + statCards + '</div>' +
      '<div class="progress-panels">' +
        '<section class="panel can-do-panel">' +
          '<div class="section-head"><h2 class="section-title">Consigo fazer</h2><span class="chip teal">' + icon('target') + ' ' + overall.done + ' de ' + overall.total + ' etapas</span></div>' +
          '<div class="cd-list">' + canDo + '</div>' +
        '</section>' +
        '<div class="progress-side">' +
          '<section class="panel activity-panel">' +
            '<div class="section-head"><h2 class="section-title sm">Últimos 7 dias</h2><span class="chip">' + icon('clock') + ' ' + weekMinutes + ' min</span></div>' +
            '<div class="chart" role="img" aria-label="Minutos de prática por dia nos últimos 7 dias">' + bars + '</div>' +
            '<p class="chart-foot"><strong>' + weekActive + ' ' + F.plural(weekActive, 'dia ativo', 'dias ativos') + '</strong> nesta semana · meta de ' + user.dailyMinutes + ' min/dia</p>' +
          '</section>' +
          '<section class="panel recent-panel">' +
            '<div class="section-head"><h2 class="section-title sm">Histórico recente</h2></div>' +
            '<div class="recent-list">' + recent + '</div>' +
          '</section>' +
        '</div>' +
      '</div>' +
      '<section class="panel badges-panel">' +
        '<div class="section-head"><h2 class="section-title">Conquistas</h2><span class="chip lemon">' + icon('award') + ' ' + earnedCount + ' de ' + D.badges.length + '</span></div>' +
        '<p class="badges-intro">Elas não valem XP nem desbloqueiam nada: são só marcos de coisas que você já provou que consegue fazer.</p>' +
        '<div class="badges-grid">' + badges + '</div>' +
      '</section>';
  };

  /* ============================================================
     AJUSTES
     ============================================================ */

  F.views.ajustes = function (main) {
    const st = S.load();
    const user = st.user;
    const stSettings = st.settings;

    const goalOpts = D.goals.map(function (g) {
      return '<option value="' + g.id + '"' + (user.goal === g.id ? ' selected' : '') + '>' + g.emoji + ' ' + esc(g.label) + '</option>';
    }).join('');
    const minOpts = D.minutesOptions.map(function (m) {
      const short = m.desc.replace(/^(O |Um |Modo |Pra )/, '').replace(/^ritmo /, '');
      return '<option value="' + m.value + '"' + (Number(user.dailyMinutes) === m.value ? ' selected' : '') + '>' + m.label + ' · ' + esc(short) + '</option>';
    }).join('');
    const levelOpts = D.levels.map(function (lv) {
      return '<option value="' + lv.id + '"' + (user.selfLevel === lv.id ? ' selected' : '') + '>' + esc(lv.label) + '</option>';
    }).join('');
    const rate = Number(stSettings.rate) || 0.92;

    main.innerHTML =
      '<div class="view-head">' +
        '<div>' +
          '<span class="eyebrow">Ajustes</span>' +
          '<h1 class="page-title" style="margin-top:10px">Do seu <span class="serif-accent">jeito</span>.</h1>' +
          '<p class="page-sub">Seu plano, suas preferências e seus dados. Tudo fica salvo somente neste navegador — sem conta, sem senha, sem servidor.</p>' +
        '</div>' +
      '</div>' +
      '<div class="settings-grid">' +
        '<section class="panel settings-card">' +
          '<div class="panel-head"><h2 class="section-title sm">Perfil e plano</h2><p>Muda o nome, o foco dos exemplos e o tamanho da meta diária.</p></div>' +
          '<div class="field">' +
            '<label for="setName">Como podemos te chamar?</label>' +
            '<input class="field-input" id="setName" type="text" maxlength="30" value="' + esc(user.name) + '">' +
          '</div>' +
          '<div class="field-row">' +
            '<div class="field"><label for="setGoal">Objetivo</label><select class="field-input" id="setGoal">' + goalOpts + '</select></div>' +
            '<div class="field"><label for="setMinutes">Tempo por dia</label><select class="field-input" id="setMinutes">' + minOpts + '</select></div>' +
          '</div>' +
          '<div class="field-row">' +
            '<div class="field"><label for="setSelf">Como você se sente falando</label><select class="field-input" id="setSelf">' + levelOpts + '</select></div>' +
            '<div class="field"><label>Ponto de partida</label><div class="field-static">' + icon('award') + ' ' + esc(user.level) + '</div><span class="field-hint">Calculado com o seu nível declarado e o diagnóstico.</span></div>' +
          '</div>' +
          '<div class="settings-actions">' +
            '<button type="button" class="btn btn-primary" data-action="save-profile">' + icon('check') + ' Salvar perfil</button>' +
          '</div>' +
        '</section>' +
        '<section class="panel settings-card">' +
          '<div class="panel-head"><h2 class="section-title sm">Preferências</h2><p>Valem na hora, sem precisar salvar.</p></div>' +
          '<label class="switch-row">' +
            '<div><strong>Traduções nas conversas</strong><span>Mostra a tradução em português embaixo das falas do treinador e das opções de resposta.</span></div>' +
            '<input type="checkbox" class="switch" data-setting="translations"' + (stSettings.translations !== false ? ' checked' : '') + '>' +
          '</label>' +
          '<label class="switch-row">' +
            '<div><strong>Ouvir automaticamente</strong><span>Toca o áudio dos exercícios de escuta e a fala do treinador ao abrir cada turno da conversa.</span></div>' +
            '<input type="checkbox" class="switch" data-setting="autoplay"' + (stSettings.autoplay !== false ? ' checked' : '') + '>' +
          '</label>' +
          '<div class="field" style="margin-top:14px">' +
            '<label for="setRate">Ritmo da voz em inglês</label>' +
            '<select class="field-input" id="setRate">' +
              '<option value="0.78"' + (Math.abs(rate - 0.78) < 0.03 ? ' selected' : '') + '>Devagar — para ouvir cada som</option>' +
              '<option value="0.92"' + (Math.abs(rate - 0.92) < 0.03 ? ' selected' : '') + '>Normal — recomendado</option>' +
              '<option value="1"' + (Math.abs(rate - 1) < 0.03 ? ' selected' : '') + '>Mais rápido — desafio de listening</option>' +
            '</select>' +
            '<p class="field-hint">A voz vem do próprio navegador (SpeechSynthesis). A qualidade e a disponibilidade variam conforme o sistema.</p>' +
          '</div>' +
        '</section>' +
        '<section class="panel settings-card">' +
          '<div class="panel-head"><h2 class="section-title sm">Seus dados</h2><p>Ficam no localStorage deste navegador, na chave <code>falai.state.v1</code>. Limpar os dados do navegador apaga o progresso — por isso o backup ajuda.</p></div>' +
          '<div class="data-actions">' +
            '<button type="button" class="btn btn-soft" data-action="export">' + icon('download') + ' Exportar backup</button>' +
            '<button type="button" class="btn btn-soft" data-action="import">' + icon('upload') + ' Importar backup</button>' +
            '<input type="file" id="importFile" accept="application/json,.json" hidden>' +
            '<button type="button" class="btn btn-soft" data-action="demo">' + icon('sparkles') + ' Carregar dados de demonstração</button>' +
            '<button type="button" class="btn btn-danger-ghost" data-action="restart">' + icon('rotate') + ' Recomeçar do zero</button>' +
          '</div>' +
          '<p class="settings-note">' + icon('info') + ' Nada é enviado para servidores nossos: não há backend, analytics nem cadastro. A fala não é gravada nem armazenada; quando o reconhecimento de voz está disponível, ele é feito pelo seu navegador (e pode usar internet para isso).</p>' +
        '</section>' +
        '<section class="panel settings-card about-card">' +
          '<div class="panel-head"><h2 class="section-title sm">Sobre o Falaí</h2><p>Menos XP, mais conversa.</p></div>' +
          '<ul class="about-list">' +
            '<li>' + icon('mic') + '<div><strong>Feito para falar desde o primeiro dia</strong><span>Cada missão termina com a sua voz. Sem vidas, sem energia, sem punição por errar.</span></div></li>' +
            '<li>' + icon('message') + '<div><strong>Treinador honesto</strong><span>As conversas são um simulador pedagógico com roteiro fixo, não uma IA generativa. Avaliamos a naturalidade das suas escolhas e damos uma correção por vez.</span></div></li>' +
            '<li>' + icon('repeat') + '<div><strong>Revisão espaçada de verdade</strong><span>As expressões das missões e conversas voltam no momento certo para você puxar da memória — não para decorar.</span></div></li>' +
            '<li>' + icon('eye-off') + '<div><strong>Privacidade por padrão</strong><span>Sem conta, sem e-mail, sem backend. Seu progresso vive só neste navegador.</span></div></li>' +
          '</ul>' +
          '<a class="link-arrow" href="index.html" style="margin-top:6px">Voltar para o site ' + icon('arrow-up-right') + '</a>' +
        '</section>' +
      '</div>';

    /* profile */
    const saveBtn = F.$('[data-action="save-profile"]', main);
    if (saveBtn) saveBtn.addEventListener('click', function () {
      const name = (F.$('#setName', main).value || '').trim().slice(0, 30) || 'Você';
      const goal = F.$('#setGoal', main).value;
      const dailyMinutes = Number(F.$('#setMinutes', main).value) || 10;
      const selfLevel = F.$('#setSelf', main).value;
      const current = S.load();
      const level = S.levelFor(selfLevel, current.user.placementScore || 0);
      S.updateUser({ name: name, goal: goal, dailyMinutes: dailyMinutes, selfLevel: selfLevel, level: level });
      F.refreshChrome();
      F.renderRoute({ force: true });
      F.toast('Perfil atualizado, ' + name + '!');
    });

    /* settings */
    F.$$('[data-setting]', main).forEach(function (input) {
      input.addEventListener('change', function () {
        const patch = {};
        patch[input.getAttribute('data-setting')] = input.checked;
        S.saveSettings(patch);
        F.toast('Preferência salva.');
      });
    });
    const rateSel = F.$('#setRate', main);
    if (rateSel) rateSel.addEventListener('change', function () {
      S.saveSettings({ rate: Number(rateSel.value) || 0.92 });
      F.toast('Ritmo da voz atualizado.');
    });

    /* data actions */
    const exportBtn = F.$('[data-action="export"]', main);
    if (exportBtn) exportBtn.addEventListener('click', function () {
      try {
        const blob = new Blob([S.exportState()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'falai-backup-' + S.todayStr() + '.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        F.toast('Backup exportado. Guarde o arquivo .json com carinho.');
      } catch (err) {
        F.toast('Não consegui exportar agora neste navegador.');
      }
    });

    const importBtn = F.$('[data-action="import"]', main);
    const fileInput = F.$('#importFile', main);
    if (importBtn && fileInput) {
      importBtn.addEventListener('click', function () { fileInput.click(); });
      fileInput.addEventListener('change', function () {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          try {
            S.importState(String(reader.result || ''));
            F.toast('Backup importado! Seu progresso foi restaurado.');
            F.renderRoute({ force: true });
          } catch (err) {
            F.toast(err && err.message ? err.message : 'Não consegui importar este arquivo.');
          }
          fileInput.value = '';
        };
        reader.onerror = function () { F.toast('Não consegui ler o arquivo.'); fileInput.value = ''; };
        reader.readAsText(file);
      });
    }

    const demoBtn = F.$('[data-action="demo"]', main);
    if (demoBtn) demoBtn.addEventListener('click', function () {
      F.confirm({
        title: 'Carregar dados de demonstração?',
        message: 'Isso substitui o seu plano atual pelos dados de exemplo da Marina (A2). Você pode exportar um backup antes se quiser guardar seu progresso.',
        emoji: '✨',
        confirmLabel: 'Carregar demo',
        cancelLabel: 'Cancelar'
      }).then(function (ok) {
        if (!ok) return;
        S.seedDemo();
        F.toast('Modo demonstração carregado.');
        F.navigate('inicio');
        F.renderRoute({ force: true, scroll: true });
      });
    });

    const restartBtn = F.$('[data-action="restart"]', main);
    if (restartBtn) restartBtn.addEventListener('click', function () {
      F.confirm({
        title: 'Recomeçar do zero?',
        message: 'Todo o seu progresso, cartas de revisão, conversas e conquistas serão apagados deste navegador. Essa ação não tem volta.',
        emoji: '🧹',
        danger: true,
        confirmLabel: 'Apagar tudo e recomeçar',
        cancelLabel: 'Cancelar'
      }).then(function (ok) {
        if (!ok) return;
        S.reset();
        F.openOnboarding();
      });
    });
  };
})();
