/* AOBA — Atalhos de autoria para as aulas do novo currículo.
   A.lesson() registra a nota completa (objetivo, explicação, exemplos, vocabulário, aplicação, revisão)
   e enfileira o vocabulário da aula; A.meta() padroniza os metadados das questões. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const LANGS = window.AOBA_LANGS;

  function defaultDifficulty(lang, level) {
    const c = LANGS[lang] || {};
    return (c.difficultyByLevel && c.difficultyByLevel[level]) || 2;
  }

  const A = {
    meta: function (lang, level, unitId, topic, area, extra) {
      return Object.assign({
        level: level, unitId: unitId, topic: topic, area: area || 'grammar',
        difficulty: defaultDifficulty(lang, level)
      }, extra || {});
    },

    /**
     * o: { level, unitId, topic, area, kind, objective, explanation, tip, application,
     *      examples: [[frase, tradução]], review: ['...'], vocab: [[termo, significado, exemplo, extra?]], difficulty }
     */
    lesson: function (lang, o) {
      const diff = o.difficulty || defaultDifficulty(lang, o.level);
      const vocabRows = o.vocab || [];
      const examples = o.examples || vocabRows.slice(0, 4).map(function (r) {
        return [r[2] || r[0], r[1]];
      });
      const vocabList = vocabRows.slice(0, 8).map(function (r) {
        return [r[0] + (r[3] && r[3].pinyin ? ' (' + r[3].pinyin + ')' : ''), r[1]];
      });
      if (o.objective || o.explanation) {
        B.note(lang, o.topic, {
          title: o.topic,
          kind: o.kind || 'lesson',
          level: o.level,
          unitId: o.unitId || null,
          area: o.area || 'grammar',
          objective: o.objective || ('Compreender e usar ' + o.topic + ' em situações reais.'),
          explanation: o.explanation || '',
          examples: examples,
          vocab: vocabList,
          review: o.review || [
            'Explique em voz alta, com suas palavras, a regra ou ideia principal desta aula.',
            'Releia os exemplos e escreva uma frase nova parecida.',
            'Faça a prática da aula e depois volte aos itens errados na Central de Revisão.'
          ],
          application: o.application || 'Use o que aprendeu em uma frase sua, falada ou escrita, ligada à sua vida.',
          tip: o.tip || ''
        });
      }
      if (vocabRows.length) {
        B.vocab(lang, {
          level: o.level, unitId: o.unitId || null, topic: o.topic, area: o.area || 'vocabulary',
          difficulty: diff, note: false, formats: o.formats || null
        }, vocabRows);
      }
      return o;
    }
  };

  window.AOBA_Author = A;
})();
