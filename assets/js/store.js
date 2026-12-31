/* AOBA — Local state, progress, SRS & demo seed (localStorage only) */
(function () {
  'use strict';

  const KEY = 'aoba.state.v1';
  const LEGACY_KEY = 'falai.state.v1';
  const DATA = window.AOBA_DATA;
  const BOX_DAYS = [0, 1, 3, 7, 14, 30];
  const SELF_LEVELS = ['zero', 'basic', 'intermediate', 'advanced'];
  const LEVELS = ['A1', 'A2', 'B1'];

  /* ---------- Date helpers (local time) ---------- */

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function dateStr(d) {
    const x = d ? new Date(d) : new Date();
    return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate());
  }

  function todayStr() { return dateStr(new Date()); }

  function addDays(str, n) {
    const parts = str.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + n);
    return dateStr(d);
  }

  function daysBetween(a, b) {
    const pa = a.split('-').map(Number);
    const pb = b.split('-').map(Number);
    const da = Date.UTC(pa[0], pa[1] - 1, pa[2]);
    const db = Date.UTC(pb[0], pb[1] - 1, pb[2]);
    return Math.round((db - da) / 86400000);
  }

  function agoISO(daysAgo, hour, minute) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    d.setHours(hour == null ? 19 : hour, minute == null ? 30 : minute, 0, 0);
    return d.toISOString();
  }

  /* ---------- Catalog helpers ---------- */

  const nodeIndex = {};
  const nodeList = [];
  DATA.units.forEach(function (unit) {
    unit.lessons.forEach(function (node) {
      nodeIndex[node.id] = { node: node, unit: unit, index: nodeList.length };
      nodeList.push(node);
    });
  });

  function allNodes() { return nodeList; }
  function getUnit(id) { return DATA.units.find(function (u) { return u.id === id; }); }
  function getNodeInfo(id) { return nodeIndex[id] || null; }
  function getScenario(id) { return DATA.scenarios.find(function (s) { return s.id === id; }); }
  function nodeTitle(id) {
    const info = nodeIndex[id];
    if (!info) return id;
    return info.node.type === 'challenge' ? info.unit.title + ' · Prova de fala' : info.node.title;
  }
  function unitNodes(unitId) {
    return nodeList.filter(function (n) { return nodeIndex[n.id].unit.id === unitId; });
  }

  /* ---------- Fresh state ---------- */

  function emptyActivity() {
    return { minutes: 0, exercises: 0, lessons: 0, reviews: 0, conversations: 0, speaks: 0 };
  }

  function freshStats() {
    return { reviewsTotal: 0, lessonsDone: 0, challengesDone: 0, conversationsDone: 0, speakingReps: 0, minutes: 0 };
  }

  function levelFor(selfLevel, placementScore) {
    const baseIdx = { zero: 0, basic: 0, intermediate: 1, advanced: 2 };
    let idx = baseIdx[selfLevel] != null ? baseIdx[selfLevel] : 0;
    if (selfLevel === 'basic' && placementScore >= 0.8) idx += 1;
    if (selfLevel === 'intermediate' && placementScore >= 0.99) idx += 1;
    return LEVELS[Math.min(idx, LEVELS.length - 1)];
  }

  function freshState(profile) {
    const p = profile || {};
    return {
      version: 1,
      isDemo: false,
      user: {
        name: (p.name || 'Você').trim().slice(0, 40) || 'Você',
        goal: p.goal || 'daily',
        dailyMinutes: Number(p.dailyMinutes) || 10,
        selfLevel: SELF_LEVELS.indexOf(p.selfLevel) >= 0 ? p.selfLevel : 'basic',
        placementScore: Number(p.placementScore) || 0,
        level: levelFor(p.selfLevel, Number(p.placementScore) || 0),
        createdAt: new Date().toISOString()
      },
      nodes: {},
      vocab: {},
      streak: { count: 0, best: 0, lastDate: null },
      activity: {},
      conversations: {},
      badges: [],
      settings: { autoplay: true, translations: true, rate: 0.92 },
      recent: [],
      stats: freshStats()
    };
  }

  /* ---------- Persistence ---------- */

  let state = null;

  function load() {
    if (state) return state;
    try {
      let raw = localStorage.getItem(KEY);
      if (!raw) {
        /* plano salvo na versão anterior (Falaí) — migra sem perder progresso */
        const legacy = localStorage.getItem(LEGACY_KEY);
        if (legacy) {
          raw = legacy;
          try { localStorage.setItem(KEY, legacy); } catch (err) { /* quota — mantém leitura */ }
        }
      }
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.user || typeof parsed.user !== 'object') return null;
      state = normalize(parsed);
      return state;
    } catch (err) {
      return null;
    }
  }

  function normalize(saved) {
    const base = freshState(saved.user);
    const s = Object.assign(base, saved);
    s.user = Object.assign(base.user, saved.user || {});
    s.streak = Object.assign({ count: 0, best: 0, lastDate: null }, saved.streak || {});
    s.settings = Object.assign(base.settings, saved.settings || {});
    s.stats = Object.assign(freshStats(), saved.stats || {});
    s.nodes = saved.nodes || {};
    s.vocab = saved.vocab || {};
    s.activity = saved.activity || {};
    s.conversations = saved.conversations || {};
    s.badges = Array.isArray(saved.badges) ? saved.badges : [];
    s.recent = Array.isArray(saved.recent) ? saved.recent : [];
    s.version = 1;
    return s;
  }

  function save() {
    if (!state) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (err) {
      /* quota / private mode — the session keeps working in memory */
    }
  }

  function exists() { return !!load(); }

  function create(profile) {
    state = freshState(profile);
    save();
    return state;
  }

  function reset() {
    state = null;
    try { localStorage.removeItem(KEY); } catch (err) { /* noop */ }
    try { localStorage.removeItem(LEGACY_KEY); } catch (err) { /* noop */ }
  }

  function exportState() {
    return state ? JSON.stringify(state, null, 2) : '';
  }

  function importState(raw) {
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.user || typeof parsed.user.name !== 'string') {
      throw new Error('Arquivo inválido: não parece um backup do AOBA.');
    }
    state = normalize(parsed);
    save();
    return state;
  }

  /* ---------- Progress helpers ---------- */

  function isNodeDone(id) {
    return !!(state && state.nodes[id] && state.nodes[id].done);
  }

  function nodeStatus(id) {
    if (!state) return 'locked';
    if (isNodeDone(id)) return 'done';
    let unlocked = true;
    for (let i = 0; i < nodeList.length; i++) {
      if (nodeList[i].id === id) break;
      if (!isNodeDone(nodeList[i].id)) { unlocked = false; break; }
    }
    return unlocked ? 'current' : 'locked';
  }

  function nextNode() {
    if (!state) return null;
    for (let i = 0; i < nodeList.length; i++) {
      if (!isNodeDone(nodeList[i].id)) return nodeList[i];
    }
    return null;
  }

  function unitProgress(unitId) {
    const nodes = unitNodes(unitId);
    const done = nodes.filter(function (n) { return isNodeDone(n.id); }).length;
    return { done: done, total: nodes.length, percent: Math.round((done / nodes.length) * 100) };
  }

  function overallProgress() {
    const done = nodeList.filter(function (n) { return isNodeDone(n.id); }).length;
    return { done: done, total: nodeList.length, percent: Math.round((done / nodeList.length) * 100) };
  }

  function displayStreak() {
    if (!state || !state.streak.lastDate) return 0;
    const diff = daysBetween(state.streak.lastDate, todayStr());
    return diff === 0 || diff === 1 ? state.streak.count : 0;
  }

  function doneToday() {
    return !!(state && state.streak.lastDate === todayStr());
  }

  function earnedBadge(id) {
    return !!(state && state.badges.indexOf(id) >= 0);
  }

  /* ---------- Activity & streak ---------- */

  function logActivity(patch) {
    const key = todayStr();
    const entry = state.activity[key] || emptyActivity();
    Object.keys(patch).forEach(function (k) {
      entry[k] = (entry[k] || 0) + (Number(patch[k]) || 0);
    });
    state.activity[key] = entry;
  }

  function touchStreak() {
    const today = todayStr();
    const st = state.streak;
    if (st.lastDate === today) return;
    if (st.lastDate && daysBetween(st.lastDate, today) === 1) st.count = (st.count || 0) + 1;
    else st.count = 1;
    st.lastDate = today;
    st.best = Math.max(st.best || 0, st.count);
  }

  function pushRecent(entry) {
    state.recent.unshift(Object.assign({ at: new Date().toISOString() }, entry));
    state.recent = state.recent.slice(0, 12);
  }

  function last7Days() {
    const out = [];
    const today = todayStr();
    for (let i = 6; i >= 0; i--) {
      const key = addDays(today, -i);
      const a = (state && state.activity[key]) || emptyActivity();
      out.push({ date: key, minutes: a.minutes || 0, lessons: a.lessons || 0, reviews: a.reviews || 0, conversations: a.conversations || 0, speaks: a.speaks || 0, exercises: a.exercises || 0 });
    }
    return out;
  }

  function totals() {
    const a = state.activity;
    let days = 0, minutes = 0, speaks = 0;
    Object.keys(a).forEach(function (k) {
      const e = a[k];
      minutes += e.minutes || 0;
      speaks += e.speaks || 0;
      if ((e.minutes || 0) > 0 || (e.exercises || 0) > 0 || (e.reviews || 0) > 0 || (e.conversations || 0) > 0) days += 1;
    });
    return { activeDays: days, minutes: Math.round(minutes), speaks: speaks };
  }

  /* ---------- Badges ---------- */

  function award(id) {
    if (!earnedBadge(id)) {
      state.badges.push(id);
      return true;
    }
    return false;
  }

  function evaluateBadges() {
    const fresh = [];
    if (state.stats.lessonsDone + state.stats.challengesDone >= 1) {
      if (award('first_voice')) fresh.push('first_voice');
    }
    DATA.units.forEach(function (u) {
      const p = unitProgress(u.id);
      if (p.done === p.total && award(u.id)) fresh.push(u.id);
    });
    if (state.stats.conversationsDone >= 1 && award('first_convo')) fresh.push('first_convo');
    if ((state.streak.best || 0) >= 3 && award('streak3')) fresh.push('streak3');
    if ((state.stats.reviewsTotal || 0) >= 10 && award('reviewer')) fresh.push('reviewer');
    const ov = overallProgress();
    if (ov.done === ov.total && award('all')) fresh.push('all');
    return fresh;
  }

  /* ---------- Vocabulary / SRS ---------- */

  function addVocab(items, source) {
    let added = 0;
    (items || []).forEach(function (item) {
      if (!item || !item.id || state.vocab[item.id]) return;
      state.vocab[item.id] = {
        id: item.id,
        en: item.en,
        pt: item.pt,
        example: item.example || '',
        source: source || '',
        box: 0,
        due: todayStr(),
        createdAt: new Date().toISOString(),
        reviews: 0,
        lapses: 0
      };
      added += 1;
    });
    return added;
  }

  function dueCards() {
    const today = todayStr();
    return Object.keys(state.vocab)
      .map(function (k) { return state.vocab[k]; })
      .filter(function (c) { return c.due <= today; })
      .sort(function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : 0; });
  }

  function nextDueDate() {
    const dates = Object.keys(state.vocab)
      .map(function (k) { return state.vocab[k].due; })
      .filter(function (d) { return d > todayStr(); })
      .sort();
    return dates[0] || null;
  }

  function gradeCard(id, grade) {
    const card = state.vocab[id];
    if (!card) return null;
    const box = typeof card.box === 'number' ? card.box : 0;
    let nextBox = box;
    if (grade === 'again') {
      nextBox = 0;
      card.lapses = (card.lapses || 0) + 1;
    } else if (grade === 'hard') {
      nextBox = Math.max(0, box);
      card.due = addDays(todayStr(), 1);
      card.reviews += 1;
    } else if (grade === 'easy') {
      nextBox = Math.min(5, box + 2);
      card.due = addDays(todayStr(), BOX_DAYS[nextBox]);
      card.reviews += 1;
    } else {
      nextBox = Math.min(5, box + 1);
      card.due = addDays(todayStr(), BOX_DAYS[nextBox]);
      card.reviews += 1;
    }
    card.box = nextBox;
    if (grade === 'again') {
      card.due = todayStr();
    }
    state.stats.reviewsTotal = (state.stats.reviewsTotal || 0) + 1;
    logActivity({ reviews: 1, minutes: 0.5 });
    const fresh = evaluateBadges();
    save();
    return { card: card, badges: fresh };
  }

  function vocabBoxLabel(box) {
    return ['Novo', 'Aprendendo', 'Reconhecendo', 'Firmando', 'Consolidado', 'Dominado'][Math.min(5, Math.max(0, box || 0))];
  }

  /* ---------- Completions ---------- */

  function finishNode(nodeId, patch) {
    const info = getNodeInfo(nodeId);
    if (!info) return null;
    const existing = state.nodes[nodeId] || { attempts: 0, bestScore: 0 };
    state.nodes[nodeId] = Object.assign({}, existing, {
      done: true,
      completedAt: new Date().toISOString(),
      attempts: (existing.attempts || 0) + 1
    }, patch || {});
    return state.nodes[nodeId];
  }

  function completeLesson(nodeId, result) {
    const info = getNodeInfo(nodeId);
    if (!info || info.node.type !== 'lesson') return null;
    const r = result || {};
    const first = !isNodeDone(nodeId);
    const minutes = Math.max(1, Math.round(Number(r.minutes) || info.node.duration || 5));
    const score = Math.max(0, Math.min(100, Math.round(Number(r.score) || 0)));
    finishNode(nodeId, { bestScore: Math.max(score, (state.nodes[nodeId] && state.nodes[nodeId].bestScore) || 0) });
    if (first) state.stats.lessonsDone += 1;
    state.stats.speakingReps += Math.max(1, Number(r.speaks) || 1);
    state.stats.minutes = Math.round(((state.stats.minutes || 0) + minutes) * 10) / 10;
    logActivity({
      minutes: minutes,
      exercises: Number(r.exercises) || (info.node.exercises ? info.node.exercises.length : 0),
      lessons: first ? 1 : 0,
      speaks: Math.max(1, Number(r.speaks) || 1)
    });
    addVocab(info.node.vocab, info.unit.title);
    touchStreak();
    pushRecent({
      type: 'lesson',
      id: nodeId,
      title: info.node.title,
      unit: info.unit.title,
      detail: score + '% de acerto · ' + minutes + ' min',
      color: info.unit.color
    });
    const badges = evaluateBadges();
    save();
    return { score: score, minutes: minutes, first: first, addedVocab: info.node.vocab.length, badges: badges };
  }

  function completeChallenge(nodeId, result) {
    const info = getNodeInfo(nodeId);
    if (!info || info.node.type !== 'challenge') return null;
    const r = result || {};
    const first = !isNodeDone(nodeId);
    const minutes = Math.max(1, Math.round(Number(r.minutes) || 2));
    const checked = Math.max(0, Number(r.checked) || 0);
    const total = Math.max(1, Number(r.total) || (info.node.checklist ? info.node.checklist.length : 1));
    const score = Math.round((checked / total) * 100);
    finishNode(nodeId, {
      bestScore: Math.max(score, (state.nodes[nodeId] && state.nodes[nodeId].bestScore) || 0),
      checklist: checked,
      checklistTotal: total,
      seconds: Math.max(0, Math.round(Number(r.seconds) || 0))
    });
    if (first) state.stats.challengesDone += 1;
    state.stats.speakingReps += 1;
    state.stats.minutes = Math.round(((state.stats.minutes || 0) + minutes) * 10) / 10;
    logActivity({ minutes: minutes, lessons: first ? 1 : 0, speaks: 1 });
    touchStreak();
    pushRecent({
      type: 'challenge',
      id: nodeId,
      title: 'Prova de fala · ' + info.unit.title,
      unit: info.unit.title,
      detail: checked + ' de ' + total + ' critérios · ' + (r.seconds ? Math.round(r.seconds) + 's falados' : 'concluída'),
      color: info.unit.color
    });
    const badges = evaluateBadges();
    save();
    return { score: score, checked: checked, total: total, first: first, badges: badges };
  }

  function completeConversation(scenarioId, result) {
    const sc = getScenario(scenarioId);
    if (!sc) return null;
    const r = result || {};
    const first = !state.conversations[scenarioId] || !state.conversations[scenarioId].done;
    const percent = Math.max(0, Math.min(100, Math.round(Number(r.percent) || 0)));
    const prev = state.conversations[scenarioId] || { attempts: 0, best: 0 };
    state.conversations[scenarioId] = {
      done: true,
      best: Math.max(percent, prev.best || 0),
      last: percent,
      attempts: (prev.attempts || 0) + 1,
      completedAt: new Date().toISOString()
    };
    if (first) state.stats.conversationsDone += 1;
    const minutes = Math.max(1, Math.round(Number(r.minutes) || 3));
    state.stats.minutes = Math.round(((state.stats.minutes || 0) + minutes) * 10) / 10;
    state.stats.speakingReps += 1;
    logActivity({ minutes: minutes, conversations: 1, speaks: 1, exercises: sc.turns.length });
    addVocab(r.phrases && r.phrases.length ? r.phrases : sc.phrases, 'Conversa · ' + sc.title);
    touchStreak();
    pushRecent({
      type: 'conversation',
      id: scenarioId,
      title: 'Conversa · ' + sc.title,
      unit: sc.place,
      detail: percent + '% de escolhas naturais',
      color: sc.color
    });
    const badges = evaluateBadges();
    save();
    return { percent: percent, first: first, badges: badges };
  }

  function saveSettings(patch) {
    state.settings = Object.assign({}, state.settings, patch || {});
    save();
  }

  function updateUser(patch) {
    state.user = Object.assign({}, state.user, patch || {});
    save();
  }

  /* ---------- Demo seed ---------- */

  function seedDemo() {
    const today = todayStr();
    const s = freshState({
      name: 'Marina',
      goal: 'work',
      dailyMinutes: 10,
      selfLevel: 'basic',
      placementScore: 1
    });
    s.isDemo = true;
    s.user.createdAt = agoISO(14, 10, 0);
    s.user.placementScore = 1;
    s.user.level = 'A2';

    s.nodes = {
      u1l1: { done: true, completedAt: agoISO(9, 19, 40), attempts: 1, bestScore: 100 },
      u1l2: { done: true, completedAt: agoISO(8, 12, 20), attempts: 1, bestScore: 80 },
      u1c: { done: true, completedAt: agoISO(7, 20, 5), attempts: 1, bestScore: 80, checklist: 4, checklistTotal: 5, seconds: 28 },
      u2l1: { done: true, completedAt: agoISO(1, 19, 10), attempts: 1, bestScore: 100 }
    };

    s.streak = { count: 5, best: 5, lastDate: addDays(today, -1) };

    s.activity = {};
    s.activity[addDays(today, -9)] = { minutes: 7, exercises: 5, lessons: 1, reviews: 2, conversations: 0, speaks: 3 };
    s.activity[addDays(today, -8)] = { minutes: 8, exercises: 5, lessons: 1, reviews: 3, conversations: 0, speaks: 2 };
    s.activity[addDays(today, -7)] = { minutes: 4, exercises: 1, lessons: 1, reviews: 2, conversations: 0, speaks: 2 };
    s.activity[addDays(today, -5)] = { minutes: 6, exercises: 4, lessons: 0, reviews: 4, conversations: 1, speaks: 4 };
    s.activity[addDays(today, -4)] = { minutes: 5, exercises: 4, lessons: 0, reviews: 3, conversations: 1, speaks: 3 };
    s.activity[addDays(today, -3)] = { minutes: 9, exercises: 0, lessons: 0, reviews: 9, conversations: 0, speaks: 0 };
    s.activity[addDays(today, -1)] = { minutes: 8, exercises: 5, lessons: 1, reviews: 2, conversations: 0, speaks: 3 };

    s.stats = {
      reviewsTotal: 12,
      lessonsDone: 4,
      challengesDone: 1,
      conversationsDone: 2,
      speakingReps: 17,
      minutes: 52
    };

    /* [dias até a próxima revisão, caixa do SRS] — 6 cartas vencidas hoje ou antes */
    const lessonDue = [
      [-2, 2], [0, 1], [3, 3], [7, 4],
      [-1, 2], [0, 1], [2, 3], [5, 4],
      [0, 0], [0, 0], [1, 1], [3, 2]
    ];
    let vi = 0;
    ['u1l1', 'u1l2', 'u2l1'].forEach(function (nid) {
      const info = getNodeInfo(nid);
      info.node.vocab.forEach(function (v) {
        const meta = lessonDue[vi % lessonDue.length];
        vi += 1;
        s.vocab[v.id] = {
          id: v.id, en: v.en, pt: v.pt, example: v.example || '',
          source: info.unit.title,
          box: meta[1],
          due: addDays(today, meta[0]),
          createdAt: agoISO(8, 12, 0),
          reviews: meta[1] + 1,
          lapses: meta[1] === 0 ? 2 : 0
        };
      });
    });
    const cafe = getScenario('cafe');
    s.vocab['ph_cafe_2'] = {
      id: 'ph_cafe_2', en: cafe.phrases[1].en, pt: cafe.phrases[1].pt, example: cafe.phrases[1].example,
      source: 'Conversa · ' + cafe.title, box: 2, due: addDays(today, -1), createdAt: agoISO(5, 19, 0), reviews: 2, lapses: 0
    };
    s.vocab['ph_cafe_3'] = {
      id: 'ph_cafe_3', en: cafe.phrases[2].en, pt: cafe.phrases[2].pt, example: cafe.phrases[2].example,
      source: 'Conversa · ' + cafe.title, box: 1, due: addDays(today, 1), createdAt: agoISO(5, 19, 0), reviews: 1, lapses: 0
    };
    s.vocab['ph_cafe_1'] = {
      id: 'ph_cafe_1', en: cafe.phrases[0].en, pt: cafe.phrases[0].pt, example: cafe.phrases[0].example,
      source: 'Conversa · ' + cafe.title, box: 3, due: addDays(today, 4), createdAt: agoISO(5, 19, 0), reviews: 3, lapses: 0
    };

    s.conversations = {
      cafe: { done: true, best: 92, last: 92, attempts: 2, completedAt: agoISO(5, 19, 10) },
      smalltalk: { done: true, best: 75, last: 75, attempts: 1, completedAt: agoISO(4, 18, 30) }
    };

    s.badges = ['first_voice', 'u1', 'first_convo', 'streak3', 'reviewer'];

    s.recent = [
      { type: 'lesson', id: 'u2l1', title: 'Meu dia', unit: 'Dia a dia', detail: '100% de acerto · 8 min', color: 'teal', at: agoISO(1, 19, 10) },
      { type: 'conversation', id: 'smalltalk', title: 'Conversa · Papo com um novo amigo', unit: 'Festa de aniversário · Londres', detail: '75% de escolhas naturais', color: 'coral', at: agoISO(4, 18, 30) },
      { type: 'conversation', id: 'cafe', title: 'Conversa · Pedindo um café', unit: 'Blue Bottle Coffee · São Francisco', detail: '92% de escolhas naturais', color: 'lemon', at: agoISO(5, 19, 10) },
      { type: 'challenge', id: 'u1c', title: 'Prova de fala · Primeiro contato', unit: 'Primeiro contato', detail: '4 de 5 critérios · 28s falados', color: 'coral', at: agoISO(7, 20, 5) },
      { type: 'lesson', id: 'u1l2', title: 'De onde você é?', unit: 'Primeiro contato', detail: '80% de acerto · 8 min', color: 'coral', at: agoISO(8, 12, 20) },
      { type: 'lesson', id: 'u1l1', title: 'Oi, prazer!', unit: 'Primeiro contato', detail: '100% de acerto · 7 min', color: 'coral', at: agoISO(9, 19, 40) }
    ];

    state = s;
    save();
    return state;
  }

  window.AOBAStore = {
    KEY: KEY,
    load: load,
    save: save,
    exists: exists,
    create: create,
    reset: reset,
    exportState: exportState,
    importState: importState,
    seedDemo: seedDemo,

    allNodes: allNodes,
    getUnit: getUnit,
    getNodeInfo: getNodeInfo,
    getScenario: getScenario,
    nodeTitle: nodeTitle,
    unitNodes: unitNodes,

    nodeStatus: nodeStatus,
    nextNode: nextNode,
    isNodeDone: isNodeDone,
    unitProgress: unitProgress,
    overallProgress: overallProgress,
    displayStreak: displayStreak,
    doneToday: doneToday,
    earnedBadge: earnedBadge,

    dueCards: dueCards,
    nextDueDate: nextDueDate,
    gradeCard: gradeCard,
    vocabBoxLabel: vocabBoxLabel,

    completeLesson: completeLesson,
    completeChallenge: completeChallenge,
    completeConversation: completeConversation,
    saveSettings: saveSettings,
    updateUser: updateUser,
    last7Days: last7Days,
    totals: totals,

    todayStr: todayStr,
    levelFor: levelFor,
    addDays: addDays,
    dateStr: dateStr,
    daysBetween: daysBetween
  };
})();
