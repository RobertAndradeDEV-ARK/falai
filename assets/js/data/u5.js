/* Unidade 5 — Entrevista (B1) */
(function () {
  'use strict';
  window.FALAI_DATA.units.push({
    id: 'u5',
    order: 5,
    level: 'B1',
    title: 'Entrevista',
    short: 'Fale de você, defenda seus pontos fortes e faça boas perguntas.',
    description: 'A reta final: se apresentar com confiança e sair da entrevista com perguntas inteligentes.',
    color: 'sky',
    emoji: '🎯',
    canDo: 'Participar de uma entrevista de emprego em inglês com confiança.',
    lessons: [
      {
        id: 'u5l1',
        type: 'lesson',
        title: 'Fale de você',
        subtitle: 'Responda “Tell me about yourself” em até um minuto.',
        duration: 8,
        canDo: 'Se apresentar profissionalmente e conectar sua experiência à vaga.',
        takeaway: 'Responda “Tell me about yourself” em 3 blocos: quem você é profissionalmente, sua experiência e por que está ali. Nada de vida pessoal.',
        vocab: [
          { id: 'v_u5l1_1', en: 'Tell me about yourself.', pt: 'Fale um pouco sobre você.', example: 'So, tell me a little about yourself.' },
          { id: 'v_u5l1_2', en: 'I’m a designer with five years of experience.', pt: 'Sou designer com cinco anos de experiência.', example: 'I’m a product designer with five years of experience in mobile apps.' },
          { id: 'v_u5l1_3', en: 'I’m passionate about...', pt: 'Sou apaixonado(a) por...', example: 'I’m passionate about making technology simpler.' },
          { id: 'v_u5l1_4', en: 'I’m looking for a role with more impact.', pt: 'Estou buscando um cargo com mais impacto.', example: 'Right now, I’m looking for a role with more impact.' }
        ],
        exercises: [
          {
            type: 'listen',
            instruction: 'Ouça a pergunta e escolha a melhor tradução.',
            audio: 'So, tell me a little about yourself.',
            options: ['Então, fale um pouco sobre você.', 'Então, me conte o que você faz nas horas vagas.', 'Então, você tem alguma pergunta para mim?'],
            answer: 0,
            explanation: '“Tell me about yourself” é quase sempre a primeira pergunta da entrevista. A resposta ideal tem 45–60 segundos: quem você é, sua experiência e por que está ali.'
          },
          {
            type: 'choice',
            instruction: 'Qual é a melhor abertura para “Tell me about yourself”?',
            prompt: 'Escolha a melhor abertura:',
            options: [
              'I’m a product designer with five years of experience in mobile apps.',
              'I’m 29 years old, single, and I live with my parents.',
              'My name is Marina and I don’t like my current job.'
            ],
            answer: 0,
            explanation: 'Comece pelo profissional: cargo + tempo de experiência + área. Informações pessoais como idade e estado civil não são esperadas em entrevistas nos EUA ou no Reino Unido.'
          },
          {
            type: 'build',
            instruction: 'Monte a frase em inglês.',
            pt: 'Sou designer com cinco anos de experiência e estou buscando um cargo com mais impacto.',
            bank: ['I’m', 'a', 'designer', 'with', 'five', 'years', 'of', 'experience,', 'and', 'I’m', 'looking', 'for', 'a', 'role', 'with', 'more', 'impact.', 'very'],
            answer: ['I’m', 'a', 'designer', 'with', 'five', 'years', 'of', 'experience,', 'and', 'I’m', 'looking', 'for', 'a', 'role', 'with', 'more', 'impact.'],
            full: 'I’m a designer with five years of experience, and I’m looking for a role with more impact.',
            explanation: '“A role with more impact” é uma forma madura de dizer o que você busca sem falar mal do emprego atual. “Role” = cargo, posição.'
          },
          {
            type: 'speak',
            instruction: 'Ouça o modelo e repita em voz alta.',
            target: 'I’m a product designer with five years of experience, and I’m looking for a role with more impact.',
            pt: 'Sou designer de produto com cinco anos de experiência e busco um cargo com mais impacto.',
            tip: 'Divida em dois blocos: “I’m a product designer with five years of experience” / “and I’m looking for a role with more impact”. Respirar ajuda a soar confiante.'
          },
          {
            type: 'choice',
            instruction: 'O que NÃO combina com uma boa resposta a “Tell me about yourself”?',
            prompt: 'Escolha a opção que você deve evitar:',
            options: [
              'Contar toda a sua vida pessoal desde a infância.',
              'Conectar sua experiência com a vaga.',
              'Falar de uma conquista concreta.'
            ],
            answer: 0,
            explanation: 'A pergunta é sobre o profissional. Histórico pessoal longo desvia o foco; o recrutador quer entender, em menos de um minuto, por que você faz sentido para a vaga.'
          }
        ]
      },
      {
        id: 'u5l2',
        type: 'lesson',
        title: 'Suas perguntas',
        subtitle: 'Faça perguntas inteligentes e feche a entrevista com elegância.',
        duration: 7,
        canDo: 'Fazer perguntas relevantes ao entrevistador e encerrar bem a entrevista.',
        takeaway: 'Sempre tenha uma pergunta pronta. “What does success look like in this role?” mostra maturidade e interesse real.',
        vocab: [
          { id: 'v_u5l2_1', en: 'What does success look like in this role?', pt: 'Como é o sucesso nesse cargo?', example: 'What does success look like in this role after six months?' },
          { id: 'v_u5l2_2', en: 'Could you tell me more about the team?', pt: 'Você poderia me contar mais sobre o time?', example: 'Could you tell me more about the team I’d be working with?' },
          { id: 'v_u5l2_3', en: 'What are the next steps?', pt: 'Quais são os próximos passos?', example: 'What are the next steps in the process?' },
          { id: 'v_u5l2_4', en: 'Thank you for your time.', pt: 'Obrigado(a) pelo seu tempo.', example: 'Thank you for your time. I really enjoyed our conversation.' }
        ],
        exercises: [
          {
            type: 'listen',
            instruction: 'Ouça a pergunta e escolha a melhor tradução.',
            audio: 'What does success look like in this role after six months?',
            options: [
              'Como é o sucesso nesse cargo depois de seis meses?',
              'Você já teve sucesso nesse cargo há seis meses?',
              'Quanto tempo leva para ser promovido nesse cargo?'
            ],
            answer: 0,
            explanation: '“What does success look like...?” é uma pergunta sofisticada: mostra que você pensa em resultados. “In this role” = nesse cargo.'
          },
          {
            type: 'choice',
            instruction: 'Qual pergunta é mais inteligente para fazer ao entrevistador?',
            prompt: 'Escolha a melhor pergunta:',
            options: [
              'What does success look like in this role in the first 90 days?',
              'How much do you pay?',
              'Can I leave early on Fridays?'
            ],
            answer: 0,
            explanation: 'Perguntar sobre expectativas de sucesso mostra maturidade. Salário é importante, mas combine o tema com o RH no momento certo; perguntar sobre folga na primeira entrevista pega mal.'
          },
          {
            type: 'build',
            instruction: 'Monte a frase em inglês.',
            pt: 'Obrigada pelo seu tempo. Quais são os próximos passos do processo?',
            bank: ['Thank', 'you', 'for', 'your', 'time.', 'What', 'are', 'the', 'next', 'steps', 'in', 'the', 'process?', 'about'],
            answer: ['Thank', 'you', 'for', 'your', 'time.', 'What', 'are', 'the', 'next', 'steps', 'in', 'the', 'process?'],
            full: 'Thank you for your time. What are the next steps in the process?',
            explanation: '“Next steps” é a expressão usada para as próximas etapas do processo seletivo. “Thank you for your time” fecha a entrevista com elegância.'
          },
          {
            type: 'speak',
            instruction: 'Ouça o modelo e repita em voz alta.',
            target: 'Could you tell me more about the team and what success looks like in this role?',
            pt: 'Você poderia me contar mais sobre o time e como é o sucesso nesse cargo?',
            tip: '“Could you” costuma soar como “cudju”. Não se preocupe em articular cada letra: mantenha a pergunta clara e com a entonação subindo no final.'
          },
          {
            type: 'choice',
            instruction: 'O entrevistador pergunta: “Do you have any questions for us?”. Qual é a melhor resposta?',
            prompt: 'Escolha a melhor resposta:',
            options: [
              'Yes, I do. Could you tell me more about the team?',
              'No, I don’t. Everything is fine.',
              'No questions. When do I start?'
            ],
            answer: 0,
            explanation: 'Sempre tenha uma ou duas perguntas prontas. “Yes, I do. Could you tell me more about the team?” mantém a conversa viva e mostra interesse real.'
          }
        ]
      },
      {
        id: 'u5c',
        type: 'challenge',
        title: 'Prova de fala',
        subtitle: 'Mini entrevista em 45 segundos',
        duration: 2,
        canDo: 'Participar de uma entrevista de emprego em inglês.',
        prompt: 'Responda como numa entrevista: fale de você em 30–40 segundos, mencione uma conquista e termine com uma pergunta inteligente para o entrevistador.',
        seconds: 45,
        checklist: ['Falei de mim em até 1 minuto', 'Conectei experiência com resultado', 'Usei uma conquista concreta', 'Fiz uma pergunta inteligente'],
        starters: ['I’m a... with... years of experience.', 'One thing I’m proud of is...', 'What I enjoy most is...', 'Could you tell me more about...?']
      }
    ]
  });
})();
