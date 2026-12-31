/* AOBA — Landing page interactions */
(function () {
  'use strict';

  const icon = window.icon;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------- Icons & year ---------- */
  window.AOBAIcons.hydrate();
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function toast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 4200);
  }

  /* ---------- Header scrolled state ---------- */
  const header = $('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');
  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    mobileMenu.hidden = !open;
  }
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    $$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) setMenu(false);
    });
  }

  /* ---------- Returning learner ---------- */
  try {
    const raw = localStorage.getItem('aoba.state.v1') || localStorage.getItem('falai.state.v1');
    if (raw) {
      const state = JSON.parse(raw);
      if (state && state.user && state.user.name) {
        const navCta = $('.nav-actions [data-app-cta]');
        if (navCta) {
          navCta.setAttribute('href', 'app.html');
          navCta.innerHTML = 'Continuar trilha ' + icon('arrow-right');
        }
        const navLogin = $('.nav-login');
        if (navLogin) navLogin.textContent = 'Meu painel';
        const heroCta = $('.hero-actions [data-app-cta]');
        if (heroCta) {
          heroCta.setAttribute('href', 'app.html');
          heroCta.innerHTML = 'Continuar minha trilha ' + icon('arrow-right', 'arrow');
        }
      }
    }
  } catch (err) {
    /* localStorage may be unavailable — ignore */
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = Math.min(i % 4, 3) * 55 + 'ms';
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- How-it-works tabs ---------- */
  const howSteps = $$('.how-step');
  const demoPanels = $$('.demo-panel');
  function showHowPanel(n) {
    howSteps.forEach((step) => {
      const active = step.getAttribute('data-how') === String(n);
      step.classList.toggle('is-active', active);
      step.setAttribute('aria-expanded', String(active));
    });
    demoPanels.forEach((panel) => {
      const active = panel.getAttribute('data-panel') === String(n);
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
  }
  howSteps.forEach((step) => {
    step.addEventListener('click', () => showHowPanel(step.getAttribute('data-how')));
  });

  /* ---------- Billing toggle ---------- */
  const billingButtons = $$('.billing-toggle button');
  const priceAmounts = $$('.price-amount');
  const periodLabels = $$('.price-period');
  const annualNote = $('[data-annual-note]');
  function setBilling(mode) {
    billingButtons.forEach((btn) => {
      const active = btn.getAttribute('data-billing') === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    priceAmounts.forEach((el) => {
      el.textContent = el.getAttribute('data-' + mode) || el.textContent;
    });
    periodLabels.forEach((el) => {
      const val = el.getAttribute('data-period-' + mode);
      if (val) el.textContent = val;
    });
    if (annualNote) annualNote.hidden = mode !== 'annual';
  }
  billingButtons.forEach((btn) => {
    btn.addEventListener('click', () => setBilling(btn.getAttribute('data-billing')));
  });

  /* ---------- FAQ accordion ---------- */
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---------- Speech synthesis helper ---------- */
  function speak(text) {
    if (!('speechSynthesis' in window)) {
      toast('Seu navegador não tem leitura em voz alta. Use Chrome, Edge ou Safari pra ouvir.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = 0.92;
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find((v) => /en-US/i.test(v.lang) && /Google|Samantha|Microsoft|Aria|Jenny/i.test(v.name))
        || voices.find((v) => /^en(-|_)/i.test(v.lang));
      if (preferred) utter.voice = preferred;
      window.speechSynthesis.speak(utter);
    } catch (err) {
      toast('Não consegui tocar o áudio agora. Tenta de novo em instantes.');
    }
  }

  $$('.mini-audio').forEach((btn) => {
    btn.addEventListener('click', () => speak(btn.getAttribute('data-speak') || ''));
  });

  /* ---------- Hero mic demo ---------- */
  const heroMic = $('#heroMic');
  const heroMicLabel = $('#heroMicLabel');
  const heroMicHelp = $('#heroMicHelp');
  const heroScore = $('#heroScore');
  const heroUserText = $('.bubble--user > span');
  const target = "I'd like a cappuccino, please";
  let recognition = null;
  let listening = false;

  function normalizeWords(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[^a-z'\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .filter(Boolean);
  }

  function similarity(a, b) {
    const A = normalizeWords(a);
    const B = normalizeWords(b);
    if (!A.length || !B.length) return 0;
    const m = A.length;
    const n = B.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = A[i - 1] === B[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return Math.max(0, 1 - dp[m][n] / Math.max(m, n));
  }

  function setHeroScore(percent) {
    const ring = $('.score-ring', heroScore);
    if (ring) {
      ring.style.background = 'conic-gradient(var(--brand) 0 ' + percent + '%, #DCE8F7 ' + percent + '% 100%)';
      ring.innerHTML = '<strong>' + percent + '</strong><small>%</small>';
    }
    const title = $('.score-row > div strong', heroScore);
    const desc = $('.score-row > div span', heroScore);
    if (percent >= 70) {
      if (title) title.textContent = 'Boa demais!';
      if (desc) desc.textContent = 'O navegador entendeu sua frase de primeira.';
    } else {
      if (title) title.textContent = 'Quase lá!';
      if (desc) desc.textContent = 'O som já saiu. Mais uma tentativa e fluidez vem.';
    }
  }

  function stopListening() {
    listening = false;
    if (heroMic) heroMic.classList.remove('is-listening');
    try {
      if (recognition) recognition.stop();
    } catch (err) { /* noop */ }
  }

  if (heroMic) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    heroMic.addEventListener('click', () => {
      if (listening) {
        stopListening();
        if (heroMicLabel) heroMicLabel.textContent = 'Sua vez';
        if (heroMicHelp) heroMicHelp.textContent = 'Toque pra falar “I’d like a cappuccino, please”';
        return;
      }
      if (!SpeechRecognition) {
        toast('Seu navegador não tem reconhecimento de voz. Abra no Chrome ou Edge pra testar — ou faça o diagnóstico completo.');
        return;
      }
      try {
        recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 3;
        listening = true;
        heroMic.classList.add('is-listening');
        if (heroMicLabel) heroMicLabel.textContent = 'Ouvindo…';
        if (heroMicHelp) heroMicHelp.textContent = 'Fale: “I’d like a cappuccino, please”';
        if (window.speechSynthesis) window.speechSynthesis.cancel();

        recognition.onresult = (event) => {
          const results = event.results[0];
          let best = { transcript: '', score: -1 };
          for (let i = 0; i < results.length; i++) {
            const s = similarity(results[i].transcript, target);
            if (s > best.score) best = { transcript: results[i].transcript, score: s };
          }
          const percent = Math.max(35, Math.min(99, Math.round(best.score * 100)));
          setHeroScore(percent);
          if (heroUserText) {
            const clean = best.transcript.trim().replace(/^\w/, (c) => c.toUpperCase());
            heroUserText.textContent = clean.length > 70 ? clean.slice(0, 67) + '…' : clean;
          }
          if (best.score >= 0.62) {
            if (heroMicLabel) heroMicLabel.textContent = 'Mandou bem!';
            if (heroMicHelp) heroMicHelp.textContent = 'Foi isso! Agora imagine fazer isso numa entrevista.';
            toast('Boa! Você acabou de falar inglês. Bora destravar o resto?');
          } else {
            if (heroMicLabel) heroMicLabel.textContent = 'Quase lá!';
            if (heroMicHelp) heroMicHelp.textContent = 'Ouviu o modelo? Toque no ícone de som e tente de novo.';
            toast('Quase! O importante é que o som saiu. Tenta de novo ou faz o diagnóstico.');
          }
        };

        recognition.onerror = (event) => {
          if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            toast('O microfone está bloqueado. Libere o acesso nas configurações do navegador pra testar a voz.');
          } else if (event.error === 'no-speech') {
            toast('Não ouvi nada. Chega mais perto do microfone e tenta de novo.');
          } else if (event.error === 'network') {
            toast('O reconhecimento de voz precisa de internet. Verifique sua conexão ou faça o diagnóstico digitando.');
          } else if (event.error !== 'aborted') {
            toast('Não consegui ouvir agora. Tenta de novo em instantes.');
          }
        };

        recognition.onend = () => {
          listening = false;
          heroMic.classList.remove('is-listening');
          if (heroMicLabel && heroMicLabel.textContent === 'Ouvindo…') {
            heroMicLabel.textContent = 'Sua vez';
          }
        };

        recognition.start();
      } catch (err) {
        listening = false;
        heroMic.classList.remove('is-listening');
        toast('Não consegui acessar o microfone agora. Tenta de novo em instantes.');
      }
    });
  }

  /* Preload speech voices in Chromium */
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }
})();
