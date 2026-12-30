/* Unidade 4 — Trabalho & reuniões (B1) */
(function () {
  'use strict';
  window.FALAI_DATA.units.push({
    id: 'u4',
    order: 4,
    level: 'B1',
    title: 'Trabalho & reuniões',
    short: 'Peça para repetir, confirme números e discorde com educação.',
    description: 'O inglês que faz você sobreviver — e se destacar — em reuniões de trabalho.',
    color: 'lilac',
    emoji: '💼',
    canDo: 'Participar de reuniões, confirmar informações e falar da sua experiência.',
    lessons: [
      {
        id: 'u4l1',
        type: 'lesson',
        title: 'Na reunião',
        subtitle: 'Peça para repetir, confirme o que entendeu e discorde sem briga.',
        duration: 8,
        canDo: 'Pedir esclarecimentos, confirmar informações e discordar com educação.',
        takeaway: '“Could you say that again?” é seu salva-vidas. Para confirmar, repita a informação em forma de pergunta: “...right?”',
        vocab: [
          { id: 'v_u4l1_1', en: 'Could you say that again?', pt: 'Você poderia repetir?', example: 'Sorry, could you say that again? The audio cut out.' },
          { id: 'v_u4l1_2', en: 'Just to make sure I got it right...', pt: 'Só para confirmar se entendi certo...', example: 'Just to make sure I got it right: the deadline is Friday, right?' },
          { id: 'v_u4l1_3', en: 'I see it a little differently.', pt: 'Eu vejo isso de um jeito um pouco diferente.', example: 'I see it a little differently. Can we look at the data?' },
          { id: 'v_u4l1_4', en: 'Let me get back to you.', pt: 'Deixa eu te retorno depois.', example: 'Good question. Let me get back to you by tomorrow.' }
        ],
        exercises: [
          {
            type: 'listen',
            instruction: 'Ouça e escolha a melhor tradução.',
            audio: 'Sorry, could you say that again? I want to make sure I got the numbers right.',
            options: [
              'Desculpa, você poderia repetir? Quero ter certeza de que entendi os números direito.',
              'Desculpa, você pode mandar os números por e-mail?',
              'Desculpa, eu discordo dos números apresentados.'
            ],
            answer: 0,
            explanation: '“Could you say that again?” é o salva-vidas de qualquer reunião em inglês. “Make sure” = ter certeza; “got it right” = entendi direito.'
          },
          {
            type: 'choice',
            instruction: 'Uma colega diz: “The deadline is Friday, end of day.” Você quer confirmar. O que diz?',
            prompt: 'Colega: The deadline is Friday, end of day.\nVocê: ___',
            options: [
              'Just to make sure I got it right: Friday by end of day, right?',
              'Just to make sure I got it right: Friday is a holiday, right?',
              'Just to make sure I got it right: I don’t need to do anything, right?'
            ],
            answer: 0,
            explanation: 'Repetir a informação em forma de pergunta confirma o que você entendeu e evita mal-entendidos. “By end of day” = até o fim do dia.'
          },
          {
            type: 'build',
            instruction: 'Monte a frase em inglês.',
            pt: 'Vejo isso de um jeito um pouco diferente. Podemos testar as duas opções?',
            bank: ['I', 'see', 'it', 'a little', 'differently.', 'Can', 'we', 'test', 'both', 'options?', 'very'],
            answer: ['I', 'see', 'it', 'a little', 'differently.', 'Can', 'we', 'test', 'both', 'options?'],
            full: 'I see it a little differently. Can we test both options?',
            explanation: '“I see it a little differently” é uma forma educada de discordar sem soar agressivo. “Both” = os dois; “both options” = as duas opções.'
          },
          {
            type: 'speak',
            instruction: 'Ouça o modelo e repita em voz alta.',
            target: 'Sorry, could you say that again? I want to make sure I got it right.',
            pt: 'Desculpa, você poderia repetir? Quero ter certeza de que entendi direito.',
            tip: 'Faça uma pausa depois de “Sorry” e dê entonação de pergunta em “again”. Isso soa educado, não invasivo.'
          },
          {
            type: 'choice',
            instruction: 'Você precisa de mais tempo para responder a uma proposta. O que diz?',
            prompt: 'Você quer ganhar tempo sem parecer perdido:',
            options: [
              'Let me get back to you by tomorrow.',
              'Let me get back to you yesterday.',
              'Let me go back to the office now.'
            ],
            answer: 0,
            explanation: '“Let me get back to you” significa “deixa eu te retorno depois”. Sempre inclua um prazo: by tomorrow, by end of day, by Friday.'
          }
        ]
      },
      {
        id: 'u4l2',
        type: 'lesson',
        title: 'Falando de experiência',
        subtitle: 'Conte o que você já fez, por quanto tempo e do que se orgulha.',
        duration: 8,
        canDo: 'Falar da sua trajetória e conquistas usando present perfect.',
        takeaway: 'Use “for + período” (for five years) e “since + ponto no tempo” (since 2021). “I’ve worked” conecta passado e presente.',
        vocab: [
          { id: 'v_u4l2_1', en: 'I’ve worked in product for five years.', pt: 'Trabalho com produto há cinco anos.', example: 'I’ve worked in product for five years, mostly with mobile apps.' },
          { id: 'v_u4l2_2', en: 'I’ve just finished a big project.', pt: 'Acabei de terminar um projeto grande.', example: 'I’ve just finished a big project and I’m proud of the result.' },
          { id: 'v_u4l2_3', en: 'I’m responsible for...', pt: 'Eu sou responsável por...', example: 'I’m responsible for planning new product launches.' },
          { id: 'v_u4l2_4', en: 'What I enjoy most is...', pt: 'O que eu mais gosto é...', example: 'What I enjoy most is solving real problems for users.' }
        ],
        exercises: [
          {
            type: 'listen',
            instruction: 'Ouça e escolha a melhor tradução.',
            audio: 'I’ve worked in product for five years, and I’ve just finished a big project.',
            options: [
              'Trabalho com produto há cinco anos e acabei de terminar um projeto grande.',
              'Trabalhei com produto por cinco anos e terminei um projeto grande no passado.',
              'Vou trabalhar com produto por cinco anos e começar um projeto grande.'
            ],
            answer: 0,
            explanation: '“I’ve worked... for five years” fala de uma experiência que começou no passado e continua. “I’ve just finished” = acabei de terminar.'
          },
          {
            type: 'choice',
            instruction: 'Complete a resposta à entrevistadora.',
            prompt: 'Interviewer: How long have you worked in design?\nYou: ___',
            options: ['For five years.', 'Since five years.', 'Five years ago.'],
            answer: 0,
            explanation: 'Use “for + período” (for five years) e “since + ponto no tempo” (since 2021). “Five years ago” responde “when?”, não “how long?”.'
          },
          {
            type: 'build',
            instruction: 'Monte a frase em inglês.',
            pt: 'Sou responsável por planejar os lançamentos e o que mais gosto é resolver problemas reais.',
            bank: ['I’m', 'responsible', 'for', 'planning', 'launches,', 'and', 'what', 'I', 'enjoy', 'most', 'is', 'solving', 'real', 'problems.', 'very'],
            answer: ['I’m', 'responsible', 'for', 'planning', 'launches,', 'and', 'what', 'I', 'enjoy', 'most', 'is', 'solving', 'real', 'problems.'],
            full: 'I’m responsible for planning launches, and what I enjoy most is solving real problems.',
            explanation: '“Responsible for + verbo em -ing”: responsible for planning. “What I enjoy most is + verbo em -ing” destaca sua parte favorita: what I enjoy most is solving...'
          },
          {
            type: 'speak',
            instruction: 'Ouça o modelo e repita em voz alta.',
            target: 'I’ve worked in product for five years. What I enjoy most is solving real problems.',
            pt: 'Trabalho com produto há cinco anos. O que eu mais gosto é resolver problemas reais.',
            tip: '“I’ve worked” soa como “aiv workt”: o “v” de “I’ve” é rápido, mas precisa aparecer. Não diga “I worked”, pois muda o sentido.'
          },
          {
            type: 'choice',
            instruction: 'Qual frase soa mais natural numa entrevista?',
            prompt: 'Escolha a opção mais natural:',
            options: [
              'I’ve been leading a team of four since last year.',
              'I lead a team of four since last year.',
              'I am leading a team of four since last year.'
            ],
            answer: 0,
            explanation: 'Com “since last year”, o present perfect continuous (“I’ve been leading”) é o mais natural para uma ação que começou no passado e continua. “I lead... since” é um erro comum entre brasileiros.'
          }
        ]
      },
      {
        id: 'u4c',
        type: 'challenge',
        title: 'Prova de fala',
        subtitle: 'Sua experiência em 40 segundos',
        duration: 2,
        canDo: 'Falar da sua experiência e conquistas em reuniões e entrevistas.',
        prompt: 'Fale sobre sua experiência: o que você faz, há quanto tempo e uma conquista de que se orgulha. Use “I’ve worked...”, “I’m responsible for...” e “What I enjoy most is...”',
        seconds: 40,
        checklist: ['Falei o que faço e há quanto tempo', 'Usei “I’ve worked” ou “I’ve been”', 'Contei uma conquista', 'Usei “What I enjoy most is...”'],
        starters: ['I’ve worked in... for...', 'I’m responsible for...', 'One thing I’m proud of is...', 'What I enjoy most is...']
      }
    ]
  });
})();
