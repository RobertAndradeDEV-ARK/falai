/* AOBA — Idiomas, áreas de aprendizagem e currículos (estrutura).
   As notas de aula e as questões vivem nos arquivos de conteúdo seguintes. */
(function () {
  'use strict';
  const Bank = window.AOBA_Bank;

  /* ============================ IDIOMAS ============================ */

  Bank.defineLang('en', {
    id: 'en', name: 'Inglês', nameLower: 'inglês', native: 'English', flag: '🇬🇧',
    ttsLang: 'en-US', recognitionLang: 'en-US',
    accents: [{ id: 'en-US', label: 'Inglês americano' }, { id: 'en-GB', label: 'Inglês britânico' }],
    defaultLevel: 'A0', levelSystem: 'CEFR',
    levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    levelLabels: {
      A0: 'Absoluto iniciante', A1: 'Inglês básico', A2: 'Inglês elementar', B1: 'Inglês intermediário',
      B2: 'Intermediário avançado', C1: 'Inglês avançado', C2: 'Domínio proficiente'
    },
    levelDescriptions: {
      A0: 'Preparação do absoluto iniciante: alfabeto, sons, primeiras palavras e frases.',
      A1: 'Inglês básico: rotina, perguntas, lugares e o dia a dia.',
      A2: 'Inglês elementar: passado, futuro, comparações e situações reais.',
      B1: 'Inglês intermediário: experiências, hipóteses, textos e argumentos.',
      B2: 'Intermediário avançado: estruturas complexas, debate e textos densos.',
      C1: 'Inglês avançado: precisão, registro, textos extensos e apresentações.',
      C2: 'Domínio proficiente: nuances, ironia, textos acadêmicos e argumentação avançada.'
    },
    difficultyByLevel: { A0: 1, A1: 1, A2: 2, B1: 2, B2: 3, C1: 3, C2: 3 },
    sayVerb: 'Diga em inglês',
    skillLabels: { vocabulary: 'Vocabulário', grammar: 'Gramática', reading: 'Leitura', listening: 'Compreensão auditiva', speaking: 'Conversação', writing: 'Escrita', pronunciation: 'Pronúncia' }
  });

  Bank.defineLang('es', {
    id: 'es', name: 'Espanhol', nameLower: 'espanhol', native: 'Español', flag: '🇪🇸',
    ttsLang: 'es-ES', recognitionLang: 'es-ES',
    accents: [{ id: 'es-ES', label: 'Espanhol (Espanha)' }, { id: 'es-MX', label: 'Espanhol (México)' }, { id: 'es-AR', label: 'Espanhol (Argentina)' }],
    defaultLevel: 'A1', levelSystem: 'CEFR',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    levelLabels: { A1: 'Iniciante', A2: 'Elementar', B1: 'Intermediário', B2: 'Intermediário avançado', C1: 'Avançado', C2: 'Domínio' },
    levelDescriptions: {
      A1: 'Primeiros passos: som, pronúncia, saudações e o presente.', A2: 'Pretéritos, futuro, objetos e falsos cognatos.',
      B1: 'Subjuntivo, imperativo, conectores e leitura.', B2: 'Subjuntivo avançado, argumentação e audição.',
      C1: 'Matizes, escrita acadêmica e leitura crítica.', C2: 'Estruturas enfáticas, idiomatismos e variação regional.'
    },
    difficultyByLevel: { A1: 1, A2: 1, B1: 2, B2: 2, C1: 3, C2: 3 },
    sayVerb: 'Diga em espanhol',
    skillLabels: { vocabulary: 'Vocabulário', grammar: 'Gramática', reading: 'Leitura', listening: 'Compreensão auditiva', speaking: 'Conversação', writing: 'Escrita', pronunciation: 'Pronúncia' },
    note: 'Espanhol com atenção especial a falsos cognatos e às diferenças entre Espanha e América Latina.'
  });

  Bank.defineLang('zh', {
    id: 'zh', name: 'Mandarim', nameLower: 'mandarim', native: '中文', flag: '🇨🇳',
    ttsLang: 'zh-CN', recognitionLang: 'zh-CN', accents: [{ id: 'zh-CN', label: 'Mandarim padrão (Pǔtōnghuà)' }],
    defaultLevel: 'HSK1', levelSystem: 'HSK 2.0',
    levels: ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6'],
    levelLabels: {
      HSK1: 'HSK 1 · Fundamentos', HSK2: 'HSK 2 · Básico', HSK3: 'HSK 3 · Pré-intermediário',
      HSK4: 'HSK 4 · Intermediário', HSK5: 'HSK 5 · Intermediário avançado', HSK6: 'HSK 6 · Avançado'
    },
    levelDescriptions: {
      HSK1: 'Pinyin, tons, traços, caracteres básicos e frases do dia a dia (HSK 2.0).',
      HSK2: 'Verbos, partículas, classificadores e vocabulário cotidiano.',
      HSK3: 'Complementos, comparações, leitura de diálogos e escrita de frases.',
      HSK4: 'Complementos de direção/resultado, discurso indireto e textos do trabalho.',
      HSK5: 'Estruturas avançadas, leitura de textos longos e expressão oral.',
      HSK6: 'Gramática avançada, 成语 (idiomatismos), registro formal e textos especializados.'
    },
    difficultyByLevel: { HSK1: 1, HSK2: 1, HSK3: 2, HSK4: 2, HSK5: 3, HSK6: 3 },
    sayVerb: 'Diga em mandarim',
    skillLabels: { vocabulary: 'Vocabulário', grammar: 'Gramática', reading: 'Leitura', listening: 'Compreensão auditiva', speaking: 'Conversação', writing: 'Escrita', pronunciation: 'Pinyin e tons', characters: 'Caracteres', 'stroke-order': 'Ordem dos traços' },
    note: 'Currículo alinhado ao HSK 2.0 (níveis HSK1–HSK6). O HSK 2.0 é usado como referência curricular; não há vínculo oficial com o Hanban/Chinese Testing International.'
  });

  /* ============================ ÁREAS ============================ */

  const enAreas = [
    ['grammar', 'Grammar', 'Gramática prática: estrutura, tempo verbal e correção.', 'layers'],
    ['vocabulary', 'Vocabulary', 'Palavras e expressões por tema, do cotidiano ao avançado.', 'book'],
    ['reading', 'Reading', 'Leitura, compreensão e interpretação de textos.', 'eye'],
    ['listening', 'Listening', 'Compreensão auditiva em diferentes ritmos e sotaques.', 'headphones'],
    ['speaking', 'Speaking', 'Conversação, fluência e situações reais de fala.', 'mic'],
    ['writing', 'Writing', 'Escrita guiada, e-mails, textos e argumentação.', 'edit'],
    ['pronunciation', 'Pronunciation', 'Sons, fonemas, tonicidade e ritmo natural.', 'waves'],
    ['phrasal-verbs', 'Phrasal Verbs', 'Verbos frasais essenciais e avançados em contexto.', 'route'],
    ['idioms', 'Idioms', 'Expressões idiomáticas frequentes e avançadas.', 'sparkles'],
    ['collocations', 'Collocations', 'Combinações naturais de palavras.', 'target'],
    ['everyday-english', 'Everyday English', 'Inglês do dia a dia, real e natural.', 'message'],
    ['academic-english', 'Academic English', 'Vocabulário e estruturas acadêmicas.', 'graduation'],
    ['english-for-travel', 'English for Travel', 'Viagens: aeroporto, hotel, cidade e emergências.', 'plane'],
    ['formal-english', 'Formal English', 'Registro formal, e-mails profissionais e precisão.', 'briefcase'],
    ['informal-english', 'Informal English', 'Contrações, gírias e linguagem informal.', 'message'],
    ['business-english', 'Business English', 'Reuniões, negociação e comunicação profissional.', 'briefcase'],
    ['critical-reading', 'Critical Reading', 'Leitura crítica, inferência e argumentação.', 'search'],
    ['spelling', 'Spelling', 'Ortografia, ditado e soletração.', 'pen'],
    ['sentence-building', 'Sentence Building', 'Construção e reformulação de frases.', 'edit'],
    ['translation', 'Translation and Interpretation', 'Tradução contextualizada e interpretação.', 'repeat']
  ];
  const esAreas = [
    ['grammar', 'Gramática', 'Estruturas, tempos verbais e modos.', 'layers'],
    ['vocabulary', 'Vocabulario', 'Palavras e expressões por tema.', 'book'],
    ['pronunciation', 'Pronunciación', 'Sons, sílabas, acento e ritmo.', 'waves'],
    ['reading', 'Lectura', 'Compreensão e interpretação de textos.', 'eye'],
    ['listening', 'Escucha', 'Compreensão auditiva em variantes do espanhol.', 'headphones'],
    ['writing', 'Escritura', 'Produção de textos e e-mails.', 'edit'],
    ['speaking', 'Conversación', 'Fala, situações e apresentações.', 'mic'],
    ['false-friends', 'Falsos amigos', 'Armadilhas entre português e espanhol.', 'alert'],
    ['verbs', 'Verbos', 'SER, ESTAR, presentes, passados, futuro e subjuntivo.', 'layers'],
    ['expressions', 'Expresiones', 'Expressões idiomáticas e colocações.', 'sparkles'],
    ['culture', 'Cultura y variantes', 'Diferentes regiões e registros do espanhol.', 'globe'],
    ['academic-spanish', 'Español académico', 'Leitura e escrita acadêmica.', 'graduation'],
    ['travel-spanish', 'Español de viaje', 'Viajar, pedir, orientar-se e resolver problemas.', 'plane'],
    ['formal-informal', 'Formal e informal', 'Registro, tratamento e cortesia.', 'briefcase']
  ];
  const zhAreas = [
    ['pinyin-tones', 'Pinyin e tons', 'Pinyin, iniciais, finais e os quatro tons.', 'waves'],
    ['characters', 'Caracteres', 'Reconhecimento e escrita de caracteres simplificados.', 'edit'],
    ['stroke-order', 'Ordem dos traços', 'Radicais e ordem dos traços.', 'pen'],
    ['vocabulary', 'Vocabulário', 'Palavras e expressões por tema.', 'book'],
    ['grammar', 'Gramática', 'Estrutura da frase e partículas.', 'layers'],
    ['listening', 'Compreensão auditiva', 'Compreensão auditiva em mandarim padrão.', 'headphones'],
    ['reading', 'Leitura', 'Leitura de diálogos, avisos e textos.', 'eye'],
    ['writing', 'Escrita', 'Escrita de frases, caracteres e pinyin.', 'edit'],
    ['speaking', 'Conversação', 'Expressão oral e situações reais.', 'mic'],
    ['measure-words', 'Classificadores', 'Medidores e classificadores (量词).', 'target'],
    ['particles', 'Partículas', '了, 过, 的, 得, 地, 吗, 呢 e mais.', 'sparkles'],
    ['hsk', 'HSK', 'Conteúdo alinhado ao padrão HSK 2.0 (níveis 1–6).', 'award']
  ];
  enAreas.forEach(function (a) { Bank.area('en', a[0], a[1], a[2], a[3]); });
  esAreas.forEach(function (a) { Bank.area('es', a[0], a[1], a[2], a[3]); });
  zhAreas.forEach(function (a) { Bank.area('zh', a[0], a[1], a[2], a[3]); });

  /* ============================ CURRÍCULO — INGLÊS ============================ */

  const enUnits = [
    ['en-a0-u1', 'A0', 'Primeiros passos', 'Módulo 1 · Fundamentos', 'Me apresentar, soletrar meu nome e reconhecer os sons do inglês.', ['Alfabeto, sons e soletração', 'Saudações e apresentações']],
    ['en-a0-u2', 'A0', 'Quem é você?', 'Módulo 1 · Fundamentos', 'Usar o verbo to be para falar de mim e das outras pessoas.', ['Verbo to be: afirmativa e pronomes', 'Verbo to be: perguntas e respostas curtas']],
    ['en-a0-u3', 'A0', 'Coisas ao redor', 'Módulo 2 · O mundo perto de mim', 'Nomear objetos, usar artigos e demonstrativos.', ['Artigos e plural', 'Demonstrativos e objetos cotidianos']],
    ['en-a0-u4', 'A0', 'Números e pessoas', 'Módulo 2 · O mundo perto de mim', 'Falar idade, horas e apresentar minha família.', ['Números, idade e horas', 'Família e adjetivos possessivos']],
    ['en-a0-u5', 'A0', 'Cores, dias e escola', 'Módulo 3 · Rotina e escola', 'Falar de cores, dias, meses e da vida escolar.', ['Cores, dias da semana e meses', 'Vocabulário escolar']],

    ['en-a1-u1', 'A1', 'Minha rotina', 'Módulo 1 · Dia a dia', 'Descrever minha rotina e com que frequência faço as coisas.', ['Present Simple', 'Advérbios de frequência', 'Rotina diária']],
    ['en-a1-u2', 'A1', 'Perguntas e lugares', 'Módulo 1 · Dia a dia', 'Fazer perguntas com do/does e wh-words e localizar coisas.', ['Do, does e WH questions', 'There is/are e preposições de lugar', 'Casa, cidade e compras']],
    ['en-a1-u3', 'A1', 'Habilidades e posse', 'Módulo 2 · Pessoas e lugares', 'Falar o que sei fazer, o que tenho e descrever o clima.', ['Can e can\'t', 'Have/has e possessivos', 'Comida, transporte e clima']],
    ['en-a1-u4', 'A1', 'Contáveis e ações', 'Módulo 2 · Pessoas e lugares', 'Usar some/any, dar ordens e falar de tempo.', ['Countable/uncountable, some e any', 'Imperativos e preposições de tempo', 'Escola e descrições pessoais']],
    ['en-a1-u5', 'A1', 'Comparar e revisar', 'Módulo 3 · Consolidar', 'Comparar coisas e revisar o essencial do A1.', ['Comparações básicas', 'Revisão A1']],

    ['en-a2-u1', 'A2', 'Contando o passado', 'Módulo 1 · Histórias', 'Contar o que aconteceu e o que estava acontecendo.', ['Past Simple', 'Past Continuous', 'Viagens']],
    ['en-a2-u2', 'A2', 'Planos e futuro', 'Módulo 1 · Histórias', 'Falar de planos, previsões e do que está acontecendo.', ['Going to', 'Will', 'Present Continuous']],
    ['en-a2-u3', 'A2', 'Comparar e aconselhar', 'Módulo 2 · Opinião e cuidado', 'Comparar e dar conselhos com must, should e have to.', ['Comparatives e superlatives', 'Must, should e have to']],
    ['en-a2-u4', 'A2', 'Histórias e bem-estar', 'Módulo 2 · Opinião e cuidado', 'Ligar ideias, usar pronomes objeto e falar de saúde.', ['Object pronouns e conectores', 'Saúde e bem-estar', 'Experiências cotidianas']],
    ['en-a2-u5', 'A2', 'Tecnologia e trabalho', 'Módulo 3 · Mundo real', 'Falar de tecnologia, trabalho, estudos e quantidades.', ['Tecnologia, trabalho e estudos', 'Quantifiers e advérbios', 'Infinitive e gerund']],

    ['en-b1-u1', 'B1', 'Experiências e hipóteses', 'Módulo 1 · Tempos e condições', 'Falar de experiências, hipóteses e do passado.', ['Present Perfect', 'Present Perfect Continuous', 'Past Perfect', 'First Conditional', 'Second Conditional']],
    ['en-b1-u2', 'B1', 'Voz e discurso', 'Módulo 1 · Tempos e condições', 'Usar voz passiva, discurso indireto e orações relativas.', ['Passive Voice', 'Reported Speech', 'Relative Clauses']],
    ['en-b1-u3', 'B1', 'Léxico que soa natural', 'Módulo 2 · Léxico', 'Usar phrasal verbs, collocations e expressões idiomáticas.', ['Phrasal Verbs', 'Collocations', 'Everyday English', 'Idioms frequentes']],
    ['en-b1-u4', 'B1', 'Textos e argumentos', 'Módulo 3 · Comunicação', 'Ler, escrever e-mails e sustentar opiniões.', ['Conectores avançados e argumentação', 'Reading: estratégias de leitura', 'Writing: e-mails e produção de textos']],

    ['en-b2-u1', 'B2', 'Hipóteses e voz avançada', 'Módulo 1 · Estruturas complexas', 'Usar condicionais mistas, voz passiva e discurso indireto avançados.', ['Third Conditional', 'Mixed Conditionals', 'Advanced Passive', 'Advanced Reported Speech']],
    ['en-b2-u2', 'B2', 'Estruturas avançadas', 'Módulo 1 · Estruturas complexas', 'Usar modais avançados, inversão, cleft sentences e conectores.', ['Modal verbs avançados', 'Inversion', 'Cleft Sentences', 'Advanced linking words e complex clauses']],
    ['en-b2-u3', 'B2', 'Léxico avançado', 'Módulo 2 · Léxico e acadêmico', 'Usar phrasal verbs, collocations e vocabulário acadêmico.', ['Phrasal verbs avançados', 'Collocations avançadas', 'Academic vocabulary']],
    ['en-b2-u4', 'B2', 'Argumentar e compreender', 'Módulo 3 · Debate e compreensão', 'Debater, ler textos complexos e entender sotaques.', ['Debate e argumentação', 'Reading: textos complexos', 'Listening: sotaques e compreensão']],

    ['en-c1-u1', 'C1', 'Precisão e registro', 'Módulo 1 · Precisão', 'Dominar nuances gramaticais e escolher o registro certo.', ['Nuances gramaticais e estruturas complexas', 'Linguagem formal e informal']],
    ['en-c1-u2', 'C1', 'Léxico e estilo', 'Módulo 1 · Precisão', 'Usar vocabulário acadêmico, idioms e coesão.', ['Vocabulário acadêmico avançado', 'Idioms avançados', 'Precisão lexical e coesão textual']],
    ['en-c1-u3', 'C1', 'Produção e leitura', 'Módulo 2 · Produção', 'Escrever textos extensos, apresentar e interpretar artigos.', ['Writing: textos extensos e ensaios', 'Speaking: apresentações e debates', 'Reading: artigos e interpretação']],
    ['en-c1-u4', 'C1', 'Compreensão natural', 'Módulo 2 · Produção', 'Entender linguagem natural em diferentes contextos.', ['Listening: linguagem natural em contexto']],

    ['en-c2-u1', 'C2', 'Nuance e subentendido', 'Módulo 1 · Nuance', 'Perceber nuances semânticas, ironia e registro.', ['Nuances semânticas e registro', 'Linguagem figurada, ironia e subentendidos']],
    ['en-c2-u2', 'C2', 'Léxico especializado', 'Módulo 1 · Nuance', 'Usar idiomatismos e vocabulário especializado.', ['Idiomatismos avançados', 'Vocabulário especializado e idiomático']],
    ['en-c2-u3', 'C2', 'Textos e cultura', 'Módulo 2 · Cultura e argumento', 'Interpretar textos acadêmicos complexos e argumentar.', ['Reading: textos acadêmicos complexos', 'Writing: argumentação avançada', 'Diferenças culturais e linguísticas']]
  ];
  enUnits.forEach(function (u, i) {
    Bank.unit('en', {
      id: u[0], level: u[1], order: i + 1, title: u[2], module: u[3], description: u[4], canDo: u[4],
      lessons: u[5].map(function (t) { return { title: t, note: t }; })
    });
  });

  /* ============================ CURRÍCULO — ESPANHOL ============================ */

  const esUnits = [
    ['es-a1-u1', 'A1', 'Primeros pasos', 'Módulo 1 · Fundamentos', 'Soletrar, pronunciar e cumprimentar em espanhol.', ['Alfabeto, pronunciación y saludos', 'Saludos y presentaciones']],
    ['es-a1-u2', 'A1', 'Identidad', 'Módulo 1 · Fundamentos', 'Usar pronombres, artículos, género, número e SER/ESTAR.', ['Pronombres, artículos, género y número', 'Verbos SER y ESTAR']],
    ['es-a1-u3', 'A1', 'Presente y rutina', 'Módulo 2 · Dia a dia', 'Falar da família, da rotina e usar o presente.', ['Familia y rutina', 'Presente de indicativo']],
    ['es-a2-u1', 'A2', 'Contar el pasado', 'Módulo 1 · Pasado y futuro', 'Contar histórias no passado e comparar pretéritos.', ['Pretérito perfecto e indefinido', 'Pretérito imperfecto y contraste']],
    ['es-a2-u2', 'A2', 'Futuro y objetos', 'Módulo 1 · Pasado y futuro', 'Falar do futuro e usar pronomes de objeto.', ['Futuro y condicional', 'Pronombres de objeto directo e indirecto']],
    ['es-a2-u3', 'A2', 'Viajar sin falsos amigos', 'Módulo 2 · Mundo real', 'Viajar e evitar armadilhas entre português e espanhol.', ['Viajes y ciudad', 'Falsos cognados para brasileños']],
    ['es-b1-u1', 'B1', 'Subjuntivo e imperativo', 'Módulo 1 · Modo e discurso', 'Expressar desejos, opiniões, ordens e pedidos.', ['Subjuntivo presente', 'Imperativo']],
    ['es-b1-u2', 'B1', 'Conectar ideas', 'Módulo 1 · Modo e discurso', 'Ligar ideias, relatar o que outros disseram e ler textos.', ['Preposiciones y conectores', 'Estilo indirecto']],
    ['es-b1-u3', 'B1', 'Cultura y lectura', 'Módulo 2 · Léxico y cultura', 'Usar expressões idiomáticas, vocabulário cotidiano e ler.', ['Vocabulario cotidiano y expresiones', 'Expresiones idiomáticas', 'Lectura y comprensión']],
    ['es-b2-u1', 'B2', 'Subjuntivo avanzado', 'Módulo 1 · Argumentar', 'Usar o subjuntivo imperfecto, condicionais e discurso indireto.', ['Subjuntivo imperfecto y usos avanzados', 'Condicionales y estilo indirecto avanzado', 'Trabajo, estudios y sociedad']],
    ['es-b2-u2', 'B2', 'Conectores y escucha', 'Módulo 1 · Argumentar', 'Argumentar com conectores avançados e entender variantes.', ['Conectores avanzados y argumentación', 'Comprensión auditiva y variantes del español']],
    ['es-c1-u1', 'C1', 'Matices y escritura', 'Módulo 1 · Precisión', 'Usar perífrases verbais e escrever textos acadêmicos.', ['Perífrasis verbales y matices', 'Escritura académica y formal']],
    ['es-c1-u2', 'C1', 'Léxico y lectura crítica', 'Módulo 1 · Precisión', 'Ampliar vocabulário acadêmico e ler criticamente.', ['Vocabulario académico y profesional', 'Lectura crítica y artículos']],
    ['es-c2-u1', 'C2', 'Estructuras enfáticas', 'Módulo 1 · Maestría', 'Usar subjuntivo avançado, ênfase e idiomatismos.', ['Subjuntivo avanzado y estructuras enfáticas', 'Idiomatismos y registro']],
    ['es-c2-u2', 'C2', 'Variación y debate', 'Módulo 1 · Maestría', 'Reconhecer diferenças regionais, debater e usar léxico especializado.', ['Léxico especializado y cultural', 'Diferencias regionales y debate']]
  ];
  esUnits.forEach(function (u, i) {
    Bank.unit('es', {
      id: u[0], level: u[1], order: i + 1, title: u[2], module: u[3], description: u[4], canDo: u[4],
      lessons: u[5].map(function (t) { return { title: t, note: t }; })
    });
  });

  /* ============================ CURRÍCULO — MANDARIM (HSK 2.0) ============================ */

  const zhUnits = [
    ['zh-hsk1-u1', 'HSK1', 'Sons e traços', 'Módulo 1 · Fundamentos', 'Distinguir os tons, ler pinyin e escrever os primeiros traços.', ['Pinyin, iniciais, finais e tons', 'Ordem dos traços e radicais básicos']],
    ['zh-hsk1-u2', 'HSK1', 'Primeiras palavras', 'Módulo 1 · Fundamentos', 'Cumprimentar, apresentar-se, contar e falar horas.', ['Cumprimentos e apresentações', 'Números e tempo']],
    ['zh-hsk1-u3', 'HSK1', 'Frases básicas', 'Módulo 2 · Primeiras frases', 'Montar frases simples, perguntar e negar.', ['Pronomes e estrutura da frase', 'Perguntas e partículas 吗/呢']],
    ['zh-hsk2-u1', 'HSK2', 'Verbos e partículas', 'Módulo 1 · Ampliar a frase', 'Usar 了, 过 e classificadores do dia a dia.', ['Verbos e partículas 了/过', 'Classificadores (量词)']],
    ['zh-hsk2-u2', 'HSK2', 'Vida diária', 'Módulo 1 · Ampliar a frase', 'Falar de comida, compras, família e rotina.', ['Comida e compras', 'Família e rotina']],
    ['zh-hsk2-u3', 'HSK2', 'Perguntar e ouvir', 'Módulo 2 · Comunicação', 'Fazer perguntas e reconhecer tons na escuta.', ['Perguntas com 什么/怎么/哪', 'Compreensão auditiva e tons em contexto']],
    ['zh-hsk3-u1', 'HSK3', 'Comparar e descrever', 'Módulo 1 · Precisão', 'Usar complemento de grau (得) e comparações com 比.', ['Complemento de grau e 得', 'Comparações com 比']],
    ['zh-hsk3-u2', 'HSK3', 'Viagens e leitura', 'Módulo 1 · Precisão', 'Resolver situações de viagem e ler diálogos e avisos.', ['Viagens e transporte', 'Leitura de diálogos e avisos']],
    ['zh-hsk3-u3', 'HSK3', 'Conectar e escrever', 'Módulo 2 · Produção', 'Ligar ideias e escrever frases com caracteres.', ['Conectores básicos', 'Escrita de frases e caracteres']],
    ['zh-hsk4-u1', 'HSK4', 'Complementos e discurso', 'Módulo 1 · Intermediário', 'Usar complementos de direção/resultado, 把 e discurso indireto.', ['Complementos de direção e resultado', 'Discurso indireto e 把']],
    ['zh-hsk4-u2', 'HSK4', 'Trabalho e estudo', 'Módulo 1 · Intermediário', 'Falar de trabalho e estudos e compreender textos e áudios.', ['Trabalho e estudos', 'Leitura e compreensão auditiva']],
    ['zh-hsk5-u1', 'HSK5', 'Estruturas avançadas', 'Módulo 1 · Avançado', 'Usar 被, 使, 让 e ler textos mais longos.', ['Estruturas avançadas: 被, 使, 让', 'Leitura de textos longos']],
    ['zh-hsk5-u2', 'HSK5', 'Sociedade e expressão', 'Módulo 1 · Avançado', 'Discutir temas sociais e produzir textos e falas.', ['Sociedade, cultura e temas abstratos', 'Escrita e expressão oral']],
    ['zh-hsk6-u1', 'HSK6', 'Matizes e 成语', 'Módulo 1 · Maestria', 'Reconhecer gramática avançada, 成语 e registro formal.', ['Gramática avançada e matizes', 'Idiomatismos (成语) e registro formal']],
    ['zh-hsk6-u2', 'HSK6', 'Domínio especializado', 'Módulo 1 · Maestria', 'Usar vocabulário especializado e compreender/produzir textos avançados.', ['Vocabulário especializado', 'Compreensão e produção avançadas']]
  ];
  zhUnits.forEach(function (u, i) {
    Bank.unit('zh', {
      id: u[0], level: u[1], order: i + 1, title: u[2], module: u[3], description: u[4], canDo: u[4],
      lessons: u[5].map(function (t) { return { title: t, note: t }; })
    });
  });
})();
