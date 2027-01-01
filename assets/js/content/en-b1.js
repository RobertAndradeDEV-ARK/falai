/* AOBA — Inglês B1 (CEFR): tempos, condicionais, voz passiva, discurso indireto, léxico e textos. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  /* ================= UNIDADE 1 · EXPERIÊNCIAS E HIPÓTESES ================= */

  A.lesson('en', { level: 'B1', unitId: 'en-b1-u1', topic: 'Present Perfect', area: 'grammar',
    objective: 'Falar de experiências de vida, ações recentes e situações que continuam até o presente.',
    explanation: 'O Present Perfect é have/has + particípio passado (worked, gone, seen, been). Usamos para experiências sem tempo definido (I have visited Paris), ações recentes com efeito agora (She has just arrived), situações que começaram no passado e continuam (I have lived here for ten years) e com already, yet, just, ever, never, since, for. Com tempo específico concluído (yesterday, in 2020) usamos Past Simple.',
    tip: '“Been” = foi e voltou; “gone” = foi e ainda está lá. “I have been to London” ≠ “I have gone to London”.',
    vocab: [
      ['ever', 'já; alguma vez', 'Have you ever been to England?', { pos: 'adv' }],
      ['already', 'já (em afirmativas)', 'I have already finished my homework.', { pos: 'adv' }],
      ['yet', 'ainda; já (em negativas/perguntas)', 'She hasn’t called me yet.', { pos: 'adv' }]
    ] });
  A.lesson('en', { level: 'B1', unitId: 'en-b1-u1', topic: 'Present Perfect Continuous', area: 'grammar',
    objective: 'Destacar a duração e a continuidade de uma ação que vem até agora.',
    explanation: 'A estrutura é have/has been + verbo -ing: “I have been studying English for three years”. Usamos para enfatizar a duração ou o processo (não apenas o resultado) e para ações recentes que explicam o estado atual (“She is tired because she has been running”). Com verbos de estado (know, have, like) preferimos o Present Perfect simples.',
    tip: 'For + período (for two hours); since + ponto de partida (since 2021, since Monday).',
    vocab: [
      ['for', 'por; durante (período)', 'I have been waiting for twenty minutes.', { pos: 'prep' }],
      ['since', 'desde (ponto de partida)', 'She has lived here since 2019.', { pos: 'prep' }],
      ['lately', 'ultimamente', 'Have you been exercising lately?', { pos: 'adv' }]
    ] });
  A.lesson('en', { level: 'B1', unitId: 'en-b1-u1', topic: 'Past Perfect', area: 'grammar',
    objective: 'Mostrar que uma ação aconteceu antes de outra ação no passado.',
    explanation: 'O Past Perfect é had + particípio passado. Usamos para a ação mais antiga: “When I arrived at the station, the train had left” (o trem partiu antes de eu chegar). Aparece com when, after, before, by the time, already, never before. A ação posterior fica no Past Simple.',
    tip: 'Se as duas ações são sequenciais, use Past Simple nas duas: “I arrived and sat down”.',
    vocab: [
      ['had already left', 'já tinha partido', 'When we got to the cinema, the film had already started.', { pos: 'expr' }],
      ['by the time', 'quando; no momento em que', 'By the time she called, I had finished dinner.', { pos: 'conj' }],
      ['before', 'antes de', 'He had never seen snow before he moved to Canada.', { pos: 'prep' }]
    ] });
  A.lesson('en', { level: 'B1', unitId: 'en-b1-u1', topic: 'First Conditional', area: 'grammar',
    objective: 'Falar de situações reais e possíveis no futuro e suas consequências.',
    explanation: 'Estrutura: If + Present Simple, will + verbo base. “If it rains, we will stay home”. A oração com if nunca usa will. Podemos usar unless (= if not), as soon as, when, until. Também é possível usar imperativo ou modais na consequência: “If you feel sick, you should rest”.',
    tip: '“If” + presente, nunca “If it will rain”. A consequência é que leva will.',
    vocab: [
      ['if', 'se (condição real)', 'If you study, you will pass the exam.', { pos: 'conj' }],
      ['unless', 'a menos que; se não', 'We won’t go out unless the rain stops.', { pos: 'conj' }],
      ['as soon as', 'assim que', 'I’ll call you as soon as I arrive.', { pos: 'conj' }]
    ] });
  A.lesson('en', { level: 'B1', unitId: 'en-b1-u1', topic: 'Second Conditional', area: 'grammar',
    objective: 'Falar de situações hipotéticas ou improváveis no presente e no futuro.',
    explanation: 'Estrutura: If + Past Simple, would + verbo base. “If I had more money, I would travel around the world”. Com o verbo to be, usamos “were” para todas as pessoas na norma culta: “If I were you, I would apologize”. “Would” também aparece em pedidos educados: “Would you mind opening the window?”.',
    tip: '“If I were you…” é a forma consagrada para dar conselhos.',
    vocab: [
      ['would', 'faria; -ia (condicional)', 'I would buy a house if I had the money.', { pos: 'v' }],
      ['If I were you', 'se eu fosse você', 'If I were you, I would accept the offer.', { pos: 'expr' }],
      ['imagine', 'imagine; imaginar', 'Imagine you could live anywhere. Where would you live?', { pos: 'v' }]
    ] });

  let m = A.meta('en', 'B1', 'en-b1-u1', 'Present Perfect', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['I ___ never ___ sushi before.', ['have eaten', 'have ate', 'did eat', 'was eating'], 0, 'Experiência de vida com Present Perfect: have + never + particípio: have never eaten.'],
    ['She ___ in this city since 2018.', ['has lived', 'lives', 'lived', 'is living'], 0, '“Since 2018” com situação que continua: has lived.']
  ]);
  B.fill('en', m, [['Complete com a forma correta de “finish”: I have ___ my homework.', ['finished'], 'Present Perfect: have + particípio passado (finished).']]);
  B.error('en', m, [['She|has|went|to|Italy|three|times — qual trecho está errado?', 2, 'gone', 'Present Perfect pede particípio: has gone (ou has been).']]);
  B.rewrite('en', m, [['Reescreva com “yet”: “I haven’t finished the report.” (colocando “yet” no fim)', ['I haven’t finished the report yet', 'I have not finished the report yet'], '“Yet” vem no fim de negativas e perguntas.']]);
  B.order('en', m, [['Monte a pergunta: “Você já visitou o Brasil?”', 'Have|you|ever|visited|Brazil', 'Have you ever visited Brazil?']]);
  B.translate('en', m, [['Traduza: “Eu moro aqui há cinco anos.”', ['I have lived here for five years', 'I have been living here for five years'], 'Ação que continua: Present Perfect + for five years.']]);
  B.dialogue('en', m, [['— Have you ever tried Thai food?\n— ___', ['Yes, I have. It’s delicious.', 'Yes, I did last year.', 'No, I don’t.', 'I am trying now.'], 0, 'Resposta curta de Present Perfect: Yes, I have.']]);

  m = A.meta('en', 'B1', 'en-b1-u1', 'Present Perfect Continuous', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['I ___ English for three years.', ['have been studying', 'have studied', 'study', 'am studying'], 0, 'Ênfase na duração/processo: have been studying.'],
    ['He is out of breath because he ___ upstairs.', ['has been running', 'has run', 'runs', 'is running'], 0, 'Ação recente que explica o estado atual: has been running.']
  ]);
  B.fill('en', m, [['Complete: She has been working here ___ 2020.', ['since'], 'Ponto de partida no tempo: since 2020.']]);
  B.tf('en', m, [
    ['“For” é usado com períodos de tempo (for two hours).', true, 'Correto: for + duração.'],
    ['Com verbos de estado, como “know”, preferimos o Present Perfect Continuous.', false, 'Incorreto: com verbos de estado usamos o Present Perfect simples: “I have known her for years”.']
  ]);
  B.rewrite('en', m, [['Reescreva com Present Perfect Continuous: “It is raining and it started two hours ago.”', ['It has been raining for two hours', 'It’s been raining for two hours'], 'Ação que continua até agora: has been raining + for two hours.']]);

  m = A.meta('en', 'B1', 'en-b1-u1', 'Past Perfect', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['When I arrived at the station, the train ___.', ['had left', 'left', 'has left', 'was leaving'], 0, 'A ação mais antiga (o trem partir) fica no Past Perfect: had left.'],
    ['By the time we got to the cinema, the film ___.', ['had already started', 'already started', 'has already started', 'starts'], 0, 'Antes de um momento no passado: had already started.']
  ]);
  B.order('en', m, [['Monte a frase: “Ela já tinha terminado o almoço quando eu cheguei.”', 'She|had|already|finished|lunch|when|I|arrived', 'She had already finished lunch when I arrived.']]);
  B.error('en', m, [['When|I|arrived|at|the|party|everyone|has|left — qual trecho está errado?', 7, 'had', 'Referência a antes de um momento passado: had left (Past Perfect).']]);
  B.tf('en', m, [['No Past Perfect, usamos “had” para todas as pessoas.', true, 'Correto: had é igual para I, you, he, she, it, we, they.']]);

  m = A.meta('en', 'B1', 'en-b1-u1', 'First Conditional', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['If it ___ tomorrow, we will cancel the picnic.', ['rains', 'will rain', 'rained', 'is raining'], 0, 'Depois de “if” usamos Present Simple: if it rains.'],
    ['If you don’t hurry, you ___ the bus.', ['will miss', 'miss', 'would miss', 'missed'], 0, 'A consequência leva will: will miss.']
  ]);
  B.error('en', m, [['If|she|will|study|hard|she|will|pass — qual trecho está errado?', 2, 'studies', 'Na oração com if não usamos will: if she studies hard.']]);
  B.rewrite('en', m, [['Reescreva com “unless”: “If you don’t study, you won’t pass.”', ['Unless you study, you won’t pass', 'You won’t pass unless you study'], 'Unless = if not: Unless you study…']]);
  B.dialogue('en', m, [['— What will you do if the weather is nice this weekend?\n— ___', ['We will go to the beach.', 'We would go to the beach.', 'If it is nice, we go.', 'Yes, we will.'], 0, 'Pergunta com First Conditional pede resposta com will.']]);

  m = A.meta('en', 'B1', 'en-b1-u1', 'Second Conditional', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['If I ___ you, I would apologize to her.', ['were', 'was', 'am', 'would be'], 0, 'Norma culta: If I were you.'],
    ['What would you do if you ___ a million dollars?', ['won', 'win', 'will win', 'would win'], 0, 'Hipótese no presente/futuro: If + Past Simple (won).']
  ]);
  B.fill('en', m, [['Complete: If we lived near the sea, we ___ swim every day. (would)', ['would'], 'Consequência hipotética: would + verbo base.']]);
  B.dialogue('en', m, [['— Would you travel alone if you had the chance?\n— ___', ['Yes, I would love to.', 'Yes, I will.', 'No, I don’t.', 'Yes, I did.'], 0, 'A pergunta usa would; a resposta curta também: Yes, I would.']]);
  B.translate('en', m, [['Traduza: “Se eu tivesse tempo, eu aprenderia a tocar violão.”', ['If I had time, I would learn to play the guitar', 'If I had time I would learn to play guitar'], 'Second Conditional: If + Past Simple, would + verbo base.']]);
  B.pron('en', m, [['Em “If I were you”, qual é o som da terminação “-ere” em “were”?', ['/ɜː/ (como em “her”)', '/ɪə/ (como em “here”)', '/eə/ (como em “hair”)', '/ɔː/ (como em “four”)'], 0, '“Were” tem o som /wɜː(r)/, com vogal semelhante à de “her”.']]);

  /* ================= UNIDADE 2 · VOZ E DISCURSO ================= */

  A.lesson('en', { level: 'B1', unitId: 'en-b1-u2', topic: 'Passive Voice', area: 'grammar',
    objective: 'Focar a ação ou o receptor em vez de quem a pratica.',
    explanation: 'A voz passiva é be (conjugado no tempo certo) + particípio passado. Present: “English is spoken here”. Past: “The bridge was built in 1990”. Present Perfect: “The report has been finished”. Com agente: by + agente (“The book was written by Machado de Assis”). Usamos quando o agente é desconhecido, óbvio ou menos importante que a ação.',
    tip: 'Só verbos transitivos (com objeto) vão para a passiva. O objeto da ativa vira sujeito da passiva.',
    vocab: [
      ['is made of', 'é feito de (material)', 'This table is made of wood.', { pos: 'expr' }],
      ['was built', 'foi construído', 'The bridge was built in 1990.', { pos: 'expr' }],
      ['by', 'por (agente da passiva)', 'The novel was written by Machado de Assis.', { pos: 'prep' }]
    ] });
  A.lesson('en', { level: 'B1', unitId: 'en-b1-u2', topic: 'Reported Speech', area: 'grammar',
    objective: 'Contar o que alguém disse, perguntou ou pediu.',
    explanation: 'No discurso indireto, o tempo verbal recua um passo: Present → Past, Past → Past Perfect, will → would, can → could. “I am tired” → He said (that) he was tired. Pronomes e expressões de tempo também mudam: today → that day, tomorrow → the next day, here → there. Perguntas viram afirmativas com if/whether (yes/no) ou wh-word: “She asked me where I lived”.',
    tip: '“Said” não leva pessoa (“said me” está errado); use “told me” ou “said to me”.',
    vocab: [
      ['said', 'disse (say → said)', 'He said he was busy.', { pos: 'v' }],
      ['told', 'contou; disse a alguém', 'She told me she would call later.', { pos: 'v' }],
      ['asked', 'perguntou; pediu', 'They asked if I had finished the work.', { pos: 'v' }]
    ] });
  A.lesson('en', { level: 'B1', unitId: 'en-b1-u2', topic: 'Relative Clauses', area: 'grammar',
    objective: 'Unir informações com orações relativas usando who, which, that, whose e where.',
    explanation: 'Orações relativas definem ou acrescentam informação sobre um substantivo. who (pessoas), which (coisas/animais), that (pessoas ou coisas em orações definidoras), whose (posse), where (lugares). “The woman who lives next door is a doctor”. Se o pronome relativo é objeto, pode ser omitido: “The book (that) I bought is great”. Em orações explicativas (com vírgulas) usamos who/which, não that.',
    tip: '“Whose” indica posse e nunca é omitido: “the boy whose bike was stolen”.',
    vocab: [
      ['who', 'que; quem (pessoas)', 'The teacher who helped me is retired.', { pos: 'pron' }],
      ['which', 'que; o qual (coisas)', 'This is the app which I use every day.', { pos: 'pron' }],
      ['whose', 'cujo; cuja (posse)', 'That is the writer whose book won the prize.', { pos: 'det' }]
    ] });

  m = A.meta('en', 'B1', 'en-b1-u2', 'Passive Voice', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['English ___ all over the world.', ['is spoken', 'speaks', 'is speaking', 'was speak'], 0, 'Presente passivo: is + particípio (spoken).'],
    ['The bridge ___ in 1990.', ['was built', 'built', 'is built', 'has built'], 0, 'Passado passivo: was + particípio (built).']
  ]);
  B.rewrite('en', m, [['Transforme para a voz passiva: “They built this school in 2005.”', ['This school was built in 2005', 'This school was built in 2005 by them'], 'Objeto vira sujeito + was built.']]);
  B.error('en', m, [['The|report|were|written|by|the|intern — qual trecho está errado?', 2, 'was', 'Sujeito singular “The report” pede “was written”.']]);
  B.tf('en', m, [
    ['Em “The cake was made by my mother”, “by my mother” é o agente da passiva.', true, 'Correto: by introduz quem pratica a ação.'],
    ['Na voz passiva, o verbo principal fica sempre no infinitivo.', false, 'Incorreto: o verbo principal fica no particípio passado (written, made, built).']
  ]);
  B.order('en', m, [['Monte a frase na voz passiva: “As cartas foram enviadas ontem.”', 'The|letters|were|sent|yesterday', 'The letters were sent yesterday.']]);
  B.translate('en', m, [['Traduza para a voz passiva: “O jantar foi preparado pelo meu pai.”', ['Dinner was prepared by my father', 'The dinner was prepared by my father'], 'Past Passive: was prepared + by my father.']]);

  m = A.meta('en', 'B1', 'en-b1-u2', 'Reported Speech', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['“I am tired,” she said. → She said she ___ tired.', ['was', 'is', 'were', 'be'], 0, 'Present → Past no discurso indireto: was tired.'],
    ['“Will you come?” he asked. → He asked if I ___ come.', ['would', 'will', 'did', 'was'], 0, 'Will → would.'],
    ['She ___ me she would call later.', ['told', 'said', 'spoke', 'asked'], 0, 'Com pessoa usa-se “told me”; “said me” não existe.']
  ]);
  B.rewrite('en', m, [['Passe para o discurso indireto: “I can’t go to the party,” she said.', ['She said she couldn’t go to the party', 'She said she could not go to the party'], 'Can → could; I → she.']]);
  B.fill('en', m, [['Complete a pergunta indireta: He asked me where I ___. (live)', ['lived'], 'Present → Past: where I lived.']]);
  B.translate('en', m, [['Traduza: “Ele disse que chegaria amanhã.”', ['He said he would arrive tomorrow', 'He said he would come tomorrow', 'He said that he would arrive tomorrow'], 'Would para o futuro do passado.']]);

  m = A.meta('en', 'B1', 'en-b1-u2', 'Relative Clauses', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['The woman ___ lives next door is a doctor.', ['who', 'which', 'whose', 'where'], 0, 'Pessoa como sujeito: who.'],
    ['This is the house ___ I grew up.', ['where', 'which', 'who', 'whose'], 0, 'Lugar: where I grew up.'],
    ['That’s the writer ___ book won the prize.', ['whose', 'who', 'which', 'where'], 0, 'Posse: whose book.']
  ]);
  B.error('en', m, [['The|book|which|I|bought|it|is|amazing — qual trecho está errado?', 5, '(omitir “it”)', 'O pronome relativo “which” já é o objeto; não se repete com “it”.']]);
  B.rewrite('en', m, [['Junte as frases com “who”: “I met a man. He speaks five languages.”', ['I met a man who speaks five languages'], 'Oração relativa com who para pessoas.']]);
  B.match('en', m, [['Associe o pronome relativo ao uso:', 'who=pessoas (sujeito/objeto);which=coisas;whose=posse;where=lugares', 'Who → pessoas; which → coisas; whose → posse; where → lugares.']]);
  B.order('en', m, [['Monte a frase: “Este é o filme que eu recomendo.”', 'This|is|the|film|which|I|recommend', 'This is the film which I recommend.']]);

  /* ================= UNIDADE 3 · LÉXICO QUE SOA NATURAL ================= */

  A.lesson('en', { level: 'B1', unitId: 'en-b1-u3', topic: 'Phrasal Verbs', area: 'phrasal-verbs',
    objective: 'Entender e usar phrasal verbs comuns do dia a dia.',
    explanation: 'Phrasal verbs são verbo + partícula (preposição/advérbio) com sentido próprio: get up (levantar), look for (procurar), give up (desistir), pick up (buscar/pegar), turn on/off (ligar/desligar), find out (descobrir), put on (vestir), take off (tirar/decolar), run out of (acabar), look after (cuidar), come back (voltar), go out (sair), wake up (acordar).',
    tip: 'Com objetos, alguns são separáveis: “turn the TV on” ou “turn on the TV”; com pronome, sempre no meio: “turn it on”.',
    vocab: [
      ['give up', 'desistir', 'Don’t give up so easily.', { pos: 'pv' }],
      ['find out', 'descobrir', 'I need to find out what happened.', { pos: 'pv' }],
      ['look after', 'cuidar de', 'Can you look after my dog this weekend?', { pos: 'pv' }]
    ] });
  A.lesson('en', { level: 'B1', unitId: 'en-b1-u3', topic: 'Collocations', area: 'collocations',
    objective: 'Combinar palavras de forma natural, como os falantes nativos.',
    explanation: 'Colocações são combinações que soam naturais: make a decision, take a break, do homework, have breakfast, pay attention, keep a promise, take a shower, make a mistake, do a favour, get married, save time, catch a bus. Não traduza do português palavra por palavra: “fazer uma decisão” vira “make a decision”, não “do a decision”.',
    tip: 'Aprenda a colocação inteira como um bloco: “take a break”, não apenas “break”.',
    vocab: [
      ['make a decision', 'tomar uma decisão', 'We need to make a decision by Friday.', { pos: 'expr' }],
      ['take a break', 'fazer uma pausa', 'Let’s take a break for ten minutes.', { pos: 'expr' }],
      ['pay attention', 'prestar atenção', 'Please pay attention to the instructions.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'B1', unitId: 'en-b1-u3', topic: 'Everyday English', area: 'everyday-english',
    objective: 'Usar expressões naturais para pedir, concordar, discordar e manter uma conversa.',
    explanation: 'Expressões do dia a dia: “How’s it going?” (Como vai?), “What do you mean?” (O que você quer dizer?), “I see your point, but…” (Entendo seu ponto, mas…), “By the way” (A propósito), “It’s up to you” (Você quem sabe), “Never mind” (Deixa pra lá), “No worries” (Sem problema), “I’m afraid so” (Receio que sim), “It depends” (Depende).',
    tip: 'Responder “How are you?” com “I’m good, thanks, and you?” soa natural e educado.',
    vocab: [
      ['By the way', 'a propósito', 'By the way, did you call your mother?', { pos: 'expr' }],
      ['It’s up to you', 'você quem sabe; depende de você', 'We can go or stay. It’s up to you.', { pos: 'expr' }],
      ['Never mind', 'deixa pra lá; não importa', 'You forgot the key? Never mind, I have mine.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'B1', unitId: 'en-b1-u3', topic: 'Idioms frequentes', area: 'idioms',
    objective: 'Interpretar e usar expressões idiomáticas frequentes em contexto.',
    explanation: 'Idioms têm sentido figurado: “break the ice” (quebrar o gelo), “once in a blue moon” (raramente), “piece of cake” (moleza), “hit the books” (estudar com afinco), “under the weather” (indisposto), “cost an arm and a leg” (custar os olhos da cara), “let the cat out of the bag” (dar com a língua nos dentes), “call it a day” (encerrar por hoje), “on the same page” (em sintonia).',
    tip: 'Idioms não se traduzem literalmente: “It’s raining cats and dogs” = está chovendo muito.',
    vocab: [
      ['piece of cake', 'moleza; muito fácil', 'The test was a piece of cake.', { pos: 'idiom' }],
      ['break the ice', 'quebrar o gelo', 'He told a joke to break the ice.', { pos: 'idiom' }],
      ['under the weather', 'indisposto; mal de saúde', 'I’m feeling a bit under the weather today.', { pos: 'idiom' }]
    ] });

  m = A.meta('en', 'B1', 'en-b1-u3', 'Phrasal Verbs', 'phrasal-verbs', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['Don’t ___ up! You’re almost there.', ['give', 'make', 'get', 'put'], 0, '“Give up” = desistir.'],
    ['I need to ___ out what happened to my package.', ['find', 'look', 'take', 'turn'], 0, '“Find out” = descobrir.'],
    ['Can you ___ after my dog while I travel?', ['look', 'get', 'make', 'run'], 0, '“Look after” = cuidar.']
  ]);
  B.match('en', m, [['Associe o phrasal verb ao significado:', 'get up=levantar;turn off=desligar;run out of=acabar;come back=voltar', 'Get up = levantar; turn off = desligar; run out of = acabar; come back = voltar.']]);
  B.fill('en', m, [['Complete: Please ___ on the lights. It’s dark in here. (ligar)', ['turn'], '“Turn on” = ligar.']]);
  B.rewrite('en', m, [['Reescreva colocando o pronome no lugar certo: “Turn off the TV.” (use “it”)', ['Turn it off'], 'Com pronome objeto, a partícula vem depois: turn it off.']]);
  B.dialogue('en', m, [['— I’m thinking about giving up French classes.\n— ___', ['Don’t give up! You’re making progress.', 'Give up it now.', 'Yes, I gave up.', 'Turn it off.'], 0, 'A resposta incentiva a não desistir.']]);

  m = A.meta('en', 'B1', 'en-b1-u3', 'Collocations', 'collocations', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['We need to ___ a decision by Friday.', ['make', 'do', 'take', 'get'], 0, 'Colocação: make a decision.'],
    ['Let’s ___ a break for ten minutes.', ['take', 'make', 'do', 'have'], 0, 'Colocação: take a break.'],
    ['Please ___ attention to the instructions.', ['pay', 'make', 'give', 'do'], 0, 'Colocação: pay attention.']
  ]);
  B.error('en', m, [['I|need|to|do|a|decision|about|my|career — qual trecho está errado?', 3, 'make', 'A colocação correta é “make a decision”.']]);
  B.fill('en', m, [['Complete: She ___ a mistake in the email. (cometer)', ['made'], '“Make a mistake” = cometer um erro.']]);
  B.order('en', m, [['Monte a frase: “Eu preciso fazer uma ligação para o meu chefe.”', 'I|need|to|make|a|phone|call|to|my|boss', '“Make a phone call” = fazer uma ligação.']]);
  B.translate('en', m, [['Traduza: “Tomar uma decisão não é fácil.”', ['Making a decision is not easy', 'To make a decision is not easy', 'Making a decision isn’t easy'], 'Make a decision = tomar uma decisão.']]);

  m = A.meta('en', 'B1', 'en-b1-u3', 'Everyday English', 'everyday-english', { skill: 'speaking' });
  B.dialogue('en', m, [
    ['— I think we should leave early to avoid traffic.\n— ___', ['I see your point, but the meeting ends at six.', 'Never mind.', 'It’s up to you to leave.', 'By the way, yes.'], 0, 'Discordar com educação: “I see your point, but…”.'],
    ['— Sorry, I forgot to bring your book.\n— ___', ['No worries, I can get it tomorrow.', 'By the way, thanks.', 'It’s up to you.', 'I’m afraid so.'], 0, '“No worries” tranquiliza quem pediu desculpas.']
  ]);
  B.mcq('en', m, [['“By the way” é usado para:', ['introduzir um assunto novo na conversa', 'despedir-se', 'pedir desculpas', 'concordar totalmente'], 0, '“By the way” = a propósito, muda de assunto.']]);
  B.match('en', m, [['Associe a expressão ao sentido:', 'How’s it going?=Como vai?;Never mind=Deixa pra lá;It’s up to you=Você quem sabe;No worries=Sem problema', 'Expressões cotidianas de conversa.']]);
  B.speak('en', m, [['Responda em voz alta: um amigo diz “I’m thinking about changing jobs”. Reaja, faça uma pergunta e dê sua opinião usando uma expressão do dia a dia.', 'That’s a big decision! What makes you want to change? By the way, I think you should talk to your manager first. It’s up to you, of course, but I’d take some time to think.', 'Use “By the way”, “It’s up to you” ou “I see your point” naturalmente.']]);

  m = A.meta('en', 'B1', 'en-b1-u3', 'Idioms frequentes', 'idioms', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['The exam was a ___. I finished in ten minutes.', ['piece of cake', 'break the ice', 'blue moon', 'cat in the bag'], 0, '“Piece of cake” = algo muito fácil.'],
    ['I only see my cousins once in a ___ moon.', ['blue', 'full', 'red', 'black'], 0, '“Once in a blue moon” = raramente.'],
    ['She let the cat out of the ___ and told everyone about the surprise party.', ['bag', 'box', 'hat', 'house'], 0, '“Let the cat out of the bag” = contar um segredo.']
  ]);
  B.tf('en', m, [
    ['“I’m feeling under the weather” significa que a pessoa está indisposta.', true, 'Correto: under the weather = mal de saúde.'],
    ['“It costs an arm and a leg” significa que algo é barato.', false, 'Incorreto: significa que é muito caro.']
  ]);
  B.fill('en', m, [['Complete: He told a joke to ___ the ice at the meeting.', ['break'], '“Break the ice” = quebrar o gelo.']]);
  B.dialogue('en', m, [['— Are you coming to the party tonight?\n— ___ I have to study for my exam.', ['I’m afraid not.', 'Once in a blue moon.', 'Piece of cake.', 'Break the ice.'], 0, 'Recusa educada seguida de justificativa: “I’m afraid not.”']]);

  /* ================= UNIDADE 4 · TEXTOS E ARGUMENTOS ================= */

  A.lesson('en', { level: 'B1', unitId: 'en-b1-u4', topic: 'Conectores avançados e argumentação', area: 'writing',
    objective: 'Ligar ideias e sustentar opiniões com conectores variados.',
    explanation: 'Conectores de adição: moreover, furthermore, in addition. Contraste: however, although, even though, despite + substantivo/-ing, whereas. Causa e consequência: because of, due to, therefore, as a result, consequently. Opinião: in my view, from my perspective, I strongly believe. Exemplo: for instance, such as. Conclusão: in conclusion, to sum up.',
    tip: '“Despite” e “although” têm o mesmo sentido, mas estruturas diferentes: although + oração; despite + substantivo/-ing.',
    vocab: [
      ['however', 'no entanto; porém', 'The hotel was expensive; however, it was worth it.', { pos: 'adv' }],
      ['therefore', 'portanto', 'The road was closed; therefore, we took a different route.', { pos: 'adv' }],
      ['although', 'embora; apesar de', 'Although it was raining, we went for a walk.', { pos: 'conj' }]
    ] });
  A.lesson('en', { level: 'B1', unitId: 'en-b1-u4', topic: 'Reading: estratégias de leitura', area: 'reading',
    objective: 'Aplicar estratégias de leitura: skimming, scanning, inferência e vocabulário pelo contexto.',
    explanation: 'Skimming: ler rápido para a ideia geral (título, primeiro e último parágrafo). Scanning: procurar informação específica (nomes, números, datas). Inferência: deduzir o que não está explícito. Vocabulário pelo contexto: observar palavras ao redor antes de traduzir. Em textos argumentativos, identifique tese, argumentos e exemplos.',
    tip: 'Não traduza palavra por palavra: leia a frase inteira e pergunte “qual é a ideia principal?”.',
    vocab: [
      ['main idea', 'ideia principal', 'The main idea is in the first paragraph.', { pos: 'n' }],
      ['according to', 'de acordo com', 'According to the author, remote work has benefits.', { pos: 'prep' }],
      ['in other words', 'em outras palavras', 'In other words, the plan is too expensive.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'B1', unitId: 'en-b1-u4', topic: 'Writing: e-mails e produção de textos', area: 'writing',
    objective: 'Escrever e-mails e textos curtos com estrutura, registro e coesão adequados.',
    explanation: 'E-mail formal: assunto claro; saudação (Dear Mr/Ms…); abertura (I am writing to…); corpo objetivo; fechamento (I look forward to hearing from you; Kind regards). E-mail informal: Hi + nome, contrações, tom amigável. Parágrafo: tópico frasal, desenvolvimento com exemplos, conclusão. Use conectores e evite frases muito longas.',
    tip: 'Releia sempre procurando: pontuação, concordância, tempos verbais e repetições desnecessárias.',
    vocab: [
      ['I am writing to', 'Escrevo para (abertura formal)', 'I am writing to ask about the position.', { pos: 'expr' }],
      ['I look forward to', 'Aguardo (com expectativa)', 'I look forward to hearing from you.', { pos: 'expr' }],
      ['Kind regards', 'Atenciosamente (formal)', 'Kind regards, Ana Souza.', { pos: 'expr' }]
    ] });

  m = A.meta('en', 'B1', 'en-b1-u4', 'Conectores avançados e argumentação', 'writing', { skill: 'writing' });
  B.mcq('en', m, [
    ['The hotel was expensive; ___, it was worth it.', ['however', 'therefore', 'because', 'although'], 0, 'Contraste entre orações: however.'],
    ['The road was closed; ___, we took a different route.', ['therefore', 'however', 'although', 'despite'], 0, 'Consequência: therefore.'],
    ['___ it was raining, we went for a walk.', ['Although', 'Despite', 'However', 'Therefore'], 0, 'Although + oração (it was raining).']
  ]);
  B.error('en', m, [['Despite|of|the|rain|we|went|out — qual trecho está errado?', 1, '(omitir “of”)', '“Despite” não leva “of”: despite the rain (ou in spite of the rain).']]);
  B.rewrite('en', m, [['Una as frases com “however”: “The film was long. It was very good.”', ['The film was long; however, it was very good', 'The film was long. However, it was very good'], '“However” marca contraste entre as duas ideias.']]);
  B.order('en', m, [['Monte a frase: “Além disso, o projeto economiza tempo.”', 'Moreover|the|project|saves|time', 'Moreover = além disso.']]);
  B.match('en', m, [['Associe o conector à função:', 'moreover=adição;however=contraste;therefore=consequência;for instance=exemplo', 'Moreover → adição; however → contraste; therefore → consequência; for instance → exemplo.']]);

  m = A.meta('en', 'B1', 'en-b1-u4', 'Reading: estratégias de leitura', 'reading', { skill: 'reading' });
  B.reading('en', m, 'Many people believe that working from home is always easier than working in an office. However, the reality is more complex. At home, employees save time and money on commuting, and they can organize their day more freely. On the other hand, some workers find it difficult to separate professional and personal life. Without a fixed routine, they often work longer hours and feel more stressed. According to recent studies, the best results come when companies offer flexibility and workers set clear boundaries between work and rest.', [
    ['What is the main idea of the text?', ['Remote work has both benefits and challenges.', 'Working from home is always easier.', 'Offices are always better than home.', 'Companies should stop offering flexibility.'], 0, 'O texto apresenta benefícios e desafios do trabalho remoto.'],
    ['According to the text, what happens without a fixed routine?', ['Workers often work longer hours and feel more stressed.', 'Workers save more money.', 'Workers commute more.', 'Workers stop working.'], 0, 'O texto diz: “Without a fixed routine, they often work longer hours and feel more stressed.”'],
    ['The word “However” in the second sentence introduces ___.', ['a contrast', 'an example', 'a cause', 'a conclusion'], 0, '“However” introduz contraste com a crença da primeira frase.']
  ]);
  B.mcq('en', m, [['A estratégia de ler o título, o primeiro e o último parágrafo para ter a ideia geral chama-se:', ['skimming', 'scanning', 'spelling', 'paraphrasing'], 0, 'Skimming = leitura rápida para a ideia geral.']]);
  B.dialogue('en', m, [['— What does “boundaries” mean in “set clear boundaries”?\n— ___', ['Limites claros entre trabalho e descanso.', 'Horários mais longos de trabalho.', 'Metas de vendas.', 'Fronteiras entre países.'], 0, 'No contexto, “boundaries” são limites entre trabalho e vida pessoal.']]);
  B.fill('en', m, [['Complete com o conectivo de contraste: The film was long; ___, it was very good.', ['however'], 'Contraste: however.']]);
  B.pron('en', m, [['Qual palavra tem o som inicial /ð/, como em “this”?', ['therefore', 'through', 'think', 'three'], 0, '“Therefore” começa com /ð/ sonoro; “through”, “think” e “three” começam com /θ/ surdo.']]);

  m = A.meta('en', 'B1', 'en-b1-u4', 'Writing: e-mails e produção de textos', 'writing', { skill: 'writing' });
  B.dialogue('en', m, [['— Which closing is the most appropriate for a formal email?', ['Kind regards,', 'See ya,', 'Love,', 'Bye bye!'], 0, '“Kind regards” é um fechamento formal adequado.']]);
  B.discursive('en', m, [['Algumas pessoas acreditam que estudar online substitui totalmente as aulas presenciais. Escreva um texto de 100–130 palavras com sua opinião, dois argumentos e uma conclusão.', 'Online learning offers flexibility and saves commuting time, especially for working students. However, it requires discipline and reliable internet, and many learners miss direct contact with teachers and classmates. In my view, a blended model works better: online materials for theory and face-to-face meetings for discussion and practice. This combination keeps the advantages of both formats and reduces their weaknesses. In conclusion, online study is a powerful tool, but it should complement, not always replace, classroom learning.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Estrutura: introdução com tese, dois argumentos com conectores, conclusão.']]);
  B.write('en', m, [['Escreva um e-mail formal para uma escola de inglês pedindo informações sobre um curso intensivo de férias (assunto, saudação, pedido claro e fechamento).', 'Dear Sir or Madam, I am writing to ask about your intensive holiday English courses. Could you please send me information about the schedule, prices and the level test? I look forward to hearing from you. Kind regards, Lucas Almeida.', 'Gramática;Vocabulário;Organização;Clareza;Adequação à proposta', 'Use saudação formal, abertura com “I am writing to…”, pedido claro e fechamento formal.']]);
  B.rewrite('en', m, [['Reescreva de forma mais formal: “Hey, send me the info about the course.”', ['I would like to request information about the course', 'Could you please send me information about the course', 'Please send me the information about the course'], 'Pedido educado e formal: “I would like to request…” / “Could you please send…”.']]);
  B.mcq('en', m, [['Qual é a melhor abertura para um e-mail formal?', ['I am writing to ask about the course.', 'Hey, what’s up?', 'Wanna know about the course.', 'Send me the course info.'], 0, '“I am writing to ask about…” é formal e objetivo.']]);
  B.order('en', m, [['Monte a frase de fechamento: “Aguardo ansiosamente seu retorno.”', 'I|look|forward|to|hearing|from|you', 'I look forward to hearing from you.']]);

  /* Questões extras de escuta, ditado e pronúncia do B1 */
  B.dictation('en', { level: 'B1', unitId: 'en-b1-u4', topic: 'Reading: estratégias de leitura', area: 'listening', difficulty: 2 }, [
    ['The main idea of the article is that remote work has both benefits and challenges.', 'Ditado: “The main idea of the article is that remote work has both benefits and challenges.”']
  ]);
  B.mcq('en', { level: 'B1', unitId: 'en-b1-u1', topic: 'Present Perfect', area: 'listening', skill: 'listening', difficulty: 2 }, [
    ['Ouça e responda: onde a pessoa já morou?', ['Em Londres.', 'Em Paris.', 'Na Austrália.', 'No Canadá.'], 0, 'O áudio diz: “I have lived in London for two years.”', { audio: 'I have lived in London for two years.', type: 'listen', hideTranscript: true }]
  ]);
  B.correction('en', { level: 'B1', unitId: 'en-b1-u1', topic: 'First Conditional', area: 'grammar', skill: 'grammar-correction', difficulty: 2 }, [
    ['Corrija a frase: “If it will rain, we will stay at home.”', ['If it rains, we will stay at home'], 'Na oração com if usamos Present Simple, não will.']
  ]);
  B.pron('en', { level: 'B1', unitId: 'en-b1-u1', topic: 'Present Perfect', area: 'pronunciation', skill: 'pronunciation', difficulty: 2 }, [
    ['Qual é o som da terminação “-ed” em “finished”?', ['/t/', '/d/', '/ɪd/', '/ed/'], 0, 'Depois de som surdo (/ʃ/), “-ed” soa /t/: /ˈfɪnɪʃt/.']
  ]);
})();
