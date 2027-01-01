/* AOBA — Teste funcional de ponta a ponta (Playwright).
   Pré-requisitos: servidor local em http://127.0.0.1:4173 (python -m http.server 4173 --bind 127.0.0.1)
   e playwright-core (ou playwright) instalado com Chrome/Chromium disponível.
   Uso: node tests/functional.js   (AOBA_BASE, AOBA_CHROME e AOBA_SHOTS são opcionais) */
const path = require('path');
const fs = require('fs');
const os = require('os');
const { pathToFileURL } = require('url');
const { chromium, LAUNCH } = require('./pw-browser');
const OUT = process.env.AOBA_SHOTS || path.join(os.tmpdir(), 'aoba-shots');
fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.AOBA_BASE || 'http://127.0.0.1:4173/app.html';
const FILE = pathToFileURL(path.resolve(__dirname, '..', 'app.html')).href;
let fail = 0;
const ok = (c, m) => { if (!c) fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };

async function answerOne(page) {
  const openText = page.locator('.qz-open-text');
  if (await openText.count()) {
    await openText.first().fill('Resposta de exemplo completa com detalhes suficientes para a rubrica.').catch(() => {});
    await page.waitForTimeout(80);
    const rev = page.locator('[data-qz="open-reveal"]');
    if (await rev.count()) { await rev.first().click().catch(() => {}); await page.waitForTimeout(200); }
    const boxes = page.locator('.qz-rubric input[type=checkbox]');
    const n = await boxes.count();
    for (let i = 0; i < n; i++) await boxes.nth(i).check().catch(() => {});
    const conf = page.locator('[data-qz="open-confirm"]');
    if (await conf.count()) { await conf.first().click().catch(() => {}); await page.waitForTimeout(200); }
  } else if (await page.locator('.qz-tf-btn').count()) {
    await page.locator('.qz-tf-btn').first().click().catch(() => {});
  } else if (await page.locator('.qz-options .option-btn').count()) {
    await page.locator('.qz-options .option-btn').first().click().catch(() => {});
  } else if (await page.locator('.q-error-token').count()) {
    await page.locator('.q-error-token').first().click().catch(() => {});
  } else if (await page.locator('.qz-order-bank .qz-token').count()) {
    for (let k = 0; k < 20; k++) {
      const t = page.locator('.qz-order-bank .qz-token').first();
      if (await t.count()) await t.click().catch(() => {}); else break;
    }
  } else if (await page.locator('.qz-match-select').count()) {
    const sels = page.locator('.qz-match-select');
    const n = await sels.count();
    for (let i = 0; i < n; i++) await sels.nth(i).selectOption({ index: 1 }).catch(() => {});
  } else if (await page.locator('textarea.qz-textarea').count()) {
    await page.locator('textarea.qz-textarea').first().fill('This is a complete answer for the task.').catch(() => {});
  } else if (await page.locator('.qz-input').count()) {
    await page.locator('.qz-input').first().fill('answer').catch(() => {});
  }
  await page.waitForTimeout(100);
  const check = page.locator('[data-qz="check"]:not([disabled])');
  if (await check.count()) { await check.first().click().catch(() => {}); await page.waitForTimeout(250); }
  const finish = page.locator('[data-qz="finish-study"]');
  if (await finish.count()) { await finish.first().click().catch(() => {}); await page.waitForTimeout(400); return 'end'; }
  const next = page.locator('[data-qz="next"]');
  if (await next.count()) { await next.first().click().catch(() => {}); await page.waitForTimeout(180); return 'next'; }
  return 'none';
}

