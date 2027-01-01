/* AOBA — Camada de expansão: progresso por idioma, SRS, domínio, histórico e recomendações.
   Carregado depois de store.js e do banco de conteúdo. Preserva os dados antigos de inglês. */
(function () {
  'use strict';

  const S = window.AOBAStore;
  const LANGS = window.AOBA_LANGS || {};
  const Bank = window.AOBA_Bank;
  const LANG_IDS = ['en', 'es', 'zh'];

  function today() { return S.todayStr(); }
  function addDays(d, n) { return S.addDays(d, n); }
  function nowISO() { return new Date().toISOString(); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function freshLang(lang) {
    const cfg = LANGS[lang] || {};
    return {
      level: cfg.defaultLevel || 'A1',
      accent: cfg.ttsLang || 'en-US',
      notes: {},
      lessons: {},
      topics: {},
      skills: {},
      areas: {},
      review: {},
      reviewLog: [],
      exams: [],
      examDraft: null,
      activity: {},
      stats: { questions: 0, correct: 0, lessons: 0, notes: 0, reviews: 0, exams: 0, minutes: 0, speaking: 0, writing: 0, listening: 0 },
      goals: { dailyQuestions: 10, weeklyExams: 1 },
      recent: [],
      speakingLog: [],
      settings: { srsIntervals: [0, 1, 3, 7, 14, 30], writeRubric: true }
    };
  }

  function mergeLang(base, saved) {
    if (!saved || typeof saved !== 'object') return base;
    const out = Object.assign({}, base, saved);
    out.stats = Object.assign({}, base.stats, saved.stats || {});
    out.goals = Object.assign({}, base.goals, saved.goals || {});
    out.settings = Object.assign({}, base.settings, saved.settings || {});
    if (!Array.isArray(out.settings.srsIntervals) || out.settings.srsIntervals.length < 4) out.settings.srsIntervals = base.settings.srsIntervals.slice();
    ['notes', 'lessons', 'topics', 'skills', 'areas', 'review', 'activity'].forEach(function (k) {
      out[k] = (saved[k] && typeof saved[k] === 'object') ? saved[k] : {};
    });
    ['reviewLog', 'exams', 'recent', 'speakingLog'].forEach(function (k) {
      out[k] = Array.isArray(saved[k]) ? saved[k] : [];
    });
    if (!out.examDraft || typeof out.examDraft !== 'object') out.examDraft = null;
    return out;
  }

  function ensure(st) {
    if (!st || typeof st !== 'object') return st;
    if (LANG_IDS.indexOf(st.activeLang) < 0) st.activeLang = 'en';
    if (!st.langs || typeof st.langs !== 'object') st.langs = {};
    LANG_IDS.forEach(function (lang) {
      st.langs[lang] = mergeLang(freshLang(lang), st.langs[lang]);
    });
    if (!st.langSettings || typeof st.langSettings !== 'object') st.langSettings = { showTranslation: true };
    return st;
  }

  /* ---------- Envolve a persistência para garantir a estrutura multilíngue ---------- */

  const origLoad = S.load;
  S.load = function () { return ensure(origLoad()); };
  const origCreate = S.create;
  S.create = function (profile) { return ensure(origCreate(profile)); };
  const origSeedDemo = S.seedDemo;
  S.seedDemo = function () { return ensure(origSeedDemo()); };
  const origImport = S.importState;
  S.importState = function (raw) { return ensure(origImport(raw)); };

  function state() { return S.load(); }
  function ls(lang) { const st = state(); return st ? st.langs[lang || st.activeLang] : null; }
  function cfg(lang) { return LANGS[lang] || LANGS.en; }
  function active() { const st = state(); return st ? st.activeLang : 'en'; }

  function setActive(lang) {
    const st = state();
    if (!st || LANG_IDS.indexOf(lang) < 0) return;
    st.activeLang = lang;
    ensure(st);
    S.save();
  }

  function save() { S.save(); }

  /* ---------- Datas / atividade ---------- */

  function bumpActivity(lang, patch) {
    const l = ls(lang);
    const key = today();
    const entry = l.activity[key] || { questions: 0, correct: 0, minutes: 0, lessons: 0, reviews: 0, exams: 0, speaking: 0, listening: 0, writing: 0 };
    Object.keys(patch).forEach(function (k) { entry[k] = (entry[k] || 0) + (Number(patch[k]) || 0); });
    l.activity[key] = entry;
  }

  function activeDates(lang) {
    const l = ls(lang);
    return Object.keys(l.activity).filter(function (k) {
      const e = l.activity[k];
      return (e.questions || 0) + (e.minutes || 0) + (e.reviews || 0) + (e.lessons || 0) + (e.exams || 0) > 0;
    }).sort();
  }

  function langStreak(lang) {
    const dates = activeDates(lang);
    if (!dates.length) return 0;
    const todayS = today();
    const last = dates[dates.length - 1];
    const diff = S.daysBetween(last, todayS);
    if (diff > 1) return 0;
    let streak = 1;
    for (let i = dates.length - 2; i >= 0; i--) {
      if (S.daysBetween(dates[i], dates[i + 1]) === 1) streak += 1;
      else break;
    }
    return streak;
  }

  function last7(lang) {
    const l = ls(lang);
    const out = [];
    const t = today();
    for (let i = 6; i >= 0; i--) {
      const key = addDays(t, -i);
      const a = l.activity[key] || {};
      out.push({ date: key, questions: a.questions || 0, correct: a.correct || 0, minutes: a.minutes || 0, lessons: a.lessons || 0, reviews: a.reviews || 0, exams: a.exams || 0 });
    }
    return out;
  }

  /* ---------- Notas estudadas ---------- */

  function noteStudied(lang, noteId) { return !!ls(lang).notes[noteId]; }

  function markNoteStudied(lang, noteId, silent) {
    const l = ls(lang);
    if (!noteId) return false;
    if (!l.notes[noteId]) {
      l.notes[noteId] = { at: nowISO(), count: 1 };
      l.stats.notes = (l.stats.notes || 0) + 1;
      if (!silent) { bumpActivity(lang, { minutes: 1 }); pushRecent(lang, { type: 'note', title: titleOfNote(lang, noteId), detail: 'Aula estudada', at: nowISO() }); }
      // conteúdo estudado também entra na revisão como "regra/resumo"
      ensureRuleItem(lang, noteId, true);
      S.save();
      return true;
    }
    l.notes[noteId].count = (l.notes[noteId].count || 1) + 1;
    l.notes[noteId].lastAt = nowISO();
    S.save();
    return false;
  }

  function titleOfNote(lang, noteId) {
    const n = Bank.NOTES[lang] && Bank.NOTES[lang][noteId];
    return n ? n.title : noteId;
  }

  function ensureRuleItem(lang, noteId, silent) {
    const l = ls(lang);
    const id = 'r:' + noteId;
    if (l.review[id]) return l.review[id];
    const note = Bank.NOTES[lang] && Bank.NOTES[lang][noteId];
    if (!note) return null;
    l.review[id] = {
      id: id, kind: 'rule', topic: noteId, level: note.level || null, box: 0, due: today(),
      reviews: 0, lapses: 0, wrong: 0, createdAt: nowISO(), lastAt: today()
    };
    if (!silent) S.save();
    return l.review[id];
  }

  function pushRecent(lang, entry) {
    const l = ls(lang);
    l.recent.unshift(Object.assign({ at: nowISO() }, entry));
    l.recent = l.recent.slice(0, 20);
    S.save();
  }

  /* ---------- Registro de respostas, estatísticas e SRS ---------- */

  function ensureWordItem(lang, q, res) {
    const l = ls(lang);
    if (!q.lexId) return null;
    const id = 'w:' + q.lexId;
    const correct = !!(res && res.correct);
    if (!l.review[id]) {
      const lex = Bank.lexEntry ? Bank.lexEntry(lang, q.lexId) : null;
      if (!lex) return null;
      l.review[id] = {
        id: id, kind: 'word', lexId: q.lexId, topic: q.topic, level: q.level,
        term: lex.term, meaning: lex.meaning, example: lex.example, pinyin: lex.pinyin || '',
        box: correct ? 1 : 0,
        due: correct ? addDays(today(), 1) : today(),
        reviews: 0, lapses: correct ? 0 : 1, wrong: correct ? 0 : 1,
        createdAt: nowISO(), lastAt: today()
      };
    } else {
      const it = l.review[id];
      if (!correct) { it.box = 0; it.due = today(); it.lapses = (it.lapses || 0) + 1; it.wrong = (it.wrong || 0) + 1; it.lastAt = today(); }
    }
    return l.review[id];
  }

  function ensureQuestionItem(lang, q) {
    const l = ls(lang);
    const id = 'q:' + q.id;
    if (!l.review[id]) {
      l.review[id] = {
        id: id, kind: 'question', qid: q.id, topic: q.topic, level: q.level, area: q.area, skill: q.skill,
        box: 0, due: today(), reviews: 0, lapses: 1, wrong: 1, difficult: true, createdAt: nowISO(), lastAt: today()
      };
    } else {
      const it = l.review[id];
      it.box = 0; it.due = today(); it.lapses = (it.lapses || 0) + 1; it.wrong = (it.wrong || 0) + 1; it.difficult = true; it.lastAt = today();
    }
    return l.review[id];
  }

  /* Resposta correta, porém lenta/difícil: entra na revisão como item difícil (caixa 1, vence amanhã). */
  function ensureDifficultQuestionItem(lang, q) {
    const l = ls(lang);
    const id = 'q:' + q.id;
    if (!l.review[id]) {
      l.review[id] = {
        id: id, kind: 'question', qid: q.id, topic: q.topic, level: q.level, area: q.area, skill: q.skill,
        box: 1, due: addDays(today(), 1), reviews: 0, lapses: 0, wrong: 0, difficult: true,
        createdAt: nowISO(), lastAt: today()
      };
    } else {
      l.review[id].difficult = true;
    }
    return l.review[id];
  }

  /**
   * Registra uma resposta do aluno.
   * meta: { source:'lesson'|'exam'|'practice'|'review'|'prep', minutes, srs:false }
   */
  function recordAnswer(lang, q, res, meta) {
    const m = meta || {};
    const l = ls(lang);
    const correct = !!(res && res.correct);
    const partial = !!(res && res.partial);
    const score = res && typeof res.score === 'number' ? res.score : (correct ? 1 : 0);
    l.stats.questions = (l.stats.questions || 0) + 1;
    if (correct) l.stats.correct = (l.stats.correct || 0) + 1;
    else if (partial) l.stats.correct = (l.stats.correct || 0) + score;
    if (q.skill === 'speaking') l.stats.speaking = (l.stats.speaking || 0) + 1;
    if (q.skill === 'writing') l.stats.writing = (l.stats.writing || 0) + 1;
    if (q.skill === 'listening' || q.type === 'listen' || q.type === 'dictation') l.stats.listening = (l.stats.listening || 0) + 1;

    const t = l.topics[q.topic] || (l.topics[q.topic] = { attempts: 0, correct: 0, wrong: 0, qids: {}, days: {}, firstAt: nowISO(), lastAt: nowISO() });
    t.attempts += 1;
    if (correct) t.correct += 1; else if (partial) t.correct += score; else t.wrong += 1;
    t.qids[q.id] = 1;
    t.days[today()] = 1;
    t.timeSec = (t.timeSec || 0) + Math.max(0, Number(res && res.timeSec) || 0);
    if (res && res.difficult) t.difficult = (t.difficult || 0) + 1;
    t.lastAt = nowISO();
    t.level = q.level; t.skill = q.skill; t.area = q.area;

    const sk = l.skills[q.skill] || (l.skills[q.skill] = { attempts: 0, correct: 0 });
    sk.attempts += 1; sk.correct += correct ? 1 : (partial ? score : 0);
    const ar = l.areas[q.area] || (l.areas[q.area] = { attempts: 0, correct: 0, sessions: 0, lastAt: nowISO() });
    ar.attempts += 1; ar.correct += correct ? 1 : (partial ? score : 0); ar.lastAt = nowISO();

    const mins = Number(m.minutes);
    if (mins > 0) l.stats.minutes = Math.round(((l.stats.minutes || 0) + mins) * 100) / 100;
    bumpActivity(lang, { questions: 1, correct: correct ? 1 : 0, minutes: mins > 0 ? mins : 0.25, listening: (q.skill === 'listening' || q.type === 'listen' || q.type === 'dictation') ? 1 : 0, speaking: q.skill === 'speaking' ? 1 : 0, writing: q.skill === 'writing' ? 1 : 0 });

    const created = [];
    if (m.srs !== false) {
      if (q.lexId) { const it = ensureWordItem(lang, q, res); if (it) created.push(it.id); }
      const isOpen = q.type === 'writing' || q.type === 'speaking' || q.type === 'discursive';
      const slow = Number(res && res.timeSec) > 0 && Number(res.timeSec) >= 45;
      if (!correct) {
        if (!isOpen) {
          // questão errada entra na Central de Revisão; questões de múltipla escolha e equivalentes
          const it = ensureQuestionItem(lang, q);
          created.push(it.id);
        }
        // regra/resumo do tópico
        const rule = ensureRuleItem(lang, q.topic, true);
        if (rule) created.push(rule.id);
      } else if (!isOpen && !q.lexId && (slow || (res && res.difficult))) {
        // acerto difícil/lento também é conteúdo a reforçar
        const it = ensureDifficultQuestionItem(lang, q);
        created.push(it.id);
      }
    }
    S.save();
    return { created: created, correct: correct, score: score };
  }

  /* ---------- Aulas, provas e histórico ---------- */

  function completeLesson(lang, lesson, result) {
    const l = ls(lang);
    const prev = l.lessons[lesson.id] || { attempts: 0, bestScore: 0 };
    const r = result || {};
    const score = Math.max(0, Math.min(100, Math.round(Number(r.score) || 0)));
    const first = !prev.done;
    l.lessons[lesson.id] = {
      done: true, attempts: (prev.attempts || 0) + 1, bestScore: Math.max(score, prev.bestScore || 0),
      lastScore: score, completedAt: prev.completedAt || nowISO(), lastAt: nowISO(),
      correct: r.correct != null ? r.correct : prev.correct, total: r.total != null ? r.total : prev.total
    };
    if (first) { l.stats.lessons = (l.stats.lessons || 0) + 1; bumpActivity(lang, { lessons: 1 }); }
    const mins = Math.max(1, Math.round(Number(r.minutes) || 4));
    l.stats.minutes = Math.round(((l.stats.minutes || 0) + mins) * 100) / 100;
    bumpActivity(lang, { minutes: mins });
    markNoteStudied(lang, lesson.note, true);
    pushRecent(lang, {
      type: 'lesson', lang: lang, id: lesson.id,
      title: lesson.title, unit: lesson.note,
      detail: score + '% de acerto · ' + (r.total || 0) + ' questões',
      color: 'sky', at: nowISO()
    });
    S.save();
    return l.lessons[lesson.id];
  }

  function recordExam(lang, attempt) {
    const l = ls(lang);
    l.exams.unshift(attempt);
    l.exams = l.exams.slice(0, 80);
    l.stats.exams = (l.stats.exams || 0) + 1;
    bumpActivity(lang, { exams: 1, minutes: Math.round((attempt.durationSec || 0) / 60 * 10) / 10 });
    pushRecent(lang, {
      type: 'exam', lang: lang, id: attempt.examId,
      title: attempt.title,
      detail: attempt.score + '% · ' + (attempt.correct || 0) + ' de ' + attempt.total + ' · ' + (attempt.kind || 'prova'),
      color: attempt.pass ? 'teal' : 'coral', at: attempt.at || nowISO()
    });
    S.save();
    return attempt;
  }

  function updateExam(lang, attempt) {
    const l = ls(lang);
    const idx = l.exams.findIndex(function (e) { return e.id === attempt.id; });
    if (idx >= 0) l.exams[idx] = attempt;
    S.save();
    return attempt;
  }

  function getAttempt(lang, id) {
    return ls(lang).exams.find(function (e) { return e.id === id; }) || null;
  }

  function saveDraft(lang, draft) { const l = ls(lang); l.examDraft = draft; S.save(); }
  function clearDraft(lang) { const l = ls(lang); l.examDraft = null; S.save(); }

  function setLevel(lang, level) {
    const l = ls(lang); const c = cfg(lang);
    if (c.levels && c.levels.indexOf(level) >= 0) { l.level = level; S.save(); }
  }

  function setAccent(lang, accent) { const l = ls(lang); l.accent = accent; S.save(); }

  function setIntervals(lang, arr) {
    const l = ls(lang);
    if (!Array.isArray(arr) || arr.length !== 6) return;
    l.settings.srsIntervals = arr.map(Number);
    S.save();
  }

  function setGoals(lang, patch) {
    const l = ls(lang);
    l.goals = Object.assign({}, l.goals, patch || {});
    S.save();
  }

  /* ---------- SRS ---------- */

  function legacyItem(c) {
    return { uid: 'legacy:' + c.id, id: c.id, legacy: true, kind: 'word', term: c.en, meaning: c.pt, example: c.example || '', topic: c.source || 'Curso de conversação', box: c.box || 0, due: c.due, lapses: c.lapses || 0, reviews: c.reviews || 0 };
  }

  function allReviewItems(lang) {
    const st = state();
    const l = ls(lang);
    const items = [];
    Object.keys(l.review).forEach(function (id) {
      const it = l.review[id];
      if (it) items.push(Object.assign({ uid: id, lang: lang }, it));
    });
    if (lang === 'en') {
      Object.keys(st.vocab || {}).forEach(function (id) {
        const c = st.vocab[id];
        if (c) items.push(legacyItem(c));
      });
    }
    return items;
  }

  function dueItems(lang) {
    const t = today();
    return allReviewItems(lang).filter(function (it) { return it.due <= t; }).sort(function (a, b) {
      if (a.due < b.due) return -1; if (a.due > b.due) return 1;
      const order = { question: 0, rule: 1, word: 2 };
      return (order[a.kind] || 3) - (order[b.kind] || 3);
    });
  }

  function nextDueDate(lang) {
    const t = today();
    const dates = allReviewItems(lang).map(function (i) { return i.due; }).filter(function (d) { return d > t; }).sort();
    return dates[0] || null;
  }

  function findItem(lang, uid) {
    if (uid.indexOf('legacy:') === 0) {
      const c = state().vocab ? state().vocab[uid.slice(7)] : null;
      return c ? legacyItem(c) : null;
    }
    const it = ls(lang).review[uid];
    return it ? Object.assign({ uid: uid, lang: lang }, it) : null;
  }

  /**
   * Avalia um item do SRS. Retorna { box, due, intervalDays }.
   */
  function gradeReview(lang, item, grade) {
    const l = ls(lang);
    const intervals = l.settings.srsIntervals;
    const t = today();
    let box = item.box || 0;
    let interval = 0;
    if (grade === 'again') { box = 0; interval = 0; }
    else if (grade === 'hard') { box = Math.max(0, box); interval = 1; }
    else if (grade === 'easy') { box = Math.min(5, box + 2); interval = intervals[box]; }
    else { box = Math.min(5, box + 1); interval = intervals[box]; }

    if (item.legacy) {
      // mantém o baralho antigo do curso de conversação funcionando
      const card = state().vocab[item.id];
      if (card) {
        card.box = box;
        card.due = addDays(t, interval);
        card.reviews = (card.reviews || 0) + 1;
        if (grade === 'again') card.lapses = (card.lapses || 0) + 1;
      }
    } else {
      const it = l.review[item.uid];
      if (!it) return null;
      it.box = box;
      it.due = addDays(t, interval);
      it.reviews = (it.reviews || 0) + 1;
      it.lastGrade = grade;
      it.lastAt = nowISO();
      if (grade === 'again') it.lapses = (it.lapses || 0) + 1;
    }
    l.stats.reviews = (l.stats.reviews || 0) + 1;
    bumpActivity(lang, { reviews: 1, minutes: 0.4 });
    l.reviewLog.unshift({ at: nowISO(), uid: item.uid || item.id, kind: item.kind, topic: item.topic || '', grade: grade, box: box });
    l.reviewLog = l.reviewLog.slice(0, 150);
    if (item.legacy) state().stats.reviewsTotal = (state().stats.reviewsTotal || 0) + 1;
    S.save();
    return { box: box, due: addDays(t, interval), intervalDays: interval };
  }

  function intervalFor(lang, box, grade) {
    const intervals = ls(lang).settings.srsIntervals;
    if (grade === 'again') return 0;
    if (grade === 'hard') return 1;
    if (grade === 'easy') return intervals[Math.min(5, (box || 0) + 2)];
    return intervals[Math.min(5, (box || 0) + 1)];
  }

  function reviewQuestion(lang, item) {
    if (!item || item.kind !== 'question') return null;
    return Bank.getQuestion ? Bank.getQuestion(lang, item.qid) : null;
  }

  /* ---------- Domínio e estatísticas ---------- */

  function topicReviewed(lang, topic) {
    const l = ls(lang);
    let n = 0;
    Object.keys(l.review).forEach(function (id) {
      const it = l.review[id];
      if (it && it.topic === topic && (it.reviews || 0) > 0) n += 1;
    });
    return n;
  }

  function topicMastery(lang, topic) {
    const l = ls(lang);
    const t = l.topics[topic] || { attempts: 0, correct: 0, wrong: 0, qids: {} };
    const distinct = Object.keys(t.qids || {}).length;
    const accuracy = t.attempts ? t.correct / t.attempts : 0;
    const reviewedCount = topicReviewed(lang, topic);
    const studied = !!l.notes[topic] || Object.keys(l.lessons).some(function (id) {
      const lesson = Bank.lessonFor ? Bank.lessonFor(lang, id) : null;
      return lesson && lesson.lesson.note === topic;
    });
    const practiced = t.attempts > 0;
    const reviewed = reviewedCount > 0;
    const mastered = practiced && t.attempts >= 4 && distinct >= 3 && accuracy >= 0.8 && reviewed;
    return { topic: topic, studied: studied, practiced: practiced, reviewed: reviewed, mastered: mastered, accuracy: accuracy, attempts: t.attempts, correct: t.correct, wrong: t.wrong, distinct: distinct, reviewedCount: reviewedCount, level: t.level || null, skill: t.skill || null, area: t.area || null, lastAt: t.lastAt || null };
  }

  function curriculumTopics(lang) {
    const units = (Bank.UNITS && Bank.UNITS[lang]) || [];
    const seen = {};
    const out = [];
    units.forEach(function (u) { u.lessons.forEach(function (les) { if (!seen[les.note]) { seen[les.note] = 1; out.push({ topic: les.note, level: u.level, unitId: u.id }); } }); });
    return out;
  }

  function summary(lang) {
    const l = ls(lang);
    const topicsList = curriculumTopics(lang);
    let studied = 0, practiced = 0, reviewed = 0, mastered = 0;
    topicsList.forEach(function (t) {
      const m = topicMastery(lang, t.topic);
      if (m.studied) studied += 1;
      if (m.practiced) practiced += 1;
      if (m.reviewed) reviewed += 1;
      if (m.mastered) mastered += 1;
    });
    const total = topicsList.length || 1;
    const pct = function (n) { return Math.round((n / total) * 100); };
    const attempts = l.stats.questions || 0;
    const accuracy = attempts ? Math.round(((l.stats.correct || 0) / attempts) * 100) : 0;
    return {
      topicsTotal: topicsList.length,
      studied: studied, practiced: practiced, reviewed: reviewed, mastered: mastered,
      studiedPct: pct(studied), practicedPct: pct(practiced), reviewedPct: pct(reviewed), masteredPct: pct(mastered),
      attempts: attempts, accuracy: accuracy,
      reviewItems: allReviewItems(lang).length, due: dueItems(lang).length,
      lessonsDone: Object.keys(l.lessons).filter(function (id) { return l.lessons[id].done; }).length,
      exams: l.exams.length, minutes: Math.round(l.stats.minutes || 0)
    };
  }

  function skillStats(lang) {
    const l = ls(lang);
    return Object.keys(l.skills).map(function (k) {
      const s = l.skills[k];
      return { skill: k, attempts: s.attempts, correct: s.correct, accuracy: s.attempts ? Math.round((s.correct / s.attempts) * 100) : 0 };
    }).sort(function (a, b) { return b.attempts - a.attempts; });
  }

  function areaStats(lang, areaId) {
    const l = ls(lang);
    const a = l.areas[areaId] || { attempts: 0, correct: 0, sessions: 0 };
    return { area: areaId, attempts: a.attempts, correct: a.correct, accuracy: a.attempts ? Math.round((a.correct / a.attempts) * 100) : 0, sessions: a.sessions || 0, lastAt: a.lastAt || null };
  }

  function weakTopics(lang, limit) {
    const l = ls(lang);
    const rows = Object.keys(l.topics).map(function (topic) { return topicMastery(lang, topic); })
      .filter(function (m) { return m.attempts >= 2 && m.accuracy < 0.75; })
      .sort(function (a, b) { return a.accuracy - b.accuracy || b.attempts - a.attempts; });
    return rows.slice(0, limit || 5);
  }

  function strongTopics(lang, limit) {
    const l = ls(lang);
    return Object.keys(l.topics).map(function (topic) { return topicMastery(lang, topic); })
      .filter(function (m) { return m.attempts >= 3 && m.accuracy >= 0.8; })
      .sort(function (a, b) { return b.accuracy - a.accuracy || b.attempts - a.attempts; }).slice(0, limit || 5);
  }

  function allTopicsWithStats(lang) {
    const l = ls(lang);
    return Object.keys(l.topics).map(function (topic) { return topicMastery(lang, topic); }).sort(function (a, b) { return b.attempts - a.attempts; });
  }

  /* ---------- Recomendações reais (baseadas apenas no histórico) ---------- */

  function nextLesson(lang) {
    const units = (Bank.UNITS && Bank.UNITS[lang]) || [];
    const l = ls(lang);
    const current = l.level;
    let ordered = units.filter(function (u) { return u.level === current; });
    if (!ordered.length) ordered = units;
    for (let i = 0; i < ordered.length; i++) {
      for (let j = 0; j < ordered[i].lessons.length; j++) {
        const les = ordered[i].lessons[j];
        if (!l.lessons[les.id] || !l.lessons[les.id].done) return { unit: ordered[i], lesson: les };
      }
    }
    for (let i = 0; i < units.length; i++) {
      for (let j = 0; j < units[i].lessons.length; j++) {
        const les = units[i].lessons[j];
        if (!l.lessons[les.id] || !l.lessons[les.id].done) return { unit: units[i], lesson: les };
      }
    }
    return null;
  }

  function recommendations(lang) {
    const l = ls(lang);
    const c = cfg(lang);
    const recs = [];
    const due = dueItems(lang).length;
    if (due > 0) recs.push({ icon: 'repeat', tone: 'lilac', title: 'Revisão pendente', text: 'Você tem ' + due + ' ' + (due === 1 ? 'item vencido' : 'itens vencidos') + ' na Central de Revisão de ' + c.nameLower + '.', action: { kind: 'goto', href: '#revisao' }, cta: 'Revisar' });

    weakTopics(lang, 2).forEach(function (w) {
      recs.push({
        icon: 'target', tone: 'coral', title: 'Reforçar: ' + w.topic,
        text: 'Aproveitamento de ' + Math.round(w.accuracy * 100) + '% em ' + w.attempts + ' tentativas. Revise a explicação e pratique mais.',
        action: { kind: 'practice-topic', topic: w.topic, lang: lang }, cta: 'Praticar tópico'
      });
    });

    const skills = skillStats(lang).filter(function (s) { return s.attempts >= 3 && s.accuracy < 78; });
    if (skills.length) {
      const worst = skills[0];
      recs.push({ icon: 'chart', tone: 'lemon', title: 'Habilidade a fortalecer: ' + (c.skillLabels[worst.skill] || worst.skill), text: worst.accuracy + '% de acerto em ' + worst.attempts + ' questões. Treine essa habilidade nas áreas de ' + c.nameLower + '.', action: { kind: 'practice-skill', skill: worst.skill, lang: lang }, cta: 'Praticar habilidade' });
    }

    const next = nextLesson(lang);
    if (next) {
      recs.push({ icon: 'book', tone: 'sky', title: 'Continuar a trilha de ' + c.nameLower, text: 'Próxima aula: ' + next.lesson.title + ' · ' + next.unit.title + ' (' + next.unit.level + ').', action: { kind: 'lesson', id: next.lesson.id, lang: lang }, cta: 'Abrir aula' });
    }

    if (l.exams.length === 0) {
      recs.push({ icon: 'award', tone: 'teal', title: 'Primeira avaliação', text: 'Você ainda não fez nenhuma prova em ' + c.nameLower + '. Comece por uma prova de assunto ou um simulado curto.', action: { kind: 'goto', href: '#provas' }, cta: 'Ver provas' });
    } else if (!l.exams.some(function (e) { return e.kind === 'mock'; })) {
      recs.push({ icon: 'award', tone: 'teal', title: 'Hora de um simulado', text: 'Você já fez ' + l.exams.length + ' ' + (l.exams.length === 1 ? 'avaliação' : 'avaliações') + '. Um simulado completo mistura habilidades e revela pontos fracos.', action: { kind: 'goto', href: '#provas' }, cta: 'Fazer simulado' });
    }

    if (!l.activity[today()]) {
      recs.push({ icon: 'flame', tone: 'coral', title: 'Pratique hoje', text: 'Você ainda não registrou prática hoje em ' + c.nameLower + '. Uma sessão curta já mantém o ritmo.', action: { kind: 'practice-skill', skill: 'vocabulary', lang: lang }, cta: 'Praticar agora' });
    }

    if (!recs.length) recs.push({ icon: 'check-circle', tone: 'teal', title: 'Tudo em dia', text: 'Sem pendências em ' + c.nameLower + '. Escolha uma área, um simulado ou avance para o próximo nível.', action: { kind: 'goto', href: '#areas' }, cta: 'Explorar áreas' });
    return recs.slice(0, 5);
  }

  /* ---------- Retrato de um idioma (Meus idiomas) ---------- */

  function languageCard(lang) {
    const c = cfg(lang);
    const l = ls(lang);
    const s = summary(lang);
    const lessonsTotal = Object.keys(l.lessons).length;
    let totalLessons = 0, units = 0, levels = 0;
    if (Bank.UNITS && Bank.UNITS[lang]) {
      units = Bank.UNITS[lang].length;
      Bank.UNITS[lang].forEach(function (u) { totalLessons += u.lessons.length; });
      levels = (c.levels || []).length;
    }
    const legacy = lang === 'en' ? (S.overallProgress ? S.overallProgress() : { done: 0, total: 0, percent: 0 }) : null;
    return { lang: lang, cfg: c, state: l, summary: s, units: units, levels: levels, totalLessons: totalLessons, legacy: legacy, streak: langStreak(lang) };
  }

  /* ---------- Integração com o shell antigo ---------- */

  function totalDueForActive() {
    return dueItems(active()).length;
  }

  window.AOBAExp = {
    LANG_IDS: LANG_IDS,
    ensure: ensure,
    cfg: cfg,
    active: active,
    setActive: setActive,
    ls: ls,
    state: state,
    save: save,
    today: today,
    addDays: addDays,
    noteStudied: noteStudied,
    markNoteStudied: markNoteStudied,
    titleOfNote: titleOfNote,
    recordAnswer: recordAnswer,
    completeLesson: completeLesson,
    recordExam: recordExam,
    updateExam: updateExam,
    getAttempt: getAttempt,
    saveDraft: saveDraft,
    clearDraft: clearDraft,
    setLevel: setLevel,
    setAccent: setAccent,
    setIntervals: setIntervals,
    setGoals: setGoals,
    allReviewItems: allReviewItems,
    dueItems: dueItems,
    nextDueDate: nextDueDate,
    findItem: findItem,
    gradeReview: gradeReview,
    intervalFor: intervalFor,
    reviewQuestion: reviewQuestion,
    topicMastery: topicMastery,
    curriculumTopics: curriculumTopics,
    summary: summary,
    skillStats: skillStats,
    areaStats: areaStats,
    weakTopics: weakTopics,
    strongTopics: strongTopics,
    allTopicsWithStats: allTopicsWithStats,
    recommendations: recommendations,
    nextLesson: nextLesson,
    languageCard: languageCard,
    bumpActivity: bumpActivity,
    activeDates: activeDates,
    langStreak: langStreak,
    last7: last7,
    pushRecent: pushRecent,
    totalDueForActive: totalDueForActive
  };
})();
