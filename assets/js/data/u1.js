/* Unidade 1 — Primeiro contato (A1) */
(function () {
  'use strict';
  window.FALAI_DATA.units.push({
    id: 'u1',
    order: 1,
    level: 'A1',
    title: 'Primeiro contato',
    short: 'Se apresentar, falar de onde vem e o que faz.',
    description: 'Quebre o gelo e fale de você sem decorar frase feita.',
    color: 'coral',
    emoji: '👋',
    canDo: 'Se apresentar e falar de você em uma conversa real.',
    lessons: [
      {
        id: 'u1l1',
        type: 'lesson',
        title: 'Oi, prazer!',
        subtitle: 'Cumprimente, diga seu nome e se despeça.',
        duration: 6,
        canDo: 'Cumprimentar, dizer seu nome e se despedir.',
        takeaway: '“Nice to meet you” é uma expressão fixa. Para responder seu nome, use “I’m + nome”.',
        vocab: [
          { id: 'v_u1l1_1', en: 'Nice to meet you', pt: 'Prazer em conhecê-lo(a)', example: 'Hi! I’m Marina. Nice to meet you.' },
          { id: 'v_u1l1_2', en: 'What’s your name?', pt: 'Qual é o seu nome?', example: 'Hi! What’s your name?' },
          { id: 'v_u1l1_3', en: 'See you later', pt: 'Até mais tarde', example: 'See you later, Lucas!' },
          { id: 'v_u1l1_4', en: 'I’m...', pt: 'Eu sou / Eu estou...', example: 'I’m Marina, from Recife.' }
        ],
        exercises: [
          {
            type: 'listen',
            instruction: 'Ouça e escolha o que a pessoa quis dizer.',
            audio: 'Hi! I’m Marina. Nice to meet you.',
            options: [
              'Oi! Eu sou Marina. Prazer em conhecê-lo.',
              'Oi! Desculpe, cheguei atrasada.',
              'Tchau, Marina! Até amanhã.'
            ],
            answer: 0,
            explanation: '“Nice to meet you” é o jeito mais natural de dizer “prazer em conhecê-lo(a)” em uma primeira conversa.'
          },
          {
            type: 'choice',
            instruction: 'Complete o diálogo.',
            prompt: 'A: Hi, I’m Lucas. What’s your name?\nB: ___',
            options: ['I’m Marina.', 'See you later.', 'I’m fine, thank you.'],
            answer: 0,
            explanation: 'Para responder seu nome, use “I’m + nome” ou “My name is...”. “I’m fine” responde a “How are you?”, não a “What’s your name?”.'
          },
          {
            type: 'build',
            instruction: 'Monte a frase em inglês.',
            pt: 'Prazer em conhecê-la, Marina.',
            bank: ['Nice', 'to meet', 'you,', 'Marina.', 'What'],
            answer: ['Nice', 'to meet', 'you,', 'Marina.'],
            full: 'Nice to meet you, Marina.',
            explanation: '“Nice to meet you” é uma expressão fixa: não troque a ordem das palavras nem acrescente “very” antes de “nice”.'
          },
          {
            type: 'speak',
            instruction: 'Ouça o modelo e repita em voz alta.',
            target: 'Nice to meet you, Marina.',
            pt: 'Prazer em conhecê-la, Marina.',
            tip: 'Ligue “meet you” como “meetchu”. O ritmo fica mais natural e rápido.'
          },
          {
            type: 'choice',
            instruction: 'Você está se despedindo de alguém que vai ver mais tarde. O que você diz?',
            prompt: '___',
            options: ['See you later!', 'Nice to meet you!', 'What’s your name?'],
            answer: 0,
            explanation: '“See you later” é “até mais tarde”. Para “até logo”, use “See you soon”; para um “tchau” simples, “Bye!”.'
          }
        ]
      },
      {
        id: 'u1l2',
        type: 'lesson',
        title: 'De onde você é?',
        subtitle: 'Fale de origem, cidade e profissão.',
        duration: 7,
        canDo: 'Falar de origem, onde mora e o que faz.',
        takeaway: 'Use “I’m from + lugar” para origem e “I live in + cidade” para onde mora hoje.',
        vocab: [
          { id: 'v_u1l2_1', en: 'Where are you from?', pt: 'De onde você é?', example: 'Where are you from? I’m from Brazil.' },
          { id: 'v_u1l2_2', en: 'I’m from Brazil.', pt: 'Eu sou do Brasil.', example: 'I’m from Brazil, but I live in Portugal.' },
          { id: 'v_u1l2_3', en: 'I live in Recife.', pt: 'Eu moro em Recife.', example: 'I live in Recife with my family.' },
          { id: 'v_u1l2_4', en: 'I work as a designer.', pt: 'Eu trabalho como designer.', example: 'I work as a product designer.' }
        ],
        exercises: [
          {
            type: 'listen',
            instruction: 'Ouça e escolha a melhor tradução.',
            audio: 'Where are you from?',
            options: ['De onde você é?', 'Onde você mora?', 'Para onde você vai?'],
            answer: 0,
            explanation: '“Where are you from?” pergunta a origem. “Where do you live?” pergunta onde a pessoa mora atualmente.'
          },
          {
            type: 'choice',
            instruction: 'Complete a resposta.',
            prompt: 'A: Where are you from?\nB: ___',
            options: ['I’m from Brazil.', 'I’m fine, thanks.', 'I live with my parents.'],
            answer: 0,
            explanation: 'Responda com “I’m from + lugar” para dizer sua origem. “I live in...” também funciona, mas fala de onde você mora hoje.'
          },
          {
            type: 'build',
            instruction: 'Monte a frase em inglês.',
            pt: 'Eu moro em São Paulo e trabalho como professora.',
            bank: ['I', 'live', 'in', 'São Paulo', 'and', 'work', 'as', 'a teacher', 'from'],
            answer: ['I', 'live', 'in', 'São Paulo', 'and', 'work', 'as', 'a teacher'],
            full: 'I live in São Paulo and work as a teacher.',
            explanation: 'Use “in” antes de cidades e países: in São Paulo, in Brazil. Para profissão, “work as a + profissão”.'
          },
          {
            type: 'speak',
            instruction: 'Ouça o modelo e repita em voz alta.',
            target: 'I’m from Brazil and I live in Recife.',
            pt: 'Eu sou do Brasil e moro em Recife.',
            tip: '“From” termina com o lábio de cima tocando o dente de baixo: /frʌm/. Evite soar como “fromi”.'
          },
          {
            type: 'choice',
            instruction: 'Alguém pergunta “What do you do?”. Qual é a melhor resposta?',
            prompt: 'A: What do you do?\nB: ___',
            options: ['I work as a product designer.', 'I’m from Recife.', 'I’m 29 years old.'],
            answer: 0,
            explanation: '“What do you do?” pergunta sua profissão. Responda com “I work as...” ou “I’m a...”. Não confunda com “What are you doing?”, que é “o que você está fazendo agora?”.'
          }
        ]
      },
      {
        id: 'u1c',
        type: 'challenge',
        title: 'Prova de fala',
        subtitle: 'Se apresente em 30 segundos',
        duration: 2,
        canDo: 'Se apresentar em uma conversa real, sem script.',
        prompt: 'Fale seu nome, de onde você é, onde mora e o que faz. Termine com um “Nice to meet you!”.',
        seconds: 30,
        checklist: ['Disse meu nome', 'Falei de onde sou', 'Contei onde moro', 'Disse o que faço', 'Usei “Nice to meet you”'],
        starters: ['Hi, my name is...', 'I’m from...', 'I live in...', 'I work as...', 'Nice to meet you!']
      }
    ]
  });
})();
