/* AOBA — Helper de lançamento do Chrome para os testes de navegador.
   Funciona com playwright-core ou playwright instalados fora do projeto (node_modules local ou global).
   Configure AOBA_CHROME para apontar para outro navegador Chromium. */
'use strict';
const fs = require('fs');

let chromium = null;
for (const mod of ['playwright-core', 'playwright']) {
  try { chromium = require(mod).chromium; break; } catch (e) { /* tenta o próximo */ }
}
if (!chromium) {
  console.error('Playwright não encontrado. Instale com: npm i -D playwright-core (ou playwright).');
  process.exit(2);
}

const CANDIDATES = [
  process.env.AOBA_CHROME,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);

let exe = null;
for (const p of CANDIDATES) {
  try { if (fs.existsSync(p)) { exe = p; break; } } catch (e) { /* ignora */ }
}

const LAUNCH = exe ? { executablePath: exe, headless: true } : { headless: true };
module.exports = { chromium, LAUNCH };
