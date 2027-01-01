/* AOBA — Inglês A2 (CEFR): passado, futuro, comparação, conselhos, histórias e trabalho. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  /* ================= UNIDADE 1 · CONTANDO O PASSADO ================= */

  A.lesson('en', { level: 'A2', unitId: 'en-a2-u1', topic: 'Past Simple', area: 'grammar',
    objective: 'Contar ações concluídas no passado com verbos regulares e irregulares.',
    explanation: 'O Past Simple descreve ações terminadas no passado: “I visited my aunt yesterday”. Verbos regulares recebem -ed (work → worked, live → lived, study → studied, stop → stopped). Irregulares têm forma própria (go → went, see → saw, buy → bought, have → had, do → did). Negativas e perguntas usam did + verbo base: “I didn’t go” / “Did you see?”. Marcadores: yesterday, last week, ago, in 2020.',
    tip: 'Depois de “did/didn’t” o verbo volta à forma base: “Did you went?” está errado.',
    vocab: [
      ['went', 'foi; fui (passado de go)', 'She went to London last year.', { pos: 'v' }],
      ['bought', 'comprou (passado de buy)', 'I bought a new phone yesterday.', { pos: 'v' }],
      ['yesterday', 'ontem', 'We watched a film yesterday.', { pos: 'adv' }]
    ] });
  A.lesson('en', { level: 'A2', unitId: 'en-a2-u1', topic: 'Past Continuous', area: 'grammar',
    objective: 'Descrever uma ação que estava em andamento no passado e interrompida por outra.',
    explanation: 'O Past Continuous é was/were + verbo com -ing: “I was studying at nine”. Usamos para uma ação em progresso em certo momento do passado. Com o Past Simple, marca a ação que interrompe: “I was studying when the phone rang”. Negativa: wasn’t/weren’t + -ing. Pergunta: “Were you sleeping?”.',
    tip: 'Ação longa de fundo = Past Continuous; ação curta que interrompe = Past Simple.',
    vocab: [
      ['was studying', 'estava estudando', 'I was studying when my friend called.', { pos: 'v' }],
      ['while', 'enquanto', 'She was cooking while I was reading.', { pos: 'conj' }],
      ['suddenly', 'de repente', 'I was walking home when suddenly it started to rain.', { pos: 'adv' }]
    ] });
  A.lesson('en', { level: 'A2', unitId: 'en-a2-u1', topic: 'Viagens', area: 'english-for-travel',
    objective: 'Falar de viagens: transporte, hotel, aeroporto e problemas comuns.',
    explanation: 'Vocabulário essencial: airport (aeroporto), flight (voo), ticket (bilhete/passagem), luggage (bagagem), passport (passaporte), boarding gate (portão de embarque), delay (atraso), hotel, check-in, reservation (reserva), trip (viagem). Frases úteis: “Where is the boarding gate?”, “My flight is delayed”, “I have a reservation”.',
    tip: '“Trip” é a viagem; “travel” é o ato de viajar (verbo ou substantivo incontável).',
    vocab: [
      ['flight', 'voo', 'Our flight to Lisbon is at noon.', { pos: 'n' }],
      ['luggage', 'bagagem', 'My luggage is still at the airport.', { pos: 'n' }],
      ['reservation', 'reserva', 'I have a reservation for two nights.', { pos: 'n' }]
    ] });

  let m = A.meta('en', 'A2', 'en-a2-u1', 'Past Simple', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['I ___ my grandmother last weekend.', ['visited', 'visit', 'visiting', 'visits'], 0, '“Last weekend” pede Past Simple: visited.'],
    ['Choose the correct sentence.', ['She didn’t go to the party.', 'She didn’t went to the party.', 'She not went to the party.', 'She doesn’t went to the party.'], 0, 'Depois de didn’t o verbo fica na forma base: go.']
  ]);
  B.error('en', m, [['Did|you|saw|the|film|yesterday — qual trecho está errado?', 2, 'see', 'Depois de “Did” usamos o verbo base: Did you see…?']]);
  B.fill('en', m, [['Complete com o passado de “buy”: She ___ a new bike last month.', ['bought'], '“Buy” é irregular: buy → bought.']]);
  B.rewrite('en', m, [['Reescreva na negativa: “He went to school yesterday.”', ['He didn’t go to school yesterday', 'He did not go to school yesterday'], 'Past Simple negativo: didn’t + verbo base.']]);
  B.order('en', m, [['Monte a frase: “Nós vimos um filme ontem à noite.”', 'We|watched|a|film|last|night', 'We watched a film last night.']]);
  B.translate('en', m, [['Traduza: “Eu comprei um telefone novo ontem.”', ['I bought a new phone yesterday', 'I bought a new telephone yesterday'], 'Past Simple de buy = bought.']]);

  m = A.meta('en', 'A2', 'en-a2-u1', 'Past Continuous', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['I ___ TV when you called me.', ['was watching', 'watched', 'were watching', 'watch'], 0, 'Com “I” usamos was + verbo -ing: I was watching TV.'],
    ['They ___ football at 5 p.m. yesterday.', ['were playing', 'was playing', 'played', 'are playing'], 0, 'Com “they” usamos were + -ing: were playing.']
  ]);
  B.tf('en', m, [
    ['Na frase “I was sleeping when the phone rang”, o Past Continuous descreve a ação em andamento.', true, 'Correto: “was sleeping” é a ação de fundo; “rang” é a que interrompe.'],
    ['Para perguntar usamos “Was you studying?”.', false, 'Incorreto: com “you” usamos “Were you studying?”.']
  ]);
  B.dialogue('en', m, [['— What were you doing at eight last night?\n— ___', ['I was studying for the test.', 'I study every night.', 'Yes, I was.', 'At my house.'], 0, 'A pergunta está no Past Continuous, então a resposta também: I was studying…']]);

  m = A.meta('en', 'A2', 'en-a2-u1', 'Viagens', 'english-for-travel', { skill: 'vocabulary' });
  B.dialogue('en', m, [
    ['— Where is the boarding gate for flight 204?\n— ___', ['It is gate 12, on the second floor.', 'My flight is delayed.', 'I have a reservation.', 'Two bags, please.'], 0, 'A pergunta pede o local do portão: It is gate 12.'],
    ['— Good morning. I have a reservation for two nights.\n— ___', ['May I have your name, please?', 'Here is your bill.', 'The flight is delayed.', 'No, thank you.'], 0, 'No check-in de hotel, o recepcionista pede o nome.']
  ]);
  B.mcq('en', m, [['Antes de embarcar, você mostra o passaporte e o ___.', ['boarding pass', 'luggage', 'delay', 'highway'], 0, 'O cartão de embarque é o “boarding pass”.']]);
  B.fill('en', m, [['Complete: Our flight is ___ because of the storm. (atrasado)', ['delayed'], 'Atrasado = delayed.']]);
  B.match('en', m, [['Associe as palavras de viagem:', 'flight=voo;luggage=bagagem;delay=atraso;ticket=bilhete', 'Flight = voo; luggage = bagagem; delay = atraso; ticket = bilhete.']]);
  B.reading('en', m, 'Last summer, Clara went to Portugal with her family. They stayed in a small hotel in Lisbon for five days. On the first day, their flight was delayed for two hours, so they arrived late. The next morning, they visited the old castle and tried local food. Clara bought some gifts for her friends. She took many photos and had a wonderful trip.', [
    ['How long did Clara stay in Lisbon?', ['Five days', 'Two hours', 'One day', 'Two weeks'], 0, 'O texto diz: “They stayed in a small hotel in Lisbon for five days.”'],
    ['Why did they arrive late?', ['Their flight was delayed.', 'They lost their luggage.', 'They missed the bus.', 'The hotel was full.'], 0, 'O texto diz: “their flight was delayed for two hours, so they arrived late.”']
  ]);
  B.write('en', m, [['Escreva 4–5 frases sobre uma viagem que você fez: para onde foi, com quem, o que visitou e o que aconteceu de mais marcante.', 'Last year I travelled to Salvador with my family. We stayed in a hotel near the beach for four days. On the first day, we visited the old town and tried delicious food. One afternoon it rained, so we stayed at the hotel and played cards. It was a great trip.', 'Gramática;Vocabulário;Organização;Coerência;Adequação à proposta', 'Use Past Simple e vocabulário de viagens.']]);

  /* ================= UNIDADE 2 · PLANOS E FUTURO ================= */

  A.lesson('en', { level: 'A2', unitId: 'en-a2-u2', topic: 'Going to', area: 'grammar',
    objective: 'Falar de planos e intenções já decididos e de previsões com evidência.',
    explanation: '“Be going to + verbo” expressa plano ou intenção decidida antes da fala: “I am going to study tonight”. Também expressa previsão com evidência visível: “Look at those clouds! It is going to rain”. Negativa: “I’m not going to travel”. Pergunta: “Are you going to come?”.',
    tip: '“Going to” precisa do verbo to be conjugado: I am / she is / they are going to.',
    vocab: [
      ['going to', 'ir (fazer algo); futuro com plano', 'I am going to study tonight.', { pos: 'expr' }],
      ['plan', 'plano; planejar', 'What is your plan for the weekend?', { pos: 'n' }],
      ['next week', 'semana que vem', 'We are going to visit our cousins next week.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'A2', unitId: 'en-a2-u2', topic: 'Will', area: 'grammar',
    objective: 'Fazer previsões, decisões na hora, ofertas e promessas com will.',
    explanation: '“Will + verbo base” é usado para decisões tomadas no momento da fala (“I’ll help you”), previsões sem evidência (“I think it will rain”), promessas (“I won’t be late”) e ofertas. É igual para todas as pessoas. Negativa: won’t (will not). Pergunta: “Will you come?” — “Yes, I will”.',
    tip: 'Decisão na hora = will; plano já decidido = going to.',
    vocab: [
      ['will', 'vai (futuro); auxiliar do futuro', 'I think she will like the gift.', { pos: 'v' }],
      ['won’t', 'não vai (will not)', 'I won’t be late tomorrow.', { pos: 'v' }],
      ['probably', 'provavelmente', 'He will probably arrive at nine.', { pos: 'adv' }]
    ] });
  A.lesson('en', { level: 'A2', unitId: 'en-a2-u2', topic: 'Present Continuous', area: 'grammar',
    objective: 'Falar do que está acontecendo agora e de compromissos futuros combinados.',
    explanation: 'O Present Continuous é am/is/are + verbo -ing. Usamos para ações acontecendo agora (“She is reading now”) e para arranjos futuros já marcados (“We are meeting Ana tomorrow at six”). Verbos terminados em -e perdem o e (write → writing); consoante-vogal-consoante dobra (run → running). Negativa: isn’t/aren’t + -ing.',
    tip: 'Palavras como now, at the moment, look! pedem Present Continuous.',
    vocab: [
      ['right now', 'agora mesmo', 'I am working right now.', { pos: 'expr' }],
      ['meeting', 'reunião; encontrando', 'We are meeting the client tomorrow morning.', { pos: 'n' }],
      ['at the moment', 'no momento', 'She is cooking dinner at the moment.', { pos: 'expr' }]
    ] });

  m = A.meta('en', 'A2', 'en-a2-u2', 'Going to', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['Look at those clouds! It ___ rain.', ['is going to', 'go to', 'going to', 'is go to'], 0, 'Previsão com evidência: is going to rain.'],
    ['They ___ travel next month. (plano)', ['are going to', 'is going to', 'going to', 'goes to'], 0, 'Com “they” usamos are going to.']
  ]);
  B.fill('en', m, [['Complete: I am ___ to start a new course in March.', ['going'], 'A estrutura é be + going to + verbo.']]);
  B.tf('en', m, [['“She is going to visit her aunt” fala de um plano já decidido.', true, 'Correto: be going to expressa plano ou intenção.']]);
  B.error('en', m, [['I|am|going|to|studies|tonight — qual trecho está errado?', 4, 'study', 'Depois de “going to” usamos o verbo base: study.']]);

  m = A.meta('en', 'A2', 'en-a2-u2', 'Will', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['Don’t worry, I ___ help you with your bags.', ['will', 'am', 'do', 'did'], 0, 'Oferta decidida na hora: I will help you (I’ll help you).'],
    ['I think she ___ like the present.', ['will', 'is going to', 'does', 'did'], 0, 'Previsão com “I think” costuma usar will.']
  ]);
  B.rewrite('en', m, [['Reescreva na negativa: “He will come to the meeting.”', ['He won’t come to the meeting', 'He will not come to the meeting'], 'Will + not = won’t.']]);
  B.dialogue('en', m, [['— I can’t open this jar.\n— ___', ['I’ll help you.', 'I helped you.', 'I am going help you.', 'Yes, I will.'], 0, 'Oferta imediata: I’ll help you.']]);
  B.translate('en', m, [['Traduza: “Eu acho que vai chover amanhã.”', ['I think it will rain tomorrow', 'I think it is going to rain tomorrow', 'I think it’ll rain tomorrow'], 'Previsão: I think it will rain tomorrow.']]);

  m = A.meta('en', 'A2', 'en-a2-u2', 'Present Continuous', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['Be quiet! The baby ___ asleep.', ['is falling', 'falls', 'fall', 'are falling'], 0, 'Ação acontecendo agora: is falling asleep.'],
    ['What ___ you doing right now?', ['are', 'is', 'do', 'does'], 0, 'Com “you” usamos are: What are you doing?']
  ]);
  B.fill('en', m, [['Complete com o gerúndio de “run”: He is ___ in the park.', ['running'], '“Run” dobra a consoante: running.']]);
  B.dialogue('en', m, [['— What are you doing this weekend?\n— ___', ['I am visiting my grandparents.', 'I visited my grandparents.', 'Yes, I am.', 'At my grandparents’ house.'], 0, 'A pergunta usa Present Continuous para arranjo futuro; a resposta mantém a estrutura.']]);
  B.order('en', m, [['Monte a frase: “Ela está estudando para a prova agora.”', 'She|is|studying|for|the|test|right|now', 'Present Continuous: She is studying for the test right now.']]);

  /* ================= UNIDADE 3 · COMPARAR E ACONSELHAR ================= */

  A.lesson('en', { level: 'A2', unitId: 'en-a2-u3', topic: 'Comparatives e superlatives', area: 'grammar',
    objective: 'Comparar duas ou mais coisas e destacar o extremo de um grupo.',
    explanation: 'Comparativo: adjetivos curtos recebem -er + than (faster than); longos usam more + adjetivo + than (more expensive than). Superlativo: the + -est (the fastest) ou the most + adjetivo (the most expensive). Irregulares: good → better → the best; bad → worse → the worst; far → farther/further → the farthest/furthest. “Than” introduz a comparação.',
    tip: 'Nunca combine “more” com “-er”: “more faster” está errado.',
    vocab: [
      ['cheaper than', 'mais barato que', 'This phone is cheaper than that one.', { pos: 'expr' }],
      ['the best', 'o melhor', 'That was the best film of the year.', { pos: 'expr' }],
      ['the most expensive', 'o mais caro', 'It is the most expensive restaurant in town.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'A2', unitId: 'en-a2-u3', topic: 'Must, should e have to', area: 'grammar',
    objective: 'Dar conselhos, falar de obrigações e proibições.',
    explanation: '“Should” dá conselho: “You should drink more water”. “Must” expressa obrigação forte ou regra interna (“You must wear a helmet here”) e dedução (“She must be tired”). “Have to” expressa obrigação externa: “I have to wear a uniform at work”. Negativas: shouldn’t (não deveria), mustn’t (proibido), don’t have to (não precisa).',
    tip: '“Mustn’t” = proibido; “don’t have to” = não é necessário. São coisas diferentes!',
    vocab: [
      ['should', 'deveria (conselho)', 'You should see a doctor.', { pos: 'v' }],
      ['have to', 'ter que (obrigação externa)', 'I have to finish this report today.', { pos: 'expr' }],
      ['mustn’t', 'não pode (proibição)', 'You mustn’t smoke in the hospital.', { pos: 'v' }]
    ] });

  m = A.meta('en', 'A2', 'en-a2-u3', 'Comparatives e superlatives', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['This is ___ restaurant in the city.', ['the best', 'better', 'the better', 'best'], 0, 'Superlativo irregular de good: the best.'],
    ['My new laptop is ___ than my old one.', ['faster', 'more fast', 'fastest', 'fast'], 0, 'Adjetivo curto: faster than.']
  ]);
  B.error('en', m, [['This|jacket|is|more|cheap|than|that|one — qual trecho está errado?', 4, 'cheaper', '“Cheap” é curto: cheaper than.']]);
  B.rewrite('en', m, [['Reescreva usando superlativo: “No other player is better than him.”', ['He is the best player', 'He’s the best player'], '“Better than any other” equivale ao superlativo the best.']]);
  B.match('en', m, [['Associe o adjetivo ao superlativo:', 'good=the best;bad=the worst;far=the furthest;big=the biggest', 'Good → the best; bad → the worst; far → the furthest; big → the biggest.']]);
  B.fill('en', m, [['Complete: São Paulo is ___ (big) than Curitiba.', ['bigger'], '“Big” dobra a consoante: bigger.']]);
  B.pron('en', m, [['Qual palavra tem a sílaba tônica na primeira sílaba?', ['CHEAPER', 'expensive', 'reLAX', 'beGIN'], 0, 'CHEAPer: o comparativo de adjetivos curtos mantém a tônica na raiz.']]);

  m = A.meta('en', 'A2', 'en-a2-u3', 'Must, should e have to', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['You look tired. You ___ take a break.', ['should', 'mustn’t', 'have to', 'don’t have to'], 0, 'Conselho: should.'],
    ['Passengers ___ show their passports at the gate.', ['must', 'shouldn’t', 'don’t have to', 'mustn’t'], 0, 'Obrigação/regra: must.'],
    ['You ___ pay. The museum is free today.', ['don’t have to', 'mustn’t', 'should', 'have to'], 0, 'Não é necessário pagar: don’t have to.']
  ]);
  B.tf('en', m, [
    ['“You mustn’t park here” significa que estacionar aqui é proibido.', true, 'Correto: mustn’t expressa proibição.'],
    ['“She must be tired” expressa uma obrigação.', false, 'Incorreto: aqui “must” expressa dedução (ela deve estar cansada).']
  ]);
  B.dialogue('en', m, [['— I have a terrible headache.\n— ___', ['You should rest and drink some water.', 'You mustn’t rest.', 'You don’t have to drink water.', 'Yes, I do.'], 0, 'Diante de um problema de saúde, damos conselho com should.']]);
  B.order('en', m, [['Monte a frase: “Nós temos que terminar o relatório hoje.”', 'We|have|to|finish|the|report|today', 'Obrigação: have to + verbo base.']]);
  B.translate('en', m, [['Traduza: “Você não deveria comer tanto açúcar.”', ['You shouldn’t eat so much sugar', 'You should not eat so much sugar'], 'Conselho negativo: shouldn’t + verbo base.']]);

  /* ================= UNIDADE 4 · HISTÓRIAS E BEM-ESTAR ================= */

  A.lesson('en', { level: 'A2', unitId: 'en-a2-u4', topic: 'Object pronouns e conectores', area: 'grammar',
    objective: 'Substituir objetos por pronomes e ligar ideias com conectores básicos.',
    explanation: 'Pronomes objeto vêm depois do verbo ou de preposição: me, you, him, her, it, us, them. “I saw Ana” → “I saw her”; “Talk to Paulo” → “Talk to him”. Conectores: and (e), but (mas), because (porque), so (então/portanto), or (ou), although (embora), however (no entanto).',
    tip: 'Pronome objeto nunca é sujeito: “Me like coffee” está errado; o certo é “I like coffee”.',
    vocab: [
      ['because', 'porque', 'I stayed home because it was raining.', { pos: 'conj' }],
      ['so', 'então; por isso', 'The shop was closed, so we went home.', { pos: 'conj' }],
      ['him', 'o; lhe (ele)', 'I called him yesterday.', { pos: 'pron' }]
    ] });
  A.lesson('en', { level: 'A2', unitId: 'en-a2-u4', topic: 'Saúde e bem-estar', area: 'vocabulary',
    objective: 'Descrever sintomas, falar de hábitos saudáveis e pedir ajuda em uma consulta.',
    explanation: 'Sintomas: headache (dor de cabeça), stomachache (dor de barriga), fever (febre), cough (tosse), sore throat (dor de garganta), cold (resfriado), back pain (dor nas costas). Hábitos: sleep well, eat healthy food, exercise, drink water. Na consulta: “I have a sore throat”, “I feel dizzy”, “I have had this fever since Monday”.',
    tip: '“I have a headache” (dor de cabeça) usa have, não be.',
    vocab: [
      ['headache', 'dor de cabeça', 'I have a terrible headache.', { pos: 'n' }],
      ['sore throat', 'dor de garganta', 'She has a sore throat and a cough.', { pos: 'n' }],
      ['healthy', 'saudável', 'Eating vegetables is part of a healthy diet.', { pos: 'adj' }]
    ] });
  A.lesson('en', { level: 'A2', unitId: 'en-a2-u4', topic: 'Experiências cotidianas', area: 'everyday-english',
    objective: 'Contar experiências do dia a dia e de lazer com naturalidade.',
    explanation: 'Vocabulário de experiências: go out (sair), try (experimentar), meet friends (encontrar amigos), have a good time (se divertir), take photos (tirar fotos), visit (visitar), stay home (ficar em casa), cook (cozinhar), watch a series (assistir a uma série). Frases: “I had a great time at the party”, “Have you ever tried…?”.',
    tip: '“Have a good time” = se divertir; “take photos” = tirar fotos (não “make photos”).',
    vocab: [
      ['have a good time', 'se divertir; passar um bom momento', 'We had a good time at the beach.', { pos: 'expr' }],
      ['try', 'tentar; experimentar', 'I want to try that new restaurant.', { pos: 'v' }],
      ['take photos', 'tirar fotos', 'She likes to take photos of the sunset.', { pos: 'expr' }]
    ] });

  m = A.meta('en', 'A2', 'en-a2-u4', 'Object pronouns e conectores', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['I saw Ana at the mall, so I talked to ___.', ['her', 'she', 'hers', 'he'], 0, 'Depois de preposição usamos pronome objeto: talked to her.'],
    ['The test was difficult, ___ I passed it.', ['but', 'because', 'so', 'or'], 0, 'Contraste: difficult, but I passed.'],
    ['I didn’t go to work ___ I was sick.', ['because', 'so', 'but', 'or'], 0, 'Causa: because.']
  ]);
  B.rewrite('en', m, [['Substitua “the tickets” por um pronome objeto: “I bought the tickets.”', ['I bought them', 'I bought them.'], '“The tickets” (plural, coisa) vira “them”.']]);
  B.error('en', m, [['Me|and|my|sister|went|to|the|park — qual trecho está errado?', 0, 'My sister and I', 'No início da frase usamos o pronome sujeito: My sister and I.']]);
  B.order('en', m, [['Monte a frase: “Eu liguei para ele, mas ele não atendeu.”', 'I|called|him|but|he|didn’t|answer', 'I called him, but he didn’t answer.']]);
  B.translate('en', m, [['Traduza: “Nós convidamos ela para a festa.”', ['We invited her to the party'], 'Objeto direto = pronome objeto: her.']]);

  m = A.meta('en', 'A2', 'en-a2-u4', 'Saúde e bem-estar', 'vocabulary', { skill: 'vocabulary' });
  B.dialogue('en', m, [
    ['— Good morning, doctor. I have a sore throat and a fever.\n— ___', ['How long have you had these symptoms?', 'I am fine, thank you.', 'You are welcome.', 'Here is your ticket.'], 0, 'O médico pergunta há quanto tempo os sintomas aparecem.'],
    ['— I have a terrible headache.\n— ___', ['You should rest in a dark room.', 'You mustn’t drink water.', 'I don’t like headaches.', 'Yes, I have.'], 0, 'Conselho adequado para dor de cabeça: descansar em local escuro.']
  ]);
  B.mcq('en', m, [
    ['I have a ___. I need to see a dentist.', ['toothache', 'headache', 'backache', 'stomachache'], 0, 'Dor de dente = toothache.'],
    ['To stay healthy, you should ___ every day.', ['exercise', 'smoke', 'skip breakfast', 'stay up late'], 0, 'Hábito saudável: exercise.']
  ]);
  B.match('en', m, [['Associe os sintomas:', 'fever=febre;cough=tosse;headache=dor de cabeça;stomachache=dor de barriga', 'Fever = febre; cough = tosse; headache = dor de cabeça; stomachache = dor de barriga.']]);
  B.fill('en', m, [['Complete: She has a ___ throat. (dor de garganta)', ['sore'], 'A expressão é “sore throat”.']]);
  B.reading('en', m, 'Dr. Lima works at a small clinic in Recife. Every morning he sees about twelve patients. Most of them have a cold, a cough or a headache. He always asks the same question first: “How long have you had these symptoms?” Then he gives simple advice: rest, drink water and, if necessary, take medicine. He believes many problems start with poor sleep and too much stress.', [
    ['What does Dr. Lima ask his patients first?', ['How long they have had the symptoms', 'What they ate for breakfast', 'Where they live', 'If they have insurance'], 0, 'O texto diz: “He always asks the same question first: ‘How long have you had these symptoms?’”'],
    ['According to the text, many problems start with ___.', ['poor sleep and too much stress', 'too much exercise', 'cold weather', 'bad food at the clinic'], 0, 'O texto diz: “He believes many problems start with poor sleep and too much stress.”']
  ]);
  B.write('en', m, [['Descreva seus hábitos de saúde em 4–5 frases: o que você come, se pratica exercícios, como dorme e o que gostaria de melhorar.', 'I try to eat healthy food every day. I usually have fruit for breakfast and vegetables for lunch. I don’t exercise much, but I walk to work three times a week. I sleep about seven hours a night. I would like to drink more water and sleep better.', 'Gramática;Vocabulário;Organização;Coerência;Adequação à proposta', 'Use vocabulário de saúde e advérbios de frequência.']]);

  m = A.meta('en', 'A2', 'en-a2-u4', 'Experiências cotidianas', 'everyday-english', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['We ___ a great time at the festival last weekend.', ['had', 'made', 'did', 'took'], 0, 'Colocação: have a good/great time.'],
    ['I want to ___ that new restaurant downtown.', ['try', 'make', 'do', 'get'], 0, 'Experimentar um restaurante = try.'],
    ['She likes to ___ photos of the sunset.', ['take', 'make', 'do', 'play'], 0, 'Tirar fotos = take photos.']
  ]);
  B.dialogue('en', m, [['— How was your weekend?\n— ___', ['It was great! I went hiking with friends.', 'I am going to study.', 'Yes, I was.', 'At seven o’clock.'], 0, 'A pergunta pede uma avaliação do fim de semana.']]);
  B.order('en', m, [['Monte a frase: “Nós nos divertimos muito na festa.”', 'We|had|a|really|good|time|at|the|party', 'We had a really good time at the party.']]);
  B.pron('en', m, [['Em qual palavra a letra “a” tem o som /æ/, como em “cat”?', ['had', 'want', 'water', 'father'], 0, '“Had” tem o som /æ/; “want” /ɒ/, “water” /ɔː/, “father” /ɑː/.']]);
  B.speak('en', m, [['Conte em 30 segundos uma experiência cotidiana marcante que você teve recentemente (onde foi, com quem e como foi).', 'Last month I tried a new restaurant with my sister. The food was delicious and the place was very cozy. We had a great time and took lots of photos. I want to go back there next month.', 'Use Past Simple e expressões como “had a good time” e “tried”.']]);

  /* ================= UNIDADE 5 · TECNOLOGIA E TRABALHO ================= */

  A.lesson('en', { level: 'A2', unitId: 'en-a2-u5', topic: 'Tecnologia, trabalho e estudos', area: 'vocabulary',
    objective: 'Falar de tecnologia, rotina de trabalho e estudos com vocabulário atual.',
    explanation: 'Tecnologia: device (dispositivo), screen (tela), password (senha), download (baixar), upload (enviar), website (site), app (aplicativo), search (pesquisar), save (salvar), log in (entrar). Trabalho e estudos: meeting (reunião), deadline (prazo), colleague (colega), report (relatório), assignment (tarefa), course (curso), degree (diploma/formação), shift (turno).',
    tip: '“Download” e “upload” também funcionam como verbo: to download a file, to upload a photo.',
    vocab: [
      ['deadline', 'prazo final', 'The deadline for the project is Friday.', { pos: 'n' }],
      ['password', 'senha', 'I forgot my password again.', { pos: 'n' }],
      ['colleague', 'colega de trabalho', 'My colleague helped me with the report.', { pos: 'n' }]
    ] });
  A.lesson('en', { level: 'A2', unitId: 'en-a2-u5', topic: 'Quantifiers e advérbios', area: 'grammar',
    objective: 'Usar quantificadores e advérbios de modo e intensidade com precisão.',
    explanation: 'Quantifiers: a lot of / lots of (muito, com contáveis e incontáveis), many (contáveis), much (incontáveis), a few (alguns, contáveis), a little (um pouco, incontáveis), enough (suficiente), too much/too many (demais). Advérbios de modo (quickly, carefully, well) descrevem como a ação acontece; de intensidade (very, really, quite, too) modificam adjetivos e advérbios.',
    tip: '“Too” = demais (negativo); “very” = muito (neutro). “Too much” e “too many” variam com contável/incontável.',
    vocab: [
      ['a few', 'alguns; poucos (contável)', 'I have a few questions about the project.', { pos: 'det' }],
      ['enough', 'suficiente', 'We don’t have enough time to finish today.', { pos: 'det' }],
      ['too many', 'demasiados (contável)', 'There are too many emails in my inbox.', { pos: 'det' }]
    ] });
  A.lesson('en', { level: 'A2', unitId: 'en-a2-u5', topic: 'Infinitive e gerund', area: 'grammar',
    objective: 'Escolher entre infinitivo (to + verbo) e gerúndio (-ing) depois de verbos comuns.',
    explanation: 'Alguns verbos pedem infinitivo: want to go, need to study, decide to buy, hope to see, plan to travel, learn to swim. Outros pedem gerúndio: enjoy reading, finish working, mind waiting, keep trying, suggest going, avoid eating. Alguns aceitam os dois com sentido parecido: like/love/hate + to/-ing. Preposição + verbo sempre usa -ing: good at writing, interested in learning.',
    tip: 'Depois de preposição (in, at, of, about, without) o verbo sempre termina em -ing.',
    vocab: [
      ['enjoy', 'gostar de; curtir (pede -ing)', 'I enjoy listening to podcasts.', { pos: 'v' }],
      ['decide', 'decidir (pede to + verbo)', 'She decided to change jobs.', { pos: 'v' }],
      ['finish', 'terminar (pede -ing)', 'He finished writing the email.', { pos: 'v' }]
    ] });

  m = A.meta('en', 'A2', 'en-a2-u5', 'Tecnologia, trabalho e estudos', 'vocabulary', { skill: 'vocabulary' });
  B.reading('en', m, 'Many companies now allow employees to work from home a few days a week. To do this, workers need a good internet connection, a reliable device and clear communication with their colleagues. Every morning, the team meets online for fifteen minutes to discuss tasks and deadlines. Some people love remote work because they save time on commuting. Others miss the office because they learn better when they can ask a question face to face.', [
    ['What do workers need to work from home?', ['A good internet connection and a reliable device', 'A bigger office and more meetings', 'A new uniform and a car', 'A TV and a radio'], 0, 'O texto cita “a good internet connection, a reliable device and clear communication”.'],
    ['Why do some people love remote work?', ['Because they save time on commuting.', 'Because they miss the office.', 'Because they have more meetings.', 'Because they don’t need to work.'], 0, 'O texto diz: “Some people love remote work because they save time on commuting.”']
  ]);
  B.mcq('en', m, [
    ['You need to ___ your password to access the platform.', ['enter', 'make', 'do', 'play'], 0, 'Digitar/inserir a senha = enter your password.'],
    ['The project must be finished before the ___ on Friday.', ['deadline', 'meeting', 'device', 'screen'], 0, 'Prazo final = deadline.']
  ]);
  B.dialogue('en', m, [['— Hi, can you send me the report by Friday?\n— ___', ['Sure, I’ll send it by Thursday.', 'Yes, I am the report.', 'No, I don’t have a deadline.', 'I am fine, thanks.'], 0, 'A resposta confirma o prazo e propõe enviar antes.']]);
  B.match('en', m, [['Associe os termos de trabalho e tecnologia:', 'deadline=prazo;meeting=reunião;device=dispositivo;report=relatório', 'Deadline = prazo; meeting = reunião; device = dispositivo; report = relatório.']]);
  B.fill('en', m, [['Complete: I can’t log ___ to my account.', ['in'], '“Entrar na conta” = log in.']]);
  B.pron('en', m, [['Qual sílaba é tônica em “technology”?', ['NO-lo-gy', 'tech-NO-lo-gy', 'tech-no-LO-gy', 'TECH-no-lo-gy'], 0, 'Em inglês: tech-NO-logy (/tekˈnɒlədʒi/).']]);

  m = A.meta('en', 'A2', 'en-a2-u5', 'Quantifiers e advérbios', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['I have ___ questions about the project.', ['a few', 'a little', 'much', 'too much'], 0, '“Questions” é contável plural: a few.'],
    ['We don’t have ___ time to finish today.', ['enough', 'too many', 'a few', 'many'], 0, 'Tempo (incontável) suficiente = enough time.'],
    ['There are ___ cars on the road at 6 p.m.', ['too many', 'too much', 'a little', 'much'], 0, '“Cars” é contável: too many cars.']
  ]);
  B.error('en', m, [['She|drove|careful|on|the|rainy|road — qual trecho está errado?', 2, 'carefully', 'Advérbio de modo modifica o verbo: drove carefully.']]);
  B.rewrite('en', m, [['Reescreva com “too many”: “There are a lot of people in the room.”', ['There are too many people in the room'], '“Too many” indica excesso com substantivos contáveis.']]);
  B.tf('en', m, [['“A little” é usado com substantivos incontáveis, como “water” ou “time”.', true, 'Correto: a little water, a little time.']]);

  m = A.meta('en', 'A2', 'en-a2-u5', 'Infinitive e gerund', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['I enjoy ___ to music while I work.', ['listening', 'to listen', 'listen', 'listens'], 0, '“Enjoy” pede gerúndio: enjoy listening.'],
    ['She decided ___ a new course.', ['to take', 'taking', 'take', 'takes'], 0, '“Decide” pede infinitivo: decided to take.'],
    ['He is interested in ___ about other cultures.', ['learning', 'to learn', 'learn', 'learns'], 0, 'Depois de preposição (in) usamos -ing: learning.']
  ]);
  B.fill('en', m, [['Complete: I don’t mind ___ (wait) for you.', ['waiting'], '“Mind” pede gerúndio: waiting.']]);
  B.order('en', m, [['Monte a frase: “Ela terminou de escrever o e-mail.”', 'She|finished|writing|the|email', '“Finish” pede gerúndio: finished writing.']]);
  B.translate('en', m, [['Traduza: “Eu quero aprender a programar.”', ['I want to learn to program', 'I want to learn programming', 'I want to learn how to program'], '“Want” pede infinitivo: want to learn.']]);
  B.dialogue('en', m, [['— Do you mind opening the window?\n— ___', ['Not at all.', 'Yes, I mind.', 'I open the window.', 'It is opened.'], 0, '“Do you mind…?” aceita “Not at all” para dizer que não se importa.']]);
  B.speak('en', m, [['Fale por 30 segundos sobre o que você gosta e o que não gosta de fazer no trabalho ou nos estudos. Use “enjoy”, “don’t mind” e “want to”.', 'In my job, I enjoy working with people and I don’t mind answering emails. I want to learn new tools to be more productive, but I hate waking up very early. I also like to plan my week on Sundays.', 'Use verbos seguidos de gerúndio e de infinitivo corretamente.']]);

  B.dictation('en', { level: 'A2', unitId: 'en-a2-u5', topic: 'Tecnologia, trabalho e estudos', area: 'listening', difficulty: 2 }, [
    ['I need to finish the report before the deadline.', 'Ditado: “I need to finish the report before the deadline.”']
  ]);
  B.mcq('en', { level: 'A2', unitId: 'en-a2-u5', topic: 'Tecnologia, trabalho e estudos', area: 'listening', skill: 'listening', difficulty: 2 }, [
    ['Ouça e responda: o que a pessoa vai fazer?', ['Enviar o relatório por e-mail.', 'Cancelar a reunião.', 'Comprar um celular novo.', 'Trocar a senha.'], 0, 'O áudio diz: “I’ll send you the report by email this afternoon.”', { audio: 'I’ll send you the report by email this afternoon.', type: 'listen', hideTranscript: true }]
  ]);
  B.short('en', { level: 'A2', unitId: 'en-a2-u5', topic: 'Tecnologia, trabalho e estudos', area: 'vocabulary', skill: 'vocabulary', difficulty: 2 }, [
    ['O que significa “deadline” em português?', ['prazo', 'prazo final', 'data limite'], 'Deadline = prazo final.']
  ]);
})();
