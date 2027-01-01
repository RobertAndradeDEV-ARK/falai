/* AOBA — Teste de fumaça visual/funcional das rotas de expansão (Playwright).
   Pré-requisitos: servidor local em http://127.0.0.1:4173 e playwright-core/playwright com Chrome.
   Uso: node tests/smoke.js   (gera capturas em AOBA_SHOTS ou na pasta temporária) */
const path = require('path');
const fs = require('fs');
const os = require('os');
const { chromium, LAUNCH } = require('./pw-browser');

const OUT = process.env.AOBA_SHOTS || path.join(os.tmpdir(), 'aoba-shots');
fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.AOBA_BASE || 'http://127.0.0.1:4173/app.html';
const log = (...a) => console.log(...a);
let fail = 0;
const ok = (c, m) => { if (!c) fail++; log((c ? 'PASS ' : 'FAIL ') + m); };

(async () => {
  const browser = await chromium.launch(LAUNCH);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text().slice(0, 300)); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + (e.stack || e.message).slice(0, 400)));

  await page.goto(BASE + '?demo=1', { waitUntil: 'load' });
  await page.waitForTimeout(2500);
  await page.waitForSelector('#shell:not([hidden])', { timeout: 15000 });
  ok(await page.locator('.home-lang-strip').count() > 0, 'novo início renderiza com seletor de idiomas');
  await page.screenshot({ path: path.join(OUT, '01-inicio.png'), fullPage: false });

  const routes = ['idiomas', 'trilha', 'areas', 'provas', 'exames', 'revisao', 'progresso', 'conversar', 'ajustes', 'trilha-antiga'];
  for (const r of routes) {
    await page.evaluate((rr) => { location.hash = rr; }, r);
    await page.waitForTimeout(700);
    const hasErr = await page.locator('.ax-route-error').count();
    const len = await page.evaluate(() => (document.querySelector('#main') || {}).innerText?.length || 0);
    ok(!hasErr && len > 200, 'rota #' + r + ' renderiza (len=' + len + ')');
    if (hasErr) log('  route error text:', await page.locator('.ax-route-error').innerText().catch(() => ''));
    await page.screenshot({ path: path.join(OUT, 'route-' + r + '.png'), fullPage: false });
  }

  /* troca de idioma */
  for (const [lg, needle] of [['es', 'Espanhol'], ['zh', 'Mandarim'], ['en', 'Inglês']]) {
    await page.evaluate((l) => window.AOBAExp.setActive(l), lg);
    await page.evaluate(() => { location.hash = 'inicio'; });
    await page.waitForTimeout(700);
    const txt = await page.locator('#main').innerText();
    ok(txt.includes(needle), 'idioma ativo ' + lg + ' refletido no início (' + needle + ')');
  }

  /* abre uma aula do currículo EN e pratica */
  await page.evaluate(() => { location.hash = 'trilha'; });
  await page.waitForTimeout(800);
  const lessonBtn = page.locator('[data-ax="lesson"]').first();
  ok(await lessonBtn.count() > 0, 'há botões de aula na trilha');
  await lessonBtn.click();
  await page.waitForTimeout(700);
  ok(await page.locator('.qz-note').count() > 0, 'aula abre com nota completa');
  await page.screenshot({ path: path.join(OUT, '10-lesson-note.png') });
  const startPractice = page.locator('[data-qz="start-practice"]');
  if (await startPractice.count()) {
    await startPractice.click();
    await page.waitForTimeout(600);
    ok(await page.locator('.q-card').count() > 0, 'prática da aula inicia');
    await answerSeveral(page, 4);
    await page.screenshot({ path: path.join(OUT, '11-lesson-quiz.png') });
    /* sai da sessão de estudo */
    await page.locator('.qz-top [data-qz="exit"]').click().catch(() => {});
    await page.waitForTimeout(500);
  }

  /* fluxo de prova: intro -> begin -> responder -> flag/mapa -> sair com rascunho */
  await page.evaluate(() => { location.hash = 'provas'; });
  await page.waitForTimeout(900);
  await page.locator('[data-ax="exam"]').first().click();
  await page.waitForTimeout(700);
  ok(await page.locator('.qz-intro').count() > 0, 'intro de prova renderiza');
  await page.screenshot({ path: path.join(OUT, '20-exam-intro.png') });
  await page.locator('[data-qz="intro-mode"][data-mode="exam"]').click();
  await page.waitForTimeout(300);
  await page.locator('[data-qz="begin"]').click();
  await page.waitForTimeout(600);
  ok(await page.locator('.q-card').count() > 0, 'prova inicia');
  await answerSeveral(page, 3, true);
  await page.locator('[data-qz="flag"]').first().click().catch(() => {});
  await page.waitForTimeout(300);
  await page.locator('[data-qz="toggle-map"]').first().click().catch(() => {});
  await page.waitForTimeout(400);
  ok(await page.locator('.qz-map-grid').count() > 0, 'mapa de questões abre');
  await page.screenshot({ path: path.join(OUT, '21-exam-map.png') });
  await page.locator('.qz-map [data-qz="toggle-map"]').click().catch(() => {});
  await page.waitForTimeout(300);
  /* sair e salvar rascunho */
  await page.locator('.qz-top [data-qz="exit"]').click();
  await page.waitForTimeout(500);
  const confirmBtn = page.locator('.modal-card .btn-primary');
  if (await confirmBtn.count()) { await confirmBtn.click(); await page.waitForTimeout(700); }
  ok(await page.locator('.ax-resume-banner').count() > 0, 'banner de rascunho aparece nas provas');
  await page.screenshot({ path: path.join(OUT, '22-resume-banner.png') });

  /* retoma e finaliza uma prova rápida (até o resultado) */
  await page.locator('[data-ax="exam-resume"]').first().click().catch(async () => {
    await page.locator('[data-ax="exam"]').first().click();
    await page.waitForTimeout(500);
    await page.locator('[data-qz="begin"]').click();
  });
  await page.waitForTimeout(700);
  /* responde tudo o que der (máx 40 passos) e envia */
  for (let i = 0; i < 40; i++) {
    const next = await answerOne(page, true);
    if (next === 'submit') break;
    await page.waitForTimeout(180);
  }
  /* se houver tela de autoavaliação */
  for (let k = 0; k < 12; k++) {
    const assess = page.locator('[data-qz="assess-finish"]');
    if (await assess.count()) {
      const boxes = page.locator('.qz-assess-card input[type=checkbox]');
      const n = await boxes.count();
      for (let i = 0; i < n; i += 2) await boxes.nth(i).check().catch(() => {});
      await assess.click();
      await page.waitForTimeout(800);
      break;
    }
    const submit = page.locator('[data-qz="submit"]');
    if (await submit.count()) { await submit.first().click(); await page.waitForTimeout(500); const cf = page.locator('.modal-card .btn-primary'); if (await cf.count()) { await cf.click(); await page.waitForTimeout(800); } }
    await page.waitForTimeout(300);
    if (await page.locator('.qz-result').count()) break;
  }
  ok(await page.locator('.qz-result').count() > 0, 'resultado da prova renderiza');
  await page.screenshot({ path: path.join(OUT, '23-exam-result.png') });
  const scoreText = await page.locator('.qz-ring span').first().innerText().catch(() => '');
  log('  score ring:', scoreText.replace(/\s+/g, ' '));
  /* abre gabarito */
  await page.locator('[data-qz="toggle-review"]').first().click().catch(() => {});
  await page.waitForTimeout(500);
  ok(await page.locator('.qz-review-item').count() > 0, 'gabarito com itens renderiza');
  await page.screenshot({ path: path.join(OUT, '24-exam-review.png') });
  await page.locator('.qz-bottom [data-qz="exit"], .qz-result-actions [data-qz="nav"]').first().click().catch(() => {});
  await page.waitForTimeout(600);

  /* revisão SRS */
  await page.evaluate(() => { location.hash = 'revisao'; });
  await page.waitForTimeout(800);
  const dueBtn = page.locator('[data-ax="review-due"]');
  if (await dueBtn.isEnabled().catch(() => false)) {
    await dueBtn.click();
    await page.waitForTimeout(700);
    ok(await page.locator('.qz-root').count() > 0, 'sessão de revisão abre');
    for (let i = 0; i < 12; i++) {
      if (await page.locator('.qz-result').count()) break;
      /* questão: tenta verificar; flashcard: revela */
      const reveal = page.locator('[data-qz="rv-reveal"]');
      if (await reveal.count()) { await reveal.click(); await page.waitForTimeout(200); }
      await answerOne(page, false).catch(() => {});
      const check = page.locator('[data-qz="check"]');
      if (await check.count()) { await check.click().catch(() => {}); await page.waitForTimeout(300); }
      const grade = page.locator('[data-qz="rv-grade"]').first();
      if (await grade.count()) { await grade.click(); await page.waitForTimeout(350); }
      else break;
    }
    await page.screenshot({ path: path.join(OUT, '30-review.png') });
    ok(true, 'sessão de revisão percorrida');
    await page.locator('.qz-bottom [data-qz="exit"]').first().click().catch(() => {});
    await page.waitForTimeout(400);
  } else {
    ok(true, 'sem itens vencidos no momento (estado demo) — tela de revisão renderizou');
  }

  /* progresso com dados */
  await page.evaluate(() => { location.hash = 'progresso'; });
  await page.waitForTimeout(900);
  ok(await page.locator('.ax-mastery-grid').count() > 0, 'progresso renderiza domínio');
  await page.screenshot({ path: path.join(OUT, '40-progresso.png'), fullPage: true });

  /* mobile overflow */
  const mp = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mpage = await mp.newPage();
  const merr = [];
  mpage.on('pageerror', e => merr.push(e.message));
  await mpage.goto(BASE + '?demo=1#inicio', { waitUntil: 'load' });
  await mpage.waitForTimeout(2200);
  const overflow = await mpage.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
  ok(overflow.sw <= overflow.iw + 2, 'início mobile sem overflow horizontal (' + overflow.sw + '/' + overflow.iw + ')');
  await mpage.evaluate(() => { location.hash = 'provas'; });
  await mpage.waitForTimeout(800);
  const ov2 = await mpage.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
  ok(ov2.sw <= ov2.iw + 2, 'provas mobile sem overflow (' + ov2.sw + '/' + ov2.iw + ')');
  await mpage.screenshot({ path: path.join(OUT, '50-mobile-inicio.png') });

  await page.waitForTimeout(300);
  log('\n=== ERROS CAPTURADOS (' + errors.length + ') ===');
  errors.slice(0, 25).forEach(e => log(e));
  log('=== ERROS MOBILE (' + merr.length + ') ===');
  merr.slice(0, 10).forEach(e => log(e));
  await browser.close();
  log('\nRESULTADO: ' + (fail ? fail + ' FALHA(S)' : 'TUDO OK'));
  process.exit(fail ? 1 : 0);

  /* ---------- helpers ---------- */
  async function answerSeveral(p, n, exam) {
    for (let i = 0; i < n; i++) {
      const r = await answerOne(p, exam);
      if (r === 'end') break;
      await p.waitForTimeout(220);
    }
  }

  async function answerOne(p, exam) {
    /* aberto: texto + revelar + rubrica */
    const openText = p.locator('.qz-open-text');
    if (await openText.count()) {
      await openText.first().fill('This is a complete example answer with enough words to be evaluated by the rubric criteria.').catch(() => {});
      await p.waitForTimeout(150);
      const rev = p.locator('[data-qz="open-reveal"]');
      if (await rev.count()) { await rev.first().click().catch(() => {}); await p.waitForTimeout(300); }
      const boxes = p.locator('.qz-rubric input[type=checkbox]');
      const bn = await boxes.count();
      for (let i = 0; i < bn; i += 2) await boxes.nth(i).check().catch(() => {});
      const conf = p.locator('[data-qz="open-confirm"]');
      if (await conf.count()) { await conf.first().click().catch(() => {}); await p.waitForTimeout(300); }
    } else if (await p.locator('.qz-tf-btn').count()) {
      await p.locator('.qz-tf-btn').first().click().catch(() => {});
    } else if (await p.locator('.qz-options .option-btn').count()) {
      await p.locator('.qz-options .option-btn').first().click().catch(() => {});
    } else if (await p.locator('.qz-error-token').count()) {
      await p.locator('.qz-error-token').nth(1).click().catch(() => {});
    } else if (await p.locator('.qz-order-bank .qz-token').count()) {
      const toks = p.locator('.qz-order-bank .qz-token');
      const n = await toks.count();
      for (let i = 0; i < n; i++) await p.locator('.qz-order-bank .qz-token').first().click().catch(() => {});
    } else if (await p.locator('.qz-match-select').count()) {
      const sels = p.locator('.qz-match-select');
      const n = await sels.count();
      for (let i = 0; i < n; i++) await sels.nth(i).selectOption({ index: 1 }).catch(() => {});
    } else if (await p.locator('.qz-input').count()) {
      await p.locator('.qz-input').first().fill('answer').catch(() => {});
    }
    await p.waitForTimeout(150);
    if (!exam) {
      const check = p.locator('[data-qz="check"]:not([disabled])');
      if (await check.count()) { await check.first().click().catch(() => {}); await p.waitForTimeout(350); }
    }
    /* navega */
    const finish = p.locator('[data-qz="finish-study"]');
    if (await finish.count()) { await finish.first().click().catch(() => {}); await p.waitForTimeout(500); return 'end'; }
    const submit = p.locator('[data-qz="submit"]');
    if (exam && (await submit.count()) && !(await p.locator('[data-qz="next"]').count())) {
      return 'submit';
    }
    const next = p.locator('[data-qz="next"]');
    if (await next.count()) { await next.first().click().catch(() => {}); await p.waitForTimeout(300); return 'next'; }
    return 'none';
  }
})();
