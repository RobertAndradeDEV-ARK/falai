/* AOBA — Inglês B2 (CEFR): condicionais avançadas, voz passiva, discurso indireto, modais, inversão, léxico e debate. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  /* ================= UNIDADE 1 · HIPÓTESES E VOZ AVANÇADA ================= */

  A.lesson('en', { level: 'B2', unitId: 'en-b2-u1', topic: 'Third Conditional', area: 'grammar',
    objective: 'Falar de situações hipotéticas no passado que não aconteceram e de seus resultados imaginários.',
    explanation: 'Estrutura: If + Past Perfect (had + particípio), would have + particípio. “If I had studied harder, I would have passed the exam” (não estudei e não passei). Também usamos could have / might have para possibilidades no passado: “If we had left earlier, we might have caught the train”.',
    tip: 'Nunca use “would have” na oração com if: “If I would have studied…” está errado.',
    vocab: [
      ['would have passed', 'teria passado', 'If I had studied more, I would have passed.', { pos: 'expr' }],
      ['had known', 'tivesse sabido', 'If I had known about the traffic, I would have left earlier.', { pos: 'expr' }],
      ['regret', 'arrependimento; lamentar', 'She deeply regrets not having applied for the job.', { pos: 'v' }]
    ] });
  A.lesson('en', { level: 'B2', unitId: 'en-b2-u1', topic: 'Mixed Conditionals', area: 'grammar',
    objective: 'Combinar tempos diferentes em condições mistas entre passado e presente.',
    explanation: 'Há dois padrões comuns: (1) condição no passado → resultado no presente: If + Past Perfect, would + verbo base. “If I had taken that job, I would be living in London now”. (2) condição no presente/futuro → resultado no passado: If + Past Simple, would have + particípio. “If I were more organized, I wouldn’t have missed the deadline yesterday”.',
    tip: 'Pergunte: a condição é passada ou presente? O resultado é passado ou presente? A estrutura segue essa lógica.',
    vocab: [
      ['now', 'agora (marca resultado presente)', 'If I had saved money, I would be traveling now.', { pos: 'adv' }],
      ['otherwise', 'caso contrário', 'I had to leave early; otherwise, I would have stayed.', { pos: 'adv' }],
      ['if only', 'se ao menos (desejo/arrependimento)', 'If only I had listened to your advice!', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'B2', unitId: 'en-b2-u1', topic: 'Advanced Passive', area: 'grammar',
    objective: 'Usar construções passivas avançadas com verbos modais, infinitivos e impessoais.',
    explanation: 'Passivas avançadas: modais (The report must be submitted by Friday), perfectivas (The building is believed to have been damaged), gerúndio (She hates being interrupted), causativas (I had my car repaired / I got my hair cut), impessoais (It is said that… / He is said to…), verbos com dois objetos (I was given a chance / A chance was given to me).',
    tip: 'Causativa “have something done” = você manda alguém fazer algo, não faz você mesmo.',
    vocab: [
      ['is said to', 'diz-se que; é dito que', 'He is said to be the best player in the team.', { pos: 'expr' }],
      ['must be submitted', 'deve ser entregue', 'The proposal must be submitted by Friday.', { pos: 'expr' }],
      ['had repaired', 'mandou consertar', 'We had our roof repaired after the storm.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'B2', unitId: 'en-b2-u1', topic: 'Advanced Reported Speech', area: 'grammar',
    objective: 'Relatar discursos com verbos variados, mudanças de tempo e referências complexas.',
    explanation: 'Além de say/tell, use verbos que carregam a intenção: admit, deny, suggest, complain, promise, warn, insist, recommend, apologize for. “He suggested going to the cinema” / “He suggested that we go to the cinema”. “She apologized for being late”. “They accused him of lying”. Quando a informação continua verdadeira, o tempo pode não recuar: “He said he lives in Rio” (ainda mora).',
    tip: 'Padrões: suggest + -ing; advise/warn + someone + to + verbo; apologize + for + -ing; accuse + of + -ing.',
    vocab: [
      ['admitted', 'admitiu; confessou', 'He admitted making a mistake.', { pos: 'v' }],
      ['suggested', 'sugeriu', 'She suggested postponing the meeting.', { pos: 'v' }],
      ['apologized for', 'pediu desculpas por', 'They apologized for the delay.', { pos: 'v' }]
    ] });

  let m = A.meta('en', 'B2', 'en-b2-u1', 'Third Conditional', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['If I ___ harder, I would have passed the exam.', ['had studied', 'studied', 'would have studied', 'have studied'], 0, 'Terceiro condicional: If + Past Perfect (had studied).'],
    ['If we had left earlier, we ___ the train.', ['would have caught', 'would catch', 'caught', 'will have caught'], 0, 'Resultado hipotético no passado: would have caught.']
  ]);
  B.error('en', m, [['If|I|would|have|known|the|truth|I|would|have|told|you — qual trecho está errado?', 2, '(remover “would have”)', 'Na oração com if do Third Conditional usamos apenas Past Perfect: If I had known…']]);
  B.rewrite('en', m, [['Reescreva no Third Conditional: “I didn’t study, so I didn’t pass.”', ['If I had studied, I would have passed'], 'Fato passado negativo vira hipótese: If + Past Perfect, would have + particípio.']]);
  B.tf('en', m, [['“If I had known, I would have helped” implica que eu não sabia e não ajudei.', true, 'Correto: o Third Conditional fala de situações irreais no passado.']]);
  B.fill('en', m, [['Complete: She would have come if you ___ her. (convidar)', ['had invited'], 'If + Past Perfect: had invited.']]);
  B.translate('en', m, [['Traduza: “Se eu tivesse sabido, eu teria avisado você.”', ['If I had known, I would have warned you', 'If I had known I would have told you'], 'Terceiro condicional: had known / would have warned.']]);
  B.order('en', m, [['Monte a frase: “Eu não teria perdido o voo se tivesse acordado cedo.”', 'I|wouldn’t|have|missed|the|flight|if|I|had|woken|up|early', 'I wouldn’t have missed the flight if I had woken up early.']]);

  m = A.meta('en', 'B2', 'en-b2-u1', 'Mixed Conditionals', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['If I had taken that job, I ___ in London now.', ['would be living', 'would have lived', 'will live', 'lived'], 0, 'Condição passada + resultado presente: would + verbo base (would be living).'],
    ['If she ___ more organized, she wouldn’t have missed the deadline yesterday.', ['were', 'had been', 'is', 'would be'], 0, 'Condição presente (personalidade) + resultado passado: If + Past Simple (were).']
  ]);
  B.rewrite('en', m, [['Reescreva como condicional mista: “I didn’t save money, so I can’t travel now.”', ['If I had saved money, I could travel now', 'If I had saved money, I would be able to travel now'], 'Passado (had saved) → presente (could travel now).']]);
  B.tf('en', m, [
    ['“If I were taller, I would have joined the basketball team” combina condição presente com resultado passado.', true, 'Correto: “were taller” é hipótese presente; “would have joined” é resultado passado.'],
    ['Em condicionais mistas, a oração com if e a principal sempre usam o mesmo tempo verbal.', false, 'Incorreto: o objetivo das condicionais mistas é justamente combinar tempos diferentes.']
  ]);
  B.translate('en', m, [['Traduza: “Se eu não tivesse perdido o ônibus, eu estaria lá agora.”', ['If I hadn’t missed the bus, I would be there now', 'If I had not missed the bus, I would be there now'], 'Condição passada + resultado presente.']]);

  m = A.meta('en', 'B2', 'en-b2-u1', 'Advanced Passive', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['The proposal ___ by Friday.', ['must be submitted', 'must submit', 'must been submitted', 'must to be submitted'], 0, 'Modal + be + particípio: must be submitted.'],
    ['We had our roof ___ after the storm.', ['repaired', 'repair', 'repairing', 'to repair'], 0, 'Causativa: have + objeto + particípio (had our roof repaired).'],
    ['He ___ to be the best player in the team.', ['is said', 'says', 'is saying', 'said'], 0, 'Passiva impessoal: is said to be.']
  ]);
  B.rewrite('en', m, [['Transforme em passiva: “People believe that the company is expanding.”', ['The company is believed to be expanding', 'It is believed that the company is expanding'], 'Passiva impessoal: is believed to be… / It is believed that…']]);
  B.error('en', m, [['She|hates|being|interrupt|during|her|presentation — qual trecho está errado?', 3, 'interrupted', 'Gerúndio passivo: being interrupted.']]);
  B.fill('en', m, [['Complete: I need to get my phone ___. (consertar)', ['repaired', 'fixed'], 'Causativa com get: get + objeto + particípio.']]);

  m = A.meta('en', 'B2', 'en-b2-u1', 'Advanced Reported Speech', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['He admitted ___ a mistake.', ['making', 'to make', 'make', 'made'], 0, 'Admit + gerúndio: admitted making.'],
    ['She suggested ___ the meeting.', ['postponing', 'to postpone', 'postpone', 'postponed'], 0, 'Suggest + -ing: suggested postponing.'],
    ['They apologized ___ the delay.', ['for', 'to', 'of', 'about'], 0, 'Apologize + for + substantivo/-ing.']
  ]);
  B.correction('en', m, [['Corrija: “He suggested to postpone the meeting.”', ['He suggested postponing the meeting'], '“Suggest” não é seguido de infinitivo com to; usa-se -ing (ou that + sujeito + verbo).']]);
  B.rewrite('en', m, [['Relate com “warn”: “Don’t touch the wire!” he said to us.', ['He warned us not to touch the wire'], 'Warn + objeto + (not) to + verbo.']]);
  B.dialogue('en', m, [['— What did the manager say about the delay?\n— ___', ['He apologized for the delay and promised to update us.', 'He apologized the delay.', 'He said us about the delay.', 'He warned the delay.'], 0, 'Relato natural com “apologized for” e “promised to”.']]);

  /* ================= UNIDADE 2 · ESTRUTURAS AVANÇADAS ================= */

  A.lesson('en', { level: 'B2', unitId: 'en-b2-u2', topic: 'Modal verbs avançados', area: 'grammar',
    objective: 'Expressar dedução, possibilidade, arrependimento e crítica no passado com modais.',
    explanation: 'Dedução: must have + particípio (certeza), might/may/could have + particípio (possibilidade), can’t have + particípio (impossibilidade). Passado não realizado: should have + particípio (conselho não seguido / arrependimento), could have + particípio (habilidade não usada), needn’t have + particípio (fez algo desnecessário). “Should be doing” critica ação em andamento.',
    tip: '“Must have” = quase certeza; “can’t have” = impossível. “Should have” = não fez e agora lamenta.',
    vocab: [
      ['must have', 'deve ter (dedução no passado)', 'She must have forgotten her keys.', { pos: 'expr' }],
      ['should have', 'deveria ter (não fez)', 'You should have told me earlier.', { pos: 'expr' }],
      ['needn’t have', 'não precisava ter (fez à toa)', 'You needn’t have bought milk; we already had some.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'B2', unitId: 'en-b2-u2', topic: 'Inversion', area: 'grammar',
    objective: 'Dar ênfase invertendo sujeito e auxiliar depois de expressões negativas ou restritivas.',
    explanation: 'Com advérbios negativos no início, o auxiliar vem antes do sujeito: Never have I seen such a view; Rarely does he complain; Not only did she finish early, but she also helped others; Hardly had we arrived when it started raining; No sooner had he left than the phone rang; Under no circumstances should you share your password. Também com “Only when…”, “Little did I know…” e condicionais sem if: Had I known, I would have come.',
    tip: 'A inversão acontece na oração principal, não na subordinada: “Not only did she sing, but she also danced.”',
    vocab: [
      ['never before', 'nunca antes', 'Never before had we seen such a storm.', { pos: 'expr' }],
      ['no sooner', 'logo que; assim que', 'No sooner had he sat down than the bell rang.', { pos: 'expr' }],
      ['rarely', 'raramente', 'Rarely does she miss a meeting.', { pos: 'adv' }]
    ] });
  A.lesson('en', { level: 'B2', unitId: 'en-b2-u2', topic: 'Cleft Sentences', area: 'grammar',
    objective: 'Destacar informação usando cleft sentences e construções de ênfase.',
    explanation: 'Cleft sentences dividem a frase em duas para destacar uma parte: “It was Maria who called you” (ênfase em Maria), “It is the price that worries me”. Com “What…”: “What I need is a good night’s sleep”. Também “The reason why… is that…”, “All I want is…”, “It was only when… that…”.',
    tip: '“It is/was + foco + that/who + resto” é o padrão mais comum.',
    vocab: [
      ['It was ... who', 'Foi ... quem (ênfase)', 'It was Lucas who organized the event.', { pos: 'expr' }],
      ['What I need is', 'O que eu preciso é', 'What I need is more time to prepare.', { pos: 'expr' }],
      ['All I want is', 'Tudo o que eu quero é', 'All I want is a quiet weekend.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'B2', unitId: 'en-b2-u2', topic: 'Advanced linking words e complex clauses', area: 'writing',
    objective: 'Usar conectores avançados e orações complexas para argumentar com precisão.',
    explanation: 'Conectores avançados: nevertheless, nonetheless, notwithstanding, whereas, while, in spite of, on the contrary, consequently, hence, thus, furthermore, moreover, in contrast, rather than, provided that, as long as, even though, in order to, so as to. Orações complexas: participiais (“Having finished the report, she left”), reduzidas (“The data collected shows…”), concessivas (“However difficult it may seem…”).',
    tip: '“In spite of / despite” + substantivo ou -ing; “although / even though” + oração com sujeito e verbo.',
    vocab: [
      ['nevertheless', 'não obstante; ainda assim', 'The task was hard; nevertheless, they finished on time.', { pos: 'adv' }],
      ['whereas', 'enquanto que; ao passo que', 'Sales increased in Asia, whereas they fell in Europe.', { pos: 'conj' }],
      ['provided that', 'desde que; contanto que', 'You can go provided that you finish your work.', { pos: 'conj' }]
    ] });

  m = A.meta('en', 'B2', 'en-b2-u2', 'Modal verbs avançados', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['She ___ forgotten her keys; they’re on the table.', ['must have', 'can’t have', 'should have', 'might have'], 0, 'Certeza lógica: must have forgotten (a menos que fossem outras chaves; a dedução mais direta).'],
    ['You ___ told me earlier! I would have helped.', ['should have', 'must have', 'can’t have', 'needn’t have'], 0, 'Crítica/arrependimento: should have told.'],
    ['He ___ missed the bus; he left home at seven. It’s impossible.', ['can’t have', 'must have', 'should have', 'may have'], 0, 'Impossibilidade: can’t have missed.']
  ]);
  B.rewrite('en', m, [['Reescreva com “needn’t have”: “You bought milk, but it wasn’t necessary.”', ['You needn’t have bought milk'], '“Needn’t have + particípio” = fez algo que não era necessário.']]);
  B.error('en', m, [['She|must|have|forgot|her|phone|at|home — qual trecho está errado?', 3, 'forgotten', 'Depois de “must have” usamos o particípio passado: forgotten.']]);
  B.dialogue('en', m, [['— The lights are on, but nobody answers the door.\n— ___', ['They must have gone out in a hurry.', 'They must go out.', 'They should go out.', 'They can’t have gone out.'], 0, 'Dedução sobre o passado: must have gone out.']]);
  B.fill('en', m, [['Complete: I ___ have studied more for the test. I regret it. (deveria)', ['should'], 'Arrependimento: should have studied.']]);

  m = A.meta('en', 'B2', 'en-b2-u2', 'Inversion', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['Never ___ I seen such a beautiful view.', ['have', 'had', 'did', 'was'], 0, 'Inversão com Never no início: Never have I seen…'],
    ['Rarely ___ she miss a meeting.', ['does', 'is', 'did', 'has'], 0, 'Presente simples com inversão: Rarely does she miss…'],
    ['No sooner had he sat down ___ the bell rang.', ['than', 'when', 'that', 'then'], 0, 'A estrutura é “No sooner… than…”.']
  ]);
  B.error('en', m, [['Not|only|she|finished|early|but|she|also|helped|others — qual trecho está errado?', 2, 'did she finish', 'Com “Not only” no início há inversão: Not only did she finish…']]);
  B.rewrite('en', m, [['Reescreva com inversão: “If I had known, I would have come.” (omita “if”)', ['Had I known, I would have come'], 'Condicional sem if com inversão: Had I known…']]);
  B.tf('en', m, [['“Under no circumstances should you share your password” usa inversão correta.', true, 'Correto: o modal “should” vem antes do sujeito.']]);
  B.order('en', m, [['Monte a frase com inversão: “Nunca antes ela tinha visto tanta neve.”', 'Never|before|had|she|seen|so|much|snow', 'Never before had she seen so much snow.']]);

  m = A.meta('en', 'B2', 'en-b2-u2', 'Cleft Sentences', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['___ Maria who called you.', ['It was', 'There was', 'That was', 'She was'], 0, 'Cleft sentence no passado: It was Maria who…'],
    ['___ I need is a good night’s sleep.', ['What', 'That', 'It', 'Which'], 0, '“What I need is…” destaca a necessidade.'],
    ['It is the price ___ worries me.', ['that', 'who', 'what', 'where'], 0, 'Coisa como foco: that (ou which).']
  ]);
  B.rewrite('en', m, [['Reescreva com ênfase em “the price”: “The price worries me.”', ['It is the price that worries me', 'What worries me is the price'], 'Cleft sentence: It is the price that worries me.']]);
  B.order('en', m, [['Monte a frase: “Tudo o que eu quero é um fim de semana tranquilo.”', 'All|I|want|is|a|quiet|weekend', 'All I want is a quiet weekend.']]);
  B.translate('en', m, [['Traduza com ênfase: “Foi o Lucas quem organizou o evento.”', ['It was Lucas who organized the event', 'It was Lucas that organized the event'], 'Cleft sentence: It was Lucas who…']]);

  m = A.meta('en', 'B2', 'en-b2-u2', 'Advanced linking words e complex clauses', 'writing', { skill: 'writing' });
  B.mcq('en', m, [
    ['The task was hard; ___, they finished on time.', ['nevertheless', 'therefore', 'whereas', 'provided that'], 0, 'Contraste/concessão: nevertheless.'],
    ['Sales increased in Asia, ___ they fell in Europe.', ['whereas', 'because', 'so', 'therefore'], 0, 'Comparação contrastiva: whereas.'],
    ['You can go ___ you finish your work.', ['provided that', 'despite', 'in spite of', 'nevertheless'], 0, 'Condição: provided that.']
  ]);
  B.error('en', m, [['Despite|of|the|heavy|rain|the|match|continued — qual trecho está errado?', 1, '(remover “of”)', '“Despite” não leva “of”: despite the heavy rain (ou in spite of the heavy rain).']]);
  B.match('en', m, [['Associe o conector avançado ao sentido:', 'nevertheless=contraste/concessão;therefore=consequência;whereas=comparação contrastiva;provided that=condição', 'Neverthless → contraste; therefore → consequência; whereas → comparação; provided that → condição.']]);
  B.rewrite('en', m, [['Combine com “having + particípio”: “She finished the report. She left the office.”', ['Having finished the report, she left the office'], 'Oração participial: Having finished…']]);

  /* ================= UNIDADE 3 · LÉXICO AVANÇADO ================= */

  A.lesson('en', { level: 'B2', unitId: 'en-b2-u3', topic: 'Phrasal verbs avançados', area: 'phrasal-verbs',
    objective: 'Usar phrasal verbs avançados e formais em contextos profissionais e acadêmicos.',
    explanation: 'Exemplos: carry out (realizar), put off (adiar), bring up (mencionar/criar), come up with (criar/ter uma ideia), look into (investigar), point out (observar), work out (resolver/calcular), turn down (recusar), take over (assumir), back up (apoiar/fazer backup), deal with (lidar com), make up for (compensar), fall through (fracassar), rule out (descartar), see through (levar até o fim).',
    tip: 'Muitos têm equivalente mais formal de origem latina: carry out = conduct; put off = postpone; find out = discover.',
    vocab: [
      ['carry out', 'realizar; conduzir (pesquisa, plano)', 'The team carried out a detailed survey.', { pos: 'pv' }],
      ['come up with', 'surgir com; criar (ideia/solução)', 'She came up with an elegant solution.', { pos: 'pv' }],
      ['rule out', 'descartar; excluir', 'The police haven’t ruled out arson yet.', { pos: 'pv' }]
    ] });
  A.lesson('en', { level: 'B2', unitId: 'en-b2-u3', topic: 'Collocations avançadas', area: 'collocations',
    objective: 'Ampliar colocações avançadas de substantivo + verbo, adjetivo + substantivo e advérbio + adjetivo.',
    explanation: 'Colocações avançadas frequentes: bear in mind (ter em mente), draw a conclusion (tirar uma conclusão), raise concerns (levantar preocupações), meet a deadline (cumprir um prazo), take measures (tomar medidas), play a crucial role (desempenhar papel crucial), make a substantial contribution, pose a threat (representar ameaça), gain insight into, express grave concern, deeply rooted, highly regarded.',
    tip: 'Aprenda colocações em blocos e compare com o português: “cumprir prazo” = meet a deadline (não “fulfill”).',
    vocab: [
      ['meet a deadline', 'cumprir um prazo', 'We worked all night to meet the deadline.', { pos: 'expr' }],
      ['raise concerns', 'levantar preocupações', 'The new policy raised concerns among employees.', { pos: 'expr' }],
      ['play a crucial role', 'desempenhar um papel crucial', 'Teachers play a crucial role in education.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'B2', unitId: 'en-b2-u3', topic: 'Academic vocabulary', area: 'academic-english',
    objective: 'Reconhecer e usar vocabulário acadêmico frequente em textos e produções.',
    explanation: 'Vocabulário acadêmico essencial: hypothesis (hipótese), evidence (evidência), approach (abordagem), framework (estrutura/quadro), significant (significativo), consequently (consequentemente), furthermore (além disso), imply (implicar/sugerir), demonstrate (demonstrar), assess (avaliar), comprehensive (abrangente), hence (portanto), methodology, findings (resultados), contribute (contribuir), relevant (relevante).',
    tip: 'Em textos acadêmicos prefira verbos precisos (demonstrate, indicate, suggest) e evite linguagem informal (a lot of, stuff, things).',
    vocab: [
      ['evidence', 'evidência; comprovação', 'There is strong evidence that exercise improves mood.', { pos: 'n' }],
      ['approach', 'abordagem', 'The study uses a mixed-methods approach.', { pos: 'n' }],
      ['findings', 'resultados; descobertas', 'The findings suggest that the policy worked.', { pos: 'n' }]
    ] });

  m = A.meta('en', 'B2', 'en-b2-u3', 'Phrasal verbs avançados', 'phrasal-verbs', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['The team ___ a detailed survey with 500 participants.', ['carried out', 'put off', 'took over', 'turned down'], 0, '“Carry out” = realizar/conduzir.'],
    ['She ___ an elegant solution to the problem.', ['came up with', 'put off', 'worked out', 'brought up'], 0, '“Come up with” = criar/surgir com.'],
    ['The police haven’t ___ out arson yet.', ['ruled', 'put', 'made', 'gone'], 0, '“Rule out” = descartar.']
  ]);
  B.match('en', m, [['Associe o phrasal verb avançado ao equivalente formal:', 'carry out=conduct;put off=postpone;look into=investigate;turn down=reject', 'Carry out = conduct; put off = postpone; look into = investigate; turn down = reject.']]);
  B.rewrite('en', m, [['Substitua por um phrasal verb: “The meeting was postponed because of the storm.” (use “put off”)', ['The meeting was put off because of the storm'], 'Put off = adiar.']]);
  B.fill('en', m, [['Complete: I need to ___ into the matter before making a decision. (investigar)', ['look'], '“Look into” = investigar.']]);
  B.order('en', m, [['Monte a frase: “Ela decidiu não aceitar a oferta de emprego.”', 'She|decided|to|turn|down|the|job|offer', 'Turn down = recusar.']]);
  B.correction('en', m, [['Corrija o phrasal verb: “We need to carry on a survey with the customers.”', ['We need to carry out a survey with the customers'], 'Para “realizar uma pesquisa” usamos “carry out”, não “carry on” (= continuar).']]);

  m = A.meta('en', 'B2', 'en-b2-u3', 'Collocations avançadas', 'collocations', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['We worked all night to ___ the deadline.', ['meet', 'make', 'take', 'do'], 0, 'Colocação: meet a deadline.'],
    ['The new policy ___ concerns among employees.', ['raised', 'made', 'did', 'got'], 0, 'Colocação: raise concerns.'],
    ['Teachers ___ a crucial role in education.', ['play', 'make', 'do', 'give'], 0, 'Colocação: play a crucial role.']
  ]);
  B.error('en', m, [['The|new|rules|made|serious|concerns|among|parents — qual trecho está errado?', 3, 'raised', 'A colocação é “raise concerns”.']]);
  B.fill('en', m, [['Complete: Please ___ in mind that the deadline is Friday. (ter em mente)', ['bear', 'keep'], '“Bear/keep in mind” = ter em mente.']]);
  B.match('en', m, [['Associe as colocações:', 'meet a deadline=cumprir um prazo;raise concerns=levantar preocupações;play a role=desempenhar um papel;draw a conclusion=tirar uma conclusão', 'Meet a deadline = cumprir prazo; raise concerns = levantar preocupações; play a role = desempenhar papel; draw a conclusion = tirar uma conclusão.']]);

  m = A.meta('en', 'B2', 'en-b2-u3', 'Academic vocabulary', 'academic-english', { skill: 'vocabulary' });
  B.reading('en', m, 'A recent study investigated whether short breaks improve concentration during online classes. The researchers divided 120 students into two groups. The first group studied for fifty minutes without stopping, while the second group took a five-minute break every twenty-five minutes. The findings showed that students who took breaks performed significantly better in a final test and reported lower levels of stress. The authors suggest that educational platforms should include short guided pauses in their lessons. They also point out that further evidence is needed to assess the long-term effects of this approach.', [
    ['What was the main finding of the study?', ['Students who took breaks performed better and felt less stressed.', 'Students who studied longer got better results.', 'Online classes are always worse than face-to-face classes.', 'Breaks have no effect on concentration.'], 0, 'O texto afirma que os alunos que fizeram pausas tiveram desempenho melhor e menos estresse.'],
    ['The word “assess” in the last sentence is closest in meaning to:', ['evaluate', 'ignore', 'avoid', 'increase'], 0, '“Assess” = avaliar.'],
    ['What do the authors recommend for educational platforms?', ['Short guided pauses during lessons', 'Longer classes without breaks', 'Fewer tests', 'More homework'], 0, 'O texto diz: “educational platforms should include short guided pauses in their lessons.”']
  ]);
  B.mcq('en', m, [
    ['The study uses a mixed-methods ___.', ['approach', 'deadline', 'excuse', 'threat'], 0, '“Approach” = abordagem.'],
    ['There is strong ___ that exercise improves mood.', ['evidence', 'concern', 'delay', 'framework'], 0, '“Evidence” = evidência.']
  ]);
  B.fill('en', m, [['Complete: The ___ of the study suggest that the policy worked. (resultados)', ['findings'], '“Findings” = resultados/descobertas.']]);
  B.match('en', m, [['Associe o vocabulário acadêmico:', 'evidence=evidência;approach=abordagem;findings=resultados;hypothesis=hipótese', 'Evidence = evidência; approach = abordagem; findings = resultados; hypothesis = hipótese.']]);
  B.discursive('en', m, [['Leia a afirmação: “As pausas curtas durante o estudo são mais importantes do que estudar por muitas horas seguidas.” Escreva um parágrafo acadêmico de 90–120 palavras concordando ou discordando, usando evidências e conectores formais.', 'Short breaks do not replace effort, but they make study time more effective. Research on attention suggests that concentration decreases after long periods without rest, while brief pauses can restore focus and reduce stress. In addition, spaced study improves long-term retention of content. Therefore, students who study for many hours without stopping may achieve less than those who plan regular breaks. However, breaks must be short and purposeful; otherwise, they become distractions. In conclusion, the evidence supports a balanced approach: sustained effort combined with planned pauses produces better results than either extreme.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Use linguagem acadêmica e conectores formais (Furthermore, Therefore, However, In conclusion).']]);
  B.pron('en', m, [['Qual sílaba é tônica em “hypothesis”?', ['hy-PO-the-sis', 'HY-po-the-sis', 'hy-po-THE-sis', 'hy-po-the-SIS'], 0, 'A tônica cai na segunda sílaba: hy-PO-the-sis (/haɪˈpɒθəsɪs/).']]);

  /* ================= UNIDADE 4 · ARGUMENTAR E COMPREENDER ================= */

  A.lesson('en', { level: 'B2', unitId: 'en-b2-u4', topic: 'Debate e argumentação', area: 'speaking',
    objective: 'Sustentar pontos de vista, concordar parcialmente, discordar e responder a contra-argumentos.',
    explanation: 'Linguagem de debate: “I’d like to begin by pointing out…”, “I take your point, but…”, “With respect, I disagree…”, “Let me clarify…”, “That may be true, however…”, “To sum up…”. Estrutura: afirmação (claim) → justificativa (reason) → evidência (example) → resposta à objeção (rebuttal). Evite ataques pessoais e generalize com moderação (some, many, in most cases).',
    tip: 'Em debates, concorde em parte antes de discordar: “That’s a fair point, but…”.',
    vocab: [
      ['I take your point', 'entendo seu ponto; aceito seu argumento', 'I take your point, but the cost is still a problem.', { pos: 'expr' }],
      ['To sum up', 'resumindo; em suma', 'To sum up, the benefits outweigh the risks.', { pos: 'expr' }],
      ['on the whole', 'no geral; em geral', 'On the whole, the project was a success.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'B2', unitId: 'en-b2-u4', topic: 'Reading: textos complexos', area: 'critical-reading',
    objective: 'Interpretar textos complexos, distinguir fato de opinião, identificar tom e intenção.',
    explanation: 'Em textos complexos: identifique a tese, os argumentos e as evidências. Observe conectores (however, although, despite) para seguir o raciocínio. Avalie a fonte e o tom (objetivo, crítico, irônico, entusiasta). Distinga fato (verificável) de opinião (julgamento). Pergunte: o autor apresenta contra-argumentos? A evidência sustenta a conclusão?',
    tip: 'Palavras como “clearly”, “obviously” e “everyone knows” podem sinalizar generalização sem evidência.',
    vocab: [
      ['claim', 'afirmação; tese', 'The author’s main claim is that remote work reduces inequality.', { pos: 'n' }],
      ['bias', 'tendência; viés', 'The article shows a clear bias toward one company.', { pos: 'n' }],
      ['reliable', 'confiável', 'The data comes from a reliable source.', { pos: 'adj' }]
    ] });
  A.lesson('en', { level: 'B2', unitId: 'en-b2-u4', topic: 'Listening: sotaques e compreensão', area: 'listening',
    objective: 'Compreender fala natural em inglês americano e britânico, com ritmo e reduções.',
    explanation: 'Na fala natural há reduções e ligações: “want to” → wanna, “going to” → gonna, “did you” → didja, “I don’t know” → I dunno. O inglês britânico costuma ter o /r/ final fraco e vogais diferentes (can’t /kɑːnt/); o americano tem /r/ marcado (can’t /kænt/). Use as pistas do contexto, não só os sons isolados. Ouça o áudio duas vezes: primeiro para a ideia geral, depois para detalhes.',
    tip: 'Ative o sotaque em Ajustes: você pode ouvir a mesma frase em inglês americano e britânico.',
    vocab: [
      ['wanna', 'querer (redução de “want to”, informal falado)', 'Do you wanna come with us?', { pos: 'expr' }],
      ['gonna', 'ir (redução de “going to”, informal falado)', 'I’m gonna call you tonight.', { pos: 'expr' }],
      ['accent', 'sotaque', 'She speaks English with a British accent.', { pos: 'n' }]
    ] });

  m = A.meta('en', 'B2', 'en-b2-u4', 'Debate e argumentação', 'speaking', { skill: 'speaking' });
  B.dialogue('en', m, [
    ['— I believe social media does more harm than good.\n— ___', ['I take your point, but it also connects isolated people.', 'You are completely wrong.', 'Yes, I agree with myself.', 'It doesn’t matter.'], 0, 'Discordância parcial e educada: reconhecer e contrapor.'],
    ['— So you think exams should be abolished?\n— ___', ['Not exactly. I think they should be redesigned.', 'Yes, I am agree.', 'No, I don’t think so, because yes.', 'That’s not my problem.'], 0, 'Esclarecer a posição com “Not exactly” é natural em debate.']
  ]);
  B.discursive('en', m, [['Tema de debate: “Trabalho remoto deveria ser um direito para todos os funcionários de escritório.” Escreva 120–150 palavras defendendo uma posição, apresentando um contra-argumento e respondendo a ele.', 'Remote work should be an option for most office employees, although not necessarily an unconditional right. For many workers, it reduces commuting costs and allows better concentration. Moreover, companies can save money on office space. Opponents argue that remote work weakens teamwork and makes training harder for new employees. This concern is valid, but it can be addressed by scheduling regular in-person meetings and mentorship sessions. A flexible model, with two or three remote days and one or two office days, captures most of the benefits while limiting isolation. In conclusion, rather than treating remote work as an absolute right or a privilege, companies and employees should negotiate clear, fair rules.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Estrutura: tese, argumentos, contra-argumento respondido, conclusão.']]);
  B.speak('en', m, [['Faça um mini-discurso de 45 segundos: “Cell phones should be banned in classrooms.” Apresente sua posição, um argumento e responda a uma objeção.', 'I partly agree with banning cell phones in classrooms. They can distract students and reduce interaction. However, phones are also useful tools for research and pronunciation practice. The solution is not a total ban but clear rules: phones stay in bags during explanations and are used only in guided activities. That way, schools reduce distraction without losing the benefits of technology.', 'Use “I partly agree”, “However” e “The solution is…”.']]);
  B.pron('en', m, [['Em qual palavra o “h” inicial é mudo?', ['honest', 'happy', 'house', 'hotel'], 0, '“Honest” tem “h” mudo (/ˈɒnɪst/).']]);

  m = A.meta('en', 'B2', 'en-b2-u4', 'Reading: textos complexos', 'critical-reading', { skill: 'reading' });
  B.reading('en', m, 'The idea that smartphones have destroyed a whole generation’s ability to concentrate has become a commonplace. Yet the evidence is more nuanced. While several studies associate heavy social media use with lower reported well-being, others find little or no effect, and some suggest that the direction of cause and effect may run both ways: people who already feel lonely or anxious may spend more time online. Moreover, concerns about new technologies are not new — similar panic followed the arrival of television and even the novel. This does not mean that screen habits are harmless, but it does mean that sweeping claims should be treated with caution. A more productive question is not whether phones are bad, but under which conditions, for which users, and for how long they become harmful.', [
    ['What is the author’s main claim?', ['Sweeping claims that phones destroyed a generation’s concentration should be treated with caution.', 'Smartphones are completely harmless for everyone.', 'Television caused the same damage as smartphones.', 'All students should use phones in class.'], 0, 'O autor questiona generalizações e pede cautela.'],
    ['Which evidence weakens the idea that social media causes loneliness?', ['People who already feel lonely may spend more time online.', 'Several studies associate heavy use with lower well-being.', 'Television also caused panic when it appeared.', 'Screen habits are harmless.'], 0, 'A relação pode ser inversa: quem já se sente solitário passa mais tempo online.'],
    ['The tone of the text can best be described as:', ['cautious and analytical', 'angry and aggressive', 'enthusiastic and promotional', 'sarcastic and mocking'], 0, 'O texto pondera evidências e evita generalizações: tom cauteloso e analítico.'],
    ['What does “nuanced” mean in the text?', ['More complex than a simple black-and-white answer', 'Completely false', 'Extremely positive', 'Based on no evidence'], 0, '“Nuanced” = com nuances, mais complexo do que uma resposta simples.']
  ]);
  B.mcq('en', m, [['Distinguir fato de opinião: qual das frases é um fato verificável?', ['The study interviewed 200 teenagers in 2024.', 'Smartphones are the worst invention ever.', 'Everyone knows young people are lazy.', 'Technology is clearly destroying society.'], 0, 'A primeira descreve dados verificáveis; as outras são julgamentos/generalizações.']]);
  B.tf('en', m, [['O texto afirma que há consenso absoluto entre os estudos sobre redes sociais e bem-estar.', false, 'O texto diz que a evidência é “more nuanced” e que estudos discordam entre si.']]);
  B.match('en', m, [['Associe os termos de leitura crítica:', 'claim=afirmação;bias=viés;reliable=confiável;evidence=evidência', 'Claim = afirmação; bias = viés; reliable = confiável; evidence = evidência.']]);
  B.short('en', m, [['Qual pergunta o autor considera mais produtiva no fim do texto? (responda em português)', ['sob quais condições, para quais usuários e por quanto tempo', 'para que servem os celulares'], 'O autor propõe perguntar sob quais condições, para quais usuários e por quanto tempo os celulares se tornam prejudiciais.']]);

  m = A.meta('en', 'B2', 'en-b2-u4', 'Listening: sotaques e compreensão', 'listening', { skill: 'listening' });
  B.mcq('en', m, [
    ['Ouça e responda: o que a pessoa precisa fazer hoje?', ['Terminar um relatório.', 'Comprar passagens.', 'Ligar para o banco.', 'Estudar para uma prova.'], 0, 'O áudio diz: “I’ve gotta finish this report today.”', { audio: 'I’ve gotta finish this report today.', type: 'listen', hideTranscript: true }],
    ['Ouça e responda: qual é o problema do falante?', ['Ele não sabe onde deixou as chaves.', 'Ele perdeu o ônibus.', 'Ele está com dor de cabeça.', 'Ele não gosta de café.'], 0, 'O áudio diz: “I don’t know where I left my keys.”', { audio: 'I don’t know where I left my keys.', type: 'listen', hideTranscript: true }]
  ]);
  B.dictation('en', m, [
    ['I’m gonna call you as soon as I get home.', 'Ditado: “I’m gonna call you as soon as I get home.” (redução informal de “going to”).']
  ]);
  B.mcq('en', m, [['Qual redução corresponde a “going to” na fala informal?', ['gonna', 'wanna', 'gotta', 'dunno'], 0, '“Gonna” é a redução de “going to”; wanna = want to; gotta = got to; dunno = don’t know.']]);
  B.fill('en', m, [['Complete com a redução informal de “want to”: Do you ___ come with us?', ['wanna'], '“Want to” falado informalmente vira “wanna”.']]);
  B.write('en', m, [['Escreva um pequeno texto argumentativo (100–130 palavras) sobre a afirmação: “A tecnologia aproxima quem está longe e afasta quem está perto.” Apresente sua posição e um contra-argumento.', 'Technology connects people who live far apart, but it can also distract us from those sitting next to us. Video calls allow families separated by continents to stay in touch, which would have been impossible a few decades ago. However, it is common to see friends at the same table looking at their phones instead of talking. This does not mean technology is the enemy; it means we need rules and awareness. If people choose moments to disconnect, technology can support relationships instead of replacing them. In short, the effect depends less on the device and more on how we decide to use it.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Use conectores contrastivos e uma conclusão clara.']]);
  B.correction('en', m, [['Corrija a frase: “Despite of the rain, they decided to walk.”', ['Despite the rain, they decided to walk', 'In spite of the rain, they decided to walk'], '“Despite” não leva “of”; “in spite of” sim.']]);
  B.order('en', m, [['Monte a frase: “A evidência sugere que a política funcionou.”', 'The|evidence|suggests|that|the|policy|worked', 'The evidence suggests that the policy worked.']]);
})();
