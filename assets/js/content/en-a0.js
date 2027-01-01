/* AOBA — Inglês A0 (absoluto iniciante): vocabulário autoral + questões curadas. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;

  /* ---------------- Vocabulário / aulas ---------------- */

  B.vocab('en', { level: 'A0', unitId: 'en-a0-u1', topic: 'Alfabeto, sons e soletração', area: 'pronunciation', difficulty: 1, kind: 'grammar',
    objective: 'Reconhecer as 26 letras do alfabeto inglês, seus sons principais e soletrar palavras e nomes.',
    explanation: 'O alfabeto inglês tem 26 letras, as mesmas do português, mas algumas têm nome e som diferentes. O nome da letra A é /eɪ/, B é /biː/, C é /siː/. Para soletrar, dizemos cada letra: A-N-A. Pronúncia inicial: a letra H em inglês é /eɪtʃ/ (não “agá”), o R é /ɑːr/ e o Y é /waɪ/. Não existe cedilha, til nem acento no alfabeto inglês.',
    tip: 'Soletre seu nome em voz alta, letra por letra. Depois soletre o nome de duas pessoas da sua família.',
    application: 'Use o alfabeto para soletrar seu nome e endereço de e-mail quando alguém perguntar.' }, [
    ['letter', 'letra', 'The letter B is the second letter of the alphabet.', { pos: 'n' }],
    ['spell', 'soletrar', 'Can you spell your name, please?', { pos: 'v' }],
    ['alphabet', 'alfabeto', 'The English alphabet has twenty-six letters.', { pos: 'n' }]
  ]);

  B.vocab('en', { level: 'A0', unitId: 'en-a0-u1', topic: 'Saudações e apresentações', area: 'everyday-english', difficulty: 1,
    objective: 'Cumprimentar, despedir-se e fazer uma apresentação pessoal simples.',
    explanation: 'Saudações variam pelo horário: “Good morning” (até o meio-dia), “Good afternoon” (até o fim da tarde) e “Good evening” (à noite). “Hello” e “Hi” servem a qualquer hora. Ao conhecer alguém, diga “Nice to meet you” e responda “Nice to meet you too”. Para se apresentar: “My name is… / I am…”.',
    tip: '“Good night” é usado para se despedir à noite, não para cumprimentar.' }, [
    ['hello', 'olá', 'Hello! My name is Ana.', { pos: 'interj' }],
    ['good morning', 'bom dia', 'Good morning, teacher!', { pos: 'expr' }],
    ['nice to meet you', 'prazer em conhecer você', 'Nice to meet you, Lucas.', { pos: 'expr' }],
    ['goodbye', 'tchau; adeus', 'Goodbye! See you tomorrow.', { pos: 'interj' }]
  ]);

  B.vocab('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: afirmativa e pronomes', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Usar o verbo to be (am, is, are) na afirmativa com os pronomes pessoais.',
    explanation: 'O verbo “to be” significa “ser” ou “estar”. No presente, cada pronome tem sua forma: I am, you are, he is, she is, it is, we are, you are, they are. Em inglês o sujeito é sempre obrigatório: dizemos “She is a student”, nunca apenas “Is a student”. A contração é comum na fala: I’m, she’s, they’re.',
    tip: 'I am = eu sou/estou; he/she/it is; we/you/they are. Memorize pelo ritmo da frase.' }, [
    ['I am', 'eu sou / eu estou', 'I am a student.', { pos: 'v' }],
    ['she is', 'ela é / ela está', 'She is my friend.', { pos: 'v' }],
    ['they are', 'eles/elas são / estão', 'They are from Brazil.', { pos: 'v' }]
  ]);

  B.vocab('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: perguntas e respostas curtas', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Fazer perguntas com to be e responder com respostas curtas.',
    explanation: 'Para perguntar com o verbo to be, invertemos o sujeito e o verbo: “You are a student” vira “Are you a student?”. As respostas curtas não usam contração na afirmativa: “Yes, I am” (nunca “Yes, I’m”). Na negativa: “No, I’m not / No, she isn’t / No, they aren’t”.',
    tip: 'Pergunta: verbo antes do sujeito. Resposta curta afirmativa: sem contração.' }, [
    ['Are you a student?', 'Você é estudante?', 'Are you a student? — Yes, I am.', { pos: 'expr' }],
    ['Is he from Canada?', 'Ele é do Canadá?', 'Is he from Canada? — No, he isn\'t.', { pos: 'expr' }],
    ['Yes, I am', 'Sim, eu sou/estou', 'Yes, I am. And you?', { pos: 'expr' }]
  ]);

  B.vocab('en', { level: 'A0', unitId: 'en-a0-u3', topic: 'Artigos e plural', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Usar a, an e the e formar o plural dos substantivos.',
    explanation: 'Usamos “a” antes de som de consoante (a book) e “an” antes de som de vogal (an apple, an hour). “The” é o artigo definido, para algo específico. No plural, geralmente acrescentamos -s (books); após -s, -sh, -ch, -x, -o acrescentamos -es (boxes, watches); consoante + y vira -ies (city → cities).',
    tip: 'O que importa para a/an é o SOM da primeira letra: an hour (som de vogal), a university (som de /ju/).' }, [
    ['a book', 'um livro', 'I have a book.', { pos: 'n' }],
    ['an apple', 'uma maçã', 'She eats an apple every day.', { pos: 'n' }],
    ['the sun', 'o sol', 'The sun is bright today.', { pos: 'n' }],
    ['boxes', 'caixas', 'There are two boxes here.', { pos: 'n' }]
  ]);

  B.vocab('en', { level: 'A0', unitId: 'en-a0-u3', topic: 'Demonstrativos e objetos cotidianos', area: 'vocabulary', difficulty: 1,
    objective: 'Apontar objetos próximos e distantes e nomear objetos do dia a dia.',
    explanation: 'THIS (este/esta) e THESE (estes/estas) indicam coisas perto de quem fala. THAT (aquele/aquela) e THOSE (aqueles/aquelas) indicam coisas longe. This/that são singulares; these/those são plurais. Objetos comuns: phone, key, chair, bag, table, clock.',
    tip: 'Perto + singular = this; perto + plural = these; longe + singular = that; longe + plural = those.' }, [
    ['this', 'este / esta (perto)', 'This is my phone.', { pos: 'pron' }],
    ['that', 'aquele / aquela (longe)', 'That is your chair.', { pos: 'pron' }],
    ['these', 'estes / estas', 'These are my keys.', { pos: 'pron' }],
    ['those', 'aqueles / aquelas', 'Those are our bags.', { pos: 'pron' }]
  ]);

  B.vocab('en', { level: 'A0', unitId: 'en-a0-u4', topic: 'Números, idade e horas', area: 'vocabulary', difficulty: 1,
    objective: 'Dizer números, idade e horas em inglês.',
    explanation: 'Para a idade usamos o verbo to be: “I am twelve years old” (literalmente “eu sou doze anos velho”), e não “have”. Para horas: “What time is it?” — “It is seven o’clock” (7h em ponto), “It is seven thirty” (7h30). O número 12 é twelve; 15 é fifteen; 20 é twenty.',
    tip: 'Idade em inglês usa “be”, não “have”: I am ten years old.' }, [
    ['one', 'um', 'I have one brother.', { pos: 'num' }],
    ['twelve', 'doze', 'There are twelve months in a year.', { pos: 'num' }],
    ['What time is it?', 'Que horas são?', 'What time is it? It is seven o\'clock.', { pos: 'expr' }]
  ]);

  B.vocab('en', { level: 'A0', unitId: 'en-a0-u4', topic: 'Família e adjetivos possessivos', area: 'vocabulary', difficulty: 1,
    objective: 'Falar da família e usar adjetivos possessivos.',
    explanation: 'Adjetivos possessivos vêm antes do substantivo e não mudam no plural: my (meu/minha), your (seu/sua), his (dele), her (dela), its (dele/dela para coisas), our (nosso/nossa), their (deles/delas). Família: mother, father, sister, brother, parents, grandparents.',
    tip: '“Her” = dela; “his” = dele. O possessivo concorda com o dono, não com a coisa possuída.' }, [
    ['mother', 'mãe', 'My mother is a nurse.', { pos: 'n' }],
    ['brother', 'irmão', 'His brother plays football.', { pos: 'n' }],
    ['my', 'meu / minha', 'My name is Pedro.', { pos: 'det' }]
  ]);

  B.vocab('en', { level: 'A0', unitId: 'en-a0-u5', topic: 'Cores, dias da semana e meses', area: 'vocabulary', difficulty: 1,
    objective: 'Nomear cores, dias da semana e meses do ano.',
    explanation: 'Cores básicas: red, blue, green, yellow, black, white. Os dias da semana em inglês começam com letra maiúscula: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Os meses também: January, February, March… Usamos “on” para dias (on Monday) e “in” para meses (in January).',
    tip: 'Dias e meses em inglês são sempre com inicial maiúscula.' }, [
    ['red', 'vermelho', 'Her dress is red.', { pos: 'adj' }],
    ['Monday', 'segunda-feira', 'We study English on Monday.', { pos: 'n' }],
    ['January', 'janeiro', 'My birthday is in January.', { pos: 'n' }]
  ]);

  B.vocab('en', { level: 'A0', unitId: 'en-a0-u5', topic: 'Vocabulário escolar', area: 'vocabulary', difficulty: 1,
    objective: 'Nomear objetos e pessoas da escola e da sala de aula.',
    explanation: 'Vocabulário essencial da escola: pen (caneta), pencil (lápis), notebook (caderno), book (livro), desk (mesa/carteira), chair (cadeira), teacher (professor), student (aluno), school (escola), classroom (sala de aula). Palavras como “notebook” e “school” são parecidas com o português e ajudam na memória.',
    tip: 'Aponte para cinco objetos da sua mesa e diga o nome de cada um em inglês.' }, [
    ['pen', 'caneta', 'I write with a pen.', { pos: 'n' }],
    ['notebook', 'caderno', 'Open your notebook, please.', { pos: 'n' }],
    ['teacher', 'professor(a)', 'The teacher explains the lesson.', { pos: 'n' }]
  ]);

  /* ---------------- Questões curadas ---------------- */

  B.mcq('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: afirmativa e pronomes', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Complete: I ___ a student.', ['am', 'is', 'are', 'be'], 0, 'Com “I” usamos “am”: I am a student (eu sou estudante).'],
    ['Escolha a frase correta.', ['She is my sister.', 'She are my sister.', 'She am my sister.', 'She be my sister.'], 0, 'Com “she” usamos “is”: She is my sister.'],
    ['Qual frase usa “are” corretamente?', ['They are from Brazil.', 'They is from Brazil.', 'They am from Brazil.', 'They be from Brazil.'], 0, 'Com “they” usamos “are”: They are from Brazil.']
  ]);

  B.fill('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: afirmativa e pronomes', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Complete com a forma correta de to be: They ___ from Brazil.', ['are'], '“They” pede “are”: They are from Brazil.'],
    ['Complete com a contração: She ___ my teacher. (is)', ['is', "'s"], 'A contração de “She is” é “She’s”.']
  ]);

  B.order('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: afirmativa e pronomes', area: 'grammar', skill: 'sentence-building', difficulty: 1 }, [
    ['Monte a frase: “Ela é médica.”', 'She|is|a|doctor', 'Ordem: sujeito + verbo + complemento: She is a doctor.']
  ]);

  B.error('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: afirmativa e pronomes', area: 'grammar', skill: 'error-identification', difficulty: 1 }, [
    ['He|are|my|friend — qual trecho está errado?', 1, 'is', 'Com “he” usamos “is”: He is my friend.']
  ]);

  B.tf('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: afirmativa e pronomes', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Em inglês, usamos “are” com “they”.', true, 'Correto: they are.'],
    ['A frase “I is happy” está correta.', false, 'Incorreto: o certo é “I am happy”.']
  ]);

  B.translate('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: afirmativa e pronomes', area: 'translation', skill: 'translation', difficulty: 1 }, [
    ['Traduza para o inglês: “Nós somos amigos.”', ['We are friends', "We're friends"], '“Nós somos amigos” = We are friends (contração: We’re friends).']
  ]);

  B.match('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: afirmativa e pronomes', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Associe cada pronome à forma correta de to be:', 'I=am;He=is;You=are', 'I am; he is; you are.']
  ]);

  B.dialogue('en', { level: 'A0', unitId: 'en-a0-u1', topic: 'Saudações e apresentações', area: 'everyday-english', skill: 'speaking', difficulty: 1 }, [
    ['— Hi! ___?\n— My name is Carla.', ['What is your name', 'How old are you', 'Where are you from', 'What time is it'], 0, 'A resposta fala o nome, então a pergunta é “What is your name?”.'],
    ['— Good morning! — ___', ['Good morning!', 'Good night!', 'Goodbye!', 'Yes, I am.'], 0, 'Cumprimento simétrico: “Good morning” responde com “Good morning”.']
  ]);

  B.mcq('en', { level: 'A0', unitId: 'en-a0-u1', topic: 'Saudações e apresentações', area: 'everyday-english', skill: 'speaking', difficulty: 1 }, [
    ['Qual é a resposta natural para “Nice to meet you”?', ['Nice to meet you too.', 'I am twelve.', 'On Monday.', 'It is red.'], 0, 'Ao conhecer alguém, respondemos “Nice to meet you too” (prazer em conhecer você também).']
  ]);

  B.fill('en', { level: 'A0', unitId: 'en-a0-u1', topic: 'Alfabeto, sons e soletração', area: 'pronunciation', skill: 'pronunciation', difficulty: 1 }, [
    ['Complete a pergunta: How do you ___ your name? (soletrar)', ['spell'], '“Soletrar” em inglês é “spell”: How do you spell your name?']
  ]);

  B.mcq('en', { level: 'A0', unitId: 'en-a0-u1', topic: 'Alfabeto, sons e soletração', area: 'pronunciation', skill: 'pronunciation', difficulty: 1 }, [
    ['Qual letra do alfabeto inglês tem o nome /biː/?', ['B', 'A', 'E', 'P'], 0, 'A letra B se chama /biː/ em inglês.'],
    ['Qual palavra rima com “see” (/siː/)?', ['key', 'book', 'pen', 'cat'], 0, '“See” (/siː/) e “key” (/kiː/) têm o mesmo som final.']
  ]);

  B.mcq('en', { level: 'A0', unitId: 'en-a0-u3', topic: 'Artigos e plural', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Complete: She has ___ orange.', ['an', 'a', 'the', 'two'], 0, 'Antes de som de vogal usamos “an”: an orange.'],
    ['Qual frase está correta?', ['I have two books.', 'I have two book.', 'I have a books.', 'I have an books.'], 0, '“Two” pede plural: two books.']
  ]);

  B.fill('en', { level: 'A0', unitId: 'en-a0-u3', topic: 'Artigos e plural', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Escreva o plural de “box”.', ['boxes'], 'Palavras terminadas em -x fazem plural com -es: boxes.']
  ]);

  B.error('en', { level: 'A0', unitId: 'en-a0-u3', topic: 'Artigos e plural', area: 'grammar', skill: 'error-identification', difficulty: 1 }, [
    ['I|have|a|orange|in|my|bag — qual trecho está errado?', 2, 'an', 'Antes de “orange” (som de vogal) usamos “an”: an orange.']
  ]);

  B.mcq('en', { level: 'A0', unitId: 'en-a0-u3', topic: 'Demonstrativos e objetos cotidianos', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['___ are my keys. (perto de mim)', ['These', 'This', 'Those', 'That'], 0, '“Keys” está no plural e perto: These are my keys.'],
    ['“That” é usado para:', ['uma coisa distante, no singular', 'uma coisa próxima, no singular', 'coisas próximas, no plural', 'pessoas falando ao telefone'], 0, '“That” aponta algo longe e singular.']
  ]);

  B.fill('en', { level: 'A0', unitId: 'en-a0-u3', topic: 'Demonstrativos e objetos cotidianos', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Complete com o demonstrativo para algo longe, no singular: ___ is your chair.', ['that'], 'Longe e singular: That is your chair.']
  ]);

  B.match('en', { level: 'A0', unitId: 'en-a0-u3', topic: 'Demonstrativos e objetos cotidianos', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['Associe cada demonstrativo ao significado:', 'this=este/esta;that=aquele/aquela;these=estes/estas;those=aqueles/aquelas', 'This/these = perto; that/those = longe.']
  ]);

  B.mcq('en', { level: 'A0', unitId: 'en-a0-u4', topic: 'Números, idade e horas', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['How old are you? — ___', ['I am fifteen years old.', 'I am fine, thanks.', 'It is fifteen.', 'I am from Brazil.'], 0, 'A pergunta pede a idade: I am fifteen years old.'],
    ['What time is it? (7:00)', ["It is seven o'clock.", 'It is seven hours.', 'It is seven clock.', 'There are seven.'], 0, 'Hora exata: It is seven o’clock.']
  ]);

  B.fill('en', { level: 'A0', unitId: 'en-a0-u4', topic: 'Números, idade e horas', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['Complete: There are ___ months in a year.', ['twelve', '12'], 'Um ano tem doze meses: twelve months.']
  ]);

  B.translate('en', { level: 'A0', unitId: 'en-a0-u4', topic: 'Números, idade e horas', area: 'translation', skill: 'translation', difficulty: 1 }, [
    ['Traduza: “Eu tenho dez anos.”', ['I am ten years old', "I'm ten years old", 'I am 10 years old'], 'Idade em inglês usa to be: I am ten years old.']
  ]);

  B.mcq('en', { level: 'A0', unitId: 'en-a0-u4', topic: 'Família e adjetivos possessivos', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['This is Ana. ___ father is a teacher.', ['Her', 'His', 'Their', 'Its'], 0, 'O pai “dela” (Ana): Her father.'],
    ['___ name is Lucas. I am from Brazil.', ['My', 'His', 'Her', 'Our'], 0, 'Quem fala é Lucas: My name is Lucas.']
  ]);

  B.match('en', { level: 'A0', unitId: 'en-a0-u4', topic: 'Família e adjetivos possessivos', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['Associe os membros da família:', 'mother=mãe;father=pai;sister=irmã;brother=irmão', 'Mother = mãe; father = pai; sister = irmã; brother = irmão.']
  ]);

  B.tf('en', { level: 'A0', unitId: 'en-a0-u4', topic: 'Família e adjetivos possessivos', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['“Their” indica posse de “they”.', true, 'Correto: their = deles/delas.'],
    ['Em inglês dizemos “I have 12 years” para falar a idade.', false, 'Incorreto: usamos “I am 12 years old”.']
  ]);

  B.mcq('en', { level: 'A0', unitId: 'en-a0-u5', topic: 'Cores, dias da semana e meses', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['Qual é a ordem correta dos dias?', ['Monday, Tuesday, Wednesday', 'Monday, Friday, Tuesday', 'Sunday, Monday, Friday', 'Tuesday, Monday, Sunday'], 0, 'A sequência começa em Monday, Tuesday, Wednesday.'],
    ['Complete: We study English ___ Monday.', ['on', 'in', 'at', 'to'], 0, 'Para dias da semana usamos “on”: on Monday.']
  ]);

  B.fill('en', { level: 'A0', unitId: 'en-a0-u5', topic: 'Cores, dias da semana e meses', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['Complete: My birthday is in ___ (janeiro).', ['January'], 'Janeiro em inglês é January.']
  ]);

  B.order('en', { level: 'A0', unitId: 'en-a0-u5', topic: 'Cores, dias da semana e meses', area: 'sentence-building', skill: 'sentence-building', difficulty: 1 }, [
    ['Monte a frase: “Meu dia favorito é sexta-feira.”', 'My|favorite|day|is|Friday', 'My favorite day is Friday.']
  ]);

  B.mcq('en', { level: 'A0', unitId: 'en-a0-u5', topic: 'Vocabulário escolar', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['You write with a ___.', ['pen', 'chair', 'desk', 'door'], 0, 'Escrevemos com uma caneta: pen.']
  ]);

  B.dialogue('en', { level: 'A0', unitId: 'en-a0-u5', topic: 'Vocabulário escolar', area: 'everyday-english', skill: 'speaking', difficulty: 1 }, [
    ['— Open your notebook, please.\n— ___', ['Okay, teacher.', 'It is red.', 'I am twelve.', 'Yes, I am.'], 0, 'Um pedido na sala de aula se responde com “Okay, teacher”.']
  ]);

  B.short('en', { level: 'A0', unitId: 'en-a0-u5', topic: 'Vocabulário escolar', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['O que significa “notebook” em português?', ['caderno', 'um caderno'], '“Notebook” = caderno.']
  ]);

  B.mcq('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: perguntas e respostas curtas', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['___ she your teacher?', ['Is', 'Are', 'Am', 'Do'], 0, 'Com “she” usamos “Is”: Is she your teacher?'],
    ['Qual pergunta está correta?', ['Where are you from?', 'Where you are from?', 'Where is you from?', 'Where do you from?'], 0, 'Com to be, o verbo vem antes do sujeito: Where are you from?']
  ]);

  B.dialogue('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: perguntas e respostas curtas', area: 'everyday-english', skill: 'speaking', difficulty: 1 }, [
    ['— Are you from Canada?\n— ___', ['Yes, I am.', 'Yes, she is.', "No, I don't.", 'Yes, you are.'], 0, 'Resposta curta afirmativa com “I”: Yes, I am.']
  ]);

  B.translate('en', { level: 'A0', unitId: 'en-a0-u1', topic: 'Saudações e apresentações', area: 'translation', skill: 'translation', difficulty: 1 }, [
    ['Traduza para o inglês: “Prazer em conhecer você!”', ['Nice to meet you'], '“Prazer em conhecer você” = Nice to meet you.']
  ]);

  B.rewrite('en', { level: 'A0', unitId: 'en-a0-u2', topic: 'Verbo to be: afirmativa e pronomes', area: 'sentence-building', skill: 'rewrite', difficulty: 1 }, [
    ['Reescreva usando a contração: “She is my teacher.”', ["She's my teacher"], '“She is” contrai para “She’s”.']
  ]);

  B.mcq('en', { level: 'A0', unitId: 'en-a0-u1', topic: 'Alfabeto, sons e soletração', area: 'listening', skill: 'listening', difficulty: 1 }, [
    ['Ouça e responda: qual é o nome da pessoa?', ['Anna', 'Hannah', 'Ana Maria', 'Emma'], 0, 'O áudio diz: “Hello, my name is Anna.”', { audio: 'Hello, my name is Anna.', type: 'listen', hideTranscript: true }]
  ]);

  B.dictation('en', { level: 'A0', unitId: 'en-a0-u1', topic: 'Saudações e apresentações', area: 'listening', difficulty: 1 }, [
    ['Good morning, class!', 'O áudio diz “Good morning, class!” — bom dia, turma.']
  ]);

  B.write('en', { level: 'A0', unitId: 'en-a0-u1', topic: 'Saudações e apresentações', area: 'writing', difficulty: 1 }, [
    ['Escreva uma pequena apresentação em inglês (2–3 frases) com seu nome, de onde você é e como está.', 'Hello! My name is Ana. I am from Brazil. I am fine, thank you.', 'Gramática;Vocabulário;Clareza;Adequação à proposta', 'Uma apresentação simples usa “My name is…”, “I am from…” e “I am fine”.']
  ]);

  B.speak('en', { level: 'A0', unitId: 'en-a0-u1', topic: 'Saudações e apresentações', area: 'speaking', difficulty: 1 }, [
    ['Apresente-se em voz alta: diga seu nome, de onde você é e o que faz.', "Hi! My name is Ana. I'm from Brazil and I am a student.", 'Comece com “Hi” ou “Hello”, diga o nome e use “I am from…”.']
  ]);
})();
