/* AOBA — Mandarim HSK1 (HSK 2.0): pinyin, tons, traços, saudações, números, pronomes e perguntas. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  const T1 = 'Pinyin, iniciais, finais e tons';
  const T2 = 'Ordem dos traços e radicais básicos';
  const T3 = 'Cumprimentos e apresentações';
  const T4 = 'Números e tempo';
  const T5 = 'Pronomes e estrutura da frase';
  const T6 = 'Perguntas e partículas 吗/呢';

  /* ================= HSK1 · UNIDADE 1 ================= */

  A.lesson('zh', { level: 'HSK1', unitId: 'zh-hsk1-u1', topic: T1, area: 'pinyin-tones',
    objective: 'Reconhecer iniciais, finais e os quatro tons do pinyin, além do tom neutro.',
    explanation: 'O pinyin é o sistema oficial de transcrição fonética do mandarim. Uma sílaba tem inicial (consoante, opcional), final (vogal ou vogal + consoante) e tom. Existem quatro tons: 1º (mā, alto e plano), 2º (má, subindo), 3º (mǎ, desce e sobe), 4º (mà, cai) e o tom neutro (ma, curto e leve). As mesmas letras com tons diferentes mudam o significado: mā 妈 (mãe), má 麻 (cânhamo), mǎ 马 (cavalo), mà 骂 (xingar). Iniciais importantes: b, p, m, f, d, t, n, l, g, k, h, j, q, x, zh, ch, sh, r, z, c, s. Finais: a, o, e, i, u, ü, ai, ei, ao, ou, an, en, ang, eng, ong, ia, ie, etc. O “ü” é escrito “u” depois de j, q, x, y (ju, qu, xu, yu).',
    tip: 'O 3º tom isolado é longo e baixo; em sequência de dois 3º tons (nǐ hǎo), o primeiro vira 2º tom na fala natural. O tom neutro é breve e não tem marca.',
    examples: [['nǐ hǎo → ní hǎo (na fala natural)', 'olá (3º + 3º → 2º + 3º)'], ['qī, qí, qǐ, qì', 'os quatro tons aplicados à sílaba qi'], ['xièxie', 'obrigado (o segundo xiè é neutro na fala)']],
    vocab: [
      ['妈', 'mãe (mā, 1º tom)', '妈妈是老师。', { pinyin: 'mā', pos: 'n' }],
      ['麻', 'cânhamo; entorpecido (má, 2º tom)', '这个字是“麻”。', { pinyin: 'má', pos: 'adj' }],
      ['马', 'cavalo (mǎ, 3º tom)', '我有一匹马。', { pinyin: 'mǎ', pos: 'n' }],
      ['骂', 'xingar (mà, 4º tom)', '不要骂人。', { pinyin: 'mà', pos: 'v' }],
      ['吗', 'partícula de pergunta sim/não (ma, tom neutro)', '你是老师吗？', { pinyin: 'ma', pos: 'part' }],
      ['八', 'oito (bā, 1º tom)', '我有八本书。', { pinyin: 'bā', pos: 'num' }],
      ['拔', 'puxar; arrancar (bá, 2º tom)', '请把草拔出来。', { pinyin: 'bá', pos: 'v' }],
      ['把', 'pegada; classificador de objetos com cabo (bǎ, 3º tom)', '我买了一把伞。', { pinyin: 'bǎ', pos: 'n/class' }],
      ['爸', 'pai (bà, 4º tom)', '我爸爸是医生。', { pinyin: 'bà', pos: 'n' }],
      ['吧', 'partícula de sugestão ou pedido (ba, tom neutro)', '我们走吧！', { pinyin: 'ba', pos: 'part' }]
    ] });

  A.lesson('zh', { level: 'HSK1', unitId: 'zh-hsk1-u1', topic: T2, area: 'stroke-order',
    objective: 'Identificar radicais básicos e aplicar as regras de ordem dos traços.',
    explanation: 'Os caracteres chineses são formados por traços escritos em ordem fixa. Regras gerais: de cima para baixo; da esquerda para a direita; horizontais antes das verticais que as cruzam; diagonal esquerda antes de diagonal direita; fecha-se o quadro depois de escrever o conteúdo (de fora para dentro, depois fechamento); ponto por último quando fica embaixo ou à direita. Muitos caracteres têm um radical (部件) que indica o campo de sentido: 氵/水 (água), 火 (fogo), 木 (madeira), 口 (boca), 女 (mulher), 亻/人 (pessoa), 日 (sol/dia), 月 (lua/mês), 山 (montanha), 心 (coração). O radical ajuda tanto a lembrar o significado quanto a consultar dicionários.',
    tip: 'Conte os traços e diga a ordem em voz alta enquanto escreve: isso fixa o gesto motor e evita esquecer caracteres.',
    examples: [['人 → 2 traços: 丿, ㇏', 'pessoa'], ['十 → 2 traços: 一 (horizontal), 丨 (vertical)', 'dez'], ['妈 = 女 (mulher) + 马 (cavalo, componente fonético)', 'mãe']],
    vocab: [
      ['人', 'pessoa (rén)', '我是一个人。', { pinyin: 'rén', pos: 'n' }],
      ['大', 'grande (dà)', '这个房子很大。', { pinyin: 'dà', pos: 'adj' }],
      ['小', 'pequeno (xiǎo)', '我有一个小杯子。', { pinyin: 'xiǎo', pos: 'adj' }],
      ['口', 'boca; abertura (kǒu)', '请张开你的口。', { pinyin: 'kǒu', pos: 'n' }],
      ['日', 'sol; dia (rì)', '今天是生日。', { pinyin: 'rì', pos: 'n' }],
      ['月', 'lua; mês (yuè)', '这个月我很忙。', { pinyin: 'yuè', pos: 'n' }],
      ['山', 'montanha (shān)', '那座山很高。', { pinyin: 'shān', pos: 'n' }],
      ['水', 'água (shuǐ)', '请给我一杯水。', { pinyin: 'shuǐ', pos: 'n' }],
      ['火', 'fogo (huǒ)', '那里有火。', { pinyin: 'huǒ', pos: 'n' }],
      ['木', 'madeira (mù)', '这张桌子是木的。', { pinyin: 'mù', pos: 'n' }]
    ] });

  let m = A.meta('zh', 'HSK1', 'zh-hsk1-u1', T1, 'pinyin-tones');
  B.pinyinQ('zh', m, [
    ['Qual é o pinyin correto de 你好?', ['nǐ hǎo', 'nì hǎo', 'ní hǎo', 'nī hǎo'], 0, '你好 se escreve nǐ hǎo (3º tom + 3º tom).'],
    ['Como se escreve “obrigado(a)” em pinyin?', ['xièxie', 'xiěxie', 'xiēxie', 'xièxié'], 0, '谢谢 = xièxie; o segundo xiè costuma ser tom neutro.'],
    ['Qual é a inicial de “北京” (Běijīng)?', ['b', 'p', 'm', 'f'], 0, 'Běi começa com a inicial b.'],
    ['Qual é a final da sílaba “hǎo”?', ['ao', 'ou', 'an', 'en'], 0, 'hǎo = inicial h + final ao.'],
    ['Qual é o pinyin de “再见”?', ['zàijiàn', 'zàijian', 'zàijàn', 'zàijiǎn'], 0, '再见 = zàijiàn.'],
    ['Qual destas sílabas tem o som inicial parecido com “tch” em português?', ['qī', 'jī', 'xī', 'zhī'], 0, 'Em pinyin, q representa uma africada palatal parecida com “tch” (sem vibração).']
  ]);
  B.tone('zh', m, [
    ['Que tom tem a sílaba “mā” em 妈妈 (māma)?', ['1º tom (alto e plano)', '2º tom (subida)', '3º tom (desce e sobe)', '4º tom (descida)'], 0, 'O macron (ā) marca o 1º tom.'],
    ['O 3º tom do pinyin é marcado por:', ['um acento em forma de V (ǎ, ě, ǐ, ǒ, ǔ)', 'um traço plano (ā, ē, ī)', 'acento agudo (á, é, í)', 'acento grave (à, è, ì)'], 0, 'O caron (ˇ) indica o 3º tom.'],
    ['Em “你好” (nǐ hǎo), como o primeiro 好 costuma soar na fala natural?', ['como 2º tom, por sandhi de dois 3º tons', 'sempre como 4º tom', 'sempre em tom neutro', 'sempre como 1º tom'], 0, 'Dois 3º tons seguidos: o primeiro vira 2º tom (ní hǎo).'],
    ['Qual sílaba está em tom neutro?', ['ma (em 好吗)', 'mā', 'má', 'mà'], 0, 'O tom neutro não leva marca e é curto e leve.'],
    ['“mǎ” (马, cavalo) está em que tom?', ['3º tom', '1º tom', '2º tom', '4º tom'], 0, 'O caron em mǎ indica o 3º tom.']
  ]);
  B.mcq('zh', m, [
    ['Ouça e escolha o que você ouviu.', ['Olá', 'Obrigado', 'Tchau', 'Desculpe'], 0, 'O áudio diz 你好 (nǐ hǎo) = olá.', { audio: '你好', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e escolha o que você ouviu.', ['Obrigado', 'Olá', 'Até logo', 'Por favor'], 0, 'O áudio diz 谢谢 (xièxie) = obrigado(a).', { audio: '谢谢', type: 'listen', hideTranscript: true, skill: 'listening' }]
  ]);

  m = A.meta('zh', 'HSK1', 'zh-hsk1-u1', T2, 'stroke-order');
  B.character('zh', m, [
    ['Qual destes caracteres significa “pessoa”?', ['人', '大', '口', '日'], 0, '人 (rén) = pessoa.'],
    ['O que significa o caractere 水?', ['água', 'fogo', 'madeira', 'lua'], 0, '水 (shuǐ) = água.'],
    ['Qual caractere significa “fogo”?', ['火', '山', '水', '木'], 0, '火 (huǒ) = fogo.'],
    ['Qual caractere significa “montanha”?', ['山', '月', '日', '小'], 0, '山 (shān) = montanha.'],
    ['O caractere 月 representa:', ['a lua e o mês', 'o sol e o dia', 'a boca', 'a madeira'], 0, '月 (yuè) = lua/mês.']
  ]);
  B.radical('zh', m, [
    ['Qual é o radical de 妈 (mā, mãe)?', ['女 (mulher)', '马 (cavalo)', '口 (boca)', '木 (madeira)'], 0, '妈 = 女 (mulher) + 马 (componente fonético).'],
    ['Qual radical aparece em 河 (hé, rio)?', ['氵 (água)', '木 (madeira)', '火 (fogo)', '口 (boca)'], 0, '河 tem o radical de água 氵.'],
    ['Em 休 (xiū, descansar), o componente 亻 indica:', ['uma pessoa', 'uma árvore', 'uma casa', 'um animal'], 0, '亻 é a forma à esquerda do radical 人 (pessoa); 木 é árvore.'],
    ['Qual é o radical de 明 (míng, claro/brilhante)?', ['日 (sol)', '月 (lua)', '口 (boca)', '心 (coração)'], 0, '明 = 日 (sol) + 月 (lua); o radical é 日.'],
    ['O radical 口 está relacionado principalmente a:', ['boca, fala e ações da boca', 'água e rios', 'madeira e árvores', 'fogo e calor'], 0, '口 = boca; aparece em caracteres ligados a comer, falar, respirar.']
  ]);
  B.stroke('zh', m, [
    ['Quantos traços tem o caractere 人 (rén)?', ['2', '1', '3', '4'], 0, '人 tem 2 traços: 丿 e ㇏.'],
    ['Qual é a ordem correta dos traços de 十 (shí, dez)?', ['horizontal, depois vertical', 'vertical, depois horizontal', 'duas diagonais', 'dois horizontais'], 0, 'Primeiro o horizontal 一, depois o vertical 丨.'],
    ['A regra geral da escrita chinesa manda começar os traços:', ['de cima para baixo e da esquerda para a direita', 'de baixo para cima e da direita para a esquerda', 'sempre pelo lado direito', 'sempre por dentro antes de fora'], 0, 'Ordem básica: cima → baixo, esquerda → direita.'],
    ['Ao escrever um caractere com moldura fechada (como 口), a ordem é:', ['esquerda, superior-direita, conteúdo, fechamento inferior', 'conteúdo, depois a moldura', 'fechamento inferior, depois o resto', 'sempre só duas linhas'], 0, 'Escreve-se a moldura parcial, o conteúdo e fecha-se embaixo.'],
    ['Em 小 (xiǎo, pequeno), o traço central vertical é escrito:', ['primeiro, antes dos pontos laterais', 'por último', 'ao mesmo tempo que o ponto direito', 'depois do ponto esquerdo apenas'], 0, 'Em 小, escreve-se primeiro o 亅 central, depois os dois pontos.']
  ]);
  B.fill('zh', m, [['Complete: O radical 口 significa ___.', ['boca'], '口 (kǒu) = boca.']]);

  A.lesson('zh', { level: 'HSK1', unitId: 'zh-hsk1-u2', topic: T3, area: 'speaking',
    objective: 'Cumprimentar, apresentar-se, pedir desculpas e usar formas básicas de cortesia.',
    explanation: 'Cumprimentos: 你好 (nǐ hǎo, olá), 您好 (nín hǎo, olá formal), 早上好 (zǎoshang hǎo, bom dia), 晚上好 (wǎnshang hǎo, boa noite ao chegar), 晚安 (wǎn’ān, boa noite ao dormir). Apresentação: 我叫… (wǒ jiào…, eu me chamo…), 你叫什么名字？ (nǐ jiào shénme míngzi?, qual é o seu nome?), 我姓… (wǒ xìng…, meu sobrenome é…), 我是… (wǒ shì…, eu sou…). Cortesia: 谢谢 (obrigado), 不客气 (de nada), 对不起 (desculpe), 没关系 (não faz mal), 请问 (por favor/com licença, para perguntar). Para se despedir: 再见 (zàijiàn). Em mandarim não há conjugação por pessoa: 叫 serve para eu, você, ele etc.',
    tip: '“您” (nín) é o “você” respeitoso. “问” em 请问 significa perguntar; use 请问 antes de uma pergunta para soar cortês.',
    examples: [['你好！我叫安娜。你叫什么名字？', 'Olá! Eu me chamo Anna. Qual é o seu nome?'], ['— 对不起！ — 没关系。', '— Desculpe! — Não faz mal.'], ['很高兴认识你！', 'Muito prazer em conhecer você!']],
    vocab: [
      ['老师', 'professor(a)', '王老师，你好！', { pinyin: 'lǎoshī', pos: 'n' }],
      ['学生', 'estudante; aluno(a)', '我是一名学生。', { pinyin: 'xuésheng', pos: 'n' }],
      ['先生', 'senhor; marido', '李先生是我的老师。', { pinyin: 'xiānsheng', pos: 'n' }],
      ['小姐', 'senhorita; moça (tratamento)', '小姐，请问您贵姓？', { pinyin: 'xiǎojiě', pos: 'n' }],
      ['名字', 'nome (nome de pessoa)', '你叫什么名字？', { pinyin: 'míngzi', pos: 'n' }],
      ['叫', 'chamar-se; chamar', '我叫李明。', { pinyin: 'jiào', pos: 'v' }],
      ['姓', 'ter sobrenome; sobrenome', '我姓王。', { pinyin: 'xìng', pos: 'v/n' }],
      ['认识', 'conhecer; reconhecer', '很高兴认识你！', { pinyin: 'rènshi', pos: 'v' }],
      ['高兴', 'contente; feliz', '今天我很高兴。', { pinyin: 'gāoxìng', pos: 'adj' }],
      ['对不起', 'desculpe; perdoe-me', '对不起，我迟到了。', { pinyin: 'duìbuqǐ', pos: 'expr' }],
      ['没关系', 'não faz mal; tudo bem', '没关系，别担心。', { pinyin: 'méi guānxi', pos: 'expr' }],
      ['请问', 'por favor; com licença (antes de perguntar)', '请问，您贵姓？', { pinyin: 'qǐngwèn', pos: 'expr' }]
    ] });

  m = A.meta('zh', 'HSK1', 'zh-hsk1-u2', T3, 'speaking', { skill: 'speaking' });
  B.dialogue('zh', m, [
    ['— 你好！你叫什么名字？\n— ___', ['我叫李明。', '我很好，谢谢。', '他叫李明。', '你是老师吗？'], 0, 'A pergunta pede o nome; a resposta natural é 我叫… (eu me chamo…).'],
    ['— 很高兴认识你！\n— ___', ['我也很高兴认识你！', '我是老师。', '你叫什么名字？', '我不认识他。'], 0, 'Resposta simétrica: 我也很高兴认识你 (também fico feliz em conhecer você).'],
    ['— 对不起，我来晚了。\n— ___', ['没关系。', '不客气。', '再见。', '我叫王。'], 0, 'Para responder a um pedido de desculpas: 没关系 (não faz mal).'],
    ['— 谢谢你的帮助！\n— ___', ['不客气！', '对不起。', '请问。', '没关系吗？'], 0, 'Resposta a “obrigado”: 不客气 (de nada).']
  ]);
  B.mcq('zh', m, [
    ['“我叫安娜” significa:', ['Meu nome é Anna.', 'Eu chamo Anna para vir.', 'Anna é minha aluna.', 'Meu sobrenome é Anna.'], 0, '我叫 + nome = eu me chamo…'],
    ['Para dizer “sou estudante” sem especificar gênero, diz-se:', ['我是学生。', '我是老师。', '我不是学生。', '学生是我吗？'], 0, '我是学生 = eu sou estudante; não há marca de gênero em 学生.'],
    ['O que significa 请问 no início de uma pergunta?', ['Por favor / com licença (fórmula de cortesia ao perguntar)', 'Obrigado', 'Desculpe, foi um erro', 'Até logo'], 0, '请问 é usado para abrir uma pergunta educadamente.']
  ]);
  B.fill('zh', m, [
    ['Complete: 王老师 ___ 我的老师。 (é)', ['是'], '是 (shì) = ser; a frase é 王老师是我的老师。'],
    ['Complete com o pinyin de “desculpe”: ___ ，我迟到了。', ['duìbuqǐ', 'duibuqi'], '对不起 (duìbuqǐ) = desculpe.']
  ]);
  B.order('zh', m, [['Monte a frase: “Eu me chamo Wang Ming.”', '我|叫|王明', '我叫王明。']]);
  B.tf('zh', m, [
    ['“早上好” é uma saudação usada pela manhã.', true, '早上好 (zǎoshang hǎo) = bom dia.'],
    ['“再见” é usado para agradecer.', false, '再见 (zàijiàn) = até logo; para agradecer usa-se 谢谢.']
  ]);
  B.pinyinQ('zh', m, [['Qual é o pinyin de “老师”?', ['lǎoshī', 'lǎoshí', 'láoshī', 'lǎoshǐ'], 0, '老师 = lǎoshī (3º + 1º tom).']]);
  B.mcq('zh', m, [
    ['Ouça e escolha a tradução mais adequada.', ['Muito prazer em conhecer você.', 'Até amanhã.', 'Obrigado pela ajuda.', 'Qual é o seu nome?'], 0, 'O áudio diz 很高兴认识你 (hěn gāoxìng rènshi nǐ).', { audio: '很高兴认识你', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e escolha o que a pessoa falou.', ['Desculpe.', 'De nada.', 'Bom dia.', 'Tchau.'], 0, 'O áudio diz 对不起 (duìbuqǐ) = desculpe.', { audio: '对不起', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e responda: o que a pessoa quer saber?', ['O sobrenome da outra pessoa.', 'A idade da outra pessoa.', 'Onde a outra pessoa mora.', 'A profissão da outra pessoa.'], 0, 'O áudio diz 您贵姓？ (nín guìxìng?) = qual é o seu sobrenome (formal)?', { audio: '您贵姓？', type: 'listen', hideTranscript: true, skill: 'listening' }]
  ]);

  /* ================= HSK1 · UNIDADE 2 (continuação) ================= */

  A.lesson('zh', { level: 'HSK1', unitId: 'zh-hsk1-u2', topic: T4, area: 'vocabulary',
    objective: 'Contar de 1 a 10, perguntar as horas e falar de hoje, amanhã e agora.',
    explanation: 'Números de 1 a 10: 一 yī (1), 二 èr (2), 三 sān (3), 四 sì (4), 五 wǔ (5), 六 liù (6), 七 qī (7), 八 bā (8), 九 jiǔ (9), 十 shí (10). Formação: 11 = 十一 (shíyī), 12 = 十二 (shí’èr), 20 = 二十 (èrshí), 21 = 二十一 (èrshíyī), 100 = 一百 (yìbǎi). Horas: 点 (diǎn) = hora/em ponto; 半 (bàn) = metade/meia; 分 (fēn) = minuto. “Que horas são?” = 现在几点？ (xiànzài jǐ diǎn?). Resposta: 现在三点 (agora são 3 horas). Tempo: 今天 (jīntiān, hoje), 明天 (míngtiān, amanhã), 昨天 (zuótiān, ontem), 现在 (xiànzài, agora). Dias da semana: 星期一 (segunda-feira) … 星期六 (sábado), 星期日/星期天 (domingo).',
    tip: 'Diferente do português, “duas horas” é 两点 (liǎng diǎn), não 二点: usa-se 两 (liǎng) antes de classificadores e em horas (duas horas).',
    examples: [['现在几点？ — 现在八点半。', 'Que horas são? — Agora são oito e meia.'], ['今天星期几？ — 今天星期四。', 'Que dia da semana é hoje? — Hoje é quinta-feira.'], ['明天见！', 'Até amanhã!']],
    vocab: [
      ['一', 'um (número 1; yī)', '我有一本书。', { pinyin: 'yī', pos: 'num' }],
      ['二', 'dois (número 2; èr)', '我家有两个人。', { pinyin: 'èr', pos: 'num' }],
      ['三', 'três (número 3; sān)', '现在三点。', { pinyin: 'sān', pos: 'num' }],
      ['四', 'quatro (número 4; sì)', '今天星期四。', { pinyin: 'sì', pos: 'num' }],
      ['五', 'cinco (número 5; wǔ)', '我五点下班。', { pinyin: 'wǔ', pos: 'num' }],
      ['六', 'seis (número 6; liù)', '星期六我们去公园。', { pinyin: 'liù', pos: 'num' }],
      ['今天', 'hoje', '今天我很忙。', { pinyin: 'jīntiān', pos: 'n' }],
      ['明天', 'amanhã', '明天见！', { pinyin: 'míngtiān', pos: 'n' }],
      ['现在', 'agora', '现在是十点。', { pinyin: 'xiànzài', pos: 'n' }],
      ['点', 'hora (em ponto); ponto', '现在几点？', { pinyin: 'diǎn', pos: 'm/n' }]
    ] });

  m = A.meta('zh', 'HSK1', 'zh-hsk1-u2', T4, 'vocabulary', { skill: 'vocabulary' });
  B.mcq('zh', m, [
    ['“现在几点？” pergunta:', ['Que horas são agora?', 'Quantos anos você tem?', 'Onde você está agora?', 'Quanto custa isto?'], 0, '现在几点？ = que horas são agora?'],
    ['Como se diz “duas horas” em mandarim?', ['现在两点。', '现在二点。', '现在二时。', '现在两点钟吗？'], 0, 'Antes de 点 usa-se 两 (liǎng) para “duas horas”: 两点.'],
    ['O número 十五 (shíwǔ) corresponde a:', ['15', '50', '5', '25'], 0, '十 (10) + 五 (5) = 15.'],
    ['“今天星期几？” pergunta sobre:', ['o dia da semana de hoje', 'a hora de hoje', 'o mês atual', 'o tempo/clima de hoje'], 0, '星期几 = que dia da semana.'],
    ['Qual é o número 21?', ['二十一', '十二', '一十二', '二一'], 0, 'Vinte e um = 二十一 (èrshíyī).']
  ]);
  B.fill('zh', m, [
    ['Complete: 今天 ___ 星期一。 (é)', ['是'], 'Hoje é segunda-feira: 今天是星期一。'],
    ['Escreva em pinyin o número 十 (dez):', ['shí'], '十 = shí (2º tom).'],
    ['Complete com “meia” (hora): 现在三点___。', ['半'], '半 (bàn) = metade/meia: 三点半 = 3h30.']
  ]);
  B.order('zh', m, [['Monte a frase: “Hoje é sexta-feira.”', '今天|是|星期五', '今天是星期五。']]);
  B.pinyinQ('zh', m, [
    ['Qual é o pinyin de “今天”?', ['jīntiān', 'jīntián', 'jíntiān', 'jìntiān'], 0, '今天 = jīntiān.'],
    ['Qual é o pinyin de “点”?', ['diǎn', 'dián', 'diàn', 'diān'], 0, '点 = diǎn (3º tom).']
  ]);
  B.tone('zh', m, [['Que tom tem “五” (wǔ, cinco)?', ['3º tom', '1º tom', '2º tom', '4º tom'], 0, 'wǔ tem caron = 3º tom.']]);
  B.short('zh', m, [['Como se escreve “120” em caracteres chineses?', ['一百二十', '一百二'], '一百二十 (yìbǎi èrshí) = 120.']]);
  B.dialogue('zh', m, [['— 今天星期几？\n— ___', ['今天星期三。', '今天三点。', '明天星期三。', '今天很好。'], 0, 'A pergunta é sobre o dia da semana: 今天星期三 = hoje é quarta-feira.']]);
  B.mcq('zh', m, [
    ['Ouça e responda: em que momento é o encontro?', ['Amanhã', 'Hoje', 'Ontem', 'Agora'], 0, 'O áudio diz 明天见 (míngtiān jiàn) = até amanhã.', { audio: '明天见', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e responda: que horas são?', ['Oito e meia.', 'Três horas.', 'Oito horas.', 'Meia-noite.'], 0, 'O áudio diz 现在八点半 = agora são oito e meia.', { audio: '现在八点半。', type: 'listen', hideTranscript: true, skill: 'listening' }]
  ]);

  /* ================= HSK1 · UNIDADE 3 ================= */

  A.lesson('zh', { level: 'HSK1', unitId: 'zh-hsk1-u3', topic: T5, area: 'grammar',
    objective: 'Usar pronomes pessoais, demonstrativos e a partícula 的 na estrutura básica sujeito-verbo-objeto.',
    explanation: 'Pronomes pessoais: 我 (wǒ, eu), 你 (nǐ, você), 他 (tā, ele), 她 (tā, ela), 它 (tā, isso/coisa), 我们 (wǒmen, nós), 你们 (nǐmen, vocês), 他们 (tāmen, eles). O plural se forma com 们 (men). Demonstrativos: 这 (zhè, este/isto), 那 (nà, aquele/isso); com classificador: 这个 (zhège), 那个 (nàge). A partícula 的 (de) liga possuidor e possuído: 我的书 (meu livro), 王老师的学生 (o aluno do professor Wang). Estrutura básica da frase: sujeito + verbo + objeto (SVO), com o verbo 是 (shì, ser) ligando dois substantivos: 我是学生 (eu sou estudante). Não há artigo definido nem indefinido; o contexto e os classificadores indicam número e definição.',
    tip: 'Em mandarim, 是 não é usado com adjetivos predicativos: “eu estou bem” é 我很好, não 我是很好. Use 很 (hěn) entre sujeito e adjetivo.',
    examples: [['我是学生，她是老师。', 'Eu sou estudante; ela é professora.'], ['这是我的书，那是他的书。', 'Este é o meu livro; aquele é o livro dele.'], ['我们是朋友。', 'Nós somos amigos.']],
    vocab: [
      ['我', 'eu; me', '我是学生。', { pinyin: 'wǒ', pos: 'pron' }],
      ['你', 'você; te', '你好吗？', { pinyin: 'nǐ', pos: 'pron' }],
      ['他', 'ele', '他是我的朋友。', { pinyin: 'tā', pos: 'pron' }],
      ['她', 'ela', '她是我的老师。', { pinyin: 'tā', pos: 'pron' }],
      ['我们', 'nós', '我们是学生。', { pinyin: 'wǒmen', pos: 'pron' }],
      ['你们', 'vocês', '你们是老师吗？', { pinyin: 'nǐmen', pos: 'pron' }],
      ['他们', 'eles', '他们是中国人。', { pinyin: 'tāmen', pos: 'pron' }],
      ['这', 'este; isto', '这是我的杯子。', { pinyin: 'zhè', pos: 'pron' }],
      ['那', 'aquele; aquilo', '那是他的书。', { pinyin: 'nà', pos: 'pron' }],
      ['的', 'partícula possessiva (de); liga possuidor e possuído', '这是我的书。', { pinyin: 'de', pos: 'part' }]
    ] });

  m = A.meta('zh', 'HSK1', 'zh-hsk1-u3', T5, 'grammar', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['Qual é a ordem básica da frase em mandarim?', ['sujeito + verbo + objeto', 'verbo + sujeito + objeto', 'objeto + verbo + sujeito sempre', 'artigo + sujeito + verbo'], 0, 'A ordem padrão é SVO: 我 是 学生 (eu sou estudante).'],
    ['“她是老师” significa:', ['Ela é professora.', 'Ele é professor.', 'Ela tem uma professora.', 'A professora dela.'], 0, '她 = ela; 是 = é; 老师 = professora.'],
    ['Na expressão 我的书 (wǒ de shū), a partícula 的 indica:', ['posse: “meu livro”', 'passado', 'interrogação', 'plural'], 0, '的 liga possuidor e possuído.'],
    ['Qual é o plural de 我 (eu)?', ['我们', '你们', '他们', '我的'], 0, '们 (men) forma o plural: 我们 (nós).'],
    ['Qual é a tradução de 那是他的杯子?', ['Aquele é o copo dele.', 'Este é o meu copo.', 'Ela tem um copo.', 'O copo está ali?'], 0, '那 = aquele; 是 = é; 他的 = dele; 杯子 = copo.']
  ]);
  B.fill('zh', m, [
    ['Complete: 这 ___ 我的书。 (é)', ['是'], '“Este é o meu livro”: 这是我的书。'],
    ['Complete com a partícula possessiva: 我___朋友是老师。', ['的'], '我的朋友 = meu amigo.']
  ]);
  B.order('zh', m, [['Monte: “Nós somos estudantes.”', '我们|是|学生', '我们是学生。'], ['Monte: “Esta é a minha professora.”', '这|是|我的|老师', '这是我的老师。']]);
  B.translate('zh', m, [['Traduza para o mandarim: “Ele é meu amigo.”', ['他是我的朋友', '他是我的朋友。', '他是我朋友'], '他 (ele) + 是 (é) + 我的 (meu) + 朋友 (amigo).']]);
  B.rewrite('zh', m, [['Transforme em pergunta sim/não: 你是学生。', ['你是学生吗？', '你是学生吗'], 'Acrescente 吗 no final: 你是学生吗？']]);
  B.tf('zh', m, [['Os pronomes chineses não mudam de forma conforme a função (sujeito ou objeto).', true, '我 pode significar “eu” ou “me/mim” conforme a posição na frase.']]);
  B.pinyinQ('zh', m, [['Qual é o pinyin de “我们”?', ['wǒmen', 'wǒmén', 'wōmen', 'wǒmèn'], 0, '我们 = wǒmen (o 们 é tom neutro).']]);
  B.character('zh', m, [['Qual caractere é o pronome “ela”?', ['她', '他', '它', '你'], 0, '她 (tā) = ela; 他 = ele.']]);
  B.mcq('zh', m, [
    ['Ouça e responda: de quem a pessoa está falando?', ['Da sua professora.', 'Do seu professor.', 'Da sua irmã.', 'Da sua amiga.'], 0, 'O áudio diz 她是我的老师 = ela é a minha professora.', { audio: '她是我的老师', type: 'listen', hideTranscript: true, skill: 'listening' }]
  ]);

  A.lesson('zh', { level: 'HSK1', unitId: 'zh-hsk1-u3', topic: T6, area: 'particles',
    objective: 'Fazer perguntas sim/não com 吗, perguntas de eco com 呢 e perguntas com palavras interrogativas.',
    explanation: 'Pergunta sim/não: acrescenta-se 吗 (ma) no final da afirmação, sem inversão: 你是老师吗？ (Você é professor?). Resposta curta: 是 (sim, para 是) ou 不是 (não); com verbos gerais, repete-se o verbo: 你去吗？ — 去 / 不去. Pergunta de eco com 呢 (ne): “E você?” = 你呢？; “E amanhã?” = 明天呢？. Palavras interrogativas ocupam o lugar da resposta, sem inversão e sem 吗: 谁 (shéi, quem), 什么 (shénme, o que), 哪儿/哪里 (nǎr/nǎli, onde), 怎么 (zěnme, como), 为什么 (wèishénme, por que), 多少 (duōshao, quanto), 几 (jǐ, quantos), 哪 (nǎ, qual). Ex.: 你叫什么名字？ (Qual é o seu nome?), 你去哪儿？ (Aonde você vai?).',
    tip: 'Não use 吗 junto com palavra interrogativa: “你是谁吗？” está errado. Escolha 吗 ou a palavra interrogativa.',
    examples: [['你是学生吗？ — 是，我是学生。', 'Você é estudante? — Sim, sou estudante.'], ['我很好。你呢？', 'Estou bem. E você?'], ['你去哪儿？ — 我去学校。', 'Aonde você vai? — Vou à escola.']],
    vocab: [
      ['呢', 'partícula de pergunta de eco (“e…?”)', '我很好。你呢？', { pinyin: 'ne', pos: 'part' }],
      ['谁', 'quem', '他是谁？', { pinyin: 'shéi', pos: 'pron' }],
      ['哪儿', 'onde; aonde', '你去哪儿？', { pinyin: 'nǎr', pos: 'pron' }],
      ['哪里', 'onde (variante de 哪儿)', '你在哪里？', { pinyin: 'nǎli', pos: 'pron' }],
      ['怎么', 'como', '这个字怎么写？', { pinyin: 'zěnme', pos: 'adv' }],
      ['为什么', 'por que', '你为什么学中文？', { pinyin: 'wèishénme', pos: 'adv' }],
      ['多少', 'quanto; quantos', '这个多少钱？', { pinyin: 'duōshao', pos: 'pron' }],
      ['什么', 'o que; qual', '你叫什么名字？', { pinyin: 'shénme', pos: 'pron' }],
      ['哪', 'qual', '你是哪国人？', { pinyin: 'nǎ', pos: 'pron' }],
      ['怎么样', 'como está; que tal', '你今天怎么样？', { pinyin: 'zěnmeyàng', pos: 'pron' }]
    ] });

  m = A.meta('zh', 'HSK1', 'zh-hsk1-u3', T6, 'particles', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['Para transformar 你是学生 em pergunta sim/não, acrescenta-se:', ['吗 no final', '呢 no início', '的 no final', '了 no meio'], 0, 'Pergunta sim/não: 你是学生吗？'],
    ['“他是谁？” significa:', ['Quem é ele?', 'Onde está ele?', 'Como está ele?', 'Ele vai?'], 0, '谁 = quem.'],
    ['Em perguntas com palavra interrogativa (como 你叫什么名字？), a palavra interrogativa:', ['fica no lugar da informação pedida, sem inversão obrigatória', 'vai sempre para o início da frase', 'exige 吗 no final', 'exige 呢 no início'], 0, 'O mandarim não faz inversão: a palavra interrogativa ocupa o lugar da resposta.'],
    ['“你去哪儿？” significa:', ['Aonde você vai?', 'Você vai?', 'Quando você vai?', 'Quem vai?'], 0, '哪儿 = onde; 去 = ir.'],
    ['Qual pergunta está correta em mandarim?', ['你叫什么名字？', '你叫什么名字吗？', '吗你叫什么名字？', '你吗叫名字什么？'], 0, 'Com palavra interrogativa, não se usa 吗: 你叫什么名字？'],
    ['“我很好。你呢？” significa:', ['Estou bem. E você?', 'Estou bem. O que você é?', 'Estou bem. Onde você está?', 'Estou bem. Quem é você?'], 0, '呢 pede a mesma informação sobre outra pessoa: “e você?”.']
  ]);
  B.fill('zh', m, [
    ['Complete com a partícula de pergunta sim/não: 你是老师___？', ['吗'], 'Pergunta sim/não: 你是老师吗？'],
    ['Complete com “onde”: 你去___？ (use 哪儿)', ['哪儿'], '你去哪儿？ = Aonde você vai?']
  ]);
  B.order('zh', m, [['Monte: “Qual é o seu nome?”', '你|叫|什么|名字', '你叫什么名字？']]);
  B.dialogue('zh', m, [['— 你是学生吗？\n— ___', ['是，我是学生。', '我是学生吗？', '你是学生。', '是的，不是。'], 0, 'Resposta curta: 是，我是学生。']]);
  B.pinyinQ('zh', m, [['Em 好吗 (hǎo ma), a partícula 吗 é pronunciada em que tom?', ['tom neutro (ma)', '1º tom (mā)', '2º tom (má)', '4º tom (mà)'], 0, 'Como partícula, 吗 é átona: ma.']]);
  B.tf('zh', m, [['Perguntas com 谁, 什么 e 哪儿 não precisam de 吗 nem de inversão da ordem.', true, 'A palavra interrogativa ocupa o lugar da resposta.']]);
  B.error('zh', m, [['你|是|老师|吗|? — a frase quer dizer apenas “Você é professor” (afirmação). Qual segmento está sobrando?', 3, 'remover 吗', 'Sem 吗, a frase é uma afirmação; com 吗, pergunta. Para afirmar, retire 吗.'], ['她|是|谁|吗|? — qual segmento está inadequado?', 3, 'remover 吗', 'Com 谁 não se usa 吗: 她是谁？']]);
  B.mcq('zh', m, [
    ['Ouça e responda: o que a pessoa está perguntando?', ['Qual é o seu nome?', 'Onde você mora?', 'Quantos anos você tem?', 'Você é professor?'], 0, 'O áudio diz 你叫什么名字？ = qual é o seu nome?', { audio: '你叫什么名字？', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e responda: onde a pessoa vai?', ['Para casa.', 'Para a escola.', 'Para a China.', 'Para o trabalho.'], 0, 'O áudio diz 我回家 = eu vou para casa.', { audio: '我回家。', type: 'listen', hideTranscript: true, skill: 'listening' }]
  ]);
  B.write('zh', m, [[' escreva um pequeno diálogo em caracteres chineses (4 a 6 falas) em que duas pessoas se cumprimentam, perguntam o nome e a profissão uma da outra. Use 吗, uma palavra interrogativa e uma resposta curta.', 'A：你好！我叫安娜。你叫什么名字？\nB：你好，安娜！我叫王明。\nA：你是学生吗？\nB：是，我是学生。你是老师吗？\nA：不是，我也是学生。', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Verifique o uso de 吗, de palavra interrogativa e de respostas curtas.']]);

  window.AOBA_ZH_HSK1_TOPICS = { T1: T1, T2: T2, T3: T3, T4: T4, T5: T5, T6: T6 };
})();
