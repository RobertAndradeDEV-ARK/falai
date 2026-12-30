/* Falaí — Conversation scenarios (part 1: café, hotel, papo) */
(function () {
  'use strict';

  window.FALAI_DATA.scenarios.push(
    {
      id: 'cafe',
      emoji: '☕',
      color: 'lemon',
      level: 'A1–A2',
      unit: 'u3',
      title: 'Pedindo um café',
      short: 'Balcão da cafeteria: pedido, tamanho e conta.',
      place: 'Blue Bottle Coffee · São Francisco',
      coach: { name: 'Maya', role: 'Barista', emoji: '🧑‍🍳' },
      goal: 'Fazer seu pedido, responder sobre tamanho e tipo de leite, e pedir a conta.',
      canDo: 'Pedir comida e bebida em inglês e resolver o que perguntarem no balcão.',
      turns: [
        {
          bot: 'Hi there! Welcome to Blue Bottle. What can I get for you today?',
          botPt: 'Oi! Bem-vindo ao Blue Bottle. O que posso te servir hoje?',
          options: [
            { text: 'Hi! I’d like a medium cappuccino, please.', quality: 2, pt: 'Oi! Eu quero um cappuccino médio, por favor.', feedback: 'Perfeito. “I’d like...” é educado e direto — o pedido soa natural.' },
            { text: 'Hi! I want a capuccino medium.', quality: 1, pt: 'Oi! Eu quero um capuccino médio.', feedback: 'Dá pra entender, mas “I want” soa seco e o adjetivo vem antes: “a medium cappuccino”. Tente “I’d like a medium cappuccino”.' },
            { text: 'Hi! Do you have Wi-Fi?', quality: 0, pt: 'Oi! Vocês têm Wi-Fi?', feedback: 'A pergunta é útil, mas a barista perguntou o que você quer pedir. Comece com “I’d like...”.' }
          ]
        },
        {
          bot: 'Sure! What size would you like — small, medium, or large?',
          botPt: 'Claro! Qual tamanho você quer — pequeno, médio ou grande?',
          options: [
            { text: 'A medium, please.', quality: 2, pt: 'Um médio, por favor.', feedback: 'Exato. “A medium, please.” responde direto e com educação.' },
            { text: 'Yes, please.', quality: 0, pt: 'Sim, por favor.', feedback: '“Yes, please” não responde “qual tamanho”. Diga “A small / medium / large, please”.' },
            { text: 'Medium. And oat milk, please.', quality: 2, pt: 'Médio. E leite de aveia, por favor.', feedback: 'Ótimo! Você já emendou uma preferência — soa muito natural.' }
          ]
        },
        {
          bot: 'Coming right up. For here or to go?',
          botPt: 'Já vai sair. Pra comer aqui ou pra viagem?',
          options: [
            { text: 'To go, please.', quality: 2, pt: 'Pra viagem, por favor.', feedback: 'Isso! “To go” é pra levar; “for here” é pra consumir no local.' },
            { text: 'For here, please.', quality: 2, pt: 'Pra comer aqui, por favor.', feedback: 'Perfeito — “for here” é a resposta pra consumir no local.' },
            { text: 'No sugar, please.', quality: 0, pt: 'Sem açúcar, por favor.', feedback: '“For here or to go?” pergunta onde você vai tomar. “No sugar, please” serve se ela perguntar de açúcar.' }
          ]
        },
        {
          bot: 'Here you go! That’s six fifty. Anything else?',
          botPt: 'Aqui está! Dá seis e cinquenta. Mais alguma coisa?',
          options: [
            { text: 'That’s all, thanks. Could I get the check, please?', quality: 2, pt: 'Só isso, obrigado. Poderia me trazer a conta, por favor?', feedback: 'Muito bem! “That’s all” encerra o pedido e “Could I get the check?” é educado.' },
            { text: 'No, thanks. Can I pay by card?', quality: 2, pt: 'Não, obrigado. Posso pagar no cartão?', feedback: 'Ótima resposta — prática e natural no balcão.' },
            { text: 'Yes, I want one more coffee and three cakes and...', quality: 0, pt: 'Sim, quero mais um café e três bolos e...', feedback: 'Tudo bem pedir mais, mas cuidado com o ritmo: “Could I also get...?” soa mais educado que “I want”.' }
          ]
        }
      ],
      phrases: [
        { id: 'ph_cafe_1', en: 'I’d like a medium cappuccino, please.', pt: 'Eu quero um cappuccino médio, por favor.', example: 'Hi! I’d like a medium cappuccino, please.' },
        { id: 'ph_cafe_2', en: 'For here or to go?', pt: 'Pra comer aqui ou pra viagem?', example: 'For here or to go? — To go, please.' },
        { id: 'ph_cafe_3', en: 'Could I get the check, please?', pt: 'Poderia me trazer a conta, por favor?', example: 'That’s all, thanks. Could I get the check, please?' }
      ]
    },
    {
      id: 'hotel',
      emoji: '🏨',
      color: 'teal',
      level: 'A2',
      unit: 'u3',
      title: 'Check-in no hotel',
      short: 'Reserva, noites, café da manhã e um problema no quarto.',
      place: 'Harbor Inn · Boston',
      coach: { name: 'Daniel', role: 'Recepcionista', emoji: '🛎️' },
      goal: 'Fazer check-in, confirmar sua reserva e pedir ajuda com um problema no quarto.',
      canDo: 'Fazer check-in e resolver imprevistos na recepção de um hotel.',
      turns: [
        {
          bot: 'Good evening! Welcome to Harbor Inn. Do you have a reservation?',
          botPt: 'Boa noite! Bem-vindo ao Harbor Inn. Você tem uma reserva?',
          options: [
            { text: 'Good evening. Yes, I have a reservation under the name of Silva.', quality: 2, pt: 'Boa noite. Sim, tenho uma reserva no nome de Silva.', feedback: 'Excelente. “Under the name of...” é o jeito natural de dizer “no nome de...”.' },
            { text: 'Yes. My name is Silva, reservation.', quality: 1, pt: 'Sim. Meu nome é Silva, reserva.', feedback: 'Dá pra entender, mas soa telegráfico. Use a frase completa: “I have a reservation under the name of Silva.”' },
            { text: 'Good evening. I’m from Brazil.', quality: 0, pt: 'Boa noite. Eu sou do Brasil.', feedback: 'A recepcionista perguntou de reserva, não de origem. Responda com “I have a reservation...”.' }
          ]
        },
        {
          bot: 'Let me check... Yes, a double room for three nights. Is that correct?',
          botPt: 'Deixa eu ver... Sim, um quarto de casal por três noites. Está correto?',
          options: [
            { text: 'Yes, that’s right. Is breakfast included?', quality: 2, pt: 'Sim, é isso. O café da manhã está incluso?', feedback: 'Ótimo! Confirmou e já perguntou algo útil.' },
            { text: 'Yes, correct. For three nights.', quality: 2, pt: 'Sim, correto. Por três noites.', feedback: 'Muito bem — confirmar repetindo a informação evita mal-entendido.' },
            { text: 'No. I want five nights.', quality: 0, pt: 'Não. Eu quero cinco noites.', feedback: 'A reserva é sua, então o certo é confirmar. Se quiser mudar: “Actually, could I stay two more nights?”' }
          ]
        },
        {
          bot: 'Breakfast is from 7 to 10 a.m. Here’s your key — room 302. Enjoy your stay!',
          botPt: 'O café da manhã é das 7 às 10. Aqui está sua chave — quarto 302. Boa estadia!',
          options: [
            { text: 'Thank you! By the way, is the Wi-Fi working? I heard it’s slow.', quality: 2, pt: 'Obrigado! Aliás, o Wi-Fi está funcionando? Ouvi dizer que está lento.', feedback: 'Boa! “By the way” introduz o assunto de forma natural.' },
            { text: 'Thanks. Could you tell me what time breakfast is?', quality: 1, pt: 'Obrigado. Você poderia me dizer a que horas é o café?', feedback: 'Tudo bem perguntar, mas ele acabou de dizer: das 7 às 10. Ouvir com atenção também é parte da conversa.' },
            { text: 'Thanks. The Wi-Fi in my room isn’t working. Could you help me?', quality: 2, pt: 'Obrigado. O Wi-Fi no meu quarto não está funcionando. Poderia me ajudar?', feedback: 'Perfeito. Direto, educado e fácil de resolver.' }
          ]
        },
        {
          bot: 'Oh, I’m sorry about that. I can send someone up to check it. Is there anything else?',
          botPt: 'Ah, sinto muito por isso. Posso mandar alguém aí pra verificar. Mais alguma coisa?',
          options: [
            { text: 'That would be great, thank you. And could I have a quieter room, please?', quality: 2, pt: 'Seria ótimo, obrigado. E eu poderia ter um quarto mais silencioso, por favor?', feedback: 'Excelente. “Could I have...?” é a forma educada de pedir.' },
            { text: 'Yes, the room is very noisy. Could I have a quieter room?', quality: 2, pt: 'Sim, o quarto é muito barulhento. Eu poderia ter um quarto mais silencioso?', feedback: 'Muito bem! Explicou o problema e pediu a solução.' },
            { text: 'No. The room is bad, I hate it.', quality: 0, pt: 'Não. O quarto é ruim, eu odeio.', feedback: 'Soa agressivo. Descreva o problema e peça uma solução: “The room is very noisy. Could I have a quieter room?”' }
          ]
        }
      ],
      phrases: [
        { id: 'ph_hotel_1', en: 'I have a reservation under the name of Silva.', pt: 'Tenho uma reserva no nome de Silva.', example: 'Good evening. I have a reservation under the name of Silva.' },
        { id: 'ph_hotel_2', en: 'Is breakfast included?', pt: 'O café da manhã está incluso?', example: 'Is breakfast included in the price?' },
        { id: 'ph_hotel_3', en: 'Could I have a quieter room, please?', pt: 'Eu poderia ter um quarto mais silencioso, por favor?', example: 'The street is noisy. Could I have a quieter room, please?' }
      ]
    },
    {
      id: 'smalltalk',
      emoji: '🥳',
      color: 'coral',
      level: 'A1–A2',
      unit: 'u1',
      title: 'Papo com um novo amigo',
      short: 'Primeiro contato: nome, origem, rotina e convite.',
      place: 'Festa de aniversário de um amigo · Londres',
      coach: { name: 'Leo', role: 'Novo amigo', emoji: '🧑' },
      goal: 'Se apresentar, falar de você e fazer uma pergunta de volta.',
      canDo: 'Puxar conversa com alguém novo e manter o papo por alguns minutos.',
      turns: [
        {
          bot: 'Hey! I’m Leo. I don’t think we’ve met before. What’s your name?',
          botPt: 'Oi! Eu sou o Leo. Acho que a gente não se conhece. Qual é o seu nome?',
          options: [
            { text: 'Hi, Leo! I’m Marina. Nice to meet you.', quality: 2, pt: 'Oi, Leo! Eu sou a Marina. Prazer em conhecê-lo.', feedback: 'Perfeito! Curto, caloroso e natural.' },
            { text: 'Hi. Marina. Nice meet you.', quality: 1, pt: 'Oi. Marina. Prazer conhecer você.', feedback: 'Quase! Falta o “to”: “Nice to meet you.”' },
            { text: 'Hi, Leo. Where are you from?', quality: 1, pt: 'Oi, Leo. De onde você é?', feedback: 'Boa pergunta, mas você ainda não disse seu nome. Comece com “I’m...” e devolva a pergunta.' }
          ]
        },
        {
          bot: 'Nice to meet you too, Marina! Where are you from?',
          botPt: 'Prazer em conhecê-la também, Marina! De onde você é?',
          options: [
            { text: 'I’m from Brazil — I’m from Recife. And you?', quality: 2, pt: 'Sou do Brasil — de Recife. E você?', feedback: 'Muito bem! Devolveu a pergunta com “And you?” — é isso que mantém a conversa viva.' },
            { text: 'I’m from Brazil. I live in Recife.', quality: 2, pt: 'Sou do Brasil. Moro em Recife.', feedback: 'Ótima resposta, completa e natural.' },
            { text: 'I’m Brazilian, I live in Brazil, I was born in Brazil, my whole family...', quality: 1, pt: 'Sou brasileira, moro no Brasil, nasci no Brasil, toda a minha família...', feedback: 'Cuidado com o monólogo. Uma frase basta — e devolva: “And you?”' }
          ]
        },
        {
          bot: 'No way, I’ve always wanted to visit Recife! What do you do?',
          botPt: 'Não acredito, sempre quis conhecer Recife! O que você faz?',
          options: [
            { text: 'I’m a product designer. I work with mobile apps. And you?', quality: 2, pt: 'Sou designer de produto. Trabalho com apps de celular. E você?', feedback: 'Excelente. “What do you do?” pergunta profissão — e você devolveu a pergunta.' },
            { text: 'I work as a designer. What about you?', quality: 2, pt: 'Trabalho como designer. E você?', feedback: 'Muito bem! Curto e natural.' },
            { text: 'I’m designing a new app right now, actually...', quality: 1, pt: 'Estou desenhando um app novo agora, na verdade...', feedback: '“What do you do?” pergunta sua profissão, não o que está fazendo agora. Use “I work as...” ou “I’m a...”.' }
          ]
        },
        {
          bot: 'That’s so cool! A few of us are grabbing a coffee tomorrow morning. Are you free?',
          botPt: 'Que legal! Alguns de nós vamos tomar um café amanhã de manhã. Você está livre?',
          options: [
            { text: 'I’d love to! What time and where?', quality: 2, pt: 'Eu adoraria! Que horas e onde?', feedback: 'Perfeito! Aceitou e já perguntou os detalhes.' },
            { text: 'I’d love to, but I have a meeting tomorrow morning. How about in the afternoon?', quality: 2, pt: 'Eu adoraria, mas tenho uma reunião amanhã de manhã. Que tal à tarde?', feedback: 'Excelente. Recusou com educação e propôs outra opção.' },
            { text: 'No, I can’t. Bye.', quality: 0, pt: 'Não, não posso. Tchau.', feedback: 'Curto demais e sem educação. Tente “I’d love to, but...” e ofereça outra opção.' }
          ]
        }
      ],
      phrases: [
        { id: 'ph_talk_1', en: 'Hi! I’m Marina. Nice to meet you.', pt: 'Oi! Eu sou a Marina. Prazer em conhecê-lo.', example: 'Hi, Leo! I’m Marina. Nice to meet you.' },
        { id: 'ph_talk_2', en: 'I’m from Brazil. And you?', pt: 'Sou do Brasil. E você?', example: 'I’m from Brazil — I’m from Recife. And you?' },
        { id: 'ph_talk_3', en: 'I’d love to! What time and where?', pt: 'Eu adoraria! Que horas e onde?', example: 'A coffee? I’d love to! What time and where?' }
      ]
    }
  );
})();