async function runTypeCoverage(page, lang, errors) {
  const qids = await page.evaluate((l) => {
    const B = window.AOBA_Bank;
    const byType = {};
    B.BANK[l].forEach(q => { if (!byType[q.type]) byType[q.type] = q.id; });
    return Object.keys(byType).map(t => byType[t]);
  }, lang);
  await page.evaluate((args) => window.AOBAX.startPractice(args.l, { qids: args.ids, count: 200 }, { title: 'Cobertura de tipos' }), { l: lang, ids: qids });
  await page.waitForTimeout(500);
  ok(await page.locator('.q-card').count() > 0, lang.toUpperCase() + ': prática com ' + qids.length + ' tipos abre');
  let sawAudio = false, sawSpeaking = false, steps = 0;
  for (let i = 0; i < qids.length + 6; i++) {
    if (await page.locator('.qz-result').count()) break;
    if (await page.locator('.ax-audio-bar').count()) sawAudio = true;
    if (await page.locator('.qz-speak-box').count()) sawSpeaking = true;
    const r = await answerOne(page);
    steps++;
    if (r === 'end') break;
  }
  ok(await page.locator('.qz-result').count() > 0, lang.toUpperCase() + ': percorreu ' + steps + ' questões e chegou ao resultado');
  ok(sawAudio || lang !== 'en', lang.toUpperCase() + ': exercício de áudio renderizado');
  ok(sawSpeaking, lang.toUpperCase() + ': exercício oral com fallback/rubrica renderizado');
  await page.screenshot({ path: path.join(OUT, 'types-' + lang + '.png') });
  await page.locator('.qz-bottom [data-qz="exit"], .qz-result-actions [data-qz="nav"]').first().click().catch(() => {});
  await page.waitForTimeout(400);
}

