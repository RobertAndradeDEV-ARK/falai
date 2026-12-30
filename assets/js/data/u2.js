/* Unidade 2 — Dia a dia (A2) */
(function () {
  'use strict';
  window.FALAI_DATA.units.push({
    id: 'u2',
    order: 2,
    level: 'A2',
    title: 'Dia a dia',
    short: 'Rotina, horários e convites entre um café e outro.',
    description: 'O inglês que aparece na sua semana — do despertador ao convite de sexta.',
    color: 'teal',
    emoji: '🌤️',
    canDo: 'Contar sua rotina, combinar horários e fazer convites.',
    lessons: [
      {
        id: 'u2l1',
        type: 'lesson',
        title: 'Meu dia',
        subtitle: 'Rotina, horários e advérbios de frequência.',
        duration: 7,
        canDo: 'Contar sua rotina e dizer a que horas faz cada coisa.',
        takeaway: 'Horários exatos pedem “at” (at six, at nine). “Usually” vem antes do verbo principal: I usually go.',
        vocab: [
          { id: 'v_u2l1_1', en: 'I usually wake up at six.', pt: 'Eu geralmente acordo às seis.', example: 'On weekdays, I usually wake up at six.' },
          { id: 'v_u2l1_2', en: 'I start work at nine.', pt: 'Eu começo a trabalhar às nove.', example: 'I start work at nine and have lunch at noon.' },
          { id: 'v_u2l1_3', en: 'In the morning', pt: 'De manhã', example: 'I drink coffee in the morning.' },
          { id: 'v_u2l1_4', en: 'After work', pt: 'Depois do trabalho', example: 'After work, I usually go to the gym.' }
        ],
        exercises: [
          {
            type: 'listen',
            instruction: 'Ouça e escolha a melhor tradução.',
            audio: 'I usually start work at nine.',
            options: [
              'Eu geralmente começo a trabalhar às nove.',
              'Eu geralmente termino o trabalho às nove.',
              'Eu nunca trabalho antes das nove.'
            ],
            answer: 0,
            explanation: '“Start work” é começar a trabalhar; “finish work” é terminar. “Usually” significa “geralmente”.'
          },
          {
            type: 'choice',
            instruction: 'Complete a frase com as preposições corretas.',
            prompt: 'I usually wake up ___ six and start work ___ nine.',
            options: ['at / at', 'in / at', 'on / in'],
            answer: 0,
            explanation: 'Horários exatos pedem “at”: at six, at nine. “In the morning” usa “in”; “on Monday” usa “on”.'
          },
          {
            type: 'build',
            instruction: 'Monte a frase em inglês.',
            pt: 'Depois do trabalho, eu geralmente vou à academia.',
            bank: ['After', 'work,', 'I', 'usually', 'go', 'to', 'the', 'gym', 'before'],
            answer: ['After', 'work,', 'I', 'usually', 'go', 'to', 'the', 'gym'],
            full: 'After work, I usually go to the gym.',
            explanation: 'O advérbio de frequência (“usually”) vem antes do verbo principal: I usually go. Com “to be”, vem depois: I’m usually tired.'
          },
          {
            type: 'speak',
            instruction: 'Ouça o modelo e repita em voz alta.',
            target: 'I usually wake up at six and start work at nine.',
            pt: 'Eu geralmente acordo às seis e começo a trabalhar às nove.',
            tip: 'Mantenha o ritmo: “I USually WAKE up at SIX...”. As palavras fracas (up, at) são mais curtas e rápidas.'
          },
          {
            type: 'choice',
            instruction: 'Responda à pergunta de forma natural.',
            prompt: 'A: What time do you finish work?\nB: ___',
            options: ['At six, usually.', 'In the morning.', 'On Monday.'],
            answer: 0,
            explanation: 'Para responder “que horas?”, use “at + horário”: at six, at half past five. “In the morning” responde “quando?”, não “que horas?”.'
          }
        ]
      },
      {
        id: 'u2l2',
        type: 'lesson',
        title: 'Marcando um encontro',
        subtitle: 'Faça convites, proponha horários e recuse com educação.',
        duration: 7,
        canDo: 'Fazer convites, sugerir horários e remarcar compromissos.',
        takeaway: 'Para convidar, use “How about...?”. Para recusar sem grosseria, “I can’t make it” é perfeito.',
        vocab: [
          { id: 'v_u2l2_1', en: 'Are you free on Friday?', pt: 'Você está livre na sexta?', example: 'Are you free on Friday for a quick call?' },
          { id: 'v_u2l2_2', en: 'How about at seven?', pt: 'Que tal às sete?', example: 'How about at seven, after work?' },
          { id: 'v_u2l2_3', en: 'I’d love to!', pt: 'Eu adoraria!', example: 'A coffee? I’d love to!' },
          { id: 'v_u2l2_4', en: 'I can’t make it.', pt: 'Eu não vou conseguir ir.', example: 'Sorry, I can’t make it on Friday.' }
        ],
        exercises: [
          {
            type: 'listen',
            instruction: 'Ouça e escolha a melhor tradução.',
            audio: 'Are you free on Friday?',
            options: ['Você está livre na sexta?', 'Você vai viajar na sexta?', 'Você trabalha no sábado?'],
            answer: 0,
            explanation: '“Free” aqui significa “livre, sem compromisso”. “Are you free on Friday?” é o jeito mais comum de chamar alguém para sair.'
          },
          {
            type: 'choice',
            instruction: 'Você quer aceitar o convite com entusiasmo. O que diz?',
            prompt: 'A: How about dinner on Saturday?\nB: ___',
            options: ['I’d love to!', 'I’m from Brazil.', 'Nice to meet you.'],
            answer: 0,
            explanation: '“I’d love to!” é uma aceitação entusiasmada: “eu adoraria!”. Para recusar com educação: “I’d love to, but I can’t.”'
          },
          {
            type: 'build',
            instruction: 'Monte a frase em inglês.',
            pt: 'Desculpa, não vou conseguir ir. Podemos deixar para sábado?',
            bank: ['Sorry,', 'I', 'can’t', 'make', 'it.', 'Can', 'we', 'do', 'Saturday?', 'Are'],
            answer: ['Sorry,', 'I', 'can’t', 'make', 'it.', 'Can', 'we', 'do', 'Saturday?'],
            full: 'Sorry, I can’t make it. Can we do Saturday?',
            explanation: '“Can’t make it” é uma forma super natural de dizer que não vai conseguir ir. “Can we do Saturday?” soa leve e educado.'
          },
          {
            type: 'speak',
            instruction: 'Ouça o modelo e repita em voz alta.',
            target: 'Are you free on Friday? How about at seven?',
            pt: 'Você está livre na sexta? Que tal às sete?',
            tip: 'Ligue o “t” de “about” ao “at”: soa como “how abou-tat seven”. Emendar as palavras deixa a fala mais fluida.'
          },
          {
            type: 'choice',
            instruction: 'Qual convite soa mais natural entre amigos?',
            prompt: 'Escolha a opção mais natural:',
            options: [
              'Do you want to grab a coffee sometime?',
              'Do you want to make a coffee sometime?',
              'Do you want to take a coffee sometime?'
            ],
            answer: 0,
            explanation: '“Grab a coffee” é o jeito informal e natural de chamar alguém para tomar um café. “Grab” passa a ideia de algo rápido e sem cerimônia.'
          }
        ]
      },
      {
        id: 'u2c',
        type: 'challenge',
        title: 'Prova de fala',
        subtitle: 'Conte sua rotina em 35 segundos',
        duration: 2,
        canDo: 'Contar sua rotina e marcar compromissos em uma conversa real.',
        prompt: 'Descreva um dia típico seu: que horas acorda, quando começa a trabalhar ou estudar e o que faz depois. Use “usually” e horários.',
        seconds: 35,
        checklist: ['Falei que horas acordo', 'Disse quando começo a trabalhar/estudar', 'Usei “usually”', 'Falei o que faço depois'],
        starters: ['I usually wake up at...', 'I start work at...', 'After work, I...', 'In the evening, I...']
      }
    ]
  });
})();
