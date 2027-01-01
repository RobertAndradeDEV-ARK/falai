/* AOBA — Mandarim HSK3 (HSK 2.0): complemento de grau, comparações, viagens, leitura de avisos, conectores e escrita. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  const T1 = 'Complemento de grau e 得';
  const T2 = 'Comparações com 比';
  const T3 = 'Viagens e transporte';
  const T4 = 'Leitura de diálogos e avisos';
  const T5 = 'Conectores básicos';
  const T6 = 'Escrita de frases e caracteres';

  /* ================= HSK3 · UNIDADE 1 ================= */

  A.lesson('zh', { level: 'HSK3', unitId: 'zh-hsk3-u1', topic: T1, area: 'grammar',
    objective: 'Descrever como uma ação é realizada usando o complemento de grau/modo com 得.',
    explanation: 'A estrutura “verbo + 得 (de) + complemento” indica o grau ou o modo como a ação acontece: 她说得很好 (ela fala muito bem), 你走得快吗？ (você anda rápido?), 他跑得很慢 (ele corre devagar). Com objeto, há duas possibilidades: repetir o verbo (她说汉语说得很好) ou colocar o objeto antes do verbo (她汉语说得很好). O complemento pode ser um adjetivo/advérbio (好, 快, 慢, 清楚, 认真) ou uma expressão (非常好, 不太好). Pergunta: 你写得怎么样？ (como você escreve / como ficou o que você escreveu?). Negativa: 得 + 不 + complemento (说得很清楚 → 说得不清楚). Nunca use 的 no lugar de 得 nessa estrutura.',
    tip: 'Não confunda 的 (posse/atribuição), 得 (complemento depois do verbo) e 地 (modo antes do verbo: 认真地写).',
    examples: [['她说得很清楚。', 'Ela fala muito claramente.'], ['他写汉字写得很认真。', 'Ele escreve caracteres chineses com muita dedicação.'], ['你跑得快吗？ — 我跑得不快。', 'Você corre rápido? — Eu não corro rápido.']],
    vocab: [
      ['得', 'partícula do complemento de grau/modo depois do verbo (de)', '她说得很快。', { pinyin: 'de', pos: 'part' }],
      ['好', 'bom; bem (como complemento)', '他唱得很好。', { pinyin: 'hǎo', pos: 'adj' }],
      ['快', 'rápido; depressa', '你走得很快。', { pinyin: 'kuài', pos: 'adj/adv' }],
      ['慢', 'lento; devagar', '请说慢一点。', { pinyin: 'màn', pos: 'adj' }],
      ['清楚', 'claro; com clareza', '请写清楚你的名字。', { pinyin: 'qīngchu', pos: 'adj' }],
      ['认真', 'sério; aplicado; com dedicação', '他学习很认真。', { pinyin: 'rènzhēn', pos: 'adj' }],
      ['写', 'escrever', '我写汉字写得很慢。', { pinyin: 'xiě', pos: 'v' }],
      ['跑', 'correr', '他跑得很快。', { pinyin: 'pǎo', pos: 'v' }],
      ['唱', 'cantar', '她唱得很好听。', { pinyin: 'chàng', pos: 'v' }],
      ['跳', 'pular; dançar', '她跳舞跳得很好。', { pinyin: 'tiào', pos: 'v' }]
    ] });

  A.lesson('zh', { level: 'HSK3', unitId: 'zh-hsk3-u1', topic: T2, area: 'grammar',
    objective: 'Comparar pessoas e coisas com 比, 更, 最 e 跟…一样.',
    explanation: 'Comparação com 比 (bǐ): “A + 比 + B + adjetivo”: 我比他高 (sou mais alto que ele); 今天比昨天冷 (hoje está mais frio que ontem). O adjetivo não leva 很 nem 更 depois de 比: “我比他很高” está errado. Para “ainda mais”, use 更 (gèng) antes do adjetivo: 这个苹果更大 (esta maçã é maior). Superlativo: 最 (zuì) + adjetivo: 他是我们班最高的 (ele é o mais alto da nossa turma). Igualdade: “A + 跟/和 + B + 一样 + adjetivo”: 我跟他一样高 (tenho a mesma altura que ele). Negativa: 不 + 比 (我不比他高) ou 没有…那么 (我没有他那么高). Perguntas: 你比谁高？ (quem é mais alto que você? / você é mais alto que quem?), 哪个更好？ (qual é melhor?).',
    tip: 'Com 比, o adjetivo fica no final: “A 比 B + adjetivo”. Nunca use “很” depois de 比.',
    examples: [['我哥哥比我大三岁。', 'Meu irmão mais velho tem três anos mais que eu.'], ['这个城市比那个城市大。', 'Esta cidade é maior que aquela.'], ['他是我们班最高的学生。', 'Ele é o estudante mais alto da nossa turma.']],
    vocab: [
      ['比', 'comparar; em comparação com (bǐ)', '今天比昨天冷。', { pinyin: 'bǐ', pos: 'prep/v' }],
      ['更', 'mais; ainda mais (gèng)', '这个苹果更大。', { pinyin: 'gèng', pos: 'adv' }],
      ['最', 'o mais; superlativo (zuì)', '他最高。', { pinyin: 'zuì', pos: 'adv' }],
      ['一样', 'igual; mesmo (yíyàng)', '我们俩一样高。', { pinyin: 'yíyàng', pos: 'adj' }],
      ['高', 'alto (estatura/altura)', '我比他高。', { pinyin: 'gāo', pos: 'adj' }],
      ['矮', 'baixo (de estatura)', '我弟弟比我矮。', { pinyin: 'ǎi', pos: 'adj' }],
      ['年轻', 'jovem', '她比我年轻两岁。', { pinyin: 'niánqīng', pos: 'adj' }],
      ['老', 'velho; idoso', '这只狗很老。', { pinyin: 'lǎo', pos: 'adj' }],
      ['忙', 'ocupado; atarefado', '我今天比昨天忙。', { pinyin: 'máng', pos: 'adj' }],
      ['累', 'cansado', '他比我累。', { pinyin: 'lèi', pos: 'adj' }]
    ] });

  let m = A.meta('zh', 'HSK3', 'zh-hsk3-u1', T1, 'grammar', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['“她说得很好” significa:', ['Ela fala muito bem.', 'Ela falou bem?', 'Ela não fala bem.', 'Ela quer falar bem.'], 0, 'V + 得 + 很好 = fala muito bem.'],
    ['Qual frase está correta?', ['她唱歌唱得很好。', '她唱歌得很好唱。', '她很好唱歌得。', '她唱得很好歌。'], 0, 'Com objeto, repete-se o verbo: 唱歌唱得很好; ou 她歌唱得很好.'],
    ['Em 他跑得很快, a partícula 得 liga:', ['o verbo 跑 ao complemento 很快', 'o sujeito ao verbo', 'dois substantivos', 'uma causa a uma consequência'], 0, '得 introduz o complemento de modo/grau do verbo.'],
    ['Como se diz “Ele não escreve rápido”?', ['他写得不快。', '他写不得快。', '他不写得快。', '他写得快不。'], 0, 'Negativa: V + 得 + 不 + complemento.'],
    ['Qual é a tradução de 你写得怎么样？', ['Como você escreve? / Como ficou o que você escreveu?', 'Você escreveu o quê?', 'Você escreve bem?', 'Onde você escreveu?'], 0, '怎么样 pede avaliação do modo/resultado.']
  ]);
  B.fill('zh', m, [
    ['Complete com 得: 他跑___很快。', ['得'], 'V + 得 + complemento: 他跑得很快。'],
    ['Complete com 的 ou 得: 这是王老师___书。', ['的'], 'Posse usa 的: 王老师的书.'],
    ['Complete com 得 ou 地: 她认真___写汉字。', ['地'], 'Antes do verbo, modo usa 地: 认真地写。']
  ]);
  B.order('zh', m, [['Monte: “Ela fala muito claramente.”', '她|说|得|很|清楚', '她说得很清楚。']]);
  B.rewrite('zh', m, [['Reescreva com 得: 她唱歌很好。', ['她唱歌唱得很好', '她唱得很好', '她歌唱得很好'], 'Repita o verbo ou coloque o objeto no início: 她唱歌唱得很好 / 她歌唱得很好.']]);
  B.error('zh', m, [['他|写|的|很|快|。 — qual partícula está inadequada?', 2, '得', 'Depois do verbo, o complemento usa 得: 他写得很快。']]);
  B.translate('zh', m, [['Traduza: “Ela corre muito rápido.”', ['她跑得很快', '她跑得很快。', '她跑得特别快', '她跑得特别快。'], '跑 + 得 + 很快.']]);
  B.short('zh', m, [['Qual é a função de 得 na estrutura verbo + 得 + complemento?', ['indicar como ou em que grau a ação é realizada', 'complemento de grau/modo', 'indicar o modo/grau da ação'], '得 introduz o complemento que avalia ou descreve a ação.']]);
  B.tf('zh', m, [['Em “他写汉字写得很认真”, o objeto 汉字 aparece antes da repetição do verbo.', true, 'Estrutura: sujeito + objeto + verbo + 得 + complemento.']]);

  m = A.meta('zh', 'HSK3', 'zh-hsk3-u1', T2, 'grammar', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['“今天比昨天冷” significa:', ['Hoje está mais frio que ontem.', 'Hoje está tão frio quanto ontem.', 'Ontem estava mais frio que hoje.', 'Hoje não está frio.'], 0, 'A 比 B + adjetivo: hoje em comparação com ontem, mais frio.'],
    ['Qual frase está correta?', ['我比他高。', '我比他很高。', '我比高他。', '我高比他。'], 0, 'Com 比 não se usa 很: 我比他高.'],
    ['“他是我们班最高的” usa 最 para indicar:', ['superlativo: o mais alto', 'comparação de igualdade', 'passado', 'futuro'], 0, '最 + adjetivo = o mais…'],
    ['Para dizer “esta maçã é ainda maior”, usa-se:', ['这个苹果更大。', '这个苹果最大。', '这个苹果比大。', '这个苹果一样大。'], 0, '更 = ainda mais.'],
    ['“我跟他一样高” significa:', ['Tenho a mesma altura que ele.', 'Sou mais alto que ele.', 'Ele é o mais alto.', 'Sou mais baixo que ele.'], 0, '跟…一样 + adjetivo = igual em….'],
    ['Qual pergunta compara duas coisas corretamente?', ['这个比那个好吗？', '这个比那个很好吗？', '这个比吗那个好？', '这个比那个最好吗？'], 0, 'A 比 B + adjetivo + 吗？']
  ]);
  B.fill('zh', m, [
    ['Complete com 比: 今天___昨天热。', ['比'], 'Comparação: 今天比昨天热。'],
    ['Complete com “mais” (更): 这个苹果___大。', ['更'], '更 + adjetivo = ainda mais.'],
    ['Complete com “o mais” (最): 他是我___好的朋友。', ['最'], '最好的朋友 = o melhor amigo.']
  ]);
  B.rewrite('zh', m, [['Reescreva com 比: 我哥哥二十岁，我十八岁。', ['我哥哥比我大两岁', '我哥哥比我大两岁。', '我哥哥比我大2岁'], '哥哥 tem 2 anos a mais: 我哥哥比我大两岁.']]);
  B.order('zh', m, [['Monte: “Esta cidade é maior que aquela.”', '这个|城市|比|那个|城市|大', '这个城市比那个城市大。']]);
  B.translate('zh', m, [['Traduza: “Hoje estou mais cansado que ontem.”', ['今天比昨天累', '今天比昨天累。', '我今天比昨天累', '我今天比昨天更累', '今天比昨天更累'], 'A 比 B + adjetivo; 我 pode ficar no início ou ser omitido.']]);
  B.short('zh', m, [['Qual estrutura expressa igualdade, e não comparação com 比?', ['A 跟 B 一样 + adjetivo', 'A 和 B 一样 + adjetivo', '跟…一样', '跟/和…一样'], 'Para igualdade usa-se 跟/和 + B + 一样 + adjetivo.']]);
  B.tf('zh', m, [['Em “A 比 B + adjetivo”, o adjetivo não precisa de 很.', true, '很 não se usa depois de 比 em comparações padrão.']]);
  B.error('zh', m, [['我|比|他|很|高|。 — qual palavra está sobrando?', 3, 'remover 很', 'Com 比 não se usa 很: 我比他高。']]);
  B.dialogue('zh', m, [['— 你弟弟比你高吗？\n— ___', ['不，他比我矮。', '是的，他比我高很高。', '不，他比我一样。', '他比我不矮吗？'], 0, 'Resposta natural: 不，他比我矮 (não, ele é mais baixo que eu).']]);

  /* ================= HSK3 · UNIDADE 2 ================= */

  A.lesson('zh', { level: 'HSK3', unitId: 'zh-hsk3-u2', topic: T3, area: 'vocabulary',
    objective: 'Resolver situações de viagem: transporte, aeroporto, estação, bagagem, bilhetes e direções.',
    explanation: 'Meios de transporte: 飞机 (fēijī, avião), 火车 (huǒchē, trem), 地铁 (dìtiě, metrô), 公共汽车 (gōnggòng qìchē, ônibus), 出租车 (chūzūchē, táxi), 自行车 (zìxíngchē, bicicleta). Lugares: 机场 (jīchǎng, aeroporto), 火车站 (huǒchēzhàn, estação de trem), 车站 (chēzhàn, estação/parada), 宾馆/酒店 (bīnguǎn/jiǔdiàn, hotel). Documentos e objetos: 票 (piào, bilhete/passagem), 机票 (jīpiào, passagem de avião), 火车票 (huǒchēpiào, passagem de trem), 护照 (hùzhào, passaporte), 行李 (xíngli, bagagem). Frases úteis: 去…怎么走？ (como ir a…?), 我想买两张去北京的机票 (quero comprar duas passagens para Pequim), 一直往前走，然后往右拐 (siga em frente e depois vire à direita), 请问，洗手间在哪儿？ (por favor, onde fica o banheiro?).',
    tip: '“坐” + meio de transporte indica usar o transporte: 坐地铁 (de metrô), 坐火车 (de trem), 坐飞机 (de avião). Para a pé, 走路.',
    examples: [['我想买一张明天去上海的火车票。', 'Quero comprar uma passagem de trem para Xangai para amanhã.'], ['请问，去机场怎么走？ — 坐地铁很快。', 'Por favor, como chegar ao aeroporto? — De metrô é rápido.'], ['我的行李在哪儿？', 'Onde está a minha bagagem?']],
    vocab: [
      ['旅行', 'viajar; viagem', '我喜欢一个人旅行。', { pinyin: 'lǚxíng', pos: 'v/n' }],
      ['飞机', 'avião', '坐飞机很快。', { pinyin: 'fēijī', pos: 'n' }],
      ['火车', 'trem', '我们坐火车去北京。', { pinyin: 'huǒchē', pos: 'n' }],
      ['地铁', 'metrô', '我每天坐地铁上班。', { pinyin: 'dìtiě', pos: 'n' }],
      ['公共汽车', 'ônibus', '这辆公共汽车去火车站吗？', { pinyin: 'gōnggòng qìchē', pos: 'n' }],
      ['出租车', 'táxi', '我们可以坐出租车去机场。', { pinyin: 'chūzūchē', pos: 'n' }],
      ['机场', 'aeroporto', '去机场要多长时间？', { pinyin: 'jīchǎng', pos: 'n' }],
      ['车站', 'estação; parada', '车站在前面。', { pinyin: 'chēzhàn', pos: 'n' }],
      ['票', 'bilhete; ingresso; passagem', '我买了两张票。', { pinyin: 'piào', pos: 'n' }],
      ['行李', 'bagagem', '我的行李很重。', { pinyin: 'xíngli', pos: 'n' }],
      ['护照', 'passaporte', '请给我看您的护照。', { pinyin: 'hùzhào', pos: 'n' }],
      ['旅游', 'turismo; viajar a passeio', '暑假我想去南方旅游。', { pinyin: 'lǚyóu', pos: 'v/n' }]
    ] });

  m = A.meta('zh', 'HSK3', 'zh-hsk3-u2', T3, 'vocabulary', { skill: 'vocabulary' });
  B.mcq('zh', m, [
    ['“去机场怎么走？” pergunta:', ['Como chegar ao aeroporto?', 'Onde está o aeroporto?', 'A que horas sai o voo?', 'Quanto custa o táxi?'], 0, '怎么走 = como ir/chegar.'],
    ['Para pedir um táxi, você diz:', ['我要一辆出租车。', '我要一辆飞机。', '我买一张机场。', '我坐地铁票。'], 0, '要 + quantidade + 出租车 = quero um táxi.'],
    ['O que significa 行李?', ['bagagem', 'passaporte', 'bilhete', 'endereço'], 0, '行李 (xíngli) = bagagem.'],
    ['“火车票” significa:', ['passagem de trem', 'estação de trem', 'horário do trem', 'bicicleta'], 0, '火车 = trem; 票 = bilhete/passagem.'],
    ['Qual frase pede duas passagens para Pequim?', ['我想买两张去北京的机票。', '我想买两张北京去。', '我想坐两张飞机。', '我要两票去北京。'], 0, '买 + 两张 + 去北京 + 的机票 = comprar duas passagens para Pequim.']
  ]);
  B.fill('zh', m, [
    ['Complete: 我想买两张去北京的飞机___。 (bilhete)', ['票'], '飞机票 = passagem de avião.'],
    ['Complete: 我的___很重，请帮我一下。 (bagagem)', ['行李'], '行李 = bagagem.'],
    ['Complete: 请问，洗手间在___？ (onde)', ['哪儿', '哪里'], '在哪儿 = onde fica.']
  ]);
  B.dialogue('zh', m, [['— 请问，去火车站怎么走？\n— ___', ['一直往前走，然后往右拐。', '我买一张火车票。', '火车站很远吗？', '我要去火车站。'], 0, 'A pergunta pede a direção; a resposta dá o caminho.']]);
  B.order('zh', m, [['Monte: “Eu quero ir de trem para Xangai.”', '我|想|坐|火车|去|上海', '我想坐火车去上海。']]);
  B.translate('zh', m, [['Traduza: “Quero comprar duas passagens de trem.”', ['我想买两张火车票', '我想买两张火车票。', '我要买两张火车票', '我要买两张火车票。'], '买两张火车票 = comprar duas passagens de trem.']]);
  B.match('zh', m, [['Associe o meio de transporte ou lugar:', '飞机=avião;火车=trem;地铁=metrô;机场=aeroporto', 'Vocabulário de viagem.']]);
  B.short('zh', m, [['Qual documento você precisa para viajar ao exterior?', ['护照', 'hùzhào', 'passaporte'], '护照 (hùzhào) = passaporte.']]);
  B.reading('zh', m, '下个星期我和朋友要去西安旅行。我们打算坐火车去，因为火车比飞机便宜。今天我在网上买了两张火车票，一共四百块钱。我妈妈告诉我：“出门以前一定要检查护照和行李。到了西安，给你们的朋友打电话。” 我们打算在那儿住四天，参观兵马俑，吃西安的小吃。', [
    ['Como eles vão viajar para Xi’an?', ['De trem.', 'De avião.', 'De carro.', 'De ônibus.'], 0, '“我们打算坐火车去.”'],
    ['Por que escolheram esse transporte?', ['Porque é mais barato que o avião.', 'Porque é mais rápido que o avião.', 'Porque não há passagens de avião.', 'Porque o trem é mais confortável.'], 0, '“因为火车比飞机便宜.”'],
    ['O que a mãe mandou verificar antes de sair?', ['Passaporte e bagagem.', 'Dinheiro e bilhete.', 'Telefone e mapa.', 'Comida e água.'], 0, '“一定要检查护照和行李.”']
  ]);
  B.speak('zh', m, [['Em 25 segundos, peça em mandarim uma passagem de trem para uma cidade, pergunte o horário e o preço.', '你好，我想买一张去北京的火车票。请问明天有几点的车？票价是多少钱？', 'Use 我想买一张…票, 请问…几点 e 多少钱.']]);

  /* ================= HSK3 · UNIDADE 2 (continuação) ================= */

  A.lesson('zh', { level: 'HSK3', unitId: 'zh-hsk3-u2', topic: T4, area: 'reading',
    objective: 'Ler e interpretar diálogos, avisos e placas frequentes em locais públicos.',
    explanation: 'Avisos e placas são textos curtos e diretos. Palavras-chave: 请 (qǐng, por favor), 请勿 (qǐng wù, favor não / proibido), 禁止 (jìnzhǐ, proibido), 允许 (yǔnxǔ, permitido), 欢迎 (huānyíng, bem-vindo), 光临 (guānglín, visitar/vir — 欢迎光临 = bem-vindo), 营业 (yíngyè, funcionar/abrir para negócios), 时间 (shíjiān, horário/tempo), 入口 (rùkǒu, entrada), 出口 (chūkǒu, saída), 洗手间 (xǐshǒujiān, banheiro), 电梯 (diàntī, elevador), 推 (tuī, empurrar), 拉 (lā, puxar). Em diálogos, observe quem pergunta, o que é perguntado (lugar, preço, horário) e a resposta. Leia primeiro a placa inteira, localize palavras conhecidas e só depois procure o detalhe pedido.',
    tip: 'Em avisos públicos, 请勿 + verbo = “favor não…”. Ex.: 请勿吸烟 (não fume), 请勿拍照 (não tire fotos).',
    examples: [['营业时间：上午八点到晚上十点。', 'Horário de funcionamento: das 8h às 22h.'], ['请勿吸烟。', 'Favor não fumar.'], ['入口在左边，出口在右边。', 'A entrada fica à esquerda; a saída, à direita.']],
    vocab: [
      ['阅读', 'leitura; ler', '请阅读这个句子。', { pinyin: 'yuèdú', pos: 'v/n' }],
      ['明白', 'entender; compreender', '你明白了吗？', { pinyin: 'míngbai', pos: 'v' }],
      ['告诉', 'dizer; avisar; contar a alguém', '请告诉我你的电话号码。', { pinyin: 'gàosu', pos: 'v' }],
      ['重要', 'importante', '这个话题很重要。', { pinyin: 'zhòngyào', pos: 'adj' }],
      ['注意', 'prestar atenção; observar', '请注意安全。', { pinyin: 'zhùyì', pos: 'v' }],
      ['欢迎', 'bem-vindo; acolher', '欢迎你来我家！', { pinyin: 'huānyíng', pos: 'v' }],
      ['禁止', 'proibido; proibir', '这里禁止停车。', { pinyin: 'jìnzhǐ', pos: 'v' }],
      ['允许', 'permitido; permitir', '这里允许拍照。', { pinyin: 'yǔnxǔ', pos: 'v' }],
      ['入口', 'entrada', '入口在前面。', { pinyin: 'rùkǒu', pos: 'n' }],
      ['出口', 'saída', '出口在右边。', { pinyin: 'chūkǒu', pos: 'n' }],
      ['洗手间', 'banheiro; lavabo', '请问洗手间在哪儿？', { pinyin: 'xǐshǒujiān', pos: 'n' }]
    ] });

  m = A.meta('zh', 'HSK3', 'zh-hsk3-u2', T4, 'reading', { skill: 'reading' });
  B.reading('zh', m, '欢迎光临！本店营业时间是上午九点到晚上九点。星期一到星期五所有水果八折，星期六和星期日不打折。请勿在店里吸烟。出口在左边，收银台在入口的右边。谢谢您的合作！', [
    ['A que horas a loja abre e fecha?', ['Das 9h às 21h.', 'Das 8h às 22h.', 'Das 9h às 20h.', '24 horas.'], 0, '“营业时间是上午九点到晚上九点.”'],
    ['O que acontece de segunda a sexta?', ['As frutas têm 20% de desconto.', 'A loja fecha mais cedo.', 'Não se pode comprar frutas.', 'O desconto é de 80%.'], 0, '“星期一到星期五所有水果八折” = 20% de desconto (paga-se 80%).'],
    ['Onde fica o caixa (收银台)?', ['À direita da entrada.', 'À esquerda da saída.', 'Ao lado do banheiro.', 'No fundo da loja, à esquerda.'], 0, '“收银台在入口的右边.”']
  ]);
  B.reading('zh', m, 'A：请问，附近有地铁站吗？\nB：有，一直往前走，到第二个路口往左拐。\nA：远吗？\nB：不远，走路大概五分钟。\nA：谢谢！地铁票多少钱？\nB：短途三块，长途五块。', [
    ['O que A procura?', ['Uma estação de metrô.', 'Um ponto de ônibus.', 'Um banheiro.', 'Um restaurante.'], 0, '“附近有地铁站吗？”'],
    ['Como chegar segundo B?', ['Sempre em frente e virar à esquerda no segundo cruzamento.', 'Virar à direita no primeiro cruzamento.', 'Seguir em frente por dez minutos.', 'Pegar um táxi.'], 0, '“一直往前走，到第二个路口往左拐.”'],
    ['Quanto custa uma viagem curta de metrô?', ['Três yuan.', 'Cinco yuan.', 'Oito yuan.', 'Gratuito.'], 0, '“短途三块” = curta distância, 3 yuan.']
  ]);
  B.mcq('zh', m, [
    ['No aviso “请勿吸烟”, 勿 significa:', ['não (proibição)', 'por favor', 'obrigado', 'sempre'], 0, '请勿 + verbo = favor não….'],
    ['“入口” e “出口” significam, respectivamente:', ['entrada e saída', 'saída e entrada', 'elevador e escada', 'aberto e fechado'], 0, '入口 = entrada; 出口 = saída.'],
    ['Qual placa indica uma entrada?', ['入口', '出口', '禁止吸烟', '营业时间'], 0, '入口 (rùkǒu) = entrada.'],
    ['“禁止拍照” significa:', ['Proibido tirar fotos.', 'Permitido fotografar.', 'Fotos apenas à noite.', 'Favor sorrir para a foto.'], 0, '禁止 = proibido; 拍照 = tirar foto.']
  ]);
  B.fill('zh', m, [
    ['Complete: 欢___光临！ (bem-vindo)', ['迎'], '欢迎光临 = bem-vindo!'],
    ['Complete: 请___安全。 (prestar atenção)', ['注意'], '注意安全 = preste atenção à segurança.'],
    ['Complete: 你___我的意思吗？ (entender)', ['明白'], '明白 = entender.']
  ]);
  B.translate('zh', m, [['Traduza o aviso para o português: 请勿拍照。', ['proibido tirar fotos', 'proibido fotografar', 'não tire fotos', 'favor não tirar fotos'], '请勿 + verbo = favor não / proibido.']]);
  B.match('zh', m, [['Associe a placa ao sentido:', '入口=entrada;出口=saída;洗手间=banheiro;禁止吸烟=proibido fumar', 'Placas e avisos.']]);
  B.tf('zh', m, [['Num aviso, 请勿 vem antes do verbo e indica proibição.', true, '请勿 + verbo = favor não…'], ['“营业时间” significa “horário de funcionamento”.', true, '营业 = funcionar/operar; 时间 = tempo/horário.']]);
  B.pinyinQ('zh', m, [['Qual é o pinyin de “洗手间”?', ['xǐshǒujiān', 'xǐshǒujīan', 'xíshǒujiān', 'xǐshòujiān'], 0, '洗手间 = xǐshǒujiān (lavabo/banheiro).']]);
  B.short('zh', m, [['Responda em português: em “请勿吸烟”, qual é a função de 请勿?', ['indicar proibição / pedido para não fazer algo', 'proibição'], '请勿 = favor não (proibição).']]);

  /* ================= HSK3 · UNIDADE 3 ================= */

  A.lesson('zh', { level: 'HSK3', unitId: 'zh-hsk3-u3', topic: T5, area: 'grammar',
    objective: 'Ligar ideias com conectores de causa, contraste, adição, sequência e condição.',
    explanation: 'Causa e consequência: 因为…所以… (yīnwèi… suǒyǐ…, porque… por isso…); 因为 pode vir sozinho depois do resultado: 我没去，因为下雨了. Contraste: 但是 (dànshì, mas), 可是 (kěshì, mas/porém, mais coloquial), 虽然…但是… (suīrán… dànshì…, embora… mas…). Adição: 而且 (érqiě, além disso/e), 还有 (háiyǒu, e também), 也 (também), 还 (ainda/também). Sequência: 先…然后… (xiān… ránhòu…, primeiro… depois…), 然后 (depois/então), 最后 (zuìhòu, por fim). Condição: 如果…就… (rúguǒ… jiù…, se… então…). Em português e chinês, “embora… mas…” é normal em chinês (虽然…但是…), diferentemente do inglês.',
    tip: 'Em 虽然…但是…, use os dois conectores juntos; 但是/可是/不过 ficam no início da segunda oração.',
    examples: [['因为下雨，所以我没去公园。', 'Porque choveu, por isso não fui ao parque.'], ['虽然今天很累，但是我很高兴。', 'Embora hoje esteja muito cansado, estou feliz.'], ['我先吃饭，然后做作业，最后看电影。', 'Primeiro como, depois faço a lição e por fim vejo um filme.']],
    vocab: [
      ['因为', 'porque; já que (introduz causa)', '因为下雨，我没去。', { pinyin: 'yīnwèi', pos: 'conj' }],
      ['所以', 'portanto; por isso (introduz consequência)', '下雨了，所以我没去。', { pinyin: 'suǒyǐ', pos: 'conj' }],
      ['但是', 'mas; porém', '我想去，但是没有时间。', { pinyin: 'dànshì', pos: 'conj' }],
      ['可是', 'mas; porém (mais coloquial)', '这件衣服很漂亮，可是太贵了。', { pinyin: 'kěshì', pos: 'conj' }],
      ['而且', 'além disso; e (adição)', '他会说汉语，而且说得很好。', { pinyin: 'érqiě', pos: 'conj' }],
      ['还有', 'e também; além de', '我买了苹果，还有香蕉。', { pinyin: 'háiyǒu', pos: 'conj' }],
      ['然后', 'depois; em seguida', '我先吃饭，然后休息。', { pinyin: 'ránhòu', pos: 'conj' }],
      ['最后', 'por fim; finalmente', '最后，我们去了公园。', { pinyin: 'zuìhòu', pos: 'n/conj' }],
      ['虽然', 'embora; ainda que (introduz concessão)', '虽然很累，但是我很高兴。', { pinyin: 'suīrán', pos: 'conj' }],
      ['如果', 'se (condição)', '如果下雨，我们就不去。', { pinyin: 'rúguǒ', pos: 'conj' }]
    ] });

  m = A.meta('zh', 'HSK3', 'zh-hsk3-u3', T5, 'grammar', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['“因为下雨，所以我没去” significa:', ['Porque choveu, por isso não fui.', 'Embora chovesse, fui.', 'Se chover, não vou.', 'Não choveu, mas fui.'], 0, '因为 = causa; 所以 = consequência.'],
    ['Qual par liga causa e consequência?', ['因为…所以…', '虽然…但是…', '如果…就…', '先…然后…'], 0, '因为 introduz a causa; 所以, a consequência.'],
    ['“虽然很累，但是很高兴” expressa:', ['concessão: embora cansado, feliz', 'causa e efeito', 'condição', 'sequência temporal'], 0, '虽然…但是… = embora… mas….'],
    ['Qual conector usar para “além disso, e”?', ['而且', '因为', '但是', '如果'], 0, '而且 = além disso/e.'],
    ['“如果明天不下雨，我们就去爬山” significa:', ['Se amanhã não chover, vamos escalar a montanha.', 'Embora amanhã não chova, vamos ficar em casa.', 'Porque amanhã não chove, vamos ficar em casa.', 'Amanhã não chove, mas vamos escalar.'], 0, '如果…就… = se… então….']
  ]);
  B.fill('zh', m, [
    ['Complete: 我___他很忙，所以没给他打电话。 (porque)', ['因为'], '因为 introduz a causa.'],
    ['Complete: 他学习很认真，___成绩很好。 (por isso)', ['所以'], '所以 introduz a consequência.'],
    ['Complete: 我喜___中国菜，但是我不吃辣的。 (gostar + 欢)', ['欢'], '喜欢 = gostar.']
  ]);
  B.order('zh', m, [['Monte: “Primeiro estudo, depois vejo um filme.”', '我|先|学习|然后|看|电影', '我先学习然后看电影。']]);
  B.rewrite('zh', m, [['Una com 因为…所以: 下雨了。我们没去公园。', ['因为下雨了，所以我们没去公园', '因为下雨了所以我们没去公园', '因为下雨，所以我们没去公园', '因为下雨所以我们没去公园'], '因为 + causa + 所以 + consequência.']]);
  B.error('zh', m, [['虽然|今天|很|冷|，|所以|我|去|跑步|了|。 — qual conector está inadequado?', 5, '但是', 'A estrutura concessiva é 虽然…但是… (embora… mas…); 所以 seria consequência.']]);
  B.translate('zh', m, [['Traduza: “Embora seja difícil, eu quero aprender.”', ['虽然很难，但是我想学', '虽然很难但是我想学', '虽然难，但是我想学', '虽然很难，我还是想学', '虽然很难，但是我想学习'], '虽然…但是… + 想学 (quero aprender).']]);
  B.tf('zh', m, [['Em “因为…所以…”, 因为 introduz a causa e 所以 a consequência.', true, 'Par causa-consequência.'], ['“可是” tem sentido de contraste, semelhante a “mas”.', true, '可是 é um “mas” mais coloquial.']]);
  B.match('zh', m, [['Associe o conector à função:', '因为=causa;但是=contraste;而且=adição;然后=sequência', 'Funções dos conectores.']]);

  A.lesson('zh', { level: 'HSK3', unitId: 'zh-hsk3-u3', topic: T6, area: 'writing',
    objective: 'Escrever frases e pequenos textos em caracteres, revisando ordem, partículas e traços.',
    explanation: 'Para escrever bem em nível HSK3: (1) monte a frase na ordem sujeito + (tempo/lugar) + verbo + complemento + objeto; (2) use conectores simples (因为…所以…, 虽然…但是…, 然后, 最后); (3) verifique partículas: 的 (posse), 得 (complemento após verbo), 了 (ação concluída), 吗/呢 (perguntas); (4) revise os caracteres: conte os traços mentalmente e confira os que costumam ser confundidos (人/入, 大/太, 日/目, 木/本, 王/玉). Vocabulário de escrita: 汉字 (hànzì, caractere chinês), 拼音 (pīnyīn), 笔 (bǐ, caneta/lápis), 纸 (zhǐ, papel), 本子 (běnzi, caderno), 字 (zì, caractere/palavra escrita), 错 (cuò, errado), 对 (duì, correto), 检查 (jiǎnchá, revisar), 完成 (wánchéng, concluir). Ao terminar, releia: a frase faz sentido? Os caracteres estão corretos? A ordem das palavras está natural?',
    tip: 'Escreva à mão em papel quadriculado (ou com ordem de traços) para fixar os caracteres; depois digite para revisar.',
    examples: [['我每天写汉字，写得很慢。', 'Todos os dias escrevo caracteres chineses; escrevo devagar.'], ['这个字写错了，请检查。', 'Este caractere está errado; por favor, revise.'], ['我用笔在本子上写了一个句子。', 'Escrevi uma frase no caderno com a caneta.']],
    vocab: [
      ['汉字', 'caractere chinês', '我每天写汉字。', { pinyin: 'hànzì', pos: 'n' }],
      ['拼音', 'pinyin', '请把拼音写在本子上。', { pinyin: 'pīnyīn', pos: 'n' }],
      ['笔', 'caneta; lápis', '我用笔写汉字。', { pinyin: 'bǐ', pos: 'n' }],
      ['纸', 'papel', '请给我一张纸。', { pinyin: 'zhǐ', pos: 'n' }],
      ['本子', 'caderno', '这是我的本子。', { pinyin: 'běnzi', pos: 'n' }],
      ['字', 'caractere; palavra escrita', '这个字怎么写？', { pinyin: 'zì', pos: 'n' }],
      ['错', 'errado; erro', '这个词写错了。', { pinyin: 'cuò', pos: 'adj/n' }],
      ['对', 'certo; correto; para', '你的回答很对。', { pinyin: 'duì', pos: 'adj/prep' }],
      ['检查', 'revisar; conferir; examinar', '请检查你的作业。', { pinyin: 'jiǎnchá', pos: 'v' }],
      ['完成', 'concluir; terminar', '我完成了今天的练习。', { pinyin: 'wánchéng', pos: 'v' }]
    ] });

  m = A.meta('zh', 'HSK3', 'zh-hsk3-u3', T6, 'writing', { skill: 'writing' });
  B.mcq('zh', m, [
    ['Qual frase está na ordem correta?', ['我每天在本子上写汉字。', '我每天写在本子上汉字。', '在木子上我每天写汉字。', '我写汉字每天在本子上。'], 0, 'Sujeito + tempo + lugar + verbo + objeto: 我每天 + 在本子上 + 写 + 汉字.'],
    ['O que significa 错?', ['errado', 'certo', 'claro', 'difícil'], 0, '错 (cuò) = errado.'],
    ['Qual par são caracteres facilmente confundidos?', ['日 e 目', '人 e 大', '水 e 火', '山 e 出'], 0, '日 (sol/dia) e 目 (olho) têm formas parecidas.'],
    ['“请检查你的本子” significa:', ['Por favor, revise seu caderno.', 'Por favor, feche seu caderno.', 'Por favor, compre um caderno.', 'Por favor, escreva no caderno.'], 0, '检查 = revisar/conferir.'],
    ['Qual frase expressa “Concluí a lição de hoje”?', ['我完成了今天的作业。', '我完成今天的作业了吗？', '今天的作业完成我。', '我完成写了今天的作业。'], 0, '完成 + 了 indica conclusão: 完成了.']
  ]);
  B.fill('zh', m, [
    ['Complete: 请___ (revisar) 你的作业。', ['检查'], '检查 = revisar.'],
    ['Complete: 我用___ (caneta) 写汉字。', ['笔'], '笔 = caneta/lápis.'],
    ['Complete: 这个___ (caractere) 写错了。', ['字'], '字 = caractere/palavra escrita.']
  ]);
  B.order('zh', m, [
    ['Monte: “Eu escrevo caracteres chineses todos os dias.”', '我|每天|写|汉字', '我每天写汉字。'],
    ['Monte: “Por favor, revise seu caderno.”', '请|检查|你的|本子', '请检查你的本子。']
  ]);
  B.dialogue('zh', m, [['— 这个词怎么写？\n— ___', ['我写给你看。', '这个词很好吃。', '我不会写吗？', '你写什么？'], 0, '“我写给你看” = vou escrever para você ver.']]);
  B.translate('zh', m, [['Traduza para o mandarim: “Por favor, revise seu caderno.”', ['请检查你的本子', '请检查你的本子。', '请检查你的笔记本'], '请 + 检查 + 你的 + 本子.']]);
  B.short('zh', m, [['Quantos traços tem o caractere 字?', ['6', '六', 'seis'], '字 tem 6 traços (宀: 3 + 子: 3).']]);
  B.pinyinQ('zh', m, [['Qual é o pinyin de “汉字”?', ['hànzì', 'hànzi', 'hánzì', 'hànzī'], 0, '汉字 = hànzì.']]);
  B.tf('zh', m, [['O caractere 对 pode significar “correto” e também “para/com” em contextos como 对面.', true, '对 tem vários usos: correto, para, em direção a.'], ['Em “这个字写错了”, 错 indica que o caractere está correto.', false, '错 = errado/erro.']]);
  B.write('zh', m, [['Escreva em caracteres (4 a 6 frases) um pequeno parágrafo sobre sua rotina de estudos de mandarim. Use 每天, 先…然后…, 最后, 得, 了 e 因为…所以….', '我每天学习中文。我先读拼音，然后写汉字，最后听录音。因为写汉字不容易，所以我每天练习二十分钟。现在我觉得汉字很有意思，我写得很慢，但是没有错。', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie ordem das frases, partículas (得, 了), conectores e correção dos caracteres.']]);

  window.AOBA_ZH_HSK3_TOPICS = { T1: T1, T2: T2, T3: T3, T4: T4, T5: T5, T6: T6 };
})();
