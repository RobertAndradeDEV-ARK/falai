/* AOBA — Notas complementares de áreas do mandarim (caracteres e HSK).
   As questões de HSK já existem em zh-hsk6.js; aqui registramos a nota da área. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;

  /* ---------------- Caracteres ---------------- */

  B.note('zh', 'Caracteres: reconhecimento, radicais e escrita', {
    title: 'Caracteres: reconhecimento, radicais e escrita',
    kind: 'lesson',
    level: 'HSK1',
    unitId: null,
    area: 'characters',
    objective: 'Reconhecer caracteres simplificados básicos, identificar radicais e compreender como a ordem dos traços ajuda na escrita e na memorização.',
    explanation: 'O chinês escrito usa caracteres (汉字), não um alfabeto. Cada caractere ocupa um quadrado imaginário e pode ser decomposto em radicais — componentes que muitas vezes dão uma pista de significado (por exemplo, 亻 está ligado a pessoas; 氵, a água; 讠, à fala). O pinyin indica a pronúncia, incluindo o tom, mas o caractere carrega o significado. Para memorizar melhor, aprenda o caractere junto com uma palavra e uma frase, observe o radical e pratique a ordem dos traços: de cima para baixo, da esquerda para a direita, horizontal antes de vertical, e traços de fechamento por último. Não é preciso desenhar “perfeito” no início: o importante é reconhecer, distinguir caracteres parecidos e escrever com ordem consistente.',
    examples: [
      ['人 (rén)', 'pessoa — o radical 人/亻 aparece em palavras como 你 (você)'],
      ['水 (shuǐ)', 'água — a forma 氵 aparece em 河 (rio) e 海 (mar)'],
      ['口 (kǒu)', 'boca — aparece em 吗, 呢 e em muitos caracteres'],
      ['木 (mù)', 'árvore/madeira — 林 (floresta) reúne dois 木']
    ],
    vocab: [
      ['汉字 (hànzì)', 'caracteres chineses'],
      ['偏旁 (piānpáng)', 'radical/componente de um caractere'],
      ['笔画 (bǐhuà)', 'traço de escrita'],
      ['笔顺 (bǐshùn)', 'ordem dos traços'],
      ['简体字 (jiǎntǐzì)', 'caracteres simplificados']
    ],
    application: 'Escolha cinco caracteres que você já viu nas aulas (你, 好, 中, 国, 人), identifique o radical de cada um e escreva cada um três vezes seguindo a ordem dos traços.',
    tip: 'Reconhecer vem antes de escrever de memória. Primeiro distinga o caractere em contexto; depois pratique traços e, por fim, a escrita sem olhar.',
    review: [
      'Explique em português o que é um radical e dê dois exemplos (亻 e 氵).',
      'Escreva 人, 口, 木 e 水 observando a ordem dos traços.',
      'Crie uma frase curta com 你好 e outra com 中国人.',
      'Revise os caracteres errados na Central de Revisão.'
    ]
  });

  const mc = { level: 'HSK1', unitId: null, topic: 'Caracteres: reconhecimento, radicais e escrita', area: 'characters', skill: 'characters', difficulty: 1 };

  B.character('zh', mc, [
    ['Qual caractere significa “pessoa”?', ['人', '大', '天', '入'], 0, '人 (rén) = pessoa. 大 e 天 são parecidos, mas têm traços diferentes.'],
    ['Qual caractere significa “boca”?', ['口', '日', '目', '中'], 0, '口 (kǒu) = boca; 日 é “sol/dia” e 目 é “olho”.'],
    ['Qual caractere significa “água”?', ['水', '火', '山', '木'], 0, '水 (shuǐ) = água.'],
    ['Qual caractere significa “árvore/madeira”?', ['木', '本', '禾', '林'], 0, '木 (mù) = árvore/madeira; 林 = floresta (dois 木).'],
    ['Em 你 (você), o radical 亻 está relacionado a:', ['pessoa', 'água', 'fogo', 'metal'], 0, '亻 é a forma do radical “pessoa” (人).'],
    ['Em 河 (rio), o radical 氵 está relacionado a:', ['água', 'pedra', 'planta', 'boca'], 0, '氵 é a forma do radical “água” (水).']
  ]);
  B.mcq('zh', mc, [
    ['Qual é a melhor estratégia para memorizar caracteres novos?', ['Aprender junto com palavras e frases, observando radical e ordem dos traços.', 'Decorar apenas o número de traços, sem contexto.', 'Substituir todos os caracteres por pinyin.', 'Escrever cada caractere uma única vez.'], 0, 'Contexto, radical e ordem dos traços reforçam reconhecimento e escrita.'],
    ['Sobre o pinyin, é correto dizer que:', ['indica a pronúncia, incluindo os tons, mas não substitui o caractere.', 'é um alfabeto oficial que substitui os caracteres na escrita formal.', 'não marca os tons.', 'só existe para caracteres tradicionais.'], 0, 'O pinyin é uma ferramenta de pronúncia; os caracteres continuam sendo a escrita.']
  ]);
  B.stroke('zh', mc, [
    ['Na ordem básica dos traços, costuma-se escrever primeiro:', ['de cima para baixo e da esquerda para a direita.', 'de baixo para cima.', 'sempre o traço de fechamento.', 'o traço mais longo por último, obrigatoriamente.'], 0, 'Regras gerais: cima antes de baixo, esquerda antes de direita; fechamentos entram por último.']
  ]);

  /* ---------------- HSK (nota da área; questões em zh-hsk6.js) ---------------- */

  B.note('zh', 'HSK 2.0: formato do exame e estratégias', {
    title: 'HSK 2.0: formato do exame e estratégias',
    kind: 'exam',
    level: 'HSK6',
    unitId: null,
    area: 'hsk',
    objective: 'Conhecer o formato geral do HSK 2.0 (HSK1–HSK6) usado como referência curricular no AOBA e aplicar estratégias de estudo para leitura, escuta, escrita e fala.',
    explanation: 'O AOBA usa o HSK 2.0 como referência curricular: seis níveis, do HSK1 ao HSK6. Essa escolha organiza vocabulário, gramática e habilidades, mas o AOBA não é aplicador oficial e não tem vínculo com o Hanban ou o Chinese Testing International. No HSK de referência, os níveis iniciais concentram-se em compreensão auditiva e leitura; a escrita e a produção ganham peso nos níveis intermediários e avançados. Estratégias que funcionam em todos os níveis: (1) ouça com atenção aos tons e às palavras-chave; (2) na leitura, localize palavras conhecidas e o contexto antes de tentar traduzir tudo; (3) na escrita, revise caracteres, ordem das palavras, partículas (了, 的, 吗, 呢) e pontuação; (4) na fala, priorize clareza e frases completas, mesmo que simples; (5) revise os erros com repetição espaçada em vez de reler listas inteiras.',
    examples: [
      ['HSK1–HSK2', 'frases do dia a dia, pinyin, tons e caracteres básicos'],
      ['HSK3–HSK4', 'diálogos, complementos, comparações, textos de trabalho e estudo'],
      ['HSK5–HSK6', 'textos longos, estruturas avançadas, 成语 e argumentação']
    ],
    vocab: [
      ['考试 (kǎoshì)', 'exame/prova'],
      ['复习 (fùxí)', 'revisar'],
      ['练习 (liànxí)', 'praticar/exercício'],
      ['听力 (tīnglì)', 'compreensão auditiva'],
      ['阅读 (yuèdú)', 'leitura'],
      ['成绩 (chéngjì)', 'nota/resultado']
    ],
    application: 'Monte um plano semanal: uma sessão de escuta, uma de leitura, uma de escrita curta e uma revisão de erros. Use os simulados do AOBA para medir evolução com dados reais.',
    tip: 'Simulados não servem só para “testar”: use cada erro como entrada na Central de Revisão e refaça a prova do assunto depois de alguns dias.',
    review: [
      'Explique a diferença entre o HSK 2.0 como referência do app e um exame oficial.',
      'Liste as quatro habilidades e uma estratégia para cada uma.',
      'Refaça uma prova de assunto e compare o aproveitamento.',
      'Revise os itens vencidos na Central de Revisão.'
    ]
  });
})();
