/* AOBA — Inglês A1: rotina, perguntas, lugares, habilidades e comparações básicas. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;

  /* ---------------- Vocabulário / aulas ---------------- */

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Present Simple', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Usar o Present Simple para fatos, rotinas e gostos.',
    explanation: 'O Present Simple fala de hábitos e verdades: “I work”, “They live in Rio”. Com he, she, it o verbo ganha -s: “She works”. Verbos terminados em -s, -sh, -ch, -x, -o recebem -es (teach → teaches, go → goes); consoante + y vira -ies (study → studies). A negativa usa don’t/doesn’t + verbo base: “She doesn’t work”.',
    tip: 'O -s do Present Simple só aparece com he/she/it na afirmativa. Depois de don’t/doesn’t o verbo fica sem -s.' }, [
    ['I work', 'eu trabalho', 'I work in a bank.', { pos: 'v' }],
    ['she works', 'ela trabalha', 'She works at a hospital.', { pos: 'v' }],
    ['they live', 'eles moram', 'They live in São Paulo.', { pos: 'v' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Advérbios de frequência', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Dizer com que frequência algo acontece usando advérbios de frequência.',
    explanation: 'A escala vai de “always” (100%, sempre) a “never” (0%, nunca), passando por “usually” (geralmente), “often” (frequentemente) e “sometimes” (às vezes). Eles vêm antes do verbo principal (I always drink water) e depois do verbo to be (She is never late). “Sometimes” também pode abrir a frase.',
    tip: 'Antes do verbo, depois de “to be”: I often study; I am often tired.' }, [
    ['always', 'sempre', 'I always drink water in the morning.', { pos: 'adv' }],
    ['sometimes', 'às vezes', 'She sometimes walks to work.', { pos: 'adv' }],
    ['never', 'nunca', 'They never eat meat.', { pos: 'adv' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Rotina diária', area: 'vocabulary', difficulty: 1,
    objective: 'Descrever a sua rotina diária em inglês.',
    explanation: 'Para contar a rotina use o Present Simple e conecte as ações com “then”, “after that”, “in the morning/afternoon/evening”. Rotina típica: wake up (acordar), get up (levantar), have breakfast/lunch/dinner, go to work/school, come home, go to bed.',
    tip: 'Diga sua rotina em voz alta em cinco frases, usando “first”, “then” e “finally”.' }, [
    ['wake up', 'acordar', "I wake up at six o'clock.", { pos: 'v' }],
    ['have breakfast', 'tomar café da manhã', 'We have breakfast at seven.', { pos: 'v' }],
    ['go to bed', 'ir para a cama', 'He goes to bed at ten.', { pos: 'v' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'Do, does e WH questions', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Fazer perguntas no presente com do/does e palavras WH.',
    explanation: 'Perguntas no Present Simple usam do (I/you/we/they) ou does (he/she/it) antes do sujeito, e o verbo principal fica na forma base: “Do you like coffee?” / “Where does she live?”. As palavras WH são what (o que), where (onde), when (quando), who (quem), why (por que), how (como), how often (com que frequência).',
    tip: 'Depois de “does” o verbo volta ao normal: “Where does she live?”, nunca “lives”.' }, [
    ['Do you like coffee?', 'Você gosta de café?', 'Do you like coffee? — Yes, I do.', { pos: 'expr' }],
    ['What do you do?', 'O que você faz?', 'What do you do? — I am a teacher.', { pos: 'expr' }],
    ['Where does she live?', 'Onde ela mora?', 'Where does she live? — She lives in Recife.', { pos: 'expr' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'There is/are e preposições de lugar', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Falar da existência de coisas em um lugar e localizar objetos.',
    explanation: '“There is” é usado com singular ou incontável (There is a park); “There are” com plural (There are two banks). Preposições de lugar: in (dentro de), on (sobre/em superfície), under (embaixo), next to (ao lado), between (entre), behind (atrás), in front of (na frente de), near (perto).',
    tip: 'Pergunte “Is there…?” / “Are there…?” e responda com “Yes, there is/are”.' }, [
    ['there is', 'há; existe (singular)', 'There is a park near my house.', { pos: 'expr' }],
    ['there are', 'há; existem (plural)', 'There are two banks on this street.', { pos: 'expr' }],
    ['next to', 'ao lado de', 'The pharmacy is next to the bakery.', { pos: 'prep' }],
    ['under', 'embaixo de', 'The cat is under the table.', { pos: 'prep' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'Casa, cidade e compras', area: 'vocabulary', difficulty: 1,
    objective: 'Falar de partes da casa, lugares da cidade e fazer compras.',
    explanation: 'Cômodos e lugares: kitchen, bedroom, living room, bathroom, street, pharmacy, bakery, supermarket, bank, market. Para perguntar preços: “How much is it?” / “How much are they?”. Respondemos “It is ten reais” ou “They are twenty reais” (ou dólares).',
    tip: 'Pratique pedindo o preço de três objetos que estão perto de você.' }, [
    ['kitchen', 'cozinha', 'My mother cooks in the kitchen.', { pos: 'n' }],
    ['supermarket', 'supermercado', 'We buy food at the supermarket.', { pos: 'n' }],
    ['How much is it?', 'Quanto custa?', 'How much is it? — It is ten reais.', { pos: 'expr' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u3', topic: 'Can e can\'t', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Expressar habilidade e possibilidade com can e can\'t.',
    explanation: '“Can” é um verbo modal: é igual para todas as pessoas, não muda com he/she e vem seguido de verbo base. “I can swim” (sei nadar); “She can’t drive” (não sabe dirigir). Para perguntar: “Can you help me?” e responder “Yes, I can / No, I can’t”.',
    tip: 'Can = sei/pode; can’t = não sei/não pode. Sem “to” depois: “I can swim”, não “I can to swim”.' }, [
    ['I can swim', 'eu sei nadar', 'I can swim very well.', { pos: 'expr' }],
    ["She can't drive", 'ela não sabe dirigir', "She can't drive a car.", { pos: 'expr' }],
    ['Can you help me?', 'Você pode me ajudar?', 'Can you help me? — Sure!', { pos: 'expr' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u3', topic: 'Have/has e possessivos', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Usar have/has e pronomes possessivos para falar do que as pessoas têm.',
    explanation: '“Have” é usado com I/you/we/they e “has” com he/she/it: “She has a bike”. Adjetivos possessivos (my, your, his, her, our, their) vêm antes do substantivo; pronomes possessivos (mine, yours, his, hers, ours, theirs) ficam sozinhos: “This book is mine”.',
    tip: '“Her” = adjetivo (her book); “hers” = pronome (the book is hers).' }, [
    ['I have', 'eu tenho', 'I have two sisters.', { pos: 'v' }],
    ['he has', 'ele tem', 'He has a new bike.', { pos: 'v' }],
    ['our house', 'nossa casa', 'Our house is small but cozy.', { pos: 'n' }],
    ['mine', 'meu (pronome possessivo)', 'This book is mine.', { pos: 'pron' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u3', topic: 'Comida, transporte e clima', area: 'vocabulary', difficulty: 1,
    objective: 'Falar de comida, meios de transporte e do clima.',
    explanation: 'Comida: rice and beans, bread, cheese, fruit, vegetables, chicken, salad. Transporte: by bus, by car, on foot, by bike, by subway. Clima: “It is sunny / raining / cold / hot”. O verbo “to go” + meio de transporte usa “by”: “I go to school by bus”.',
    tip: 'Fale do clima de hoje: “Today it is …”. Use “by” para transporte, mas “on foot” (a pé).' }, [
    ['rice and beans', 'arroz e feijão', 'We eat rice and beans for lunch.', { pos: 'n' }],
    ['by bus', 'de ônibus', 'I go to school by bus.', { pos: 'expr' }],
    ['It is raining', 'Está chovendo', 'It is raining today.', { pos: 'expr' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Countable/uncountable, some e any', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Distinguir substantivos contáveis e incontáveis e usar some/any.',
    explanation: 'Contáveis têm plural e podem ser contados: one apple, two apples. Incontáveis não têm plural: water, milk, rice, time, money. Usamos “many” com contáveis e “much” com incontáveis. “Some” aparece em afirmativas e ofertas/pedidos; “any” em negativas e perguntas: “I need some water” / “I don’t have any money” / “Do you have any books?”.',
    tip: 'Pergunta ou negativa → any. Afirmativa → some.' }, [
    ['some water', 'um pouco de água', 'I need some water.', { pos: 'expr' }],
    ['any books', 'algum livro (em perguntas/negativas)', 'Do you have any books?', { pos: 'expr' }],
    ['much time', 'muito tempo (incontável)', "I don't have much time.", { pos: 'expr' }],
    ['many friends', 'muitos amigos (contável)', 'She has many friends.', { pos: 'expr' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Imperativos e preposições de tempo', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Dar ordens, instruções e fazer convites; usar preposições de tempo.',
    explanation: 'O imperativo usa o verbo na forma base, sem sujeito: “Open the door”, “Please sit down”. A negativa é “Don’t + verbo”: “Don’t be late”. Preposições de tempo: “at” para horas (at seven), “on” para dias e datas (on Monday, on May 5th), “in” para meses, anos e partes do dia (in July, in 2026, in the morning).',
    tip: 'Exceção: “at night” (à noite), mas “in the morning/afternoon/evening”.' }, [
    ['Open the door', 'Abra a porta', 'Open the door, please.', { pos: 'expr' }],
    ['in July', 'em julho', 'We travel in July.', { pos: 'expr' }],
    ['at night', 'à noite', 'I study at night.', { pos: 'expr' }],
    ['on Friday', 'na sexta-feira', 'See you on Friday.', { pos: 'expr' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Escola e descrições pessoais', area: 'vocabulary', difficulty: 1,
    objective: 'Descrever pessoas e falar da vida escolar.',
    explanation: 'Para descrever aparência e personalidade: tall (alto), short (baixo), young (jovem), friendly (simpático), kind (gentil), funny (engraçado), shy (tímido). Vida escolar: subject (matéria), class (aula/turma), homework (lição de casa), exam (prova), library (biblioteca).',
    tip: 'Descreva um colega ou amigo em três frases, usando “He/She is…”.' }, [
    ['tall', 'alto', 'My brother is tall.', { pos: 'adj' }],
    ['friendly', 'simpático; amigável', 'My classmates are friendly.', { pos: 'adj' }],
    ['subject', 'matéria; disciplina', 'Math is my favorite subject.', { pos: 'n' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Comparações básicas', area: 'grammar', difficulty: 1, kind: 'grammar',
    objective: 'Comparar pessoas e coisas com comparativos básicos.',
    explanation: 'Adjetivos curtos recebem -er + than: taller than, older than, faster than. Adjetivos longos usam “more … than”: more expensive than, more interesting than. Para igualdade: “as … as” (as big as). “Good” e “bad” são irregulares: better than, worse than.',
    tip: 'Curto: -er than. Longo: more … than. Nunca use os dois juntos.' }, [
    ['taller than', 'mais alto que', 'João is taller than Pedro.', { pos: 'expr' }],
    ['better than', 'melhor que', 'Coffee is better than soda for me.', { pos: 'expr' }],
    ['as big as', 'tão grande quanto', 'My room is as big as yours.', { pos: 'expr' }]
  ]);

  B.vocab('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Revisão A1', area: 'grammar', difficulty: 1, kind: 'review',
    objective: 'Consolidar o essencial do A1: presente, rotina, perguntas e descrições.',
    explanation: 'Neste ponto você já consegue: falar da rotina no Present Simple, fazer perguntas com do/does e WH, localizar coisas com there is/are, expressar habilidades com can, falar de posse e comparar. Revise os erros mais comuns: esquecer o -s da terceira pessoa, usar “do” com “he/she/it” e colocar “to” depois de can.',
    tip: 'Antes da prova de nível, refaça as questões erradas na Central de Revisão.' }, [
    ['every day', 'todos os dias', 'I practice English every day.', { pos: 'expr' }],
    ['together', 'juntos', 'We study together on Tuesdays.', { pos: 'adv' }],
    ['How often do you...?', 'Com que frequência você...?', 'How often do you exercise? — Three times a week.', { pos: 'expr' }]
  ]);

  /* ---------------- Questões curadas ---------------- */

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Present Simple', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Complete: She ___ at a hospital.', ['works', 'work', 'working', 'to work'], 0, 'Com “she” o verbo recebe -s: She works at a hospital.'],
    ['Qual frase está correta?', ['He goes to school by bus.', 'He go to school by bus.', 'He going to school by bus.', 'He does goes to school by bus.'], 0, '“Go” com “he” vira “goes”.']
  ]);

  B.error('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Present Simple', area: 'grammar', skill: 'error-identification', difficulty: 1 }, [
    ['My|sister|study|English|every|day — qual trecho está errado?', 2, 'studies', 'Com “my sister” (she), “study” vira “studies”: My sister studies English every day.']
  ]);

  B.fill('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Present Simple', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Complete com a forma correta de “watch”: He ___ TV in the evening.', ['watches'], 'Verbos terminados em -ch recebem -es: watches.']
  ]);

  B.tf('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Present Simple', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Na negativa com “she”, usamos “doesn’t” + verbo base: She doesn’t work.', true, 'Correto. Depois de doesn’t o verbo fica na forma base.']
  ]);

  B.rewrite('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Present Simple', area: 'sentence-building', skill: 'rewrite', difficulty: 1 }, [
    ['Reescreva na negativa: “She eats meat.”', ["She doesn't eat meat", 'She does not eat meat'], 'Com “she” usamos doesn’t + verbo base: She doesn’t eat meat.']
  ]);

  B.order('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Present Simple', area: 'sentence-building', skill: 'sentence-building', difficulty: 1 }, [
    ['Monte a frase: “Eles moram em São Paulo.”', 'They|live|in|São|Paulo', 'They live in São Paulo.']
  ]);

  B.translate('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Present Simple', area: 'translation', skill: 'translation', difficulty: 1 }, [
    ['Traduza: “Ela trabalha em um banco.”', ['She works in a bank', 'She works at a bank'], 'Terceira pessoa com -s: She works in a bank.']
  ]);

  B.order('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Advérbios de frequência', area: 'sentence-building', skill: 'sentence-building', difficulty: 1 }, [
    ['Monte a frase com o advérbio no lugar certo: “Eu sempre bebo água de manhã.”', 'I|always|drink|water|in|the|morning', 'O advérbio vem antes do verbo principal: I always drink water in the morning.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Advérbios de frequência', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Qual frase está correta?', ['She is never late.', 'She never is late.', 'She is late never.', 'Never she is late.'], 0, 'Com o verbo to be, o advérbio vem depois: She is never late.'],
    ['“Às vezes” em inglês é:', ['sometimes', 'always', 'never', 'often'], 0, 'Sometimes = às vezes.']
  ]);

  B.tf('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Advérbios de frequência', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['“Usually” significa “geralmente”.', true, 'Correto: usually = geralmente.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Rotina diária', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['I ___ at six o’clock every day.', ['wake up', 'go to bed', 'have lunch', 'come home'], 0, 'Acordar às seis: I wake up at six o’clock.'],
    ['Depois de acordar, tomamos café da manhã: we ___ breakfast.', ['have', 'make', 'do', 'take'], 0, 'A colocação é “have breakfast”.']
  ]);

  B.dialogue('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Rotina diária', area: 'everyday-english', skill: 'speaking', difficulty: 1 }, [
    ['— What time do you get up?\n— ___', ['At seven o’clock.', 'On Monday.', 'In the kitchen.', 'Because I like it.'], 0, 'A pergunta pede uma hora: At seven o’clock.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Rotina diária', area: 'listening', skill: 'listening', difficulty: 1 }, [
    ['Ouça e responda: o que a pessoa faz às sete e meia?', ['Toma café da manhã.', 'Vai para a cama.', 'Acorda.', 'Almoça.'], 0, 'O áudio diz: “I have breakfast at seven thirty.”', { audio: 'I have breakfast at seven thirty.', type: 'listen', hideTranscript: true }]
  ]);

  B.dictation('en', { level: 'A1', unitId: 'en-a1-u1', topic: 'Rotina diária', area: 'listening', difficulty: 1 }, [
    ['I go to work by bus every day.', 'Ditado: “I go to work by bus every day.”']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'Do, does e WH questions', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['___ she like coffee?', ['Does', 'Do', 'Is', 'Are'], 0, 'Com “she” usamos “Does”: Does she like coffee?'],
    ['Where ___ you live?', ['do', 'does', 'are', 'is'], 0, 'Com “you” usamos “do”: Where do you live?'],
    ['Qual pergunta está correta?', ['What does he do?', 'What does he does?', 'What do he do?', 'What he does?'], 0, 'Depois de “does” o verbo fica na base: What does he do?']
  ]);

  B.error('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'Do, does e WH questions', area: 'grammar', skill: 'error-identification', difficulty: 1 }, [
    ['Where|does|she|lives|with|her|family — qual trecho está errado?', 3, 'live', 'Depois de “does” o verbo fica na forma base: Where does she live…?']
  ]);

  B.fill('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'Do, does e WH questions', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Complete: ___ often do you exercise? (com que frequência)', ['How'], '“Com que frequência” = How often.']
  ]);

  B.dialogue('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'Do, does e WH questions', area: 'everyday-english', skill: 'speaking', difficulty: 1 }, [
    ['— Do you like coffee?\n— ___', ['Yes, I do.', 'Yes, I like.', 'Yes, I am.', 'Yes, she does.'], 0, 'Resposta curta com “do”: Yes, I do.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'There is/are e preposições de lugar', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['___ a park near my house.', ['There is', 'There are', 'It is', 'They are'], 0, 'Singular: There is a park.'],
    ['___ two banks on this street.', ['There are', 'There is', 'There has', 'It are'], 0, 'Plural: There are two banks.'],
    ['The cat is ___ the table. (embaixo)', ['under', 'on', 'next to', 'behind'], 0, 'Embaixo da mesa: under the table.']
  ]);

  B.fill('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'There is/are e preposições de lugar', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Complete: The pharmacy is ___ to the bakery. (ao lado)', ['next'], '“Ao lado de” é a expressão “next to”.']
  ]);

  B.match('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'There is/are e preposições de lugar', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Associe a preposição ao significado:', 'under=embaixo;behind=atrás;between=entre;near=perto', 'Under = embaixo; behind = atrás; between = entre; near = perto.']
  ]);

  B.tf('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'There is/are e preposições de lugar', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['A frase “There are a book on the desk” está correta.', false, 'Incorreto: “a book” é singular, então “There is a book on the desk”.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'Casa, cidade e compras', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['We buy food at the ___.', ['supermarket', 'bedroom', 'bathroom', 'library'], 0, 'Compramos comida no supermercado: supermarket.'],
    ['My mother cooks in the ___.', ['kitchen', 'living room', 'garage', 'street'], 0, 'Cozinha = kitchen.']
  ]);

  B.dialogue('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'Casa, cidade e compras', area: 'everyday-english', skill: 'speaking', difficulty: 1 }, [
    ['— How much is it?\n— ___', ['It is ten reais.', 'It is on the table.', 'Yes, it is.', 'I am at the supermarket.'], 0, 'A pergunta pede o preço: It is ten reais.']
  ]);

  B.match('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'Casa, cidade e compras', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['Associe os lugares da cidade:', 'pharmacy=farmácia;bakery=padaria;bank=banco;market=mercado', 'Pharmacy = farmácia; bakery = padaria; bank = banco; market = mercado.']
  ]);

  B.short('en', { level: 'A1', unitId: 'en-a1-u2', topic: 'Casa, cidade e compras', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['O que significa “kitchen”?', ['cozinha'], 'Kitchen = cozinha.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u3', topic: "Can e can't", area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['I ___ swim, but I can’t drive.', ['can', 'cans', 'to can', 'am'], 0, 'Can é igual para todas as pessoas: I can swim.'],
    ['Qual frase está correta?', ['She can’t drive a car.', 'She can’t to drive a car.', 'She cans drive a car.', 'She don’t can drive a car.'], 0, 'Depois de can/can’t usamos o verbo base, sem “to”.']
  ]);

  B.rewrite('en', { level: 'A1', unitId: 'en-a1-u3', topic: "Can e can't", area: 'sentence-building', skill: 'rewrite', difficulty: 1 }, [
    ['Reescreva na negativa: “He can swim.”', ["He can't swim", 'He cannot swim'], 'Negativa de can: can’t / cannot + verbo base.']
  ]);

  B.dialogue('en', { level: 'A1', unitId: 'en-a1-u3', topic: "Can e can't", area: 'everyday-english', skill: 'speaking', difficulty: 1 }, [
    ['— Can you help me with my homework?\n— ___', ['Sure, I can.', 'Yes, I do.', 'No, I am not.', 'Yes, you can.'], 0, 'Resposta curta com can: Sure, I can.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u3', topic: 'Have/has e possessivos', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['She ___ a new bike.', ['has', 'have', 'is', 'does'], 0, 'Com “she” usamos “has”: She has a new bike.'],
    ['This book is ___. (meu)', ['mine', 'my', 'me', 'I'], 0, 'Sozinho, sem substantivo depois: mine.']
  ]);

  B.error('en', { level: 'A1', unitId: 'en-a1-u3', topic: 'Have/has e possessivos', area: 'grammar', skill: 'error-identification', difficulty: 1 }, [
    ['My|brother|have|a|new|bicycle — qual trecho está errado?', 2, 'has', 'Com “my brother” (he) usamos “has”: My brother has a new bicycle.']
  ]);

  B.fill('en', { level: 'A1', unitId: 'en-a1-u3', topic: 'Have/has e possessivos', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Complete com o possessivo de “they”: Those are ___ books.', ['their'], 'Deles/delas = their.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u3', topic: 'Comida, transporte e clima', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['I go to school ___ bus.', ['by', 'on', 'in', 'with'], 0, 'Meio de transporte: by bus.'],
    ['“It is raining” significa:', ['Está chovendo.', 'Está nevando.', 'Está quente.', 'Está ventando.'], 0, 'Raining = chovendo.']
  ]);

  B.reading('en', { level: 'A1', unitId: 'en-a1-u3', topic: 'Comida, transporte e clima', area: 'reading', difficulty: 1 }, "Every morning, Lucas has breakfast at home. He eats bread and cheese and drinks coffee. He goes to school by bus. On Sundays, he stays at home and eats rice and beans with his family.", [
    ['What does Lucas eat for breakfast?', ['Bread and cheese', 'Rice and beans', 'Only fruit', 'Chicken and salad'], 0, 'O texto diz: “He eats bread and cheese and drinks coffee.”'],
    ['How does Lucas go to school?', ['By bus', 'By car', 'On foot', 'By bike'], 0, 'O texto diz: “He goes to school by bus.”']
  ]);

  B.write('en', { level: 'A1', unitId: 'en-a1-u3', topic: 'Comida, transporte e clima', area: 'writing', difficulty: 1 }, [
    ['Escreva 3–4 frases sobre o seu horário escolar: o que você come no café da manhã, como vai à escola ou ao trabalho e qual é o seu meio de transporte.', 'I have breakfast at seven. I eat bread and drink coffee. I go to school by bus. On rainy days, I go by car.', 'Gramática;Vocabulário;Organização;Adequação à proposta', 'Use Present Simple e vocabulário de comida e transporte.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Countable/uncountable, some e any', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['I need ___ water.', ['some', 'any', 'many', 'a'], 0, 'Afirmativa com incontável: some water.'],
    ['Do you have ___ books?', ['any', 'some', 'much', 'a'], 0, 'Pergunta: any books.'],
    ['How ___ money do you have?', ['much', 'many', 'some', 'any'], 0, '“Money” é incontável: how much.']
  ]);

  B.fill('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Countable/uncountable, some e any', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Complete: She has ___ friends in London. (muitos, contável)', ['many'], 'Contável plural: many friends.']
  ]);

  B.error('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Countable/uncountable, some e any', area: 'grammar', skill: 'error-identification', difficulty: 1 }, [
    ['I|don’t|have|some|money — qual trecho está errado?', 3, 'any', 'Em negativas usamos “any”: I don’t have any money.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Imperativos e preposições de tempo', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['___ the door, please.', ['Open', 'Opens', 'To open', 'Opening'], 0, 'Imperativo usa o verbo base: Open the door.'],
    ['We have class ___ Monday.', ['on', 'in', 'at', 'to'], 0, 'Dias da semana pedem “on”: on Monday.'],
    ['My birthday is ___ July.', ['in', 'on', 'at', 'by'], 0, 'Meses pedem “in”: in July.']
  ]);

  B.order('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Imperativos e preposições de tempo', area: 'sentence-building', skill: 'sentence-building', difficulty: 1 }, [
    ['Monte a instrução: “Não chegue atrasado.”', "Don't|be|late", 'Imperativo negativo: Don’t + verbo base: Don’t be late.']
  ]);

  B.fill('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Imperativos e preposições de tempo', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['Complete: I study ___ night. (à noite)', ['at'], 'A expressão é “at night”.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Escola e descrições pessoais', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['Math is my favorite ___.', ['subject', 'homework', 'classroom', 'library'], 0, 'Matéria/disciplina = subject.'],
    ['My classmates are very ___. They talk to everyone.', ['friendly', 'shy', 'tall', 'late'], 0, 'Simpáticos/amigáveis = friendly.']
  ]);

  B.short('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Escola e descrições pessoais', area: 'vocabulary', skill: 'vocabulary', difficulty: 1 }, [
    ['O que significa “homework”?', ['lição de casa', 'dever de casa', 'trabalho de casa'], 'Homework = lição de casa.']
  ]);

  B.speak('en', { level: 'A1', unitId: 'en-a1-u4', topic: 'Escola e descrições pessoais', area: 'speaking', difficulty: 1 }, [
    ['Descreva um amigo ou colega em três frases: aparência, personalidade e uma coisa que ele ou ela sabe fazer.', 'My friend Ana is tall and friendly. She is very funny. She can play the guitar.', 'Use “He/She is…” para características e “can” para habilidades.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Comparações básicas', area: 'grammar', skill: 'grammar', difficulty: 1 }, [
    ['João is ___ than Pedro.', ['taller', 'more tall', 'tallest', 'tall'], 0, 'Adjetivo curto: taller than.'],
    ['This book is ___ than that one.', ['more interesting', 'interestinger', 'most interesting', 'interesting'], 0, 'Adjetivo longo usa “more”: more interesting than.'],
    ['My room is as big ___ yours.', ['as', 'than', 'that', 'so'], 0, 'Igualdade: as big as.']
  ]);

  B.error('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Comparações básicas', area: 'grammar', skill: 'error-identification', difficulty: 1 }, [
    ['This|car|is|more|fast|than|mine — qual trecho está errado?', 4, 'faster', '“Fast” é curto: faster than.']
  ]);

  B.rewrite('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Comparações básicas', area: 'sentence-building', skill: 'rewrite', difficulty: 1 }, [
    ['Reescreva usando “better”: “English is more good than math.”', ['English is better than math'], '“Good” é irregular: better than.']
  ]);

  B.translate('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Comparações básicas', area: 'translation', skill: 'translation', difficulty: 1 }, [
    ['Traduza: “Ela é mais alta que o irmão.”', ['She is taller than her brother', "She's taller than her brother", 'She is taller than her brother.'], 'Comparativo: taller than. Use “her brother” para “o irmão dela”.']
  ]);

  B.reading('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Revisão A1', area: 'reading', difficulty: 1 }, "Marina is a student. She lives in Curitiba with her family. Every day she wakes up at six thirty and has breakfast with her mother. She goes to school by bus. She likes English and she can speak a little. On Saturdays, she studies with her friend Bia. They always drink coffee together.", [
    ['Where does Marina live?', ['In Curitiba', 'In São Paulo', 'In Rio', 'In London'], 0, 'O texto diz: “She lives in Curitiba with her family.”'],
    ['What does Marina do on Saturdays?', ['She studies with her friend Bia.', 'She goes to work.', 'She wakes up at six thirty.', 'She travels to Rio.'], 0, 'O texto diz: “On Saturdays, she studies with her friend Bia.”'],
    ['Which sentence is true about Marina?', ['She can speak a little English.', 'She never drinks coffee.', 'She goes to school by car.', 'She lives alone.'], 0, 'O texto diz: “She likes English and she can speak a little.”']
  ]);

  B.write('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Revisão A1', area: 'writing', difficulty: 1 }, [
    ['Escreva um parágrafo curto (4–5 frases) sobre a sua rotina: o que você faz de manhã, como vai à escola ou ao trabalho, o que gosta de estudar e o que faz no fim de semana.', 'Every day I wake up at six. I have breakfast and go to work by bus. I like English and I study at night. On Saturdays, I play football with my friends. I always go to bed at ten.', 'Gramática;Vocabulário;Organização;Coerência;Adequação à proposta', 'Use Present Simple, advérbios de frequência e vocabulário de rotina.']
  ]);

  B.speak('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Revisão A1', area: 'speaking', difficulty: 1 }, [
    ['Fale por 30 segundos sobre a sua rotina e compare dois dias da sua semana (por exemplo, segunda e sábado).', 'On weekdays I wake up at six and go to school by bus. On Saturdays I usually study in the morning, and in the afternoon I play football. Saturday is more relaxing than Monday.', 'Use o Present Simple, advérbios de frequência e comparações básicas.']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Revisão A1', area: 'pronunciation', skill: 'pronunciation', difficulty: 1 }, [
    ['Qual palavra tem o som de “th” sonoro, como em “this”?', ['mother', 'think', 'three', 'thanks'], 0, '“Mother” tem o “th” sonoro (/ð/); “think”, “three” e “thanks” têm o som surdo (/θ/).']
  ]);

  B.mcq('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Revisão A1', area: 'listening', skill: 'listening', difficulty: 1 }, [
    ['Ouça e responda: com que frequência a pessoa estuda inglês?', ['Todos os dias.', 'Às vezes.', 'Nunca.', 'Uma vez por mês.'], 0, 'O áudio diz: “I study English every day.”', { audio: 'I study English every day.', type: 'listen', hideTranscript: true }]
  ]);

  B.dictation('en', { level: 'A1', unitId: 'en-a1-u5', topic: 'Revisão A1', area: 'listening', difficulty: 1 }, [
    ['My sister always studies English with her friends.', 'Ditado: “My sister always studies English with her friends.”']
  ]);
})();