(async () => {
  const browser = await chromium.launch(LAUNCH);

  /* ---------- 1. Onboarding de usuário novo ---------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 } });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', e => errs.push(e.message));
    await page.goto(BASE + '?onboarding=1', { waitUntil: 'load' });
    await page.waitForTimeout(800);
    await page.fill('#obName', 'Teste');
    await page.click('#obNext'); await page.waitForTimeout(300);
    await page.locator('[data-ob-goal]').first().click(); await page.click('#obNext'); await page.waitForTimeout(300);
    await page.locator('[data-ob-level]').first().click(); await page.click('#obNext'); await page.waitForTimeout(300);
    await page.locator('[data-ob-minutes]').first().click(); await page.click('#obNext'); await page.waitForTimeout(300);
    const pq = page.locator('.pq');
    if (await pq.count() >= 2) {
      await pq.nth(0).locator('.pq-option').first().click();
      await page.waitForTimeout(150);
      await pq.nth(1).locator('.pq-option').first().click();
      await page.waitForTimeout(200);
    }
    await page.click('#obNext').catch(() => {}); await page.waitForTimeout(500);
    const enter = page.locator('[data-ob-enter]');
    if (await enter.count()) { await enter.click(); await page.waitForTimeout(1200); }
    ok(await page.locator('#shell:not([hidden])').count() > 0 && await page.locator('.home-lang-strip').count() > 0, 'onboarding conclui no novo início');
    ok(errs.length === 0, 'onboarding sem erros de JS' + (errs.length ? ' -> ' + errs[0] : ''));
    await ctx.close();
  }

  /* ---------- 2. Fluxos principais com demo ---------- */
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  page.on('pageerror', e => errors.push('PAGE: ' + e.message.slice(0, 200)));
  await page.goto(BASE + '?demo=1', { waitUntil: 'load' });
  await page.waitForTimeout(2200);

  for (const lang of ['en', 'es', 'zh']) {
    await page.evaluate(l => window.AOBAExp.setActive(l), lang);
    await page.evaluate(() => { location.hash = 'inicio'; });
    await page.waitForTimeout(500);
    await runTypeCoverage(page, lang, errors);
  }

  /* ---------- 3. Rascunho de prova: retomar respostas ---------- */
  await page.evaluate(() => { window.AOBAExp.setActive('en'); window.AOBA.navigate('provas'); });
  await page.waitForTimeout(700);
  await page.locator('[data-ax="exam"]').first().click();
  await page.waitForTimeout(400);
  await page.locator('[data-qz="intro-mode"][data-mode="exam"]').click().catch(() => {});
  await page.locator('[data-qz="begin"]').click();
  await page.waitForTimeout(400);
  for (let qi = 0; qi < 2; qi++) {
    const isLast = qi === 1;
    if (!isLast) {
      if (await page.locator('.qz-options .option-btn').count()) await page.locator('.qz-options .option-btn').first().click().catch(() => {});
      else if (await page.locator('.qz-tf-btn').count()) await page.locator('.qz-tf-btn').first().click().catch(() => {});
      else if (await page.locator('textarea.qz-textarea').count()) await page.locator('textarea.qz-textarea').first().fill('Resposta para o rascunho.').catch(() => {});
      else if (await page.locator('.qz-input').count()) await page.locator('.qz-input').first().fill('answer').catch(() => {});
      await page.waitForTimeout(150);
      await page.locator('[data-qz="next"]').click().catch(() => {});
      await page.waitForTimeout(250);
    } else {
      if (await page.locator('.qz-options .option-btn').count()) await page.locator('.qz-options .option-btn').nth(1).click().catch(() => {});
      else if (await page.locator('.qz-tf-btn').count()) await page.locator('.qz-tf-btn').first().click().catch(() => {});
      else if (await page.locator('textarea.qz-textarea').count()) await page.locator('textarea.qz-textarea').first().fill('Segunda resposta para o rascunho.').catch(() => {});
      else if (await page.locator('.qz-input').count()) await page.locator('.qz-input').first().fill('answer two').catch(() => {});
      await page.waitForTimeout(150);
    }
  }
  const answersBefore = await page.evaluate(() => Object.keys(window.AOBAX.quizState().answers).length);
  await page.locator('.qz-top [data-qz="exit"]').click();
  await page.waitForTimeout(400);
  const cf = page.locator('.modal-card .btn-primary');
  if (await cf.count()) await cf.click();
  await page.waitForTimeout(600);
  ok(await page.locator('.ax-resume-banner').count() > 0, 'banner de rascunho após sair');
  await page.locator('[data-ax="exam-resume"]').first().click();
  await page.waitForTimeout(700);
  const answersAfter = await page.evaluate(() => Object.keys(window.AOBAX.quizState().answers).length);
  ok(answersAfter >= answersBefore && answersAfter >= 2, 'rascunho restaura ' + answersAfter + ' respostas (antes ' + answersBefore + ')');
  /* sai sem concluir */
  await page.locator('.qz-top [data-qz="exit"]').click().catch(() => {});
  await page.waitForTimeout(300);
  const cf2 = page.locator('.modal-card .btn-primary');
  if (await cf2.count()) await cf2.click().catch(() => {});
  await page.waitForTimeout(400);

  /* ---------- 4. Mobile: aula e prova ---------- */
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mp = await mctx.newPage();
  const merr = [];
  mp.on('pageerror', e => merr.push(e.message));
  await mp.goto(BASE + '?demo=1#trilha', { waitUntil: 'load' });
  await mp.waitForTimeout(2000);
  await mp.locator('[data-ax="lesson"]').first().click();
  await mp.waitForTimeout(600);
  await mp.locator('[data-qz="start-practice"]').click().catch(() => {});
  await mp.waitForTimeout(500);
  await answerOne(mp);
  const ov = await mp.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
  ok(ov.sw <= ov.iw + 2, 'aula no mobile sem overflow (' + ov.sw + '/' + ov.iw + ')');
  ok(merr.length === 0, 'mobile sem erros JS' + (merr.length ? ' -> ' + merr[0] : ''));
  await mp.screenshot({ path: path.join(OUT, 'mobile-lesson.png') });
  await mctx.close();

  ok(errors.length === 0, 'fluxos desktop sem erros de console/pageerror' + (errors.length ? ' -> ' + errors.slice(0, 3).join(' | ') : ''));
  await ctx.close();

  /* ---------- 5. file:// ---------- */
  {
    const fctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
    const fp = await fctx.newPage();
    const ferr = [];
    fp.on('pageerror', e => ferr.push(e.message));
    await fp.goto(FILE + '?demo=1', { waitUntil: 'load' });
    await fp.waitForTimeout(2500);
    ok(await fp.locator('.home-lang-strip').count() > 0, 'file:// abre o app e renderiza o início');
    await fp.evaluate(() => { location.hash = 'trilha'; });
    await fp.waitForTimeout(700);
    await fp.locator('[data-ax="lesson"]').first().click();
    await fp.waitForTimeout(600);
    ok(await fp.locator('.qz-note').count() > 0, 'file:// abre aula');
    await fp.locator('[data-qz="start-practice"]').click().catch(() => {});
    await fp.waitForTimeout(500);
    await answerOne(fp);
    ok(await fp.locator('.q-card, .feedback').count() > 0, 'file:// pratica e corrige');
    ok(ferr.length === 0, 'file:// sem erros JS' + (ferr.length ? ' -> ' + ferr[0] : ''));
    await fp.screenshot({ path: path.join(OUT, 'file-protocol.png') });
    await fctx.close();
  }

  await browser.close();
  console.log('\nFUNCIONAL: ' + (fail ? fail + ' FALHA(S)' : 'TUDO OK'));
  process.exit(fail ? 1 : 0);
})();
