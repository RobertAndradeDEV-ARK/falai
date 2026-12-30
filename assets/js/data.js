/* Falaí — Core data: goals, placement test, badges.
   Units live in data/u*.js and scenarios in data/scenarios.js */
(function () {
  'use strict';

  window.FALAI_DATA = {
    goals: [
      { id: 'work', emoji: '💼', label: 'Trabalho & entrevistas', desc: 'Reuniões, e-mails e aquela entrevista dos sonhos.' },
      { id: 'travel', emoji: '✈️', label: 'Viagens', desc: 'Aeroporto, hotel, restaurante e ruas.' },
      { id: 'study', emoji: '🎓', label: 'Estudos & intercâmbio', desc: 'Aula, apresentação e vida fora do Brasil.' },
      { id: 'daily', emoji: '💬', label: 'Conversa do dia a dia', desc: 'Papo solto, séries, música e novos amigos.' }
    ],

    levels: [
      { id: 'zero', label: 'Nunca estudei', desc: 'Quase zero de inglês. Vou começar do começo.' },
      { id: 'basic', label: 'Me viro no básico', desc: 'Entendo frases soltas, mas travo pra falar.' },
      { id: 'intermediate', label: 'Converso com dificuldade', desc: 'Me viro em situações conhecidas, mas falta naturalidade.' },
      { id: 'advanced', label: 'Quero polir', desc: 'Já converso; quero mais segurança e fluidez.' }
    ],

    minutesOptions: [
      { value: 5, label: '5 min', desc: 'Um cafezinho' },
      { value: 10, label: '10 min', desc: 'O ritmo recomendado' },
      { value: 15, label: '15 min', desc: 'Pra pegar firme' },
      { value: 20, label: '20 min', desc: 'Modo imersão' }
    ],

    tips: [
      'Errar faz parte: cada tentativa em voz alta vale mais que dez respostas perfeitas no papel.',
      'Ouça o modelo, repita em voz alta e só depois olhe a tradução. Seu ouvido aprende junto com a boca.',
      'Uma correção por vez: foque no que o treinador apontou agora e siga em frente.',
      'Ritmo importa mais que sotaque. Emendar as palavras (“meet you” → “meetchu”) já muda tudo.',
      'Cinco minutos por dia valem mais que uma hora no domingo. A sequência é sua amiga.'
    ],

    placement: [
      {
        id: 'pq1',
        question: 'Complete a frase: “Nice ___ meet you.”',
        options: ['to', 'for', 'in'],
        answer: 0,
        explain: '“Nice to meet you” é uma expressão fixa: usa “to”, não “for” nem “in”.'
      },
      {
        id: 'pq2',
        audio: 'I usually start work at nine.',
        question: 'Ouça a frase e escolha o que ela significa.',
        options: [
          'Eu geralmente começo a trabalhar às nove.',
          'Eu geralmente termino o trabalho às nove.',
          'Eu nunca trabalho antes das nove.'
        ],
        answer: 0,
        explain: '“Start work at nine” é começar a trabalhar às nove. “Finish” seria terminar.'
      }
    ],

    badges: [
      { id: 'first_voice', icon: 'mic', color: 'coral', title: 'Primeira voz', desc: 'Você concluiu sua primeira missão de fala.' },
      { id: 'u1', icon: 'check-circle', color: 'coral', title: 'Primeiro contato', desc: 'Unidade 1 completa, com prova de fala.' },
      { id: 'u2', icon: 'sun', color: 'teal', title: 'Rotina destravada', desc: 'Unidade 2 completa, com prova de fala.' },
      { id: 'u3', icon: 'coffee', color: 'lemon', title: 'Na rua & viagem', desc: 'Unidade 3 completa, com prova de fala.' },
      { id: 'u4', icon: 'briefcase', color: 'lilac', title: 'Voz de reunião', desc: 'Unidade 4 completa, com prova de fala.' },
      { id: 'u5', icon: 'target', color: 'sky', title: 'Entrevista destravada', desc: 'Unidade 5 completa, com prova de fala.' },
      { id: 'first_convo', icon: 'message', color: 'teal', title: 'Conversa de verdade', desc: 'Você concluiu sua primeira conversa com o treinador.' },
      { id: 'streak3', icon: 'flame', color: 'lemon', title: 'Três dias no embalo', desc: 'Você manteve uma sequência de 3 dias.' },
      { id: 'reviewer', icon: 'repeat', color: 'lilac', title: 'Memória afiada', desc: 'Você revisou 10 cartas de vocabulário.' },
      { id: 'all', icon: 'trophy', color: 'coral', title: 'Trilha completa', desc: 'Todas as 15 etapas foram concluídas.' }
    ],

    units: [],
    scenarios: []
  };
})();
