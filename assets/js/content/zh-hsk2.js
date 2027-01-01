/* AOBA — Mandarim HSK2 (HSK 2.0): partículas 了/过, classificadores, comida, compras, família, rotina e perguntas. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  const T1 = 'Verbos e partículas 了/过';
  const T2 = 'Classificadores (量词)';
  const T3 = 'Comida e compras';
  const T4 = 'Família e rotina';
  const T5 = 'Perguntas com 什么/怎么/哪';
  const T6 = 'Compreensão auditiva e tons em contexto';

  /* ================= HSK2 · UNIDADE 1 ================= */

  A.lesson('zh', { level: 'HSK2', unitId: 'zh-hsk2-u1', topic: T1, area: 'particles',
    objective: 'Usar as partículas 了 e 过 para indicar ação concluída/mudança de estado e experiência de vida.',
    explanation: '了 (le) tem dois usos principais: (1) após o verbo, indica ação concluída (我吃了饭, eu comi); (2) no fim da frase, indica mudança de estado ou novo situação (下雨了, começou a chover; 我懂了, entendi). 过 (guo) depois do verbo indica experiência de vida: “já fez algo alguma vez”: 我去过中国 (já fui à China), 你吃过中国菜吗？ (você já comeu comida chinesa?). Negativa com 过: 没(有) + verbo + 过 (我没去过中国). Não se usa 了 em negativas com 没: “我没吃了” está errado; diz-se 我没吃. Verbos frequentes: 吃 (comer), 喝 (beber), 看 (ver/ler), 买 (comprar), 去 (ir), 来 (vir).',
    tip: 'Pergunte com 过 para experiências (“Você já…?”) e use 了 para contar o que aconteceu ou o que mudou.',
    examples: [['我昨天买了三个苹果。', 'Ontem comprei três maçãs.'], ['你去过中国吗？ — 没去过。', 'Você já foi à China? — Nunca fui.'], ['下雨了，请带伞。', 'Começou a chover; leve um guarda-chuva.']],
    vocab: [
      ['了', 'partícula de ação concluída ou mudança de estado (le)', '我买了三个苹果。', { pinyin: 'le', pos: 'part' }],
      ['过', 'partícula de experiência: já fez algo alguma vez (guo)', '我去过中国。', { pinyin: 'guo', pos: 'part' }],
      ['吃', 'comer', '你吃过中国菜吗？', { pinyin: 'chī', pos: 'v' }],
      ['喝', 'beber', '我想喝茶。', { pinyin: 'hē', pos: 'v' }],
      ['看', 'ver; olhar; ler', '我看了一本书。', { pinyin: 'kàn', pos: 'v' }],
      ['买', 'comprar', '我买了两个杯子。', { pinyin: 'mǎi', pos: 'v' }],
      ['去', 'ir', '昨天我去了学校。', { pinyin: 'qù', pos: 'v' }],
      ['来', 'vir; chegar', '他来了吗？', { pinyin: 'lái', pos: 'v' }],
      ['没有', 'não ter; não (negação de ação concluída)', '我没有去过北京。', { pinyin: 'méiyǒu', pos: 'v/adv' }],
      ['已经', 'já (até o momento)', '他已经回家了。', { pinyin: 'yǐjīng', pos: 'adv' }]
    ] });

  A.lesson('zh', { level: 'HSK2', unitId: 'zh-hsk2-u1', topic: T2, area: 'measure-words',
    objective: 'Contar pessoas, objetos, animais e veículos usando o classificador adequado (量词).',
    explanation: 'Em mandarim, entre número/demonstrativo e substantivo usa-se um classificador (量词, liàngcí). Classificadores frequentes: 个 (gè, geral: pessoas, objetos redondos, ideias), 本 (běn, livros e volumes: 一本书), 张 (zhāng, superfícies planas: papel, mesa, mapa, foto, cartão), 杯 (bēi, copo/xícara de bebida: 一杯茶), 件 (jiàn, roupas e assuntos: 一件衣服, 一件事), 只 (zhī, animais e objetos avulsos: 一只猫), 辆 (liàng, veículos: 一辆车), 位 (wèi, pessoas, com cortesia: 两位老师), 条 (tiáo, objetos longos e flexíveis: 一条鱼, 一条路), 支 (zhī, objetos finos e alongados: 一支笔). Não se diz “三书”: é preciso 三本书.',
    tip: ' memorize o par classificador + substantivo em blocos (一本书, 一杯水, 一辆车) em vez de decorar regras isoladas.',
    examples: [['我有三本书。', 'Tenho três livros.'], ['请给我一杯水。', 'Por favor, me dê um copo de água.'], ['门口停着两辆车。', 'Há dois carros parados na entrada.']],
    vocab: [
      ['个', 'classificador geral (gè)', '我有一个问题。', { pinyin: 'gè', pos: 'class' }],
      ['本', 'classificador de livros e volumes (běn)', '我有三本书。', { pinyin: 'běn', pos: 'class' }],
      ['张', 'classificador de superfícies planas (zhāng)', '桌子上有一张纸。', { pinyin: 'zhāng', pos: 'class' }],
      ['杯', 'copo; classificador de bebidas (bēi)', '请给我一杯茶。', { pinyin: 'bēi', pos: 'class/n' }],
      ['件', 'classificador de roupas e assuntos (jiàn)', '我买了一件衣服。', { pinyin: 'jiàn', pos: 'class' }],
      ['只', 'classificador de animais e objetos avulsos (zhī)', '我家有一只猫。', { pinyin: 'zhī', pos: 'class' }],
      ['辆', 'classificador de veículos (liàng)', '路边有两辆车。', { pinyin: 'liàng', pos: 'class' }],
      ['位', 'classificador cortês para pessoas (wèi)', '这位老师很好。', { pinyin: 'wèi', pos: 'class' }],
      ['条', 'classificador de objetos longos e flexíveis (tiáo)', '我买了两条鱼。', { pinyin: 'tiáo', pos: 'class' }],
      ['支', 'classificador de objetos finos e alongados (zhī)', '我有一支笔。', { pinyin: 'zhī', pos: 'class' }]
    ] });

  let m = A.meta('zh', 'HSK2', 'zh-hsk2-u1', T1, 'particles', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['“我吃了饭” indica que a ação de comer:', ['já foi concluída', 'vai acontecer amanhã', 'é um hábito diário', 'nunca aconteceu'], 0, '了 depois do verbo marca ação concluída.'],
    ['Para dizer “eu já estive na China” (experiência), usa-se:', ['我去过中国。', '我去中国了。', '我去中国吗？', '我去过中国了。'], 0, 'Experiência de vida: verbo + 过.'],
    ['Qual frase está correta para “eu não comi”?', ['我没吃。', '我没吃了。', '我不吃了过。', '没我吃。'], 0, 'A negativa com 没 não leva 了: 我没吃.'],
    ['“下雨了” significa:', ['Começou a chover.', 'Vai chover amanhã.', 'Não choveu.', 'Chove sempre aqui.'], 0, '了 no fim indica mudança de estado: começou a chover.'],
    ['“他已经回家了” significa:', ['Ele já voltou para casa.', 'Ele ainda não foi para casa.', 'Ele vai para casa amanhã.', 'Ele nunca volta para casa.'], 0, '已经 = já; 回家了 = voltou para casa.']
  ]);
  B.fill('zh', m, [
    ['Complete com 了: 我买___三个苹果。', ['了'], 'Ação concluída: 我买了三个苹果。'],
    ['Complete com a partícula de experiência: 你吃___中国菜吗？', ['过'], '过 indica experiência: 你吃过中国菜吗？'],
    ['Complete com a negação de “já”: 我___去过北京。 (nunca fui)', ['没有', '没'], '没有/没 + verbo + 过: 没有去过.']
  ]);
  B.order('zh', m, [['Monte: “Eu já vi esse filme.”', '我|看|过|这个|电影', '我看过这个电影。']]);
  B.error('zh', m, [['我|昨天|已经|吃了|饭|过|。 — qual segmento está inadequado?', 5, '过', 'Com 已经 e ação concluída (吃了), não se usa 过: 我昨天已经吃了饭。']]);
  B.translate('zh', m, [['Traduza para o mandarim: “Você já comeu comida chinesa?”', ['你吃过中国菜吗', '你吃过中国菜吗？', '你吃过中餐吗', '你吃过中餐吗？'], 'Verbo + 过 + objeto + 吗: 你吃过中国菜吗？']]);
  B.dialogue('zh', m, [['— 你吃过中国菜吗？\n— ___', ['吃过，很好吃。', '吃，中国菜。', '我去过中国菜。', '没吃过吗？'], 0, 'Resposta de experiência: 吃过 (já comi).']]);
  B.tf('zh', m, [['A partícula 了 pode indicar mudança de estado, como em 下雨了 (começou a chover).', true, '了 no fim da frase pode marcar mudança de situação.'], ['Em negativas com 没, usa-se 了 depois do verbo: 我没吃了。', false, 'A negativa correta é 我没吃, sem 了.']]);
  B.pinyinQ('zh', m, [['Qual é o pinyin de “吃”?', ['chī', 'chí', 'chǐ', 'chì'], 0, '吃 = chī (1º tom).']]);
  B.match('zh', m, [['Associe as partículas e verbos ao sentido:', '了=ação concluída/mudança;过=experiência de vida;没有=negação;已经=já', 'Valores das partículas e advérbios.']]);
  B.speak('zh', m, [['Em cerca de 25 segundos, diga em mandarim três coisas que você já fez ou experimentou na vida usando 过 (por exemplo: comidas, viagens, filmes).', '我去过北京，吃过中国菜，也看过中国电影。我去过长城，吃过北京烤鸭，还看过很多中国电影。', 'Use verbo + 过 + objeto em cada exemplo; pronuncie com atenção ao tom neutro de 过 (guo).']]);

  m = A.meta('zh', 'HSK2', 'zh-hsk2-u1', T2, 'measure-words', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['Qual classificador completa 三___书?', ['本', '杯', '辆', '件'], 0, 'Livros usam o classificador 本.'],
    ['“Uma xícara de chá” em mandarim é:', ['一杯茶', '一本茶', '一张茶', '一条茶'], 0, 'Bebidas em copo/xícara usam 杯.'],
    ['Qual classificador se usa para ônibus e carros?', ['辆', '只', '张', '位'], 0, 'Veículos usam 辆.'],
    ['Qual classificador combina com 衣服 (roupa)?', ['件', '杯', '本', '辆'], 0, 'Roupas usam 件: 一件衣服.'],
    ['“两位老师” usa 位 porque:', ['é um classificador cortês para pessoas', 'indica objetos compridos', 'é usado apenas para animais', 'substitui o número'], 0, '位 é usado para contar pessoas com cortesia.'],
    ['Qual frase está correta?', ['我有三个朋友。', '我有三朋友个。', '我三有个朋友。', '我有三本朋友。'], 0, '个 é o classificador geral para pessoas: 三个朋友.']
  ]);
  B.fill('zh', m, [
    ['Complete com o classificador geral: 我有一___朋友。', ['个'], '个 é o classificador geral.'],
    ['Complete: 我买了两___书。 (classificador de livros)', ['本'], 'Livros usam 本.'],
    ['Complete: 桌子上有一___纸。 (superfície plana)', ['张'], 'Papel usa o classificador 张.']
  ]);
  B.order('zh', m, [['Monte: “Eu bebo um copo de água.”', '我|喝|一|杯|水', '我喝一杯水。']]);
  B.match('zh', m, [['Associe o classificador ao substantivo:', '本=书;辆=车;件=衣服;杯=水', 'Pares classificador + substantivo.']]);
  B.dialogue('zh', m, [['— 你要几本书？\n— ___', ['三本。', '三个书。', '三辆。', '三杯书。'], 0, 'Para livros, a resposta curta usa o classificador 本: 三本.']]);
  B.short('zh', m, [['Qual classificador você usaria para contar duas pessoas com cortesia?', ['两位', '位'], '位 é o classificador cortês para pessoas: 两位.']]);
  B.error('zh', m, [['我|买了|三|个|书|。 — qual classificador está inadequado?', 3, '本', 'Livros usam 本: 我买了三本书。']]);

  A.lesson('zh', { level: 'HSK2', unitId: 'zh-hsk2-u2', topic: T3, area: 'vocabulary',
    objective: 'Pedir comida, fazer compras, perguntar preços e usar dinheiro em mandarim.',
    explanation: 'Comidas e bebidas: 米饭 (mǐfàn, arroz cozido), 菜 (cài, prato/verdura/comida), 肉 (ròu, carne), 鱼 (yú, peixe), 水果 (shuǐguǒ, fruta), 苹果 (píngguǒ, maçã), 茶 (chá, chá), 咖啡 (kāfēi, café). Compras: 商店 (shāngdiàn, loja), 多少钱 (duōshao qián, quanto custa), 块 (kuài, yuan/pedaço), 贵 (guì, caro), 便宜 (piányi, barato), 买 (comprar), 卖 (mài, vender), 想 (xiǎng, querer/pensar). Perguntas: 这个多少钱？ (quanto custa isto?), 你要什么？ (o que você quer?), 苹果怎么卖？ (a quanto está a maçã?). No restaurante: 我要一碗米饭 (quero uma tigela de arroz), 买单 (pedir a conta).',
    tip: '“多少钱？” usa 多 (duō) + 少 (shǎo); para perguntar o preço de algo específico, coloque o objeto antes: 苹果多少钱？',
    examples: [['这个苹果多少钱？ — 三块钱一斤。', 'Quanto custa esta maçã? — Três yuan o meio quilo (500 g).'], ['我想买两斤水果。', 'Quero comprar dois jin (1 kg) de fruta.'], ['这家商店的东西很便宜。', 'As coisas desta loja são bem baratas.']],
    vocab: [
      ['米饭', 'arroz cozido', '我想吃一碗米饭。', { pinyin: 'mǐfàn', pos: 'n' }],
      ['菜', 'prato; verdura; comida', '这个菜很好吃。', { pinyin: 'cài', pos: 'n' }],
      ['肉', 'carne', '我不吃猪肉。', { pinyin: 'ròu', pos: 'n' }],
      ['鱼', 'peixe', '这条鱼很新鲜。', { pinyin: 'yú', pos: 'n' }],
      ['水果', 'fruta (em geral)', '这里的水果很便宜。', { pinyin: 'shuǐguǒ', pos: 'n' }],
      ['苹果', 'maçã', '我买了三个苹果。', { pinyin: 'píngguǒ', pos: 'n' }],
      ['商店', 'loja; comércio', '那家商店很大。', { pinyin: 'shāngdiàn', pos: 'n' }],
      ['钱', 'dinheiro', '这个多少钱？', { pinyin: 'qián', pos: 'n' }],
      ['贵', 'caro', '这里的东西太贵了。', { pinyin: 'guì', pos: 'adj' }],
      ['便宜', 'barato', '这个很便宜。', { pinyin: 'piányi', pos: 'adj' }],
      ['块', 'yuan (unidade monetária); pedaço', '苹果三块钱一斤。', { pinyin: 'kuài', pos: 'm/n' }],
      ['想', 'querer; pensar', '我想买水果。', { pinyin: 'xiǎng', pos: 'v' }]
    ] });

  m = A.meta('zh', 'HSK2', 'zh-hsk2-u2', T3, 'vocabulary', { skill: 'vocabulary' });
  B.mcq('zh', m, [
    ['“苹果多少钱一斤？” pergunta:', ['Quanto custa o meio quilo de maçã?', 'Quantas maçãs você quer?', 'Onde ficam as maçãs?', 'Você gosta de maçã?'], 0, '多少钱 = quanto custa; 一斤 = 500 g.'],
    ['O oposto de 贵 (caro) é:', ['便宜', '贵吗', '很多', '好吃'], 0, '便宜 (piányi) = barato.'],
    ['“我想买水果” significa:', ['Quero comprar frutas.', 'Comprei frutas.', 'Não quero frutas.', 'As frutas são caras.'], 0, '想 = querer; 买 = comprar.'],
    ['O que significa 商店?', ['loja', 'cozinha', 'mercado de rua', 'restaurante'], 0, '商店 (shāngdiàn) = loja.'],
    ['“这个菜很好吃” significa:', ['Este prato é muito gostoso.', 'Esta verdura é cara.', 'Este prato é pequeno.', 'Eu cozinhei este prato.'], 0, '好吃 = gostoso; 菜 = prato/comida.']
  ]);
  B.fill('zh', m, [
    ['Complete: 我想___一杯茶。 (beber)', ['喝'], '喝 = beber.'],
    ['Complete: 这里的水果很___，不贵。 (barato)', ['便宜'], '便宜 = barato.'],
    ['Complete com “dinheiro”: 这个多少___？', ['钱'], '多少钱 = quanto custa.']
  ]);
  B.order('zh', m, [
    ['Monte: “Eu quero comprar frutas.”', '我|想|买|水果', '我想买水果。'],
    ['Monte: “Quanto custa esta maçã?”', '这个|苹果|多少钱', '这个苹果多少钱？']
  ]);
  B.dialogue('zh', m, [
    ['— 这个苹果怎么卖？\n— ___', ['三块钱一斤。', '我叫三块。', '我买一斤苹果。', '很好吃。'], 0, 'A pergunta pede o preço; a resposta dá preço por unidade de peso.'],
    ['— 你要什么？\n— ___', ['我要一碗米饭和一个菜。', '我要一碗米饭吗？', '我不要什么？', '米饭是很好吃。'], 0, 'Pedido natural: 我要 + quantidade + item.']
  ]);
  B.translate('zh', m, [['Traduza: “Quanto custa este peixe?”', ['这个鱼多少钱', '这个鱼多少钱？', '这条鱼多少钱', '这条鱼多少钱？'], 'Use 这个/这条 + 鱼 + 多少钱？']]);
  B.match('zh', m, [['Associe a palavra ao português:', '米饭=arroz cozido;鱼=peixe;苹果=maçã;商店=loja', 'Vocabulário de comida e compras.']]);
  B.reading('zh', m, '今天我和妈妈去商店买水果。苹果三块钱一斤，西瓜两块钱一斤。我们买了四个苹果和一个西瓜，一共十五块钱。商店里的人很多，但是东西不贵。妈妈还说：“明天我们去买鱼和肉。”', [
    ['O que eles compraram?', ['Quatro maçãs e uma melancia.', 'Três maçãs e dois peixes.', 'Quatro melancias e uma maçã.', 'Só peixe e carne.'], 0, '“我们买了四个苹果和一个西瓜.”'],
    ['Quanto custou tudo?', ['15 yuan.', '3 yuan.', '2 yuan.', '4 yuan.'], 0, '“一共十五块钱.”']
  ]);
  B.tf('zh', m, [['Em 三块钱一斤, 块 é a unidade monetária (yuan) e 斤 equivale a 500 gramas.', true, '块 é a unidade informal de yuan; 一斤 = 500 g.'], ['“便宜” significa caro.', false, '便宜 = barato; caro é 贵.']]);
  B.write('zh', m, [['Escreva em caracteres (3 a 5 frases) uma lista de compras e um pequeno diálogo de compra numa loja, incluindo pelo menos dois classificadores e uma pergunta de preço.', '我想买水果。我买三个苹果和两斤香蕉，一共二十块钱。\nA：这个苹果多少钱？\nB：四块钱一斤。\nA：我要两斤，谢谢！', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Verifique classificadores (个, 斤) e a pergunta 多少钱.']]);

  /* ================= HSK2 · UNIDADE 2 ================= */

  A.lesson('zh', { level: 'HSK2', unitId: 'zh-hsk2-u2', topic: T4, area: 'vocabulary',
    objective: 'Falar da família, apresentar parentes e descrever a rotina diária.',
    explanation: 'Família: 家 (jiā, casa/família), 爸爸 (bàba, pai), 妈妈 (māma, mãe), 哥哥 (gēge, irmão mais velho), 弟弟 (dìdi, irmão mais novo), 姐姐 (jiějie, irmã mais velha), 妹妹 (mèimei, irmã mais nova), 儿子 (érzi, filho), 女儿 (nǚ’ér, filha). “Quantas pessoas há na sua família?” = 你家有几口人？ (nǐ jiā yǒu jǐ kǒu rén?) — resposta: 我家有四口人. Rotina: 起床 (qǐchuáng, levantar-se), 睡觉 (shuìjiào, dormir), 工作 (gōngzuò, trabalhar/trabalho), 上学 (shàngxué, ir à escola), 吃饭 (chīfàn, comer uma refeição), 早上 (zǎoshang, de manhã), 晚上 (wǎnshang, à noite). Estrutura: sujeito + 每天 (měitiān, todos os dias) + hora + verbo.',
    tip: 'Em mandarim, 哥哥/弟弟/姐姐/妹妹 distinguem idade em relação a quem fala. Para irmãos em geral, usa-se 兄弟姐妹 (xiōngdì jiěmèi).',
    examples: [['你家有几口人？ — 我家有四口人：爸爸、妈妈、姐姐和我。', 'Quantas pessoas há na sua família? — Quatro: pai, mãe, irmã mais velha e eu.'], ['我每天七点起床，八点去上学。', 'Todos os dias me levanto às sete e vou à escola às oito.'], ['我哥哥在工作，我妹妹是学生。', 'Meu irmão mais velho trabalha; minha irmã mais nova é estudante.']],
    vocab: [
      ['家', 'casa; família; lar', '我家有四口人。', { pinyin: 'jiā', pos: 'n' }],
      ['哥哥', 'irmão mais velho', '我哥哥是老师。', { pinyin: 'gēge', pos: 'n' }],
      ['姐姐', 'irmã mais velha', '我姐姐喜欢音乐。', { pinyin: 'jiějie', pos: 'n' }],
      ['弟弟', 'irmão mais novo', '弟弟今年八岁。', { pinyin: 'dìdi', pos: 'n' }],
      ['妹妹', 'irmã mais nova', '我妹妹去上学了。', { pinyin: 'mèimei', pos: 'n' }],
      ['儿子', 'filho (de alguém)', '他有一个儿子。', { pinyin: 'érzi', pos: 'n' }],
      ['女儿', 'filha (de alguém)', '他们的女儿很聪明。', { pinyin: 'nǚ’ér', pos: 'n' }],
      ['起床', 'levantar-se da cama', '我每天七点起床。', { pinyin: 'qǐchuáng', pos: 'v' }],
      ['睡觉', 'dormir', '我每天十点睡觉。', { pinyin: 'shuìjiào', pos: 'v' }],
      ['工作', 'trabalhar; trabalho', '他在银行工作。', { pinyin: 'gōngzuò', pos: 'v/n' }],
      ['上学', 'ir à escola; estudar', '孩子们去上学了。', { pinyin: 'shàngxué', pos: 'v' }],
      ['吃饭', 'comer (uma refeição)', '你吃饭了吗？', { pinyin: 'chīfàn', pos: 'v' }]
    ] });

  m = A.meta('zh', 'HSK2', 'zh-hsk2-u2', T4, 'vocabulary', { skill: 'vocabulary' });
  B.mcq('zh', m, [
    ['“我有一个哥哥和一个妹妹” significa:', ['Tenho um irmão mais velho e uma irmã mais nova.', 'Tenho um irmão mais novo e uma irmã mais velha.', 'Tenho dois irmãos mais velhos.', 'Tenho uma irmã e um irmão mais novos.'], 0, '哥哥 = irmão mais velho; 妹妹 = irmã mais nova.'],
    ['“Você tem irmãos?” em mandarim é:', ['你有兄弟姐妹吗？', '你有儿子吗？', '你家有几口人？', '你吃饭了吗？'], 0, '兄弟姐妹 = irmãos (irmãos e irmãs).'],
    ['“你吃饭了吗？” é uma pergunta usada para:', ['cumprimentar e perguntar se a pessoa já comeu', 'pedir a conta no restaurante', 'perguntar as horas', 'perguntar onde fica a cozinha'], 0, 'É um cumprimento cotidiano: “Você já comeu?”.'],
    ['O que significa 起床?', ['levantar-se da cama', 'deitar-se para dormir', 'tomar café da manhã', 'chegar ao trabalho'], 0, '起床 = levantar-se da cama.']
  ]);
  B.fill('zh', m, [
    ['Complete: 我每天七点___。 (levantar-se da cama)', ['起床'], '起床 = levantar-se da cama.'],
    ['Complete: 他在医院___。 (trabalha)', ['工作'], '工作 = trabalhar.'],
    ['Complete: 我妹妹去___了。 (à escola)', ['上学'], '上学 = ir à escola.']
  ]);
  B.order('zh', m, [['Monte: “Minha irmã mais nova vai à escola.”', '我|妹妹|去|上学', '我妹妹去上学。']]);
  B.dialogue('zh', m, [['— 你家有几口人？\n— ___', ['我家有四口人。', '我家四个人口。', '我有四口家。', '四口人吗？'], 0, '量词 口 é usado para contar pessoas da família: 四口人.']]);
  B.short('zh', m, [['Como se diz “irmã mais velha” em mandarim?', ['姐姐', 'jiějie', 'jiě jie'], '姐姐 (jiějie) = irmã mais velha.']]);
  B.translate('zh', m, [
    ['Traduza para o mandarim: “Meu irmão mais velho trabalha e minha irmã mais nova estuda.”', ['我哥哥工作，我妹妹上学', '我哥哥工作，我妹妹上学。', '我哥哥工作，我妹妹学习', '我哥哥工作，我妹妹学习。'], '哥哥工作 + 妹妹上学/学习.'],
    ['Traduza para o português: 我女儿每天九点睡觉。', ['Minha filha dorme às nove todos os dias.', 'A minha filha dorme às nove horas todos os dias.'], '女儿 = filha; 每天 = todos os dias; 睡觉 = dormir.']
  ]);
  B.pinyinQ('zh', m, [
    ['Qual é o pinyin de “姐姐”?', ['jiějie', 'jiējie', 'jièjie', 'jiějíe'], 0, '姐姐 = jiějie (o segundo 姐 é tom neutro).'],
    ['Qual é o pinyin de “起床”?', ['qǐchuáng', 'qíchuáng', 'qǐchuǎng', 'qìchuáng'], 0, '起床 = qǐchuáng.']
  ]);
  B.tf('zh', m, [['Em mandarim, 哥哥 é o irmão mais velho e 弟弟 é o irmão mais novo.', true, 'A idade relativa está embutida nos termos.'], ['“我家有四口人” usa 口 como classificador para pessoas da família.', true, '口 (kǒu) é usado para contar membros da família: 几口人.']]);
  B.error('zh', m, [['我|妹妹|每天|七点|起床|了|。 — qual segmento está inadequado para uma rotina habitual?', 5, 'remover 了', 'Para hábito diário (todos os dias), não se usa 了: 我妹妹每天七点起床。']]);
  B.reading('zh', m, '我叫小雨，我家有五口人：爸爸、妈妈、一个哥哥、一个妹妹和我。爸爸是医生，妈妈是老师。哥哥在大学工作，妹妹今年十岁，每天七点去上学。我每天早上六点半起床，晚上十一点睡觉。周末我们常常一起吃饭、看电影。', [
    ['Quantas pessoas há na família de Xiaoyu?', ['Cinco.', 'Quatro.', 'Seis.', 'Três.'], 0, '“我家有五口人.”'],
    ['O que faz a mãe de Xiaoyu?', ['É professora.', 'É médica.', 'Trabalha na universidade.', 'É estudante.'], 0, '“妈妈是老师.”'],
    ['O que eles costumam fazer nos fins de semana?', ['Comer juntos e ver filmes.', 'Viajar para a China.', 'Trabalhar na universidade.', 'Dormir até tarde.'], 0, '“周末我们常常一起吃饭、看电影.”']
  ]);

  /* ================= HSK2 · UNIDADE 3 ================= */

  A.lesson('zh', { level: 'HSK2', unitId: 'zh-hsk2-u3', topic: T5, area: 'grammar',
    objective: 'Fazer perguntas com 什么, 怎么, 哪, 哪儿, 什么时候 e responder com naturalidade.',
    explanation: 'Palavras interrogativas em mandarim ficam na posição da informação que substituem: 什么 (shénme, o que/qual) → 你喜欢什么运动？ (que esporte você gosta?); 怎么 (zěnme, como) → 你怎么去学校？ (como você vai à escola?); 怎么卖 (zěnmè mài, “como vende?” = a quanto está?); 哪 (nǎ, qual) + classificador → 哪个杯子？ (qual copo?); 哪儿/哪里 (nǎr/nǎli, onde) → 你在哪儿工作？; 什么时候 (shénme shíhou, quando) → 你什么时候来？; 谁 (shéi, quem) → 这是谁的书？; 为什么 (wèishénme, por que) → 你为什么学中文？. Verbos e substantivos frequentes: 东西 (coisa), 事情 (assunto), 地方 (lugar), 时候 (momento), 爱好 (hobby), 运动 (esporte), 音乐 (música), 电影 (filme), 书 (livro), 朋友 (amigo).',
    tip: 'Não confunda 哪儿/哪里 (lugar: onde) com 哪 + classificador (qual: 哪个, 哪本, 哪个人).',
    examples: [['你周末喜欢做什么？', 'O que você gosta de fazer no fim de semana?'], ['你怎么去上班？ — 我坐地铁去。', 'Como você vai ao trabalho? — Vou de metrô.'], ['你最想看哪部电影？', 'Qual filme você mais quer ver?']],
    vocab: [
      ['东西', 'coisa; coisas', '商店里的东西很多。', { pinyin: 'dōngxi', pos: 'n' }],
      ['事情', 'assunto; coisa a fazer', '我有一件事情要告诉你。', { pinyin: 'shìqing', pos: 'n' }],
      ['地方', 'lugar', '这个城市有很多好玩的地方。', { pinyin: 'dìfang', pos: 'n' }],
      ['时候', 'momento; hora; tempo (em “quando”)', '你什么时候来？', { pinyin: 'shíhou', pos: 'n' }],
      ['爱好', 'hobby; passatempo', '我的爱好是看书。', { pinyin: 'àihào', pos: 'n' }],
      ['运动', 'esporte; exercício físico', '我最喜欢的运动是游泳。', { pinyin: 'yùndòng', pos: 'n' }],
      ['音乐', 'música', '我喜欢听中国音乐。', { pinyin: 'yīnyuè', pos: 'n' }],
      ['电影', 'filme', '周末我们去看电影。', { pinyin: 'diànyǐng', pos: 'n' }],
      ['书', 'livro', '这本书很好看。', { pinyin: 'shū', pos: 'n' }],
      ['朋友', 'amigo; amiga', '他是我最好的朋友。', { pinyin: 'péngyou', pos: 'n' }]
    ] });

  m = A.meta('zh', 'HSK2', 'zh-hsk2-u3', T5, 'grammar', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['“你最喜欢什么运动？” pergunta:', ['Qual esporte você mais gosta?', 'Você pratica esportes todos os dias?', 'Onde você pratica esportes?', 'Com quem você pratica esportes?'], 0, '什么运动 = que esporte.'],
    ['“你怎么去上班？” pergunta sobre:', ['o meio de transporte (como)', 'o horário', 'o motivo', 'a pessoa'], 0, '怎么 = como; pergunta o modo/meio.'],
    ['Qual frase pergunta “Onde você mora?”', ['你住在哪儿？', '你住什么？', '你怎么住？', '你什么时候住？'], 0, '住在哪儿 = morar onde.'],
    ['“你什么时候来？” significa:', ['Quando você vem?', 'Como você vem?', 'Por que você vem?', 'Onde você está?'], 0, '什么时候 = quando.'],
    ['Qual palavra completa “你喜欢___电影？” (que filme?)', ['哪部', '哪儿', '什么时', '怎么'], 0, '哪 + classificador 部 (filmes) = qual filme.']
  ]);
  B.fill('zh', m, [
    ['Complete com “onde”: 你住在___？', ['哪儿', '哪里'], '你住在哪儿？ = onde você mora?'],
    ['Complete com “o que”: 你周末做___？', ['什么'], '你周末做什么？ = o que você faz no fim de semana?'],
    ['Complete com “quando”: 你___时候来？', ['什么'], '什么时候 = quando.']
  ]);
  B.order('zh', m, [['Monte: “O que você faz no fim de semana?”', '你|周末|做|什么', '你周末做什么？']]);
  B.dialogue('zh', m, [
    ['— 你喜欢什么音乐？\n— ___', ['我喜欢中国音乐。', '我喜欢去中国。', '我音乐得很好。', '什么音乐吗？'], 0, 'A resposta nomeia o tipo de música: 中国音乐.'],
    ['— 你怎么去学校？\n— ___', ['我坐公共汽车去。', '我去学校很好。', '我学校怎么去。', '什么时候去？'], 0, 'A pergunta é sobre o meio de transporte; a resposta usa 坐 + veículo + 去.']
  ]);
  B.reading('zh', m, '大卫是一个大学生。他的爱好很多：他喜欢看书、听音乐和运动。他最喜欢的运动是篮球。周末，他常常和朋友去学校附近的公园打篮球，然后一起去小饭馆吃饭。他说：“北京有很多好玩的地方，我想去长城看看。”', [
    ['Qual é o esporte favorito de David?', ['Basquete.', 'Futebol.', 'Natação.', 'Corrida.'], 0, '“他最喜欢的运动是篮球.”'],
    ['O que David faz depois de jogar basquete?', ['Vai comer com os amigos num pequeno restaurante.', 'Vai para casa estudar.', 'Vai ao cinema sozinho.', 'Vai à biblioteca ler.'], 0, '“然后一起去小饭馆吃饭.”'],
    ['Onde David quer ir?', ['À Muralha da China (长城).', 'Ao cinema.', 'A um parque.', 'A uma loja.'], 0, '“我想去长城看看.”']
  ]);
  B.error('zh', m, [['你|怎么|去|学校|什么|? — qual segmento está inadequado?', 4, 'remover 什么', 'Para perguntar o meio (“como você vai à escola?”), usa-se 怎么 e não 什么: 你怎么去学校？']]);
  B.short('zh', m, [['Explique em português a diferença entre 怎么 e 什么.', ['怎么 = como (modo); 什么 = o que (coisa)', '怎么 pergunta o modo; 什么 pergunta o objeto', '怎么 = como; 什么 = o que'], '怎么 pergunta o modo/como; 什么 pergunta o objeto/o que.']]);
  B.pinyinQ('zh', m, [['Qual é o pinyin de “什么”?', ['shénme', 'shěnme', 'shénmè', 'shēnme'], 0, '什么 = shénme (o segundo é tom neutro).']]);
  B.tf('zh', m, [['“哪” (nǎ) pede escolha dentro de um conjunto (“qual”).', true, '哪 = qual; costuma vir com classificador: 哪个, 哪本, 哪部.']]);

  A.lesson('zh', { level: 'HSK2', unitId: 'zh-hsk2-u3', topic: T6, area: 'listening',
    objective: 'Compreender perguntas e frases curtas orais, reconhecendo tons e palavras-chave na escuta.',
    explanation: 'Na escuta em mandarim, apoie-se em três pistas: (1) os tons e o ritmo — perguntas com 吗/呢 têm entonação final levemente ascendente; (2) as palavras interrogativas (什么, 怎么, 哪儿, 谁), que indicam o que está sendo perguntado; (3) o contexto: identifique primeiro o verbo ou o tema (吃饭, 买书, 看电影, 去学校) e depois os detalhes. Verbos e termos úteis: 听 (ouvir), 说 (falar), 话 (fala/palavras), 声音 (som/voz), 听写 (ditado), 练习 (praticar), 问题 (pergunta/problema), 回答 (responder), 意思 (significado), 句子 (frase). Ao ouvir um ditado, escreva primeiro o que tiver certeza e complete depois; releia verificando os traços.',
    tip: 'Ative o áudio em velocidade normal mais de uma vez. Na segunda escuta, tente reconhecer a frase inteira por blocos, sem traduzir palavra por palavra.',
    examples: [['— 你听写了吗？ — 还沒。', '— Você fez o ditado? — Ainda não.'], ['请回答我的问题。', 'Por favor, responda à minha pergunta.'], ['这个词是什么意思？', 'O que significa esta palavra?']],
    vocab: [
      ['听', 'ouvir; escutar', '请听这个句子。', { pinyin: 'tīng', pos: 'v' }],
      ['说', 'falar; dizer', '请说慢一点。', { pinyin: 'shuō', pos: 'v' }],
      ['话', 'fala; palavras; língua falada', '他说的话很清楚。', { pinyin: 'huà', pos: 'n' }],
      ['声音', 'som; voz', '她的声音很好听。', { pinyin: 'shēngyīn', pos: 'n' }],
      ['听写', 'ditado', '今天我们有听写。', { pinyin: 'tīngxiě', pos: 'n/v' }],
      ['练习', 'praticar; exercício', '每天练习中文很重要。', { pinyin: 'liànxí', pos: 'v/n' }],
      ['问题', 'pergunta; problema', '我有一个问题。', { pinyin: 'wèntí', pos: 'n' }],
      ['回答', 'responder; resposta', '请回答老师的问题。', { pinyin: 'huídá', pos: 'v/n' }],
      ['意思', 'significado; sentido', '这个词是什么意思？', { pinyin: 'yìsi', pos: 'n' }],
      ['句子', 'frase', '这个句子很长。', { pinyin: 'jùzi', pos: 'n' }]
    ] });

  m = A.meta('zh', 'HSK2', 'zh-hsk2-u3', T6, 'listening', { skill: 'listening' });
  B.mcq('zh', m, [
    ['Ouça e responda: o que a pessoa quer?', ['Chá.', 'Café.', 'Água.', 'Leite.'], 0, 'O áudio diz 我想喝茶 = quero beber chá.', { audio: '我想喝茶。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e responda: quem é ele?', ['Meu professor.', 'Meu irmão.', 'Meu amigo.', 'Meu pai.'], 0, 'O áudio diz 他是我的老师 = ele é meu professor.', { audio: '他是我的老师。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e responda: o que a pessoa pergunta?', ['Que horas são.', 'Onde fica a escola.', 'Quanto custa o livro.', 'Qual é o seu nome.'], 0, 'O áudio diz 现在几点？ = que horas são?', { audio: '现在几点？', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e responda: onde eles vão?', ['Ao cinema.', 'À escola.', 'Ao mercado.', 'Ao restaurante.'], 0, 'O áudio diz 我们去看电影 = vamos ver um filme.', { audio: '我们去看电影。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e responda: o que significa 好吃?', ['Gostoso (comida).', 'Bonito de ver.', 'Fácil de fazer.', 'Caro.'], 0, 'O áudio diz 这个菜很好吃 = este prato é muito gostoso.', { audio: '这个菜很好吃。', type: 'listen', hideTranscript: true, skill: 'listening' }]
  ]);
  B.dictation('zh', m, [
    ['我每天七点起床。', 'Ditado: 我每天七点起床 (eu me levanto às sete todos os dias).'],
    ['他喜欢吃中国菜。', 'Ditado: 他喜欢吃中国菜 (ele gosta de comer comida chinesa).']
  ]);
  B.tone('zh', m, [
    ['Na frase 我买苹果 (wǒ mǎi píngguǒ), qual é o tom de 买 (mǎi)?', ['3º tom', '1º tom', '2º tom', '4º tom'], 0, '买 = mǎi, 3º tom.'],
    ['Qual par forma um par mínimo de tons (mesma sílaba, tons diferentes)?', ['mā / mǎ', 'mā / mī', 'hǎo / nǐ', 'shū / shí'], 0, 'mā e mǎ têm a mesma sílaba “ma” com 1º e 3º tons: significados diferentes.']
  ]);
  B.match('zh', m, [['Associe cada tom à sua marca no pinyin:', '1º tom=marca plana (ā);2º tom=acento agudo (á);3º tom=caron (ǎ);4º tom=acento grave (à)', 'Marcas dos quatro tons.']]);
  B.fill('zh', m, [
    ['Complete: 请___ (escutar) com atenção.', ['听'], '听 = ouvir/escutar.'],
    ['Complete: 这个词是什么___？ (significado)', ['意思'], '意思 = significado: 这个词是什么意思？']
  ]);
  B.mcq('zh', m, [['Se você ouve “你去哪儿？” numa conversa, o que você deve responder?', ['Um lugar (por exemplo: 我去学校).', 'Uma hora (por exemplo: 七点).', 'Um preço (por exemplo: 五块).', 'Um nome (por exemplo: 我叫安娜).'], 0, '去哪儿 pergunta o lugar; responda com 我去/去 + lugar.', { area: 'grammar', skill: 'grammar' }]]);
  B.short('zh', m, [['Responda em português: por que os tons são importantes no mandarim?', ['porque mudam o significado das palavras', 'a mesma sílaba com tons diferentes pode ter significados diferentes'], 'O tom diferencia significados: 妈 mãe, 马 cavalo, 骂 xingar.']]);
  B.tf('zh', m, [['O tom neutro é mais curto e fraco que os tons plenos.', true, 'O tom neutro é átono e breve.'], ['No pinyin, o 3º tom é marcado com acento agudo (á).', false, 'O 3º tom usa o caron (ǎ); o acento agudo marca o 2º tom.']]);
  B.speak('zh', m, [['Em 20 segundos, leia em voz alta os quatro tons da sílaba “ma” (mā, má, mǎ, mà) e depois diga uma palavra conhecida para cada tom (妈, 麻, 马, 骂).', 'mā — 妈妈 (mãe); má — 麻; mǎ — 马 (cavalo); mà — 骂 (xingar).', 'Mantenha o 1º tom alto e plano, o 2º subindo, o 3º baixo e longo, o 4º descendo com firmeza.']]);

  window.AOBA_ZH_HSK2_TOPICS = { T1: T1, T2: T2, T3: T3, T4: T4, T5: T5, T6: T6 };
})();
