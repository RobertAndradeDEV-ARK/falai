/* Unidade 3 — Na rua & viagem (A2) */
(function () {
  'use strict';
  window.FALAI_DATA.units.push({
    id: 'u3',
    order: 3,
    level: 'A2',
    title: 'Na rua & viagem',
    short: 'Pedir um café, fazer check-in e resolver o que aparecer.',
    description: 'Do balcão da cafeteria à recepção do hotel: o inglês que salva a viagem.',
    color: 'lemon',
    emoji: '☕',
    canDo: 'Pedir um café, fazer check-in e resolver imprevistos na viagem.',
    lessons: [
      {
        id: 'u3l1',
        type: 'lesson',
        title: 'Pedindo um café',
        subtitle: 'Faça pedidos, escolha tamanhos e peça a conta.',
        duration: 7,
        canDo: 'Pedir comida e bebida, escolher tamanho e pedir a conta.',
        takeaway: '“I’d like...” é mais educado que “I want”. Para pedir a conta: “Could I get the check, please?”.',
        vocab: [
          { id: 'v_u3l1_1', en: 'I’d like a cappuccino, please.', pt: 'Eu quero um cappuccino, por favor.', example: 'I’d like a cappuccino, please. No sugar.' },
          { id: 'v_u3l1_2', en: 'For here or to go?', pt: 'Pra comer aqui ou pra viagem?', example: 'For here or to go? — To go, please.' },
          { id: 'v_u3l1_3', en: 'No sugar, please.', pt: 'Sem açúcar, por favor.', example: 'A medium latte with no sugar, please.' },
          { id: 'v_u3l1_4', en: 'Could I get the check?', pt: 'Poderia me trazer a conta?', example: 'Could I get the check when you have a moment?' }
        ],
        exercises: [
          {
            type: 'listen',
            instruction: 'Ouça o atendente e escolha o que ele quis dizer.',
            audio: 'Hi! What can I get for you today?',
            options: ['Oi! O que posso te servir hoje?', 'Oi! Você já pediu?', 'Oi! Pode fechar a conta?'],
            answer: 0,
            explanation: '“What can I get for you?” é o que o atendente diz para perguntar o que você quer. Responda com “I’d like...” ou “Can I get...?”.'
          },
          {
            type: 'choice',
            instruction: 'O barista pergunta o tamanho. Qual é a melhor resposta?',
            prompt: 'Barista: What size would you like?\nVocê: ___',
            options: ['A medium, please.', 'Yes, please.', 'To go, please.'],
            answer: 0,
            explanation: 'Para tamanho, responda “A small / medium / large, please.” “To go, please” responde se é para viagem; “For here, please” é para consumir no local.'
          },
          {
            type: 'build',
            instruction: 'Monte o pedido em inglês.',
            pt: 'Eu quero um cappuccino médio sem açúcar, por favor.',
            bank: ['I’d', 'like', 'a', 'medium', 'cappuccino', 'with', 'no sugar,', 'please.', 'to'],
            answer: ['I’d', 'like', 'a', 'medium', 'cappuccino', 'with', 'no sugar,', 'please.'],
            full: 'I’d like a medium cappuccino with no sugar, please.',
            explanation: '“I’d like” é mais educado que “I want”. Para “sem açúcar”, “with no sugar” ou “no sugar” funcionam; “without sugar” também está correto.'
          },
          {
            type: 'speak',
            instruction: 'Ouça o modelo e repita em voz alta.',
            target: 'I’d like a medium cappuccino, please.',
            pt: 'Eu quero um cappuccino médio, por favor.',
            tip: 'Contraia “I would” em “I’d” (/aɪd/), como um “ai” rapidinho. “Cappuccino” tem o acento no “ci”: cap-pu-CCÍ-no.'
          },
          {
            type: 'choice',
            instruction: 'Você terminou e quer pagar. O que você diz?',
            prompt: 'Você quer pedir a conta:',
            options: ['Could I get the check, please?', 'Can I get a refill, please?', 'For here or to go?'],
            answer: 0,
            explanation: '“Check” é a conta nos EUA; no Reino Unido, costuma ser “bill”. “Could I get the check, please?” é educado e direto.'
          }
        ]
      },
      {
        id: 'u3l2',
        type: 'lesson',
        title: 'No hotel',
        subtitle: 'Check-in, reserva, café da manhã e problemas.',
        duration: 7,
        canDo: 'Fazer check-in, confirmar informações e resolver problemas no hotel.',
        takeaway: '“Under the name of...” é o jeito natural de dizer “no nome de...”. Para reclamar com educação, comece com “Excuse me...”.',
        vocab: [
          { id: 'v_u3l2_1', en: 'I have a reservation.', pt: 'Eu tenho uma reserva.', example: 'Good evening. I have a reservation under the name of Silva.' },
          { id: 'v_u3l2_2', en: 'Could I have a quieter room?', pt: 'Eu poderia ter um quarto mais silencioso?', example: 'The street is noisy. Could I have a quieter room?' },
          { id: 'v_u3l2_3', en: 'Is breakfast included?', pt: 'O café da manhã está incluso?', example: 'Is breakfast included in the price?' },
          { id: 'v_u3l2_4', en: 'The Wi-Fi isn’t working.', pt: 'O Wi-Fi não está funcionando.', example: 'Excuse me, the Wi-Fi isn’t working in my room.' }
        ],
        exercises: [
          {
            type: 'listen',
            instruction: 'Ouça a recepcionista e escolha a melhor tradução.',
            audio: 'Good evening! Do you have a reservation?',
            options: ['Boa noite! Você tem uma reserva?', 'Boa noite! Você quer reservar uma mesa?', 'Bom dia! A reserva está confirmada?'],
            answer: 0,
            explanation: '“Do you have a reservation?” é a pergunta clássica no check-in. Responda: “Yes, I do. It’s under Silva.”'
          },
          {
            type: 'choice',
            instruction: 'Complete a resposta.',
            prompt: 'Receptionist: And how many nights are you staying?\nYou: ___',
            options: ['For three nights.', 'Three times a day.', 'At three o’clock.'],
            answer: 0,
            explanation: '“For three nights” indica duração: por três noites. “How many nights?” pergunta a quantidade de noites.'
          },
          {
            type: 'build',
            instruction: 'Monte a frase em inglês.',
            pt: 'Eu tenho uma reserva no nome de Silva. O café da manhã está incluso?',
            bank: ['I', 'have', 'a', 'reservation', 'under', 'the name of', 'Silva.', 'Is', 'breakfast', 'included?', 'with'],
            answer: ['I', 'have', 'a', 'reservation', 'under', 'the name of', 'Silva.', 'Is', 'breakfast', 'included?'],
            full: 'I have a reservation under the name of Silva. Is breakfast included?',
            explanation: '“Under the name of Silva” é o jeito natural de dizer “no nome de Silva”. “Is breakfast included?” é a pergunta exata para saber se o café está incluso.'
          },
          {
            type: 'speak',
            instruction: 'Ouça o modelo e repita em voz alta.',
            target: 'I have a reservation under the name of Silva.',
            pt: 'Eu tenho uma reserva no nome de Silva.',
            tip: '“Reservation” tem o acento em “va”: re-ser-VA-tion. Não precisa pronunciar cada sílaba: soe como “rezerVÊIchon”.'
          },
          {
            type: 'choice',
            instruction: 'Seu Wi-Fi não está funcionando. O que você diz na recepção?',
            prompt: 'Você quer relatar o problema:',
            options: [
              'Excuse me, the Wi-Fi isn’t working.',
              'Excuse me, the Wi-Fi doesn’t work anymore yesterday.',
              'Excuse me, I don’t have Wi-Fi in my house.'
            ],
            answer: 0,
            explanation: '“The Wi-Fi isn’t working” descreve o problema agora. “Isn’t working” é o presente contínuo de “não está funcionando”.'
          }
        ]
      },
      {
        id: 'u3c',
        type: 'challenge',
        title: 'Prova de fala',
        subtitle: 'Resolva uma situação de viagem',
        duration: 2,
        canDo: 'Pedir um café, fazer check-in e resolver imprevistos em uma viagem.',
        prompt: 'Você chegou ao hotel e o quarto está barulhento. Fale com a recepcionista: cumprimente, diga que tem reserva, explique o problema e peça uma solução.',
        seconds: 40,
        checklist: ['Cumprimentei e falei da reserva', 'Expliquei o problema', 'Pedi uma solução', 'Usei “Could I...?” ou “Could you...?”'],
        starters: ['Hi, I have a reservation under...', 'I’m in room 302, but...', 'The room is very noisy.', 'Could I have a quieter room, please?']
      }
    ]
  });
})();
