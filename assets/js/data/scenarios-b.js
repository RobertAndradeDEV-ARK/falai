/* Falaí — Conversation scenarios (part 2: reunião, entrevista, rua) */
(function () {
  'use strict';

  window.FALAI_DATA.scenarios.push(
    {
      id: 'meeting',
      emoji: '💼',
      color: 'lilac',
      level: 'B1',
      unit: 'u4',
      title: 'Na reunião de trabalho',
      short: 'Prazos, dados e uma opinião diferente da sua.',
      place: 'Sala de reunião · empresa de tecnologia',
      coach: { name: 'Rachel', role: 'Gerente de projeto', emoji: '👩‍💼' },
      goal: 'Confirmar prazos, discordar com educação e ganhar tempo para responder.',
      canDo: 'Participar de uma reunião em inglês sem travar quando discordam de você.',
      turns: [
        {
          bot: 'Morning, everyone. Quick update: the launch deadline is Friday, end of day. Does that work for everyone?',
          botPt: 'Bom dia, pessoal. Atualização rápida: o prazo do lançamento é sexta, até o fim do dia. Funciona pra todo mundo?',
          options: [
            { text: 'Just to make sure I got it right: Friday by end of day, right?', quality: 2, pt: 'Só para confirmar se entendi certo: sexta até o fim do dia, certo?', feedback: 'Excelente. Repetir a informação em forma de pergunta confirma o que você entendeu.' },
            { text: 'Sorry, could you say that again?', quality: 2, pt: 'Desculpa, você poderia repetir?', feedback: 'Perfeito. Pedir para repetir é profissional e mostra que você quer acertar.' },
            { text: 'No problem, I will finish Friday. I think maybe yes.', quality: 1, pt: 'Sem problema, vou terminar sexta. Acho que talvez sim.', feedback: 'Evite “maybe... yes” — soa inseguro. Se está tudo bem, diga “Friday works for me.”' }
          ]
        },
        {
          bot: 'Great. Now, the marketing team wants to delay the beta to Monday. I think that’s too late. What do you think?',
          botPt: 'Ótimo. Agora, o time de marketing quer adiar o beta para segunda. Acho tarde demais. O que você acha?',
          options: [
            { text: 'I see it a little differently. Can we test both options?', quality: 2, pt: 'Eu vejo isso de um jeito um pouco diferente. Podemos testar as duas opções?', feedback: 'Muito bem! Discordou com educação e propôs um próximo passo.' },
            { text: 'You’re wrong. Monday is impossible.', quality: 0, pt: 'Você está errado. Segunda é impossível.', feedback: 'Direto demais para uma reunião. Suavize: “I see it a little differently...”' },
            { text: 'I agree with marketing. Can we look at the data first?', quality: 2, pt: 'Concordo com o marketing. Podemos olhar os dados primeiro?', feedback: 'Ótima resposta — defendeu seu ponto com base em dados.' }
          ]
        },
        {
          bot: 'Fair point. But honestly, I don’t think we have the data to decide today.',
          botPt: 'Ponto justo. Mas, sinceramente, acho que não temos dados para decidir hoje.',
          options: [
            { text: 'Good question. Let me get back to you by tomorrow.', quality: 1, pt: 'Boa pergunta. Deixa eu te retornar amanhã.', feedback: 'A frase é ótima, mas “Good question” não encaixa aqui — aqui você é quem deveria responder. Use “Let me check and get back to you by tomorrow.”' },
            { text: 'That’s fair. Let me check the numbers and get back to you by tomorrow.', quality: 2, pt: 'Justo. Deixa eu conferir os números e te retorno até amanhã.', feedback: 'Excelente. Ganhou tempo sem parecer perdido e ainda deu um prazo.' },
            { text: 'I don’t know. Maybe yes, maybe no.', quality: 0, pt: 'Não sei. Talvez sim, talvez não.', feedback: 'Evite “I don’t know” sem proposta. Comprometa-se com um prazo: “Let me check and get back to you by tomorrow.”' }
          ]
        },
        {
          bot: 'OK, let’s do that. So, to wrap up: I’ll share the data by 5 p.m. today. Can you send me your notes after that?',
          botPt: 'Ok, vamos fazer isso. Então, pra fechar: eu compartilho os dados até 17h hoje. Você pode me mandar suas anotações depois?',
          options: [
            { text: 'Sure, I’ll send them tonight. Thanks, everyone!', quality: 2, pt: 'Claro, eu mando hoje à noite. Obrigado, pessoal!', feedback: 'Perfeito — confirmou, deu um prazo e fechou com simpatia.' },
            { text: 'Yes, I can. I’ll send them by 8 p.m.', quality: 2, pt: 'Sim, posso. Vou mandar até as 20h.', feedback: 'Muito bem! “By 8 p.m.” é prazo, “until 8 p.m.” seria duração.' },
            { text: 'Maybe. I am very busy these days.', quality: 0, pt: 'Talvez. Ando muito ocupado esses dias.', feedback: 'Se está apertado, negocie o prazo: “Could I send them first thing tomorrow morning?”' }
          ]
        }
      ],
      phrases: [
        { id: 'ph_meet_1', en: 'Just to make sure I got it right: Friday by end of day, right?', pt: 'Só para confirmar se entendi certo: sexta até o fim do dia, certo?', example: 'Just to make sure I got it right: Friday by end of day, right?' },
        { id: 'ph_meet_2', en: 'I see it a little differently.', pt: 'Eu vejo isso de um jeito um pouco diferente.', example: 'I see it a little differently. Can we test both options?' },
        { id: 'ph_meet_3', en: 'Let me check and get back to you by tomorrow.', pt: 'Deixa eu conferir e te retorno até amanhã.', example: 'That’s fair. Let me check and get back to you by tomorrow.' }
      ]
    },
    {
      id: 'interview',
      emoji: '🎯',
      color: 'sky',
      level: 'B1',
      unit: 'u5',
      title: 'Entrevista de emprego',
      short: 'Fale de você, conte uma conquista e faça boas perguntas.',
      place: 'Entrevista final · vaga de designer de produto',
      coach: { name: 'Sarah', role: 'Recrutadora', emoji: '👩‍💻' },
      goal: 'Se apresentar profissionalmente, contar uma conquista e encerrar com uma pergunta inteligente.',
      canDo: 'Participar de uma entrevista de emprego em inglês com confiança.',
      turns: [
        {
          bot: 'Thanks for joining us today. So, tell me a little about yourself.',
          botPt: 'Obrigada por estar aqui hoje. Então, fale um pouco sobre você.',
          options: [
            { text: 'I’m a product designer with five years of experience in mobile apps.', quality: 2, pt: 'Sou designer de produto com cinco anos de experiência em apps de celular.', feedback: 'Abertura impecável: cargo + tempo + área. Profissional e direta.' },
            { text: 'I’m Marina, I’m 29 years old and I live with my parents in Recife.', quality: 0, pt: 'Sou a Marina, tenho 29 anos e moro com meus pais no Recife.', feedback: 'Informação pessoal demais para começar. Fale do profissional: cargo, experiência e área.' },
            { text: 'Well, I’m a designer, and I’ve been working with mobile products for five years.', quality: 1, pt: 'Bem, sou designer e trabalho com produtos mobile há cinco anos.', feedback: 'Boa! Só evite começar com “Well” para não soar hesitante. “I’m a product designer with...” é mais firme.' }
          ]
        },
        {
          bot: 'Interesting. Can you tell me about a project you’re proud of?',
          botPt: 'Interessante. Pode me contar sobre um projeto do qual você se orgulha?',
          options: [
            { text: 'Sure. I’ve just finished a redesign of our checkout. It cut cart abandonment by 18%.', quality: 2, pt: 'Claro. Acabei de terminar o redesign do nosso checkout. Reduziu o abandono de carrinho em 18%.', feedback: 'Excelente! Situação + ação + resultado com número. É exatamente isso que o recrutador quer ouvir.' },
            { text: 'Yes, I’m responsible for many projects. I like all of them.', quality: 1, pt: 'Sim, sou responsável por muitos projetos. Gosto de todos.', feedback: 'Vago demais. Escolha um projeto e traga um resultado concreto.' },
            { text: 'I’ve just finished a big project, and I’m really proud of the result.', quality: 1, pt: 'Acabei de terminar um projeto grande e estou muito orgulhoso do resultado.', feedback: 'Boa estrutura, mas falta o concreto: qual projeto e qual resultado? Sempre que puder, traga um número.' }
          ]
        },
        {
          bot: 'Nice. And why are you interested in this role in particular?',
          botPt: 'Legal. E por que você se interessou por essa vaga em particular?',
          options: [
            { text: 'I’m looking for a role with more impact. What I enjoy most is solving real problems for users.', quality: 2, pt: 'Estou buscando um cargo com mais impacto. O que eu mais gosto é resolver problemas reais para usuários.', feedback: 'Muito bem! Conectou seu objetivo com o que você ama fazer.' },
            { text: 'Because I need a job and the salary is good.', quality: 0, pt: 'Porque preciso de um emprego e o salário é bom.', feedback: 'Evite dinheiro ou necessidade como motivo principal. Fale da vaga e do impacto que você quer gerar.' },
            { text: 'I’m passionate about making technology simpler, and your product is exactly about that.', quality: 2, pt: 'Sou apaixonada por deixar a tecnologia mais simples, e o produto de vocês é exatamente sobre isso.', feedback: 'Ótima resposta — conectou seu propósito ao produto da empresa.' }
          ]
        },
        {
          bot: 'Great. Do you have any questions for us?',
          botPt: 'Ótimo. Você tem alguma pergunta para a gente?',
          options: [
            { text: 'Yes, I do. What does success look like in this role in the first 90 days?', quality: 2, pt: 'Sim, tenho. Como é o sucesso nesse cargo nos primeiros 90 dias?', feedback: 'Pergunta sofisticada! Mostra que você pensa em resultados e expectativas.' },
            { text: 'Yes. Could you tell me more about the team and the next steps?', quality: 2, pt: 'Sim. Você poderia me contar mais sobre o time e os próximos passos?', feedback: 'Excelente — mantém a conversa viva e mostra interesse real.' },
            { text: 'No, I don’t. Everything is fine. When do I start?', quality: 0, pt: 'Não, não tenho. Está tudo bem. Quando eu começo?', feedback: 'Nunca diga que não tem perguntas — e “When do I start?” soa arrogante. Tenha uma pergunta pronta.' }
          ]
        }
      ],
      phrases: [
        { id: 'ph_int_1', en: 'I’m a product designer with five years of experience in mobile apps.', pt: 'Sou designer de produto com cinco anos de experiência em apps de celular.', example: 'Tell me about yourself. — I’m a product designer with five years of experience in mobile apps.' },
        { id: 'ph_int_2', en: 'I’ve just finished a big project, and I’m really proud of the result.', pt: 'Acabei de terminar um projeto grande e estou muito orgulhoso do resultado.', example: 'I’ve just finished a big project, and I’m really proud of the result.' },
        { id: 'ph_int_3', en: 'What does success look like in this role in the first 90 days?', pt: 'Como é o sucesso nesse cargo nos primeiros 90 dias?', example: 'What does success look like in this role in the first 90 days?' }
      ]
    },
    {
      id: 'directions',
      emoji: '🗺️',
      color: 'lemon',
      level: 'A1–A2',
      unit: 'u1',
      title: 'Se achando na cidade',
      short: 'Pergunte o caminho, entenda a resposta e agradeça.',
      place: 'Esquina em Nova York',
      coach: { name: 'Sam', role: 'Morador local', emoji: '🧢' },
      goal: 'Perguntar como chegar a um lugar e entender a resposta.',
      canDo: 'Pedir e entender informações simples na rua.',
      turns: [
        {
          bot: 'Hey! You look a little lost. Do you need help?',
          botPt: 'Oi! Você parece meio perdido. Precisa de ajuda?',
          options: [
            { text: 'Yes, please! I’m looking for the subway station.', quality: 2, pt: 'Sim, por favor! Estou procurando a estação de metrô.', feedback: 'Perfeito. “I’m looking for...” é o jeito mais natural de dizer que está procurando algo.' },
            { text: 'Yes, I need the subway. Where is it?', quality: 1, pt: 'Sim, preciso do metrô. Onde fica?', feedback: 'Dá pra entender, mas comece com “Excuse me” e use “I’m looking for...” para soar mais natural.' },
            { text: 'No, I just like standing here.', quality: 0, pt: 'Não, eu só gosto de ficar parado aqui.', feedback: 'Boa piada, mas o objetivo é pedir informação. Tente “Yes, please! I’m looking for...”.' }
          ]
        },
        {
          bot: 'Sure! It’s not far. Go straight for two blocks, then turn left. It’s next to the bank.',
          botPt: 'Claro! Não é longe. Siga reto por dois quarteirões, depois vire à esquerda. Fica ao lado do banco.',
          options: [
            { text: 'Go straight for two blocks, then turn left, next to the bank. Got it!', quality: 2, pt: 'Siga reto por dois quarteirões, depois vire à esquerda, ao lado do banco. Entendi!', feedback: 'Isso! Repetir a instrução confirma que você entendeu.' },
            { text: 'Sorry, could you say that again? Two blocks, then left?', quality: 2, pt: 'Desculpa, você poderia repetir? Dois quarteirões, depois à esquerda?', feedback: 'Perfeito — pediu para repetir e confirmou a parte principal.' },
            { text: 'Right, two blocks, then turn right. Thank you!', quality: 0, pt: 'Certo, dois quarteirões, depois vire à direita. Obrigado!', feedback: 'Atenção: ele disse “turn left” (esquerda), não “right” (direita).' }
          ]
        },
        {
          bot: 'Exactly. Are you visiting the city?',
          botPt: 'Exatamente. Você está visitando a cidade?',
          options: [
            { text: 'Yes, I am! I’m from Brazil. It’s my first time here.', quality: 2, pt: 'Sim! Sou do Brasil. É minha primeira vez aqui.', feedback: 'Ótimo! “It’s my first time here” rende boas conversas.' },
            { text: 'Yes, I’m from Brazil. The city is beautiful!', quality: 2, pt: 'Sim, sou do Brasil. A cidade é linda!', feedback: 'Muito bem! Falou de você e fez um elogio — papo natural.' },
            { text: 'Yes. Goodbye.', quality: 0, pt: 'Sim. Tchau.', feedback: 'Se encerrar assim é seco. Puxe assunto: “Yes, I’m from Brazil. It’s my first time here.”' }
          ]
        },
        {
          bot: 'Awesome! Enjoy your trip. Anything else I can help you with?',
          botPt: 'Que legal! Aproveite a viagem. Mais alguma coisa em que posso ajudar?',
          options: [
            { text: 'No, that’s all. Thank you so much for your help!', quality: 2, pt: 'Não, é só isso. Muito obrigado pela ajuda!', feedback: 'Perfeito — encerrou com gratidão.' },
            { text: 'Actually, could you recommend a good coffee shop nearby?', quality: 2, pt: 'Na verdade, você poderia recomendar uma boa cafeteria por perto?', feedback: 'Adorei! Puxou mais uma conversa e usou “Could you...?” com educação.' },
            { text: 'Yes. Give me your phone number.', quality: 0, pt: 'Sim. Me dê o seu telefone.', feedback: 'Sem contexto, soa estranho. Peça uma recomendação: “Could you recommend a good coffee shop nearby?”' }
          ]
        }
      ],
      phrases: [
        { id: 'ph_dir_1', en: 'Excuse me, I’m looking for the subway station.', pt: 'Com licença, estou procurando a estação de metrô.', example: 'Excuse me, I’m looking for the subway station.' },
        { id: 'ph_dir_2', en: 'Go straight for two blocks, then turn left.', pt: 'Siga reto por dois quarteirões, depois vire à esquerda.', example: 'Go straight for two blocks, then turn left.' },
        { id: 'ph_dir_3', en: 'Sorry, could you say that again?', pt: 'Desculpa, você poderia repetir?', example: 'Sorry, could you say that again? Two blocks, then left?' }
      ]
    }
  );
})();
