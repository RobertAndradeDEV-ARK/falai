/* AOBA — Inglês: as 20 áreas de aprendizagem, cada uma com aula completa, vocabulário e prática própria.
   Conteúdo autoral original; as questões de vocabulário são geradas a partir das entradas autorais. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  function lesson(id, topic, level, objective, explanation, tip, examples, vocab) {
    A.lesson('en', {
      level: level, unitId: null, topic: topic, area: id, kind: 'area',
      objective: objective, explanation: explanation, tip: tip, examples: examples, vocab: vocab || [],
      formats: ['meaning', 'reverse']
    });
  }
  function M(id, topic, level, skill) {
    return A.meta('en', level, null, topic, id, { skill: skill || 'vocabulary' });
  }

  /* ============================ 1. GRAMMAR ============================ */
  const T = 'Grammar: precisão e erros comuns';
  lesson('grammar', T, 'B1',
    'Revisar estruturas gramaticais essenciais e reconhecer erros frequentes de aprendizes brasileiros.',
    'Os erros mais comuns de quem fala português vêm de transferências diretas: esquecer o sujeito (“Is raining” → “It is raining”), usar “have” com idade (“I have 20 years” → “I am 20 years old”), colocar advérbios no lugar errado (“I always am late” → “I am always late”), empregar o presente simples onde o inglês pede present perfect (“I live here since 2010” → “I have lived here since 2010”) e omitir o auxiliar em perguntas (“You like coffee?” → “Do you like coffee?”). Reveja também a concordância de terceira pessoa (he works), plurais irregulares (children, people) e a diferença entre “few/a few” e “little/a little”.',
    'Antes de entregar um texto, releia procurando especificamente: sujeito em todas as orações, terceira pessoa do singular, auxiliares em perguntas e negativas e o tempo verbal adequado aos marcadores (since, for, already, yesterday).',
    [['It has been raining since morning.', 'Está chovendo desde a manhã.'], ['She doesn’t usually arrive late.', 'Ela não costuma chegar atrasada.'], ['I have lived in Brazil all my life.', 'Morei no Brasil a vida toda.']],
    [['commute', 'deslocamento diário; viajar diariamente', 'I commute to work by bus.', { pos: 'v/n' }], ['accurate', 'preciso; exato', 'Her explanation was clear and accurate.', { pos: 'adj' }], ['avoid', 'evitar', 'Try to avoid common grammar mistakes.', { pos: 'v' }], ['although', 'embora; apesar de', 'Although it was late, we kept studying.', { pos: 'conj' }]]);

  let m = M('grammar', T, 'B1', 'grammar');
  B.mcq('en', m, [
    ['Which sentence is grammatically correct?', ['It is raining a lot today.', 'Is raining a lot today.', 'It raining a lot today.', 'Have raining a lot today.'], 0, 'O inglês exige sujeito: “It is raining”.'],
    ['Choose the correct sentence about age:', ['I am twenty years old.', 'I have twenty years old.', 'I have twenty years.', 'I am twenty years.'], 0, 'Idade em inglês usa “be”, não “have”: I am twenty years old.'],
    ['Where does the adverb usually go?', ['She is always on time.', 'She always is on time.', 'Always she is on time.', 'She is on time always.'], 0, 'Advérbios de frequência vêm depois de “be”: She is always on time.'],
    ['“I ___ here since 2019.”', ['have lived', 'live', 'lived', 'am living'], 0, '“Since” pede present perfect: have lived.'],
    ['Which question is correct?', ['Do you like coffee?', 'You like coffee?', 'Are you like coffee?', 'Does you like coffee?'], 0, 'Pergunta no presente simples com “you” usa “Do you…?”.'],
    ['“He ___ to work by train every day.”', ['goes', 'go', 'going', 'is go'], 0, 'Terceira pessoa do singular no presente: goes.'],
    ['Choose the correct quantifier: “There is ___ hope.”', ['little', 'few', 'many', 'a few'], 0, '“Hope” é incontável: little hope.'],
    ['Which sentence uses the plural correctly?', ['The children are playing outside.', 'The childrens are playing outside.', 'The childs are playing outside.', 'The children is playing outside.'], 0, 'Plural irregular: child → children; verbo no plural: are.']
  ]);
  B.fill('en', m, [
    ['Complete com o auxiliar: ___ she speak Spanish?', ['Does'], 'Terceira pessoa do singular no presente: Does she speak…?'],
    ['Complete: They have lived here ___ 2015.', ['since'], '“Since” marca o ponto de início.'],
    ['Complete com a forma correta de “be”: My brother ___ a doctor.', ['is'], 'He/she/it + is.']
  ]);
  B.error('en', m, [['I|have|twenty|years|old|. — qual segmento está errado?', 3, 'am', 'Idade usa “be”: I am twenty years old.']]);
  B.correction('en', m, [['Corrija a frase: “She don’t like coffee.”', ['She doesn’t like coffee', 'She does not like coffee'], 'Terceira pessoa do singular: doesn’t.']]);
  B.translate('en', m, [['Traduza para o inglês: “Eu moro aqui desde 2020.”', ['I have lived here since 2020', 'I have lived here since 2020.', 'I’ve lived here since 2020', 'I’ve lived here since 2020.'], 'Present perfect + since: I have lived here since 2020.']]);
  B.tf('en', m, [['Em inglês, “people” é plural e exige verbo no plural (People are…).', true, 'People é plural irregular: people are.'], ['A frase “I have 18 years” é a forma correta de dizer a idade.', false, 'O correto é “I am 18 years old”.']]);
  B.short('en', m, [['Explique em português por que “Is raining” está incorreto.', ['porque falta o sujeito “it”', 'falta sujeito'], 'O inglês exige sujeito: It is raining.']]);

  /* ============================ 2. VOCABULARY ============================ */
  (function () {
    const T = 'Vocabulary: formação de palavras e escolha lexical';
    lesson('vocabulary', T, 'B2',
      'Ampliar vocabulário com famílias de palavras, prefixos, sufixos e escolha lexical precisa.',
      'Uma forma eficiente de expandir vocabulário é aprender famílias de palavras: decide (v.), decision (n.), decisive (adj.), decisively (adv.). Prefixos comuns: un- (unfair), in-/im- (inaccurate, impossible), dis- (disagree), mis- (misunderstand), re- (reconsider), over- (overestimate), under- (underestimate). Sufixos: -ment (agreement), -tion (production), -ity (reliability), -ful (useful), -less (useless), -able (reliable), -ive (effective). Escolha lexical também importa: “make a decision”, “do research”, “take responsibility”, “pay attention”, “give an example”.',
      'Aprenda a palavra com a família e com uma colocação: “make a decision” rende mais que decorar “decision” isoladamente.',
      [['Her decision was difficult, but she decided quickly and decisively.', 'A decisão dela foi difícil, mas ela decidiu rapidamente e com firmeza.'], ['The instructions were unclear and somewhat misleading.', 'As instruções eram pouco claras e um tanto enganosas.'], ['We need to reconsider our approach.', 'Precisamos reconsiderar nossa abordagem.']],
      [['reliable', 'confiável', 'We need a reliable source of information.', { pos: 'adj' }], ['misleading', 'enganoso; que induz ao erro', 'The advertisement was misleading.', { pos: 'adj' }], ['reconsider', 'reconsiderar', 'Please reconsider your decision.', { pos: 'v' }], ['underestimate', 'subestimar', 'Don’t underestimate the difficulty of the task.', { pos: 'v' }]]);
    m = M('vocabulary', T, 'B2', 'vocabulary');
    B.mcq('en', m, [
      ['Which word is the noun form of “reliable”?', ['reliability', 'reliably', 'rely', 'unreliable'], 0, 'Reliable → reliability (substantivo).'],
      ['“To ___ a decision” is the natural collocation.', ['make', 'do', 'take', 'give'], 0, 'Colocação: make a decision.'],
      ['What does “misleading” mean?', ['giving a wrong impression; deceptive', 'very clear and direct', 'extremely reliable', 'carefully planned'], 0, 'Misleading = enganoso, que dá impressão errada.'],
      ['“Underestimate” means:', ['to think something is smaller or less important than it really is', 'to calculate something exactly', 'to increase the value of something', 'to study something again'], 0, 'Underestimate = subestimar.'],
      ['Choose the best word: “The evidence is not ___ enough to support the claim.”', ['reliable', 'reliability', 'reliably', 'rely'], 0, 'Precisamos de adjetivo após “not … enough”: reliable.'],
      ['Which prefix means “again”?', ['re-', 'un-', 'mis-', 'over-'], 0, 'Re- indica repetição: reconsider, rewrite.'],
      ['“To ___ research” is the correct collocation.', ['do', 'make', 'take', 'give'], 0, 'Colocação: do research.'],
      ['Which word means “to guess or think something is less than it is”?', ['underestimate', 'overestimate', 'misunderstand', 'reconsider'], 0, 'Under- = abaixo do valor real; underestimate = subestimar.']
    ]);
    B.fill('en', m, [
      ['Complete a família de palavras: decide → decision → ___ (adjetivo).', ['decisive'], 'Decisive = decisivo.'],
      ['Complete com o prefixo de negação: It is ___possible to finish today.', ['im'], 'Impossible (im- antes de p).'],
      ['Complete: We must ___ attention to details. (verbo)', ['pay'], 'Colocação: pay attention.']
    ]);
    B.match('en', m, [['Associe o prefixo/sufixo ao sentido:', 'un-=negação;re-=de novo;-less=sem;-able=que pode ser', 'Formação de palavras.']]);
    B.short('en', m, [['Dê o substantivo de “reliable”.', ['reliability'], 'Reliable → reliability.']]);
    B.tf('en', m, [['“Misleading” tem conotação negativa: algo que engana ou induz ao erro.', true, 'Misleading = enganoso.'], ['“Do a decision” é a colocação correta em inglês.', false, 'O correto é “make a decision”.']]);
  })();

  /* ============================ 3. READING ============================ */
  (function () {
    const T = 'Reading: ideia principal, detalhe e inferência';
    lesson('reading', T, 'B1',
      'Aplicar estratégias de leitura: skimming, scanning, ideia principal, detalhe e inferência.',
      'Leia primeiro o título e a primeira frase de cada parágrafo para captar o tema (skimming). Depois localize informações específicas — nomes, datas, números — sem reler tudo (scanning). Para a ideia principal, pergunte: “sobre o que o texto trata como um todo?”. Para inferência, procure pistas no texto e evite trazer conhecimento externo sem apoio. Palavras que sinalizam mudança de direção: however, although, nevertheless, on the other hand; causa e consequência: because, therefore, as a result. Vocabulário de leitura: purpose, main idea, detail, infer, according to the text.',
      'A resposta de “according to the text” precisa estar sustentada pelo texto, não pelo que você acha que é verdade no mundo.',
      [['The government announced new measures to reduce traffic in city centers.', 'O governo anunciou novas medidas para reduzir o trânsito nos centros urbanos.'], ['According to the article, the main cause is the number of private cars.', 'Segundo o artigo, a principal causa é o número de carros particulares.'], ['However, critics argue that public transport must improve first.', 'No entanto, críticos argumentam que o transporte público precisa melhorar primeiro.']],
      [['according to', 'de acordo com; segundo', 'According to the text, the plan is expensive.', { pos: 'prep' }], ['main idea', 'ideia principal', 'The main idea appears in the first paragraph.', { pos: 'n' }], ['infer', 'inferir; deduzir', 'You can infer his opinion from the last sentence.', { pos: 'v' }], ['purpose', 'propósito; objetivo', 'The purpose of the text is to inform readers.', { pos: 'n' }]]);
    m = M('reading', T, 'B1', 'reading');
    B.reading('en', m, 'Many cities are trying to reduce the number of cars in their centers. Some have introduced congestion charges, while others have built new bicycle lanes and expanded their subway systems. Supporters say these measures improve air quality and make streets safer. However, critics argue that restrictions only work if public transport is affordable and reliable. In cities where buses are crowded and expensive, drivers simply continue to use their cars. The debate therefore is not about whether cars should be limited, but about how to offer good alternatives first.', [
      ['What is the main idea of the text?', ['Cities are trying to reduce car use, but success depends on good public transport alternatives.', 'Cars should be banned from every city immediately.', 'Bicycle lanes are always more expensive than subways.', 'Air quality has improved in all cities.'], 0, 'O texto apresenta medidas e a ressalva central dos críticos.'],
      ['According to the text, what have some cities built?', ['New bicycle lanes and expanded subway systems.', 'New airports and highways.', 'More parking lots in city centers.', 'Shopping centers near subway stations.'], 0, '“Some have… built new bicycle lanes and expanded their subway systems.”'],
      ['Why do some drivers continue to use their cars?', ['Because public transport is crowded and expensive.', 'Because congestion charges are free.', 'Because bicycle lanes are illegal.', 'Because they do not know the city.'], 0, '“In cities where buses are crowded and expensive, drivers simply continue to use their cars.”'],
      ['The word “therefore” in the last sentence introduces:', ['a conclusion', 'a contrast', 'an example', 'a definition'], 0, 'Therefore introduz conclusão/consequência.'],
      ['What is the author’s purpose?', ['To discuss a debate about reducing car use in cities.', 'To advertise a new car model.', 'To tell a personal travel story.', 'To criticize cyclists.'], 0, 'O texto discute o debate sobre reduzir carros.']
    ]);
    B.mcq('en', m, [
      ['“According to the text” means:', ['as stated in the text', 'in my personal opinion', 'against the text', 'according to the author’s imagination'], 0, 'According to the text = segundo o texto.'],
      ['Which word signals contrast?', ['However', 'Therefore', 'Because', 'Also'], 0, 'However sinaliza contraste.'],
      ['Skimming is used to:', ['get a general idea quickly', 'find one specific number', 'translate every word', 'memorize spelling'], 0, 'Skimming = leitura rápida para ideia geral.']
    ]);
    B.short('en', m, [['Qual é a diferença entre skimming e scanning?', ['skimming busca a ideia geral; scanning busca informação específica', 'skimming: ideia geral; scanning: informação específica'], 'Skimming: visão geral; scanning: localizar detalhe específico.']]);
    B.tf('en', m, [['Na leitura, “however” costuma indicar contraste em relação à ideia anterior.', true, 'However = no entanto.'], ['Uma questão “according to the text” pode ser respondida apenas com opinião pessoal.', false, 'É preciso basear-se no texto.']]);
  })();

  /* ============================ 4. LISTENING ============================ */
  (function () {
    const T = 'Listening: informação específica e sotaques';
    lesson('listening', T, 'A2',
      'Compreender informações específicas em áudios curtos e reconhecer diferenças entre inglês americano e britânico.',
      'Na escuta, não tente entender cada palavra: identifique primeiro o tema e depois as informações pedidas (horário, preço, lugar, pessoa). Preste atenção a números e horas (15 = fifteen vs 50 = fifty), nomes soletrados e palavras-chave. O inglês americano e o britânico diferem em alguns sons e palavras: “schedule” (EUA /ˈskedʒuːl/, RU /ˈʃedjuːl/), “water” (o “t” pode soar como “d” no EUA), “lift” (RU) = “elevator” (EUA), “flat” (RU) = “apartment” (EUA), “underground” (RU) = “subway” (EUA).',
      'Ouça duas vezes: na primeira, foque no tema; na segunda, anote números, nomes e lugares.',
      [['The train leaves from platform six at half past nine.', 'O trem sai da plataforma seis às nove e meia.'], ['Could you repeat that? I didn’t catch the price.', 'Você poderia repetir? Não entendi o preço.'], ['In British English, “lift” means “elevator” in American English.', 'No inglês britânico, “lift” significa “elevator” no inglês americano.']],
      [['platform', 'plataforma (de trem/metrô)', 'The train leaves from platform six.', { pos: 'n' }], ['schedule', 'horário; agenda; programação', 'The schedule is on the website.', { pos: 'n/v' }], ['elevator', 'elevador (inglês americano)', 'Take the elevator to the third floor.', { pos: 'n' }], ['repeat', 'repetir', 'Could you repeat that, please?', { pos: 'v' }]]);
    m = M('listening', T, 'A2', 'listening');
    B.mcq('en', m, [
      ['Listen and choose the time of the appointment.', ['At half past three.', 'At three o’clock.', 'At half past two.', 'At four thirty.'], 0, 'O áudio diz “half past three” = 3h30.', { audio: 'Your appointment is at half past three.', type: 'listen', hideTranscript: true }],
      ['Listen: where does the train leave from?', ['Platform six.', 'Platform sixteen.', 'Gate six.', 'Platform sixty.'], 0, 'O áudio diz “platform six”.', { audio: 'The train leaves from platform six.', type: 'listen', hideTranscript: true }],
      ['Listen: how much does the ticket cost?', ['Twelve pounds.', 'Twenty pounds.', 'Twelve dollars.', 'Twenty-two pounds.'], 0, 'O áudio diz “twelve pounds”.', { audio: 'A return ticket costs twelve pounds.', type: 'listen', hideTranscript: true }],
      ['Listen: what does the speaker want?', ['To repeat a question.', 'To cancel a meeting.', 'To buy a lift.', 'To find a schedule.'], 0, 'O áudio diz “Could you repeat that?” = pede para repetir.', { audio: 'Sorry, could you repeat that, please?', type: 'listen', hideTranscript: true }],
      ['In British English, “lift” is the same as which American English word?', ['elevator', 'subway', 'apartment', 'schedule'], 0, 'Lift (RU) = elevator (EUA).'],
      ['In British English, “flat” is the same as which American English word?', ['apartment', 'elevator', 'subway', 'platform'], 0, 'Flat (RU) = apartment (EUA).']
    ]);
    B.dictation('en', m, [
      ['The meeting starts at nine fifteen in room twelve.', 'Ditado: The meeting starts at nine fifteen in room twelve (a reunião começa às 9h15 na sala 12).'],
      ['Please repeat the last name slowly.', 'Ditado: Please repeat the last name slowly (por favor, repita o sobrenome devagar).']
    ]);
    B.fill('en', m, [['Complete: Could you ___ that, please? (repetir)', ['repeat'], 'Repeat = repetir.'], ['Complete: The train leaves from ___ four. (plataforma)', ['platform'], 'Platform = plataforma.']]);
    B.short('en', m, [['Qual é a diferença entre “lift” (RU) e “elevator” (EUA)?', ['lift e elevator significam elevador', 'são a mesma coisa: elevador'], 'Ambos significam elevador; lift é britânico, elevator é americano.']]);
    B.tf('en', m, [['“Fifteen” e “fifty” têm sons diferentes: a primeira sílaba de “fifty” é mais longa e o “t” pode soar mais fraco.', true, 'Fifteen /fɪfˈtiːn/ vs fifty /ˈfɪfti/.'], ['No inglês britânico, “subway” é o termo mais comum para metrô.', false, 'No RU usa-se “underground” ou “the Tube”; “subway” é mais comum nos EUA (e no RU pode significar passagem subterrânea).']]);
  })();

  /* ============================ 5. SPEAKING ============================ */
  (function () {
    const T = 'Speaking: situações reais e fluência';
    lesson('speaking', T, 'A2',
      'Praticar fala contextualizada em situações cotidianas, com estratégias para ganhar fluência e pedir repetição.',
      'Fluência não é falar rápido: é conseguir transmitir a mensagem com pausas naturais e poucas interrupções. Estratégias úteis: ganhar tempo (“Well, let me think…”), pedir esclarecimento (“Could you say that again?”), reformular (“What I mean is…”), usar frases prontas para situações (“I’d like to…”, “Could I have…?”, “I’m looking for…”). Grave sua fala de 30–60 segundos, ouça e observe: pronúncia dos finais (-s, -ed), quantidade de “uh…” e clareza das frases. Repita a gravação tentando melhorar um aspecto por vez.',
      'Se a gravação não estiver disponível no seu navegador, faça a autoavaliação com os critérios da atividade e escreva a transcrição do que você diria.',
      [['Hi, I’d like a coffee and a cheese sandwich, please.', 'Olá, eu gostaria de um café e um sanduíche de queijo, por favor.'], ['Could you tell me how to get to the station?', 'Você poderia me dizer como chegar à estação?'], ['I’m looking for a pharmacy. Is there one near here?', 'Estou procurando uma farmácia. Há alguma por perto?']],
      [['fluency', 'fluência', 'Regular practice improves fluency.', { pos: 'n' }], ['clarify', 'esclarecer', 'Could you clarify that point?', { pos: 'v' }], ['request', 'pedido; solicitar', 'That’s a reasonable request.', { pos: 'n/v' }], ['pronunciation', 'pronúncia', 'Pay attention to the pronunciation of final consonants.', { pos: 'n' }]]);
    m = M('speaking', T, 'A2', 'speaking');
    B.speak('en', m, [
      ['Em 30 segundos, peça em inglês um café e um sanduíche numa cafeteria, de forma educada.', 'Hi, good morning. I’d like a coffee and a cheese sandwich, please. How much is that?', 'Use “I’d like…” e “please”; pronuncie claramente os finais das palavras.'],
      ['Em 30 segundos, pergunte a um estranho como chegar à estação de metrô mais próxima.', 'Excuse me, could you tell me how to get to the nearest subway station? Is it far from here?', 'Comece com “Excuse me”; use “Could you tell me…?” para soar educado.'],
      ['Em 45 segundos, fale sobre sua rotina de estudos de inglês: o que faz, quando e por quê.', 'I usually study English for twenty minutes every evening. I review vocabulary and listen to short audios. I want to speak more fluently because I need English for my work.', 'Use presente simples, advérbios de frequência (usually, every evening) e conectores simples.']
    ]);
    B.dialogue('en', m, [
      ['— Excuse me, could you tell me where the pharmacy is?\\n— ___', ['Sure, go straight and turn left at the bank.', 'I’m looking for a pharmacy.', 'Yes, I’m fine, thank you.', 'No, I don’t like pharmacies.'], 0, 'A pergunta pede direção; a resposta dá o caminho.'],
      ['— ___\\n— Certainly. A coffee and a sandwich, right?', ['Could I have a coffee and a sandwich, please?', 'Do you have coffee?', 'Where is the coffee?', 'I don’t want anything.'], 0, 'A resposta do atendente confirma o pedido; a fala inicial é um pedido educado.']
    ]);
    B.short('en', m, [['Explique em português o que é “fluência” ao falar inglês, segundo a aula.', ['transmitir a mensagem com clareza e pausas naturais, sem precisar falar rápido', 'falar com clareza e naturalidade, não necessariamente rápido'], 'Fluência é clareza e naturalidade, não velocidade.']]);
    B.pron('en', m, [['Qual frase soa mais educada para pedir uma informação na rua?', ['Excuse me, could you tell me how to get to the station?', 'Hey, station where?', 'Give me the station direction.', 'Station. Now.'], 0, '“Excuse me, could you tell me…?” é a fórmula educada.']]);
    B.tf('en', m, [['Pedir para repetir (“Could you repeat that?”) é uma estratégia positiva de comunicação.', true, 'Pedir esclarecimento mantém a conversa e evita mal-entendidos.']]);
  })();

  /* ============================ 6. WRITING ============================ */
  (function () {
    const T = 'Writing: e-mails, parágrafos e revisão';
    lesson('writing', T, 'B1',
      'Escrever e-mails e parágrafos claros em inglês, com estrutura, registro adequado e revisão.',
      'Um e-mail profissional segue uma estrutura simples: assunto específico (Subject: Question about the invoice), saudação (Dear Mr. Silva, / Hi Anna,), motivo do contato em uma frase, detalhes em um ou dois parágrafos curtos, pedido ou próximo passo claro e fechamento (Best regards, / Kind regards,). Cada parágrafo deve ter uma ideia principal, muitas vezes anunciada na primeira frase. Use conectores para ligar ideias (First, In addition, However, Therefore, Finally). Revise em três passagens: (1) conteúdo e clareza; (2) gramática e vocabulário; (3) pontuação, maiúsculas e ortografia.',
      'Evite traduzir expressões do português ao pé da letra (“I have 20 years”, “I pretend to…”). Prefira fórmulas naturais: “I am writing to…”, “I would like to…”, “I look forward to hearing from you.”',
      [['I am writing to ask about the delivery date of my order.', 'Escrevo para perguntar sobre a data de entrega do meu pedido.'], ['Please let me know if you need any further information.', 'Por favor, avise-me se precisar de mais alguma informação.'], ['I look forward to hearing from you soon.', 'Aguardo seu retorno em breve.']],
      [['regarding', 'a respeito de; sobre (formal)', 'I am writing regarding your last message.', { pos: 'prep' }], ['attach', 'anexar; anexo', 'Please find the report attached.', { pos: 'v' }], ['follow up', 'dar seguimento; acompanhar', 'I am following up on our conversation.', { pos: 'phr v' }], ['look forward to', 'aguardar com expectativa', 'I look forward to hearing from you.', { pos: 'phr' }]]);
    m = M('writing', T, 'B1', 'writing');
    B.write('en', m, [
      ['Escreva um e-mail profissional (60–90 palavras) para uma empresa perguntando sobre o atraso na entrega de um pedido. Inclua saudação, motivo, pedido claro e fechamento.', 'Dear Customer Service,\\nI am writing regarding order number 4582, which was expected to arrive on May 10th. Unfortunately, it has not arrived yet. Could you please confirm the new delivery date and let me know whether there is any problem with the shipment?\\nI look forward to hearing from you.\\nKind regards,\\nAna Souza', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Verifique estrutura do e-mail, registro formal, clareza do pedido e correção gramatical.'],
      ['Escreva um parágrafo (50–70 palavras) explicando por que você estuda inglês e como isso pode ajudar no seu futuro.', 'I study English because it is important for my career and personal development. In the future, I would like to work with international clients and travel to different countries. English also gives me access to books, courses and news from around the world. Therefore, I practice a little every day to improve my speaking and writing.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie ideia principal, conectores, variedade de vocabulário e correção.']
    ]);
    B.correction('en', m, [['Corrija o trecho: “I pretend to improve my English.”', ['I intend to improve my English', 'I want to improve my English', 'I plan to improve my English'], '“Pretend” = fingir. Para “pretender/intentar”, use intend / plan / want.']]);
    B.mcq('en', m, [
      ['Which is the most appropriate subject line for a professional email about a delayed order?', ['Order 4582 – delivery delay', 'Hey, where is my stuff?', 'Problem!!!', 'Hello'], 0, 'Assunto específico e neutro é o mais adequado.'],
      ['Which closing is appropriate in a formal email?', ['Kind regards,', 'See ya,', 'Later!', 'Bye-bye'], 0, '“Kind regards,” é fechamento formal.'],
      ['“I look forward to hearing from you” means:', ['Aguardo seu retorno.', 'Estou olhando para você.', 'Vou ligar mais tarde.', 'Já ouvi você.'], 0, 'Fórmula de fechamento: aguardo seu retorno.'],
      ['Em um e-mail profissional, “I am writing to…” serve para:', ['apresentar o motivo do contato', 'despedir-se', 'pedir desculpas por escrever', 'listar anexos'], 0, '“I am writing to…” introduz o propósito do e-mail.']
    ]);
    B.tf('en', m, [['Em um e-mail formal, é adequado usar contrações como “I’d” e gírias na primeira frase.', false, 'Prefira formas completas e vocabulário neutro em e-mails formais.'], ['“Attached” pode ser usado para indicar que um arquivo está anexado (Please find… attached).', true, '“Please find the report attached.”']]);
  })();

  /* ============================ 7. PRONUNCIATION ============================ */
  (function () {
    const T = 'Pronunciation: sons, tonicidade e ritmo';
    lesson('pronunciation', T, 'A1',
      'Reconhecer sons do inglês ausentes ou diferentes no português, a tonicidade das palavras e o ritmo da frase.',
      'Alguns sons exigem atenção especial: /θ/ e /ð/ (th) com a língua entre os dentes — think, this; /h/ aspirado em “house” (não confundir com “ouse”); /ɪ/ curto em “sit” vs /iː/ longo em “seat”; /æ/ em “cat”; o “r” final não é pronunciado no inglês britânico padrão (car, far). A tonicidade muda o significado ou a classe da palavra: PREsent (substantivo/adjetivo) vs preSENT (verbo); REcord (substantivo) vs reCORD (verbo). Em frases, as palavras de conteúdo (substantivos, verbos, adjetivos) costumam ser tônicas, e as funcionais (artigos, preposições, auxiliares) ficam mais fracas: “I can SEE the BUS.”',
      'Grave-se dizendo pares mínimos (ship/sheep, sit/seat, think/sink) e compare. Exagere o som difícil no início; depois reduza naturalmente.',
      [['I think this is the right thing to do.', 'Acho que esta é a coisa certa a fazer.'], ['She sits on the seat near the window.', 'Ela se senta no assento perto da janela.'], ['He wants to present the present to his parents.', 'Ele quer apresentar o presente aos pais.']],
      [['stress', 'tonicidade; ênfase; estresse', 'Word stress can change the meaning.', { pos: 'n' }], ['rhythm', 'ritmo', 'English has a stress-timed rhythm.', { pos: 'n' }], ['minimal pair', 'par mínimo', 'Ship and sheep form a minimal pair.', { pos: 'n' }], ['syllable', 'sílaba', '“Present” has two syllables.', { pos: 'n' }]]);
    m = M('pronunciation', T, 'A1', 'pronunciation');
    B.pron('en', m, [
      ['Which pair differs by the vowel sound /ɪ/ vs /iː/?', ['sit / seat', 'think / sink', 'ship / shop', 'cat / cut'], 0, 'Sit tem /ɪ/ curto; seat tem /iː/ longo.'],
      ['In “I think this is good”, which sound appears in both “think” and “this”?', ['the “th” sound (/θ/ or /ð/)', 'the /k/ sound', 'the /z/ sound', 'the /ʃ/ sound'], 0, '“Think” e “this” têm o som de “th”, com a língua entre os dentes.'],
      ['Which syllable is stressed in the noun “PREsent”?', ['the first syllable', 'the second syllable', 'both equally', 'neither'], 0, 'Como substantivo/adjetivo, “present” tem tonicidade na primeira sílaba.'],
      ['Which syllable is stressed in the verb “preSENT”?', ['the second syllable', 'the first syllable', 'both equally', 'the last consonant'], 0, 'Como verbo, “present” tem tonicidade na segunda sílaba.'],
      ['In standard British English, the “r” at the end of “car” is:', ['not pronounced (or very weak)', 'strongly pronounced like in Portuguese', 'pronounced as /h/', 'pronounced as /θ/'], 0, 'No inglês britânico padrão, o “r” final não é pronunciado.'],
      ['In the sentence “I can SEE the BUS”, which words are typically stressed?', ['SEE and BUS', 'I and can', 'the and the', 'can and the'], 0, 'Palavras de conteúdo (SEE, BUS) recebem mais ênfase.']
    ]);
    B.short('en', m, [['Qual é a diferença de som entre “ship” e “sheep”?', ['ship tem /ɪ/ curto; sheep tem /iː/ longo', 'ship = /ɪ/; sheep = /iː/'], 'Ship /ʃɪp/ (curto) vs sheep /ʃiːp/ (longo).']]);
    B.tf('en', m, [['Em “record”, a tonicidade muda entre o substantivo (REcord) e o verbo (reCORD).', true, 'Substantivo REcord; verbo reCORD.'], ['O som de “th” em “think” é igual ao “t” de “tree”.', false, '“Think” usa /θ/, sonso com a língua entre os dentes; “tree” usa /t/.']]);
    B.speak('en', m, [['Leia em voz alta, com calma: “I think this ship is on the seat.” Depois grave e verifique se distinguiu “ship” e “sheep” e o som de “th”.', 'I think this ship is on the seat.', 'Foque em /θ/ em “think”, /ð/ em “this”, /ɪ/ em “ship” e /iː/ em “seat”.']]);
  })();

  /* ============================ 8. PHRASAL VERBS ============================ */
  (function () {
    const T = 'Phrasal Verbs: do cotidiano ao avançado';
    lesson('phrasal-verbs', T, 'B1',
      'Compreender e usar phrasal verbs frequentes, observando se são separáveis e qual preposição/partícula muda o sentido.',
      'Phrasal verbs combinam verbo + partícula e têm sentido próprio: give up (desistir), find out (descobrir), look after (cuidar), look for (procurar), look forward to (aguardar com expectativa), put off (adiar), turn down (recusar/baixar volume), run out of (ficar sem), get along with (dar-se bem com), come up with (surgir com/ideia), carry out (realizar), bring up (trazer à tona/criar). Alguns são separáveis com objeto pronominal: “turn it down” (não “turn down it”); outros são inseparáveis: “look after her”. Partículas como up, out, off e on frequentemente indicam completude, saída, afastamento ou continuação.',
      'Aprenda o phrasal verb em uma frase inteira e com o objeto típico. Quando o objeto for pronome (it, them, him, her), ele fica entre verbo e partícula nos separáveis.',
      [['I need to find out when the meeting starts.', 'Preciso descobrir quando a reunião começa.'], ['Don’t put off your studies until tomorrow.', 'Não adie seus estudos para amanhã.'], ['She came up with a clever solution.', 'Ela surgiu com uma solução inteligente.']],
      [['give up', 'desistir', 'He decided to give up smoking.', { pos: 'phr v' }], ['put off', 'adiar', 'They put off the meeting until Friday.', { pos: 'phr v' }], ['find out', 'descobrir; ficar sabendo', 'Let’s find out what happened.', { pos: 'phr v' }], ['look after', 'cuidar de', 'Could you look after my dog this weekend?', { pos: 'phr v' }]]);
    m = M('phrasal-verbs', T, 'B1', 'vocabulary');
    B.mcq('en', m, [
      ['“To give up” means:', ['to stop doing something / quit', 'to hand something to someone', 'to increase something', 'to look for something'], 0, 'Give up = desistir, parar de fazer algo.'],
      ['“Don’t put off your studies” means:', ['Não adie seus estudos.', 'Não abandone seus estudos.', 'Não estude em casa.', 'Não organize seus estudos.'], 0, 'Put off = adiar.'],
      ['Choose the correct sentence with a pronoun:', ['Turn it down, please.', 'Turn down it, please.', 'Turn down, it please.', 'It turn down, please.'], 0, 'Em phrasal verbs separáveis com pronome: turn + it + down.'],
      ['“I ran out of time” means:', ['Fiquei sem tempo.', 'Corri para ganhar tempo.', 'Sobrou muito tempo.', 'Esqueci o horário.'], 0, 'Run out of = ficar sem.'],
      ['“She came up with a new idea” means:', ['Ela teve/surgiu com uma nova ideia.', 'Ela desistiu de uma ideia.', 'Ela recusou uma nova ideia.', 'Ela adiou uma ideia.'], 0, 'Come up with = ter/surgir com (ideia, solução).'],
      ['Which phrasal verb means “to reject an offer”?', ['turn down', 'turn up', 'look up', 'put up'], 0, 'Turn down = recusar (oferta/pedido) ou baixar (volume).'],
      ['“I get along with my colleagues” means:', ['Eu me dou bem com meus colegas.', 'Eu discuto com meus colegas.', 'Eu trabalho para meus colegas.', 'Eu evito meus colegas.'], 0, 'Get along with = dar-se bem com.'],
      ['Complete: “Please ___ the form and send it back.” (preencher)', ['fill in', 'fill out', 'find out', 'put off'], 0, 'Fill in / fill out = preencher (formulário).']
    ]);
    B.fill('en', m, [
      ['Complete: I need to ___ after my little brother tonight. (cuidar)', ['look'], 'Look after = cuidar de.'],
      ['Complete: We ___ out of milk, so I went to the shop. (ficar sem)', ['ran'], 'Run out of = ficar sem.'],
      ['Complete: She turned ___ the job offer because the salary was low. (recusar)', ['down'], 'Turn down = recusar.']
    ]);
    B.rewrite('en', m, [['Substitua por um phrasal verb: “I need to discover the truth.”', ['I need to find out the truth', 'I need to find out the truth.', 'I need to find the truth out'], 'Find out = descobrir.']]);
    B.short('en', m, [['Qual é o phrasal verb para “adiar”?', ['put off', 'to put off'], 'Put off = adiar.']]);
    B.tf('en', m, [['Com objetos pronominais em phrasal verbs separáveis, o pronome fica entre o verbo e a partícula (turn it down).', true, 'Pronome no meio: turn it down.'], ['“Look after” é separável: “look after it” vira “look it after”.', false, 'Look after é inseparável: look after it.']]);
  })();

  /* ============================ 9. IDIOMS ============================ */
  (function () {
    const T = 'Idioms: expressões que não se traduzem ao pé da letra';
    lesson('idioms', T, 'B2',
      'Reconhecer e usar expressões idiomáticas frequentes, evitando traduções literais e escolhendo o registro adequado.',
      'Idioms têm sentido figurado e não podem ser traduzidas palavra por palavra: break the ice (quebrar o gelo), hit the books (estudar valendo), piece of cake (moleza), once in a blue moon (raramente), under the weather (indisposto), cost an arm and a leg (custar os olhos da cara), let the cat out of the bag (dar com a língua nos dentes), spill the beans (contar um segredo), burn the midnight oil (virar a noite estudando/trabalhando), call it a day (encerrar o dia), get out of hand (sair do controle), on the same page (em sintonia), bite the bullet (encarar algo difícil), sit on the fence (ficar em cima do muro).',
      'Use idioms com moderação e adequação ao contexto: em textos acadêmicos formais, prefira equivalentes neutros; em conversas e textos informais, eles soam naturais.',
      [['The presentation was a piece of cake after all that practice.', 'A apresentação foi moleza depois de toda aquela prática.'], ['We only meet once in a blue moon, but we talk online every week.', 'Nos encontramos raramente, mas conversamos on-line toda semana.'], ['Let’s call it a day and finish tomorrow.', 'Vamos encerrar por hoje e terminar amanhã.']],
      [['break the ice', 'quebrar o gelo; iniciar uma conversa', 'He told a joke to break the ice.', { pos: 'idiom' }], ['under the weather', 'indisposto; não se sentindo bem', 'I’m feeling a bit under the weather today.', { pos: 'idiom' }], ['once in a blue moon', 'raramente; de vez em quando', 'We eat out once in a blue moon.', { pos: 'idiom' }], ['call it a day', 'encerrar o dia; dar por encerrado', 'It’s late — let’s call it a day.', { pos: 'idiom' }]]);
    m = M('idioms', T, 'B2', 'vocabulary');
    B.mcq('en', m, [
      ['“The exam was a piece of cake” means the exam was:', ['very easy', 'very long', 'very difficult', 'cancelled'], 0, 'Piece of cake = moleza, muito fácil.'],
      ['“I’m feeling under the weather” means:', ['I’m feeling a bit ill', 'I’m feeling very happy', 'I’m standing in the rain', 'I’m feeling cold'], 0, 'Under the weather = indisposto.'],
      ['“Once in a blue moon” means:', ['very rarely', 'every month', 'at night', 'very often'], 0, 'Once in a blue moon = raramente.'],
      ['“To break the ice” means:', ['to make people feel more relaxed at the beginning of a meeting', 'to damage something cold', 'to end a conversation', 'to argue with someone'], 0, 'Break the ice = quebrar o gelo/iniciar a interação.'],
      ['“They decided to call it a day” means:', ['They stopped working for the day.', 'They made a phone call.', 'They planned a holiday.', 'They named the day.'], 0, 'Call it a day = encerrar o dia.'],
      ['“The situation got out of hand” means:', ['The situation became difficult to control.', 'The situation improved quickly.', 'Someone washed their hands.', 'The situation was planned carefully.'], 0, 'Get out of hand = sair do controle.'],
      ['“We are on the same page” means:', ['We agree and understand things the same way.', 'We are reading the same book.', 'We are in the same room.', 'We wrote the same page.'], 0, 'On the same page = em sintonia/acordo.'],
      ['Which idiom means “to tell a secret”?', ['spill the beans', 'break the ice', 'bite the bullet', 'hit the books'], 0, 'Spill the beans = contar um segredo.']
    ]);
    B.fill('en', m, [
      ['Complete: I have to ___ the books tonight — the exam is tomorrow! (estudar valendo)', ['hit'], 'Hit the books = estudar valendo.'],
      ['Complete: That car costs an arm and a ___! (muito caro)', ['leg'], 'Cost an arm and a leg = custar os olhos da cara.'],
      ['Complete: Don’t sit on the ___ — decide now. (ficar em cima do muro)', ['fence'], 'Sit on the fence = ficar em cima do muro.']
    ]);
    B.dialogue('en', m, [
      ['— How was the job interview?\\n— ___', ['I was really nervous, but I bit the bullet and answered all the questions.', 'I was under the weather, so I bought an umbrella.', 'I called it a day at the office.', 'I spilled the beans on the floor.'], 0, '“Bite the bullet” = encarar algo difícil com coragem; encaixa no contexto da entrevista.'],
      ['— Can you keep a secret?\\n— Of course. ___', ['I won’t let the cat out of the bag.', 'I will hit the books.', 'I am on the same page.', 'It costs an arm and a leg.'], 0, '“Let the cat out of the bag” = revelar um segredo.']
    ]);
    B.translate('en', m, [['Traduza a ideia (não literalmente): “A prova foi moleza.”', ['The exam was a piece of cake', 'The test was a piece of cake', 'The exam was a piece of cake.', 'The test was a piece of cake.'], 'Idiom equivalente: a piece of cake.']]);
    B.tf('en', m, [['“Break the ice” pode ser usado numa conversa formal para iniciar a interação de forma leve.', true, 'Quebrar o gelo é adequado em contextos sociais e profissionais leves.'], ['Idioms são sempre adequados em qualquer texto acadêmico formal.', false, 'Em textos acadêmicos formais, prefira linguagem neutra e precisa.']]);
  })();

  /* ============================ 10. COLLOCATIONS ============================ */
  (function () {
    const T = 'Collocations: combinações naturais de palavras';
    lesson('collocations', T, 'B2',
      'Reconhecer e produzir collocations frequentes (verbo + substantivo, adjetivo + substantivo, advérbio + adjetivo) em vez de traduções literais.',
      'Collocations são combinações que soam naturais aos falantes nativos: make a decision, do research, take a risk, pay attention, keep a promise, break a record, meet a deadline, catch a cold, save time, spend money, draw a conclusion, raise awareness. Erros típicos vêm do português: “do a decision” (→ make), “take research” (→ do), “pay attention” (ok), “win money” (→ earn/win? ganhar dinheiro = earn money; ganhar um prêmio = win a prize), “make a photo” (→ take a photo), “open the computer” (→ turn on the computer). Adjetivos também combinam: heavy rain, strong coffee, high temperature, deeply concerned, highly effective.',
      'Anote collocations em blocos (make a decision) e não palavras isoladas. Ao escrever, pergunte: “Já vi essa combinação em inglês autêntico?”.',
      [['We need to make a decision by Friday.', 'Precisamos tomar uma decisão até sexta-feira.'], ['The company is trying to raise awareness of the issue.', 'A empresa está tentando aumentar a conscientização sobre o tema.'], ['She met the deadline despite the heavy workload.', 'Ela cumpriu o prazo apesar da carga de trabalho pesada.']],
      [['make a decision', 'tomar uma decisão', 'We must make a decision today.', { pos: 'colloc' }], ['raise awareness', 'aumentar a conscientização', 'The campaign aims to raise awareness of road safety.', { pos: 'colloc' }], ['meet a deadline', 'cumprir um prazo', 'We worked late to meet the deadline.', { pos: 'colloc' }], ['heavy rain', 'chuva forte', 'The match was cancelled because of heavy rain.', { pos: 'colloc' }]]);
    m = M('collocations', T, 'B2', 'vocabulary');
    B.mcq('en', m, [
      ['Choose the natural collocation:', ['make a decision', 'do a decision', 'take a decision', 'give a decision'], 0, 'Em inglês, make a decision (tomar uma decisão).'],
      ['“To ___ research” is correct.', ['do', 'make', 'take', 'give'], 0, 'Do research = fazer pesquisa.'],
      ['“To ___ a deadline” means cumprir um prazo.', ['meet', 'make', 'do', 'take'], 0, 'Meet a deadline = cumprir um prazo.'],
      ['Which is the natural collocation for “chuva forte”?', ['heavy rain', 'strong rain', 'hard rain', 'big rain'], 0, 'Heavy rain = chuva forte.'],
      ['“To ___ awareness” means aumentar a conscientização.', ['raise', 'rise', 'lift', 'grow'], 0, 'Raise awareness = aumentar a conscientização.'],
      ['Which is correct for “tirar uma foto”?', ['take a photo', 'make a photo', 'do a photo', 'give a photo'], 0, 'Take a photo = tirar uma foto.'],
      ['“To ___ a promise” means cumprir uma promessa.', ['keep', 'hold', 'make', 'do'], 0, 'Keep a promise = cumprir uma promessa.'],
      ['“To ___ a record” means bater um recorde.', ['break', 'open', 'cut', 'fall'], 0, 'Break a record = bater um recorde.'],
      ['“To ___ money” means ganhar dinheiro (pelo trabalho).', ['earn', 'win', 'gain', 'make'], 0, 'Earn money = ganhar dinheiro pelo trabalho; “make money” também é possível, mas “earn” é mais preciso.']
    ]);
    B.fill('en', m, [
      ['Complete: Please ___ attention to the instructions. (prestar)', ['pay'], 'Pay attention = prestar atenção.'],
      ['Complete: We had to ___ a risk. (correr um risco)', ['take'], 'Take a risk = correr um risco.'],
      ['Complete: The delay was caused by ___ rain. (chuva forte)', ['heavy'], 'Heavy rain = chuva forte.']
    ]);
    B.match('en', m, [['Associe a collocation ao sentido:', 'make a decision=tomar uma decisão;meet a deadline=cumprir um prazo;raise awareness=aumentar a conscientização;take a risk=correr um risco', 'Collocations frequentes.']]);
    B.short('en', m, [['Qual é a collocation correta: “do” ou “make” a decision?', ['make a decision', 'make'], 'Make a decision.']]);
    B.tf('en', m, [['“Strong rain” é a collocation mais natural em inglês para “chuva forte”.', false, 'O natural é “heavy rain”.'], ['“Take a photo” é mais natural que “make a photo”.', true, 'Take a photo.']]);
  })();

  /* ============================ 11. EVERYDAY ENGLISH ============================ */
  (function () {
    const T = 'Everyday English: situações do dia a dia';
    lesson('everyday-english', T, 'A2',
      'Usar expressões naturais em situações cotidianas: cumprimentar, pedir, agradecer, desculpar-se e manter uma conversa curta.',
      'Expressões do dia a dia raramente são traduções literais. Para cumprimentar: How’s it going? / How are you doing? (respostas naturais: Not bad, thanks. / Pretty good.). Para pedir algo: Could I get…? / Can I have…? Para responder a um agradecimento: No problem. / You’re welcome. / Anytime. Para se desculpar: Sorry I’m late. / My bad (informal). Para encerrar: I’d better get going. / See you around. Small talk seguro: weather, weekend, comida, transporte. Evite temas polêmicos com desconhecidos.',
      'Prefira respostas curtas e naturais; “Fine, thanks” funciona, mas “Not bad” e “Pretty good” soam mais autênticos.',
      [['— How’s it going? — Not bad, thanks. And you?', '— Como vão as coisas? — Nada mal, obrigado. E você?'], ['Could I get a glass of water, please?', 'Eu poderia receber um copo de água, por favor?'], ['I’d better get going. See you around!', 'É melhor eu ir indo. Até mais!']],
      [['How’s it going?', 'Como vão as coisas? (cumprimento informal)', 'Hey, Tom! How’s it going?', { pos: 'expr' }], ['No problem', 'Sem problema; de nada', '— Thanks! — No problem.', { pos: 'expr' }], ['I’d better get going', 'É melhor eu ir indo', 'It’s late; I’d better get going.', { pos: 'expr' }], ['See you around', 'Até mais; a gente se vê', 'See you around, Anna!', { pos: 'expr' }]]);
    m = M('everyday-english', T, 'A2', 'vocabulary');
    B.mcq('en', m, [
      ['A natural answer to “How’s it going?” is:', ['Not bad, thanks.', 'I am going to school.', 'It goes well every day.', 'Yes, it is going.'], 0, '“Not bad, thanks” é uma resposta natural.'],
      ['You want a coffee in a café. The most natural request is:', ['Could I get a coffee, please?', 'I want coffee now.', 'Give me a coffee.', 'Do you have coffee for me to take?'], 0, '“Could I get…, please?” é natural e educado.'],
      ['Someone says “Thanks a lot!” A natural reply is:', ['No problem!', 'It is nothing for me.', 'Yes, thank you too.', 'Please, no.'], 0, '“No problem!” é uma resposta natural a agradecimentos.'],
      ['“I’d better get going” is used to:', ['say you need to leave', 'ask for the bill', 'order food', 'introduce a friend'], 0, 'É uma forma de dizer que precisa ir embora.'],
      ['Which topic is safest for small talk with a stranger?', ['The weather', 'Your salary', 'Political opinions', 'Family problems'], 0, 'Tempo é um tema neutro e seguro para small talk.'],
      ['— Sorry I’m late! — ___', ['No worries, we just started.', 'Yes, you are late.', 'You’re welcome.', 'I’m late too.'], 0, '“No worries” tranquiliza e é natural.']
    ]);
    B.dialogue('en', m, [
      ['— Hi, how’s it going?\\n— ___', ['Pretty good, thanks. How about you?', 'I am going home now.', 'It is going to rain tomorrow.', 'Yes, I am fine to go.'], 0, 'Resposta natural a um cumprimento + devolução da pergunta.'],
      ['— Could I get the bill, please?\\n— ___', ['Sure, here you are.', 'No, I don’t have a bill.', 'You are welcome to pay.', 'Yes, the bill is a waiter.'], 0, 'O atendente confirma e entrega a conta.'],
      ['— I’d better get going. See you around!\\n— ___', ['See you! Take care.', 'No problem, here you are.', 'How’s it going?', 'I’d better too.'], 0, 'Despedida natural: “See you! Take care.”']
    ]);
    B.fill('en', m, [
      ['Complete: Could I ___ a glass of water, please? (receber/pedir)', ['get', 'have'], 'Could I get/have…?'],
      ['Complete: — Thanks so much! — No ___. (de nada)', ['problem'], 'No problem = de nada.'],
      ['Complete: It’s late; I’d better get ___. (ir indo)', ['going'], 'I’d better get going.']
    ]);
    B.translate('en', m, [['Traduza para o inglês cotidiano: “De nada!” (em resposta a obrigado)', ['No problem', 'No problem!', 'You’re welcome', 'You’re welcome!', 'Anytime'], 'Respostas naturais: No problem / You’re welcome / Anytime.']]);
    B.tf('en', m, [['“How’s it going?” é um cumprimento informal; não exige uma resposta literal sobre movimento.', true, 'É equivalente a “Como vão as coisas?”.'], ['“I’d better get going” é uma forma natural de pedir a conta no restaurante.', false, 'Significa “é melhor eu ir indo”; para pedir a conta use “Could I get the bill?”.']]);
  })();

  /* ============================ 12. ACADEMIC ENGLISH ============================ */
  (function () {
    const T = 'Academic English: linguagem acadêmica e hedging';
    lesson('academic-english', T, 'B2',
      'Compreender e produzir linguagem acadêmica em inglês: tese, evidência, hedging, citação e conclusão.',
      'O inglês acadêmico valoriza precisão, impessoalidade e qualificação. Em vez de “I think this is very true”, escreva “The evidence suggests that this claim is well supported”. Use hedging para não exagerar: may, might, tends to, appears to, it is likely that, according to recent studies. Verbos de atribuição: argue, claim, suggest, demonstrate, indicate, point out. Estruturas nominais são comuns (the rapid growth of urban populations). Evite contrações e linguagem coloquial. Conectores formais: furthermore, moreover, nevertheless, consequently, in contrast, therefore, in conclusion. Ao citar, diferencie ideia do autor e sua análise.',
      'Uma afirmação forte sem evidência soa ingênua; uma afirmação bem qualificada (“The findings suggest…”) soa mais acadêmica e honesta.',
      [['The findings suggest that regular review improves long-term retention.', 'Os resultados sugerem que a revisão regular melhora a retenção de longo prazo.'], ['Furthermore, the data indicate a significant difference between the two groups.', 'Além disso, os dados indicam uma diferença significativa entre os dois grupos.'], ['In conclusion, further research is needed to confirm these results.', 'Em conclusão, mais pesquisas são necessárias para confirmar esses resultados.']],
      [['evidence', 'evidência', 'There is strong evidence to support this claim.', { pos: 'n' }], ['findings', 'resultados; conclusões de pesquisa', 'The findings suggest a positive effect.', { pos: 'n' }], ['furthermore', 'além disso; ademais', 'Furthermore, the study reveals a clear pattern.', { pos: 'adv' }], ['nevertheless', 'não obstante; ainda assim', 'Nevertheless, the results must be interpreted with caution.', { pos: 'adv' }]]);
    m = M('academic-english', T, 'B2', 'writing');
    B.mcq('en', m, [
      ['Which sentence is the most academic?', ['The findings suggest that the policy may reduce emissions.', 'I think the policy is super good for the air.', 'The policy is definitely the best ever.', 'Everybody knows the policy works, right?'], 0, 'Hedging (“suggest”, “may”) e vocabulário preciso soam acadêmicos.'],
      ['“Hedging” in academic writing means:', ['qualifying claims to avoid overgeneralization', 'cutting grass around a university', 'repeating the same idea', 'using informal slang'], 0, 'Hedging = qualificar afirmações.'],
      ['Which connector adds information formally?', ['Furthermore', 'So', 'Anyway', 'Plus'], 0, 'Furthermore = além disso (formal).'],
      ['Which verb is appropriate to report a source’s claim?', ['argue', 'say stuff', 'scream', 'gossip'], 0, 'Argue = sustentar/sustentar uma tese.'],
      ['Choose the best academic conclusion:', ['In conclusion, further research is needed to confirm these findings.', 'So, yeah, that’s basically it.', 'I’m done, bye.', 'Anyway, I think I’m right.'], 0, 'Fórmula acadêmica com vocabulário preciso.'],
      ['“Nevertheless, the results must be interpreted with caution” means:', ['Ainda assim, os resultados devem ser interpretados com cautela.', 'Portanto, os resultados são totalmente confiáveis.', 'Além disso, os resultados não importam.', 'Por exemplo, os resultados são cautelosos.'], 0, 'Nevertheless = não obstante/ainda assim.'],
      ['Which phrase avoids overgeneralization?', ['The data appear to support the hypothesis.', 'The data prove everything beyond doubt.', 'Everyone knows the hypothesis is true.', 'This is 100% true always.'], 0, '“Appear to support” é uma afirmação qualificada.']
    ]);
    B.fill('en', m, [
      ['Complete com um conector formal de adição: ___, the data show a clear pattern.', ['Furthermore', 'Moreover'], 'Furthermore / Moreover = além disso.'],
      ['Complete com o verbo de atribuição: The authors ___ that the policy is effective. (argumentam)', ['argue', 'claim', 'suggest'], 'Argue/claim/suggest that…'],
      ['Complete: The findings ___ that review improves retention. (sugerem)', ['suggest', 'indicate'], 'Suggest/indicate que…']
    ]);
    B.rewrite('en', m, [['Torne a frase mais acadêmica com hedging: “Bilingualism improves memory.”', ['Bilingualism may improve certain aspects of memory', 'The evidence suggests that bilingualism may improve memory', 'Bilingualism appears to improve memory', 'It has been suggested that bilingualism improves memory'], 'Use may / appears to / the evidence suggests that…']]);
    B.correction('en', m, [['Corrija o registro: “I wanna show that my results are super good.”', ['I would like to demonstrate that the results are strongly positive', 'I aim to demonstrate that the results are positive', 'This study aims to demonstrate that the results are favorable'], 'Evite “wanna” e “super good”; use would like to / aim to + demonstração formal.']]);
    B.translate('en', m, [['Traduza para o inglês acadêmico: “Além disso, os dados indicam uma diferença significativa.”', ['Furthermore, the data indicate a significant difference', 'Moreover, the data indicate a significant difference', 'Furthermore, the data indicate a significant difference.'], 'Furthermore/Moreover + the data indicate a significant difference.']]);
    B.tf('en', m, [['Em textos acadêmicos, contrações como “don’t” e “can’t” são geralmente evitadas.', true, 'Prefira formas completas em registro acadêmico.'], ['“Hedging” enfraquece o texto acadêmico e deve ser evitado.', false, 'Hedging bem usado torna a afirmação mais precisa e honesta.']]);
    B.short('en', m, [['Dê dois exemplos de hedging em inglês acadêmico.', ['may, might, tends to, appears to, it is likely that, suggest', 'may / might / suggests / appears to', 'may, appears to, suggests'], 'Ex.: may, might, tends to, appears to, suggests.']]);
  })();

  /* ============================ 13. ENGLISH FOR TRAVEL ============================ */
  (function () {
    const T = 'English for Travel: aeroporto, hotel e cidade';
    lesson('english-for-travel', T, 'A1',
      'Resolver situações essenciais de viagem em inglês: aeroporto, hotel, transporte, restaurante e emergências.',
      'No aeroporto: check-in desk (balcão de check-in), boarding pass (cartão de embarque), gate (portão), baggage claim (esteira de bagagem), delayed (atrasado), cancelled (cancelado). No hotel: reservation (reserva), single/double room, key card, check-out. Na cidade: How do I get to…? / Is it far? / Turn left/right / Go straight ahead. No restaurante: I’d like… / Could I have the bill? / Is service included? Para emergências: I need help. / Call the police/an ambulance. / I lost my passport. Sempre comece com “Excuse me” e agradeça com “Thank you” / “Thanks a lot”.',
      'Leia o cartão de embarque: você precisa saber o gate e a hora de embarque (boarding time), não apenas o horário do voo.',
      [['Excuse me, where is gate B12?', 'Com licença, onde fica o portão B12?'], ['I have a reservation under the name Silva.', 'Tenho uma reserva no nome Silva.'], ['Could you tell me how to get to the city center?', 'Você poderia me dizer como chegar ao centro da cidade?']],
      [['boarding pass', 'cartão de embarque', 'Please show your boarding pass at the gate.', { pos: 'n' }], ['luggage', 'bagagem', 'My luggage didn’t arrive.', { pos: 'n' }], ['reservation', 'reserva', 'I have a reservation for two nights.', { pos: 'n' }], ['delay', 'atraso; atrasar', 'There is a delay of two hours.', { pos: 'n/v' }]]);
    m = M('english-for-travel', T, 'A1', 'vocabulary');
    B.dialogue('en', m, [
      ['— Good morning. How can I help you?\\n— ___', ['I’d like to check in for my flight to London.', 'I am a flight to London.', 'Where is London?', 'Yes, I like London.'], 0, 'No balcão de check-in: pedir para fazer check-in do voo.'],
      ['— Do you have a reservation?\\n— ___', ['Yes, under the name Silva.', 'Yes, I have a reservation in the street.', 'No, I am a reservation.', 'Yes, two nights reservation me.'], 0, 'Informar o nome da reserva: “under the name…”.'],
      ['— Excuse me, how do I get to the station?\\n— ___', ['Go straight ahead and turn left at the traffic lights.', 'I’m sorry, the station is very expensive.', 'Yes, I like stations.', 'The station is a train.'], 0, 'A resposta dá a direção.'],
      ['— ___\\n— Certainly. A table for two?', ['I’d like a table for two, please.', 'Do you have a table?', 'Where is the food?', 'I don’t want a table.'], 0, 'O atendente confirma o pedido de mesa para dois.']
    ]);
    B.mcq('en', m, [
      ['“Boarding pass” significa:', ['cartão de embarque', 'passaporte', 'bagagem de mão', 'passagem de trem'], 0, 'Boarding pass = cartão de embarque.'],
      ['What do you say if your flight is late?', ['My flight is delayed.', 'My flight is cancelled.', 'My flight is on time.', 'My flight is boarding.'], 0, 'Delayed = atrasado.'],
      ['“Baggage claim” is the place where you:', ['collect your luggage', 'buy tickets', 'check in', 'go through security'], 0, 'Baggage claim = esteira de retirada de bagagem.'],
      ['You need a doctor urgently. You say:', ['I need an ambulance.', 'I’d like a coffee, please.', 'Where is the duty-free shop?', 'Can I have a receipt?'], 0, 'Emergência médica: “I need an ambulance”.']
    ]);
    B.fill('en', m, [
      ['Complete: I have a ___ for two nights. (reserva)', ['reservation'], 'Reservation = reserva.'],
      ['Complete: Go ___ ahead and then turn right. (sempre em frente)', ['straight'], 'Go straight ahead.'],
      ['Complete: I lost my ___. I need to contact my embassy. (passaporte)', ['passport'], 'Passport = passaporte.']
    ]);
    B.translate('en', m, [['Traduza para o inglês: “Com licença, onde fica o portão 12?”', ['Excuse me, where is gate 12', 'Excuse me, where is gate 12?', 'Excuse me, where is the gate 12', 'Excuse me, where is gate twelve'], 'Excuse me + where is + gate 12?']]);
    B.match('en', m, [['Associe o termo de viagem:', 'gate=portão;luggage=bagagem;delayed=atrasado;boarding pass=cartão de embarque', 'Vocabulário de viagem.']]);
    B.tf('en', m, [['“Check-out” é o momento de deixar o hotel.', true, 'Check-out = saída/entrega do quarto.'], ['“I have a reservation under the name Silva” significa que a reserva está em nome de Silva.', true, '“Under the name…” = em nome de…']]);
  })();

  /* ============================ 14. FORMAL ENGLISH ============================ */
  (function () {
    const T = 'Formal English: registro, cortesia e precisão';
    lesson('formal-english', T, 'B2',
      'Adequar o inglês a contextos formais: e-mails profissionais, cartas, pedidos educados e linguagem impessoal.',
      'O inglês formal evita contrações, gírias e imperativos diretos. Compare: “Send me the file” → “Could you please send me the file?”; “I want to know…” → “I would like to enquire about…”; “Sorry for the delay” → “We apologize for the delay”. Fórmulas úteis: I am writing to… / With reference to… / Please find attached… / I would be grateful if you could… / We regret to inform you that… / Thank you for your prompt attention to this matter. Evite frases vagas (“etc.”) e seja específico. Em cartas formais, use Dear Mr./Ms./Dr. + sobrenome e encerre com Yours sincerely (se souber o nome) ou Yours faithfully (se não souber).',
      'Formalidade não é usar palavras difíceis: é ser claro, cortês e adequado à situação. Prefira “request” a “ask for” em textos muito formais, mas não exagere.',
      [['I am writing to enquire about the availability of the position advertised on your website.', 'Escrevo para perguntar sobre a disponibilidade da vaga anunciada em seu site.'], ['We would be grateful if you could confirm receipt of this document.', 'Agradeceríamos se pudesse confirmar o recebimento deste documento.'], ['We regret to inform you that your application was unsuccessful.', 'Lamentamos informar que sua candidatura não foi bem-sucedida.']],
      [['enquire', 'indagar; perguntar (formal)', 'I am writing to enquire about the course dates.', { pos: 'v' }], ['grateful', 'grato; agradecido', 'I would be grateful for your help.', { pos: 'adj' }], ['regret', 'lamentar; pesar', 'We regret to inform you that the event was cancelled.', { pos: 'v/n' }], ['prompt', 'rápido; imediato', 'Thank you for your prompt reply.', { pos: 'adj' }]]);
    m = M('formal-english', T, 'B2', 'writing');
    B.mcq('en', m, [
      ['Which request is the most formal and polite?', ['Could you please send me the report by Friday?', 'Send me the report by Friday.', 'I want the report Friday.', 'Give me the report now.'], 0, '“Could you please…” é um pedido educado e formal.'],
      ['Choose the formal version of “I wanna know about the course.”', ['I would like to enquire about the course.', 'I wanna know about the course.', 'Tell me about the course, okay?', 'Course info, please.'], 0, '“I would like to enquire about…” é formal.'],
      ['Which closing is appropriate if you know the recipient’s name?', ['Yours sincerely,', 'Yours faithfully,', 'See ya,', 'Cheers,'], 0, 'Yours sincerely é usado quando se conhece o nome do destinatário.'],
      ['Which phrase is appropriate in a formal letter?', ['We regret to inform you that…', 'Bad news, unfortunately…', 'So, yeah, we can’t…', 'Tough luck…'], 0, '“We regret to inform you that…” é fórmula formal para más notícias.'],
      ['“I would be grateful if you could…” expresses:', ['a polite formal request', 'a strong order', 'an informal invitation', 'a complaint about price'], 0, 'É um pedido educado e formal.'],
      ['Which sentence avoids a contraction, as expected in formal writing?', ['I cannot attend the meeting.', 'I can’t attend the meeting.', 'I can’t make it.', 'Can’t come.'], 0, 'Em registro formal, prefira “cannot” a “can’t”.']
    ]);
    B.rewrite('en', m, [
      ['Reescreva formalmente: “Send me the file.”', ['Could you please send me the file', 'Could you please send me the file?', 'Please send me the file', 'I would be grateful if you could send me the file'], 'Use “Could you please…” ou “I would be grateful if…”.'],
      ['Reescreva formalmente: “I want to know about the job.”', ['I would like to enquire about the job', 'I am writing to enquire about the job', 'I would like to inquire about the job'], '“I would like to enquire about…” é formal.']
    ]);
    B.correction('en', m, [['Corrija o registro informal: “Hey, gimme the info ASAP.”', ['Could you please send me the information as soon as possible', 'Please send me the information as soon as possible', 'I would be grateful if you could send me the information as soon as possible'], 'Substitua “gimme” por “send me” e “ASAP” por “as soon as possible”.']]);
    B.translate('en', m, [['Traduza para o inglês formal: “Agradeceríamos se pudesse confirmar o recebimento.”', ['We would be grateful if you could confirm receipt', 'We would appreciate it if you could confirm receipt', 'We would be grateful if you could confirm receipt.'], 'We would be grateful if you could + confirm receipt.']]);
    B.tf('en', m, [['Em um e-mail formal, “I would like to enquire about…” soa mais adequado que “I wanna know about…”.', true, 'Registro formal evita contrações e gírias.'], ['Quanto mais palavras difíceis, mais formal e claro fica o texto.', false, 'Formalidade excessiva pode obscurecer; o objetivo é clareza e adequação.']]);
  })();

  /* ============================ 15. INFORMAL ENGLISH ============================ */
  (function () {
    const T = 'Informal English: contrações, gírias e naturalidade';
    lesson('informal-english', T, 'B1',
      'Reconhecer e usar inglês informal em conversas, mensagens e redes sociais, adequando o registro ao contexto.',
      'Em situações informais, falantes nativos usam contrações (I’m, don’t, gonna, wanna), phrasal verbs simples (hang out, catch up, show up), vocabulário cotidiano (awesome, chill, kinda, stuff) e frases curtas. Exemplos: What’s up? (E aí?), I’m gonna grab some coffee. (Vou pegar um café.), Let’s hang out. (Vamos sair.), Catch you later! (Até mais!), That’s cool. (Que legal.), No big deal. (Nada demais.), I’m down. (Topo/Eu quero.). Gírias mudam com o tempo e variam por região; use-as apenas quando o contexto for claramente informal. Em e-mails de trabalho, provas e textos acadêmicos, prefira o registro formal.',
      'Entender gírias é mais importante do que usá-las. Se estiver em dúvida sobre o contexto, escolha uma linguagem neutra.',
      [['— What’s up? — Not much, just chilling.', '— E aí? — Nada demais, só relaxando.'], ['I’m gonna catch up with my friends later.', 'Vou encontrar/colocar o papo em dia com meus amigos mais tarde.'], ['— Want to grab a bite? — I’m down!', '— Quer comer algo? — Topo!']],
      [['hang out', 'sair; passar tempo com alguém (informal)', 'We usually hang out at the park on Sundays.', { pos: 'phr v' }], ['catch up', 'colocar o papo em dia; alcançar', 'Let’s catch up over coffee.', { pos: 'phr v' }], ['grab a bite', 'comer algo rápido (informal)', 'Do you want to grab a bite after class?', { pos: 'expr' }], ['I’m down', 'Topo!; Eu quero (informal)', '— Movie tonight? — I’m down!', { pos: 'expr' }]]);
    m = M('informal-english', T, 'B1', 'vocabulary');
    B.mcq('en', m, [
      ['“What’s up?” is an informal way to say:', ['“How are you?” / “What’s happening?”', '“Where are you going?”', '“What time is it?”', '“Who are you?”'], 0, '“What’s up?” é cumprimento informal.'],
      ['“I’m gonna grab a bite” means:', ['Vou comer algo rapidinho.', 'Vou morder alguém.', 'Vou pegar um ônibus.', 'Vou dormir.'], 0, 'Grab a bite = comer algo rápido.'],
      ['“Let’s hang out” means:', ['Vamos sair/passar um tempo juntos.', 'Vamos pendurar algo.', 'Vamos trabalhar.', 'Vamos estudar para a prova.'], 0, 'Hang out = sair, conviver informalmente.'],
      ['“I’m down” in response to an invitation means:', ['I’m in / I’d like to go.', 'I’m feeling sad.', 'I’m going down the stairs.', 'I refuse the invitation.'], 0, '“I’m down” = topo, eu vou.'],
      ['Which expression is informal?', ['Catch you later!', 'Kind regards,', 'I look forward to hearing from you.', 'We regret to inform you.'], 0, '“Catch you later!” é despedida informal.'],
      ['“Gonna” is an informal contraction of:', ['going to', 'got to', 'gonna be', 'gone'], 0, 'Gonna = going to.']
    ]);
    B.dialogue('en', m, [
      ['— What are you up to this weekend?\\n— ___', ['Not much. I might hang out with some friends.', 'I am up to the ceiling.', 'I will send you a formal letter.', 'Kind regards.'], 0, '“What are you up to?” = O que você vai fazer? Resposta informal natural.'],
      ['— Want to grab a bite after class?\\n— ___', ['Sure, I’m down!', 'No, I don’t bite.', 'I would be grateful if you could confirm.', 'I am a bite.'], 0, '“I’m down” aceita o convite informalmente.']
    ]);
    B.match('en', m, [['Associe a expressão informal ao sentido:', 'hang out=sair/passar tempo;catch up=colocar o papo em dia;grab a bite=comer algo;I’m down=topo', 'Expressões informais.']]);
    B.short('en', m, [['Explique em português quando NÃO se deve usar gírias como “What’s up?”.', ['em contextos formais, como e-mails de trabalho, provas e textos acadêmicos', 'em situações formais'], 'Evite gírias em contextos formais.']]);
    B.tf('en', m, [['“Catch you later!” é uma despedida informal.', true, 'Equivale a “Até mais!”.'], ['Em um e-mail para um cliente novo, “What’s up?” é a saudação mais recomendada.', false, 'Prefira “Dear Mr./Ms. …” ou “Hello,” em contexto profissional.']]);
  })();

  /* ============================ 16. BUSINESS ENGLISH ============================ */
  (function () {
    const T = 'Business English: reuniões, negociação e e-mails';
    lesson('business-english', T, 'B2',
      'Participar de reuniões, negociar e escrever e-mails profissionais em inglês com clareza e cortesia.',
      'Em reuniões: open a meeting (abrir a reunião), go through the agenda (percorrer a pauta), give an update (dar uma atualização), follow up (dar seguimento), reach a decision (chegar a uma decisão), action items (tarefas atribuídas), deadline (prazo). Para discordar com cortesia: “I see your point, but…”, “I’m not sure I agree with that because…”, “Could we look at this from another angle?”. Negociação: make an offer, counteroffer, come to an agreement, meet halfway, win-win situation. Em e-mails: “Please find attached…”, “Could you please confirm…?”, “Let me know if you have any questions.” Evite promessas vagas; seja específico sobre prazos e responsáveis.',
      'Em reuniões, resuma o acordo no final: “So, to sum up, we agreed to…”. Isso evita mal-entendidos e deixa claro quem faz o quê até quando.',
      [['Let’s go through the agenda for today’s meeting.', 'Vamos percorrer a pauta da reunião de hoje.'], ['I see your point, but we need to consider the costs.', 'Entendo seu ponto, mas precisamos considerar os custos.'], ['To sum up, we agreed to launch the product in June.', 'Resumindo, concordamos em lançar o produto em junho.']],
      [['agenda', 'pauta; ordem do dia', 'The budget is the first item on the agenda.', { pos: 'n' }], ['deadline', 'prazo final', 'We need to meet the deadline.', { pos: 'n' }], ['stakeholder', 'parte interessada', 'We should consult all stakeholders before deciding.', { pos: 'n' }], ['negotiate', 'negociar', 'Both sides negotiated for several hours.', { pos: 'v' }]]);
    m = M('business-english', T, 'B2', 'vocabulary');
    B.mcq('en', m, [
      ['“To go through the agenda” means:', ['percorrer os pontos da pauta', 'cancelar a reunião', 'contratar um gerente', 'enviar a ata por e-mail'], 0, 'Go through the agenda = revisar a pauta.'],
      ['A polite way to disagree in a meeting is:', ['I see your point, but I’m not sure that would work.', 'You are wrong.', 'No way.', 'That’s a terrible idea.'], 0, 'Discordância educada reconhece o outro e apresenta ressalva.'],
      ['“Action items” are:', ['tasks assigned during the meeting', 'items bought for the office', 'legal documents', 'types of agenda'], 0, 'Action items = tarefas/encaminhamentos.'],
      ['“To meet halfway” in a negotiation means:', ['to reach a compromise', 'to meet at the office', 'to cancel the deal', 'to increase the price'], 0, 'Meet halfway = chegar a um meio-termo.'],
      ['Which phrase closes a meeting with a summary?', ['So, to sum up, we agreed to…', 'What’s up, guys?', 'I’m gonna grab a bite.', 'Catch you later!'], 0, '“To sum up…” resume decisões.'],
      ['Which e-mail phrase asks for confirmation politely?', ['Could you please confirm the delivery date?', 'Confirm the date now.', 'You must confirm.', 'Date. Confirm.'], 0, '“Could you please confirm…?” é cortês e claro.'],
      ['A “win-win situation” is one where:', ['both sides benefit', 'one side loses everything', 'the company wins and the client loses', 'nothing is decided'], 0, 'Win-win = ambos ganham.']
    ]);
    B.dialogue('en', m, [
      ['— I think we should launch the product in May.\\n— ___', ['I see your point, but we need more time to test it.', 'No, you are wrong.', 'May is a month.', 'You must do what I say.'], 0, 'Discordância profissional e educada com justificativa.'],
      ['— Could you give us an update on the project?\\n— ___', ['Sure. We have completed the first phase and we are on schedule.', 'Yes, the project is a thing.', 'I don’t know what update means.', 'No, I don’t want to.'], 0, '“Give an update” = informar o andamento; a resposta resume status e prazo.'],
      ['— Shall we discuss the budget now?\\n— ___', ['Yes, that’s next on the agenda.', 'Yes, the budget is expensive.', 'No, I’m down.', 'Budget, please.'], 0, 'Confirma o próximo item da pauta.']
    ]);
    B.fill('en', m, [
      ['Complete: The project is on ___; we will finish by Friday. (no prazo)', ['schedule'], 'On schedule = dentro do prazo.'],
      ['Complete: We need to ___ an agreement before Friday. (chegar a)', ['reach', 'make'], 'Reach an agreement = chegar a um acordo.'],
      ['Complete: Please find the report ___. (anexo)', ['attached'], 'Please find the report attached.']
    ]);
    B.rewrite('en', m, [['Reescreva de forma mais diplomática: “We disagree with your proposal.”', ['I see your point, but we have some concerns about the proposal', 'We appreciate your proposal, but we have some concerns', 'We see your point, but we are not sure we can agree with the proposal'], 'Reconheça o ponto do outro e apresente a ressalva com “but” + preocupação.']]);
    B.short('en', m, [['O que significa “stakeholder”?', ['parte interessada', 'pessoa ou grupo interessado no projeto'], 'Stakeholder = parte interessada.']]);
    B.tf('en', m, [['“To sum up” é usado para resumir decisões ao final de uma reunião.', true, 'To sum up = resumindo.'], ['Em uma negociação, “meet halfway” significa recusar qualquer acordo.', false, 'Significa chegar a um meio-termo/compromisso.']]);
  })();

  /* ============================ 17. CRITICAL READING ============================ */
  (function () {
    const T = 'Critical Reading: inferência, viés e argumento';
    lesson('critical-reading', T, 'C1',
      'Ler textos criticamente: distinguir fato de opinião, identificar pressupostos, avaliar evidências e reconhecer viés e estratégias retóricas.',
      'Leitura crítica não é desconfiar de tudo, mas avaliar o que o texto afirma e como. Pergunte: (1) Qual é a tese? (2) Que evidências são oferecidas — dados, exemplos, autoridade, analogia? (3) Há generalizações, apelos emocionais ou falsas dicotomias? (4) O autor reconhece contra-argumentos? (5) Quem se beneficia da narrativa? Verbos de atribuição importam: “claims” pode indicar falta de confirmação; “demonstrates” sugere evidência forte. Cuidado com correlação confundida com causalidade (“after this, therefore because of this”). Vocabulário: bias, assumption, evidence, inference, correlation, causation, credibility, source, misleading, nuance.',
      'Antes de concordar com um texto, tente formular a objeção mais forte contra ele. Se não conseguir, talvez ainda não o tenha lido criticamente.',
      [['The article claims that the policy caused the decline, but it offers only a correlation.', 'O artigo afirma que a política causou a queda, mas oferece apenas uma correlação.'], ['The author’s argument rests on an unstated assumption about consumer behavior.', 'O argumento do autor se apoia em um pressuposto não declarado sobre o comportamento do consumidor.'], ['A credible source presents evidence and acknowledges its limitations.', 'Uma fonte confiável apresenta evidências e reconhece suas limitações.']],
      [['bias', 'viés; inclinação', 'Readers should check the article for political bias.', { pos: 'n' }], ['assumption', 'pressuposto; suposição', 'The argument depends on a hidden assumption.', { pos: 'n' }], ['evidence', 'evidência', 'The claim is not supported by evidence.', { pos: 'n' }], ['inference', 'inferência', 'The inference goes beyond what the data show.', { pos: 'n' }]]);
    m = M('critical-reading', T, 'C1', 'reading');
    const PASS = 'A recent opinion piece argues that online learning is inferior to classroom teaching because students “lack discipline” when studying at home. The author cites a decline in completion rates at one online school and concludes that all digital education should be restricted. However, the article overlooks that the school in question served mainly students who were already struggling in traditional settings. It also ignores several large studies showing that outcomes depend less on the medium than on course design, teacher feedback and student support. The author’s conclusion may therefore be premature: the evidence supports a need for better-designed online courses, not necessarily a ban on digital learning.';
    B.reading('en', m, PASS, [
      ['What is the author’s main argument in the passage about the opinion piece?', ['The opinion piece overgeneralizes from limited evidence.', 'Online learning is always better than classroom teaching.', 'Completion rates never matter in education.', 'The school in question should be closed.'], 0, 'O texto aponta que a peça generaliza a partir de evidências limitadas.', { area: 'critical-reading' }],
      ['Which assumption underlies the opinion piece’s conclusion?', ['That the experience of one online school applies to all digital education.', 'That all teachers are well trained.', 'That online courses are always cheaper.', 'That students never need discipline.'], 0, 'A peça conclui sobre toda educação digital a partir de uma escola.', { area: 'critical-reading' }],
      ['Why does the writer of the passage mention “students who were already struggling”?', ['To suggest an alternative explanation for the low completion rates.', 'To prove that online students are lazy.', 'To praise the online school’s teachers.', 'To argue that traditional schools should be closed.'], 0, 'É uma explicação alternativa que enfraquece a conclusão da peça.', { area: 'critical-reading' }],
      ['Which phrase signals the writer’s caution about the opinion piece’s conclusion?', ['“may therefore be premature”', '“recent opinion piece”', '“online learning”', '“completion rates”'], 0, '“May be premature” qualifica e sinaliza cautela.', { area: 'critical-reading' }],
      ['What would most strengthen the opinion piece’s argument?', ['Evidence from multiple schools showing that online formats themselves cause lower completion, even for well-supported students.', 'Another opinion piece making the same claim.', 'A survey of students who dislike online classes.', 'A single personal story about dropping out.'], 0, 'Precisaria de evidência mais ampla e controlada que sustente a causalidade.', { area: 'critical-reading' }]
    ]);
    B.mcq('en', m, [
      ['“Correlation does not imply causation” means:', ['Two things occurring together does not prove one caused the other.', 'Correlation is always false.', 'Causation and correlation are identical.', 'Statistics cannot be used in arguments.'], 0, 'Correlação não prova causalidade.'],
      ['A credible source is one that:', ['provides evidence and acknowledges limitations', 'only agrees with your opinion', 'uses strong emotions instead of data', 'hides its methodology'], 0, 'Fonte confiável: evidência + transparência sobre limites.'],
      ['An “unstated assumption” in an argument is:', ['an idea the argument depends on but does not say explicitly', 'a conclusion proven by data', 'a definition in the dictionary', 'a false statistic'], 0, 'Pressuposto não declarado sustenta a conclusão implicitamente.'],
      ['Which is a sign of bias in a news report?', ['Selective use of facts to favor one side', 'Quoting experts from different perspectives', 'Providing sources for claims', 'Distinguishing facts from opinions'], 0, 'Seleção seletiva de fatos para favorecer um lado é viés.']
    ]);
    B.tf('en', m, [['Um argumento pode ser válido mesmo que suas premissas sejam falsas; por isso é importante avaliar tanto a lógica quanto a verdade das premissas.', true, 'Validade lógica e verdade das premissas são dimensões distintas.'], ['Citar uma estatística sempre encerra a discussão, mesmo sem explicar a metodologia.', false, 'A qualidade da evidência depende da metodologia e do contexto.']]);
    B.correction('en', m, [['Corrija o salto lógico: “Crime rose after the new law, so the new law caused the rise.”', ['Crime rose after the new law, but this correlation alone does not prove that the law caused the rise', 'Crime rose after the new law, although this does not prove causation'], 'Correlação temporal não estabelece causalidade; são necessárias outras evidências.']]);
  })();

  /* ============================ 18. SPELLING ============================ */
  (function () {
    const T = 'Spelling: ortografia, ditado e confusões comuns';
    lesson('spelling', T, 'A1',
      'Soletrar e escrever corretamente palavras frequentes, reconhecendo padrões ortográficos e confusões comuns.',
      'Algumas regras ajudam: (1) antes de -ing ou -ed, duplica-se a consoante final em palavras CVC quando a última sílaba é tônica (stop → stopped/stopping; plan → planned/planning), mas não quando não é (visit → visited); (2) palavras terminadas em consoante + y mudam y → i (study → studied; happy → happily), exceto antes de -ing (studying); (3) i antes de e, exceto depois de c (receive, ceiling), com exceções (weird, either); (4) palavras terminadas em -e perdem o e antes de -ing (make → making). Confusões comuns: their/there/they’re, your/you’re, its/it’s, to/too/two, then/than, affect/effect, lose/loose, quiet/quite.',
      'Ao escrever, soletre mentalmente sílaba por sílaba as palavras difíceis. Ao ouvir um ditado, escreva primeiro e revise depois.',
      [['They’re planning to visit their parents there.', 'Eles estão planejando visitar os pais deles lá.'], ['I studied for two hours and then took a break.', 'Estudei por duas horas e depois fiz uma pausa.'], ['The new rule will affect everyone; its effect will be clear soon.', 'A nova regra afetará todos; seu efeito ficará claro em breve.']],
      [['receive', 'receber', 'Did you receive my email?', { pos: 'v' }], ['usually', 'geralmente; normalmente', 'I usually wake up at seven.', { pos: 'adv' }], ['different', 'diferente', 'They have different opinions.', { pos: 'adj' }], ['because', 'porque', 'I stayed home because it was raining.', { pos: 'conj' }]]);
    m = M('spelling', T, 'A1', 'writing');
    B.mcq('en', m, [
      ['Which spelling is correct?', ['receive', 'recieve', 'receeve', 'receve'], 0, 'Regra i antes de e, exceto depois de c: receive.'],
      ['Which sentence uses “their / there / they’re” correctly?', ['They’re going to their house over there.', 'Their going to they’re house over there.', 'There going to their house over they’re.', 'They’re going to there house over their.'], 0, 'They’re = they are; their = possessivo; there = lugar.'],
      ['Choose the correct past form of “stop”.', ['stopped', 'stoped', 'stopied', 'stopt'], 0, 'CVC com sílaba final tônica duplica a consoante: stopped.'],
      ['Which word is spelled correctly?', ['beautiful', 'beatiful', 'beautifull', 'beutiful'], 0, 'Beautiful é a grafia correta.'],
      ['Choose the correct sentence.', ['It’s too late to go to the store.', 'Its too late too go too the store.', 'It’s to late to go too the store.', 'Its too late to go to the store.'], 0, 'It’s = it is; too = também/demasiado; to = preposição.'],
      ['How do you spell the plural of “child”?', ['children', 'childs', 'childrens', 'childes'], 0, 'Plural irregular: children.'],
      ['Which word means “quieto/silencioso”?', ['quiet', 'quite', 'quit', 'quote'], 0, 'Quiet = silencioso; quite = bastante.']
    ]);
    B.dictation('en', m, [
      ['They usually receive emails in the morning.', 'Ditado: They usually receive emails in the morning (eles geralmente recebem e-mails de manhã).'],
      ['I studied for two hours because the test was difficult.', 'Ditado: I studied for two hours because the test was difficult (estudei por duas horas porque a prova estava difícil).']
    ]);
    B.fill('en', m, [
      ['Complete a grafia: ___ (receber) → Did you receive my message?', ['receive'], 'Receive: i antes de e, exceto depois de c.'],
      ['Complete com their/there/they’re: ___ going home now.', ['They’re', 'They\'re'], 'They’re = they are.'],
      ['Complete: It’s ___ late to call her. (demasiado)', ['too'], 'Too = demasiado.']
    ]);
    B.error('en', m, [['She|recieve|a|letter|from|her|friend|. — qual palavra está mal soletrada?', 1, 'receive', 'A grafia correta é receive.']]);
    B.short('en', m, [['Soletre oralmente a palavra “because” e escreva-a.', ['because', 'b-e-c-a-u-s-e'], 'B-E-C-A-U-S-E.']]);
    B.tf('en', m, [['“Their” indica posse; “there” indica lugar.', true, 'Their = deles/delas; there = lá.'], ['“Stoped” é a grafia correta do passado de “stop”.', false, 'O correto é “stopped”, com consoante duplicada.']]);
  })();

  /* ============================ 19. SENTENCE BUILDING ============================ */
  (function () {
    const T = 'Sentence Building: ordem, conexão e reformulação';
    lesson('sentence-building', T, 'A2',
      'Construir, reorganizar e reformular frases em inglês, respeitando a ordem das palavras, advérbios, perguntas e conectores.',
      'A ordem básica em inglês é Sujeito + Verbo + Objeto (SVO), diferente do português em vários casos: “I like coffee very much” (não “I like very much coffee”). Advérbios de frequência ficam antes do verbo principal e depois de “be”: She often studies at night; She is often tired. Perguntas usam auxiliar + sujeito + verbo: Do you like…? / Where did you go? Perguntas com wh- ficam com a palavra interrogativa no início. Conectores ligam orações: because (causa), so (consequência), although (concessão), and/but/or. Para reformular, use sinônimos e estruturas equivalentes: “I’m too tired to go out” → “I’m so tired that I can’t go out.”',
      'Ao montar frases, localize primeiro o verbo e o sujeito; depois encaixe tempo/lugar, conectores e complementos. Em perguntas, coloque o auxiliar antes do sujeito.',
      [['She often studies English at night.', 'Ela costuma estudar inglês à noite.'], ['Where did you buy that jacket?', 'Onde você comprou aquela jaqueta?'], ['Although it was raining, we went for a walk.', 'Embora estivesse chovendo, fomos caminhar.']],
      [['although', 'embora; apesar de', 'Although she was tired, she kept studying.', { pos: 'conj' }], ['because', 'porque', 'I stayed home because I felt sick.', { pos: 'conj' }], ['often', 'frequentemente; costumamos', 'He often walks to work.', { pos: 'adv' }], ['borrow', 'pedir emprestado', 'Can I borrow your pen?', { pos: 'v' }]]);
    m = M('sentence-building', T, 'A2', 'sentence-building');
    B.order('en', m, [
      ['Monte a frase: “Ela costuma estudar inglês à noite.”', 'She|often|studies|English|at|night', 'She often studies English at night.'],
      ['Monte a pergunta: “Onde você comprou aquela jaqueta?”', 'Where|did|you|buy|that|jacket', 'Where did you buy that jacket?'],
      ['Monte a frase: “Embora estivesse chovendo, fomos caminhar.”', 'Although|it|was|raining|we|went|for|a|walk', 'Although it was raining, we went for a walk.'],
      ['Monte a frase: “Eu gosto muito de café.”', 'I|like|coffee|very|much', 'I like coffee very much.']
    ]);
    B.rewrite('en', m, [
      ['Reescreva usando “so… that”: “I was too tired to go out.”', ['I was so tired that I could not go out', 'I was so tired that I couldn’t go out', 'I was so tired that I could not go out.'], 'Too… to → so… that + cannot.'],
      ['Reescreva como pergunta: “You like sushi.”', ['Do you like sushi', 'Do you like sushi?'], 'Presente simples com “you”: Do you like…?']
    ]);
    B.correction('en', m, [['Corrija a ordem: “I like very much coffee.”', ['I like coffee very much', 'I like coffee very much.'], 'O objeto “coffee” vem antes de “very much”.']]);
    B.error('en', m, [['She|always|is|late|for|class|. — qual segmento está fora de ordem?', 1, 'is always', 'Com “be”, o advérbio vem depois: She is always late for class.']]);
    B.mcq('en', m, [
      ['Which sentence has the correct word order?', ['She often goes to the gym.', 'She goes often to the gym.', 'Often she goes to the gym?', 'Goes she often to the gym.'], 0, 'Advérbio de frequência antes do verbo principal: She often goes…'],
      ['Choose the correct question.', ['Where did you go last weekend?', 'Where you did go last weekend?', 'Where did go you last weekend?', 'Where went you last weekend?'], 0, 'Wh- + auxiliar + sujeito + verbo: Where did you go…?'],
      ['Which connector shows contrast?', ['although', 'because', 'so', 'and'], 0, 'Although = embora/apesar de (contraste/concessão).'],
      ['“Because” introduces:', ['a reason', 'a contrast', 'a sequence', 'an example'], 0, 'Because introduz causa/motivo.']
    ]);
    B.short('en', m, [['Onde fica o advérbio de frequência em “She is tired” → “She is ___ tired”?', ['She is always tired', 'depois de “is”', 'is always'], 'Com “be”, o advérbio vem depois: She is always tired.']]);
    B.tf('en', m, [['Em perguntas no presente simples, o auxiliar (do/does) vem antes do sujeito.', true, 'Do you…? / Does she…?'], ['“I like very much coffee” é a ordem natural em inglês.', false, 'A ordem natural é “I like coffee very much”.']]);
  })();

  /* ============================ 20. TRANSLATION AND INTERPRETATION ============================ */
  (function () {
    const T = 'Translation and Interpretation: sentido, contexto e registro';
    lesson('translation', T, 'B1',
      'Traduzir e interpretar textos curtos entre português e inglês, priorizando sentido, contexto, registro e naturalidade.',
      'Traduzir não é substituir palavra por palavra. Primeiro entenda a ideia completa, identifique o registro (formal, informal, técnico) e reescreva de forma natural na língua-alvo. Exemplos de armadilhas: “puxar o assunto” ≠ “pull the subject”; “fazer questão de” ≠ “make question of”; “está chovendo canivetes” ≈ “it’s raining cats and dogs”; “saudade” não tem equivalente exato (pode ser “to miss” ou “longing”). Na interpretação, tome notas de ideias e nomes, não de palavras isoladas; peça esclarecimento quando necessário (“Do you mean that…?”). Falsos amigos: “actually” = na verdade (não “atualmente”); “pretend” = fingir (não “pretender”); “parents” = pais (não “parentes”); “library” = biblioteca (não “livraria”); “push” = empurrar (não “puxar”).',
      'Ao traduzir, pergunte: “Se um falante nativo quisesse dizer exatamente isso, como escreveria?”. Evite traduções literais que soam estranhas.',
      [['Actually, I don’t agree with that.', 'Na verdade, eu não concordo com isso.'], ['She is going to present her project at the conference.', 'Ela vai apresentar o projeto dela na conferência.'], ['I miss my family when I travel.', 'Sinto saudade da minha família quando viajo.']],
      [['actually', 'na verdade; de fato', 'Actually, I prefer tea.', { pos: 'adv' }], ['current', 'atual; corrente', 'What is your current address?', { pos: 'adj' }], ['library', 'biblioteca', 'I borrowed the book from the library.', { pos: 'n' }], ['push', 'empurrar', 'Push the door to open it.', { pos: 'v' }]]);
    m = M('translation', T, 'B1', 'translation');
    B.translate('en', m, [
      ['Traduza para o inglês: “Na verdade, eu prefiro chá.”', ['Actually, I prefer tea', 'Actually, I prefer tea.', 'In fact, I prefer tea', 'In fact, I prefer tea.'], '“Actually” = na verdade (falso amigo: não é “atualmente”).'],
      ['Traduza para o inglês: “Ela costuma pegar um livro na biblioteca.”', ['She often borrows a book from the library', 'She usually borrows a book from the library', 'She often borrows books from the library'], 'Biblioteca = library; pegar emprestado = borrow.'],
      ['Traduza para o inglês: “Não empurre a porta; puxe.”', ['Don’t push the door; pull it', 'Don’t push the door, pull it', 'Do not push the door; pull it'], 'Push = empurrar; pull = puxar.'],
      ['Traduza para o português: “I miss my parents.”', ['Sinto saudade dos meus pais', 'Eu sinto saudade dos meus pais', 'Tenho saudade dos meus pais'], 'Parents = pais; miss = sentir saudade/falta.'],
      ['Traduza para o português: “Actually, the current manager is very helpful.”', ['Na verdade, o gerente atual é muito atencioso', 'Na verdade, o gerente atual é muito prestativo', 'Na verdade, o atual gerente é muito solícito'], 'Actually = na verdade; current = atual.'],
      ['Traduza para o inglês: “Ele fingiu que não me viu.”', ['He pretended not to see me', 'He pretended that he did not see me', 'He pretended not to see me.'], 'Pretend = fingir (falso amigo: não é “pretender”).']
    ]);
    B.mcq('en', m, [
      ['“Actually” em inglês significa:', ['na verdade; de fato', 'atualmente', 'realmente agora', 'no futuro'], 0, 'Actually = na verdade (falso amigo).'],
      ['“Library” significa:', ['biblioteca', 'livraria', 'papelaria', 'secretaria'], 0, 'Library = biblioteca; livraria = bookshop.'],
      ['“Parents” significa:', ['pais (pai e mãe)', 'parentes', 'padrinhos', 'primos'], 0, 'Parents = pais; parentes = relatives.'],
      ['A tradução mais natural de “Sinto saudade dela” é:', ['I miss her.', 'I feel missing of her.', 'I have saudade of her.', 'I miss of her.'], 0, '“Miss” já expressa saudade/falta de alguém: I miss her.']
    ]);
    B.fill('en', m, [
      ['Complete com o falso amigo correto: ___, I don’t think that’s a good idea. (na verdade)', ['Actually'], 'Actually = na verdade.'],
      ['Complete: I borrowed this book from the ___. (biblioteca)', ['library'], 'Library = biblioteca.'],
      ['Complete: ___ the door to open it; don’t pull. (empurre)', ['Push'], 'Push = empurrar.']
    ]);
    B.tf('en', m, [['“Pretend” significa “pretender” em português.', false, '“Pretend” significa “fingir”; “pretender” = intend/plan.'], ['Uma boa tradução prioriza o sentido e a naturalidade, não a correspondência palavra por palavra.', true, 'Tradução é recriação de sentido e registro.']]);
    B.short('en', m, [['Por que “I have 20 years” é uma tradução inadequada de “Tenho 20 anos”?', ['porque em inglês a idade usa o verbo “be”: I am 20 years old', 'em inglês usa-se be, não have, para idade'], 'Idade em inglês: I am 20 years old (não “I have 20 years”).']]);
  })();
})();
