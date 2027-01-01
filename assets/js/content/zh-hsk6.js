/* AOBA — Mandarim HSK6 (HSK 2.0): gramática avançada, matizes, 成语, registro formal, léxico especializado e produção avançada. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  const T1 = 'Gramática avançada e matizes';
  const T2 = 'Idiomatismos (成语) e registro formal';
  const T3 = 'Vocabulário especializado';
  const T4 = 'Compreensão e produção avançadas';

  /* ================= HSK6 · UNIDADE 1 ================= */

  A.lesson('zh', { level: 'HSK6', unitId: 'zh-hsk6-u1', topic: T1, area: 'grammar',
    objective: 'Usar conectores e estruturas avançadas (然而, 尽管, 即使, 无论, 除非, 与其…不如…) para expressar matizes de concessão, condição, comparação e conclusão.',
    explanation: 'Concessão: 尽管 (jǐnguǎn, embora/apesar de — fato real: 尽管下着大雨，他还是来了) e 即使 (jíshǐ, mesmo que — hipótese: 即使很困难，我也不会放弃). Condição: 无论/不管…都/也… (não importa o quê…): 无论多忙，他每天都会运动; 除非…否则… (a menos que… caso contrário…): 除非你道歉，否则他不会原谅你. Contraste: 然而 (rán’ér, no entanto/contudo, mais formal que 但是). Adição enfática: 并且 (bìngqiě, além disso/e), 况且/何况 (além do mais / quanto mais…): 大人都做不到，何况孩子呢？. Comparação de preferência: 与其 A，不如 B (mais vale B do que A): 与其在家里等，不如出去走走. Outros matizes: 难免 (nánmiǎn, é inevitável), 毕竟 (bìjìng, afinal de contas), 未免 (wèimiǎn, um tanto/demasiadamente), 简直 (jiǎnzhí, simplesmente).',
    tip: 'A diferença entre 尽管 e 即使: 尽管 apresenta um fato que realmente aconteceu; 即使 apresenta uma hipótese, mesmo que não seja real. Ambos costumam vir com 还是/也/都 na segunda parte.',
    examples: [['尽管下着大雨，他还是准时到了。', 'Embora estivesse chovendo forte, ele chegou na hora.'], ['无论多忙，他每天都会运动。', 'Não importa o quão ocupado esteja, ele pratica exercício todos os dias.'], ['与其在家里等，不如出去走走。', 'Mais vale sair para dar uma volta do que ficar esperando em casa.']],
    vocab: [
      ['然而', 'no entanto; contudo (formal)', '他很努力，然而结果并不理想。', { pinyin: 'rán’ér', pos: 'conj' }],
      ['尽管', 'embora; apesar de (fato real)', '尽管下着大雨，他还是准时到了。', { pinyin: 'jǐnguǎn', pos: 'conj' }],
      ['即使', 'mesmo que; ainda que (hipótese)', '即使很困难，我也不会放弃。', { pinyin: 'jíshǐ', pos: 'conj' }],
      ['无论', 'não importa; qualquer que', '无论多忙，他每天都会运动。', { pinyin: 'wúlùn', pos: 'conj' }],
      ['除非', 'a menos que; salvo se', '除非你道歉，否则他不会原谅你。', { pinyin: 'chúfēi', pos: 'conj' }],
      ['并且', 'além disso; e', '她聪明并且努力。', { pinyin: 'bìngqiě', pos: 'conj' }],
      ['与其', 'mais vale… (do que); em vez de', '与其在家里等，不如出去走走。', { pinyin: 'yǔqí', pos: 'conj' }],
      ['不如', 'é melhor… (do que); não é tão bom quanto', '今天不如昨天热。', { pinyin: 'bùrú', pos: 'v/conj' }],
      ['难免', 'é inevitável; dificilmente se evita', '第一次失败是难免的。', { pinyin: 'nánmiǎn', pos: 'adj' }],
      ['毕竟', 'afinal de contas; no fim das contas', '他毕竟还是个孩子。', { pinyin: 'bìjìng', pos: 'adv' }],
      ['何况', 'quanto mais; muito menos', '大人都做不到，何况孩子呢？', { pinyin: 'hékuàng', pos: 'conj' }]
    ] });

  A.lesson('zh', { level: 'HSK6', unitId: 'zh-hsk6-u1', topic: T2, area: 'vocabulary',
    objective: 'Reconhecer e usar 成语 (expressões idiomáticas de quatro caracteres) e adequar o registro ao contexto formal.',
    explanation: '成语 (chéngyǔ) são expressões fixas, geralmente de quatro caracteres, muitas vezes com origem histórica ou literária. Exemplos frequentes: 一举两得 (yìjǔ liǎngdé, alcançar dois objetivos com uma ação), 入乡随俗 (rùxiāng suísú, adaptar-se aos costumes do lugar), 半途而废 (bàntú’érfèi, abandonar no meio do caminho), 坚持不懈 (jiānchí búxiè, perseverar sem desistir), 实事求是 (shíshì qiúshì, basear-se nos fatos; ser objetivo), 众所周知 (zhòngsuǒzhōuzhī, como todos sabem), 总而言之 (zǒng’éryánzhī, em suma; em resumo), 一模一样 (yìmú yíyàng, idênticos), 自相矛盾 (zìxiāng máodùn, contradizer-se), 画蛇添足 (huàshé tiānzú, estragar por acrescentar algo desnecessário). Registro formal: prefira 然而, 因此, 综上所述, 众所周知, 显而易见 a gírias e expressões coloquiais (特别棒, 超级, 啥).',
    tip: '成语 não se alteram: não troque caracteres nem a ordem. Em textos formais, use um ou dois 成语 bem empregados; em excesso, o texto fica artificial.',
    examples: [['坐地铁去上班，既能锻炼身体，又能省钱，真是一举两得。', 'Ir de metrô ao trabalho exercita o corpo e economiza dinheiro: é matar dois coelhos com uma cajadada.'], ['到了一个新的国家，我们应该入乡随俗。', 'Ao chegar a um novo país, devemos fazer como os locais.'], ['做研究要实事求是，不能凭空想象。', 'A pesquisa deve se basear nos fatos, não na imaginação.']],
    vocab: [
      ['一举两得', 'alcançar dois objetivos com uma só ação; matar dois coelhos com uma cajadada', '骑车上班既能锻炼又能省钱，一举两得。', { pinyin: 'yìjǔ liǎngdé', pos: 'idiom' }],
      ['入乡随俗', 'adaptar-se aos costumes do lugar; “onde fores, faz como os de lá”', '到了新地方，要入乡随俗。', { pinyin: 'rùxiāng suísú', pos: 'idiom' }],
      ['半途而废', 'abandonar/desistir no meio do caminho', '学习不能半途而废。', { pinyin: 'bàntú’érfèi', pos: 'idiom' }],
      ['坚持不懈', 'perseverar sem desistir', '只要坚持不懈，就会成功。', { pinyin: 'jiānchí búxiè', pos: 'idiom' }],
      ['实事求是', 'basear-se nos fatos; ser objetivo e realista', '解决问题要实事求是。', { pinyin: 'shíshì qiúshì', pos: 'idiom' }],
      ['众所周知', 'como é sabido por todos', '众所周知，教育非常重要。', { pinyin: 'zhòngsuǒzhōuzhī', pos: 'idiom' }],
      ['总而言之', 'em suma; em resumo', '总而言之，健康最重要。', { pinyin: 'zǒng’éryánzhī', pos: 'idiom/conj' }],
      ['一模一样', 'idênticos; exatamente iguais', '这两个杯子一模一样。', { pinyin: 'yìmú yíyàng', pos: 'idiom' }],
      ['自相矛盾', 'contradizer-se; autocontraditório', '他的说法前后自相矛盾。', { pinyin: 'zìxiāng máodùn', pos: 'idiom' }],
      ['画蛇添足', 'estragar por acrescentar algo desnecessário', '文章已经很完整，再加一段就画蛇添足了。', { pinyin: 'huàshé tiānzú', pos: 'idiom' }]
    ] });

  let m = A.meta('zh', 'HSK6', 'zh-hsk6-u1', T1, 'grammar', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['“尽管下着大雨，他还是准时到了” significa:', ['Embora estivesse chovendo forte, ele chegou na hora.', 'Porque chovia forte, ele chegou atrasado.', 'Ele chegou na hora porque não chovia.', 'Se chover, ele não vem.'], 0, '尽管…还是… = embora… ainda assim….'],
    ['“无论多忙，他每天都会运动” significa:', ['Não importa o quão ocupado esteja, ele pratica exercício todos os dias.', 'Ele está tão ocupado que parou de fazer exercício.', 'Ele só faz exercício quando está livre.', 'Ele faz exercício uma vez por semana.'], 0, '无论…都… = não importa… sempre….'],
    ['A estrutura “与其 A，不如 B” significa:', ['mais vale B do que A', 'se A, então B', 'porque A, portanto B', 'embora A, mas B'], 0, '与其…不如… expressa preferência por B em relação a A.'],
    ['“除非你道歉，否则他不会原谅你” significa:', ['A menos que você peça desculpas, ele não vai perdoar você.', 'Se você pedir desculpas, ele não vai perdoar.', 'Porque você pediu desculpas, ele perdoou.', 'Embora você não peça desculpas, ele perdoa.'], 0, '除非…否则… = a menos que… caso contrário….'],
    ['Em “他毕竟还是个孩子”, 毕竟 indica:', ['afinal de contas / afinal ele ainda é criança', 'condição', 'comparação', 'finalidade'], 0, '毕竟 = afinal de contas, considerando todas as circunstâncias.'],
    ['Qual é a diferença entre 尽管 e 即使?', ['尽管 apresenta um fato real; 即使 introduz uma hipótese (mesmo que).', '尽管 introduz hipótese; 即使 apresenta um fato real.', 'Os dois são sinônimos exatos em todos os contextos.', '尽管 é usado apenas no passado; 即使, apenas no futuro.'], 0, '尽管 + fato; 即使 + hipótese.'],
    ['“大人都做不到，何况孩子呢？” significa:', ['Até adultos não conseguem; quanto mais uma criança!', 'Adultos conseguem, e crianças também.', 'As crianças conseguem melhor que os adultos.', 'Ninguém tentou, mas as crianças vão tentar.'], 0, '何况 = quanto mais/muito menos.']
  ]);
  B.fill('zh', m, [
    ['Complete com “é inevitável”: 第一次失败是___的。', ['难免'], '难免 = inevitável.'],
    ['Complete: ___使很困难，我也不会放弃。 (mesmo que)', ['即使'], '即使…也… = mesmo que… ainda assim….'],
    ['Complete: ___在家里等，不如出去走走。 (mais vale… do que)', ['与其'], '与其…不如… = mais vale… do que….']
  ]);
  B.rewrite('zh', m, [['Una com 尽管…还是: 下着大雨。他准时到了。', ['尽管下着大雨，他还是准时到了', '尽管下着大雨他还是准时到了', '尽管下大雨，他还是准时到了'], '尽管 + fato + 还是 + resultado contrário ao esperado.']]);
  B.order('zh', m, [['Monte: “Não importa o quão ocupado esteja, ele pratica exercício todos os dias.”', '无论|多|忙|他|每天|都|运动', '无论多忙他每天都运动。']]);
  B.translate('zh', m, [['Traduza: “Não importa quão difícil seja, eu quero tentar.”', ['无论多难，我都想试试', '无论多难我都想试试', '不管多难，我都想试试', '无论多么难，我都想试试'], '无论/不管…都… + 想试试 (quero tentar).']]);
  B.error('zh', m, [['与其|在|家里|等|，|所以|出去|走走|。 — qual conector está inadequado?', 5, '不如', 'A estrutura de preferência é 与其…不如…, não 所以.']]);
  B.tf('zh', m, [
    ['“即使…也…” expressa concessão hipotética (mesmo que… ainda assim).', true, '即使 introduz hipótese; 也/还是 na segunda parte.'],
    ['“然而” é um conector formal de contraste, equivalente a “no entanto”.', true, '然而 = no entanto/contudo (mais formal que 但是).'],
    ['Em “除非你道歉，否则…”, 除非 introduz uma condição necessária.', true, '除非 = a menos que/só se.']
  ]);
  B.short('zh', m, [['Explique em português a diferença entre 尽管 e 即使.', ['尽管 = embora/apesar de (fato real); 即使 = mesmo que (hipótese)', '尽管 fato real; 即使 hipótese'], '尽管 apresenta fato; 即使 apresenta hipótese.']]);
  B.character('zh', m, [
    ['Em 难免, qual caractere significa “evitar; isentar”?', ['免', '难', '虽', '然'], 0, '免 (miǎn) = evitar/isentar; 难免 = inevitável.'],
    ['Qual caractere em 即使 significa “fazer/ordem”?', ['使', '即', '难', '免'], 0, '使 (shǐ) = fazer/mandar; 即使 = mesmo que.']
  ]);
  B.match('zh', m, [['Associe o conector à função:', '然而=contraste formal;除非=condição necessária;毕竟=afinal de contas;何况=quanto mais', 'Matizes dos conectores.']]);
  B.pron('zh', m, [['Na frase “无论多忙，他每天都会运动”, onde costuma cair a ênfase principal?', ['em “多忙”, o foco da concessão', 'na primeira sílaba de “无论”', 'no “他”', 'no “了”'], 0, 'O contraste concessivo coloca foco em 多忙, com pico melódico nessa parte.']]);

  m = A.meta('zh', 'HSK6', 'zh-hsk6-u1', T2, 'vocabulary', { skill: 'vocabulary' });
  B.mcq('zh', m, [
    ['“一举两得” significa:', ['alcançar dois objetivos com uma só ação', 'fazer duas coisas erradas', 'desistir no meio do caminho', 'falar duas línguas'], 0, 'Uma ação, dois benefícios.'],
    ['“入乡随俗” significa:', ['adaptar-se aos costumes do lugar onde se está', 'viajar sem dinheiro', 'mudar de casa com frequência', 'seguir as regras apenas em casa'], 0, 'Onde fores, faz como os de lá.'],
    ['“半途而废” é o oposto de:', ['坚持不懈', '一模一样', '众所周知', '一举两得'], 0, '半途而废 = abandonar no meio; 坚持不懈 = perseverar.'],
    ['Se um texto diz “总而言之”, o autor está:', ['resumindo/concluindo', 'dando um exemplo', 'contradizendo-se', 'fazendo uma pergunta'], 0, '总而言之 = em suma/em resumo.'],
    ['“他的文章前后自相矛盾” significa:', ['O artigo dele se contradiz do início ao fim.', 'O artigo dele é muito claro.', 'O artigo dele está bem resumido.', 'O artigo dele é curto.'], 0, '自相矛盾 = autocontraditório.'],
    ['“画蛇添足” é usado quando alguém:', ['estraga algo por acrescentar detalhes desnecessários', 'faz algo muito bem', 'desiste no meio', 'copia o trabalho de outro'], 0, '画蛇添足 = acrescentar pés à cobra, estragando.'],
    ['“这两个杯子一模一样” significa:', ['Estes dois copos são exatamente iguais.', 'Estes dois copos são muito diferentes.', 'Estes dois copos estão quebrados.', 'Estes dois copos são novos.'], 0, '一模一样 = idênticos.']
  ]);
  B.fill('zh', m, [
    ['Complete o 成语: 坚持不___，就会成功。 (perseverar sem desistir)', ['懈'], '坚持不懈 = perseverar sem desistir.'],
    ['Complete o 成语: ___所周知，教育很重要。 (como é sabido por todos)', ['众'], '众所周知 = como todos sabem.'],
    ['Complete o 成语: 到了新地方，要入___随俗。 (adaptar-se aos costumes locais)', ['乡'], '入乡随俗 = adaptar-se aos costumes do lugar.']
  ]);
  B.translate('zh', m, [['Traduza a ideia usando um 成语: “Onde fores, faz como os de lá.”', ['入乡随俗', '入乡随俗。', '入乡随俗。到了新地方要入乡随俗'], '入乡随俗 resume a ideia de se adaptar aos costumes locais.']]);
  B.rewrite('zh', m, [['Reescreva em registro formal com 众所周知: 大家都知道，这个问题很重要。', ['众所周知，这个问题很重要', '众所周知这个问题很重要', '众所周知，这个问题非常重要', '众所周知这个问题非常重要'], '众所周知 substitui “todos sabem” em registro formal.']]);
  B.order('zh', m, [['Monte: “Devemos resolver o problema com base nos fatos.”', '我们|应该|实事求是|地|解决|问题', '我们应该实事求是地解决问题。']]);
  B.short('zh', m, [['O que significa 半途而废?', ['abandonar/desistir no meio do caminho', 'desistir no meio', 'parar no meio do caminho'], '半途而废 = abandonar no meio do caminho.']]);
  B.tf('zh', m, [['Muitos 成语 têm quatro caracteres e carregam uma história ou metáfora.', true, 'Os 成语 são expressões fixas, geralmente de quatro caracteres.'], ['Num registro formal, gírias como “超级棒” são preferíveis a “令人印象深刻”.', false, 'Em registro formal, prefira expressões como 令人印象深刻; gírias são informais.'], ['“一举两得” pode ser usado quando uma ação gera dois benefícios.', true, 'Uma ação, dois resultados positivos.']]);
  B.character('zh', m, [
    ['Em 坚持不懈, qual caractere significa “relaxar/afrouxar”?', ['懈', '坚', '持', '不'], 0, '懈 (xiè) = relaxar/afrouxar; 不懈 = sem trégua.'],
    ['Qual caractere em 一举两得 significa “obter/conseguir”?', ['得', '举', '两', '一'], 0, '得 (dé) = obter; 一举两得 = uma ação, dois ganhos.'],
    ['Qual é o radical do caractere 论?', ['讠 (palavra/fala)', '亻 (pessoa)', '木 (madeira)', '氵 (água)'], 0, '论 tem o radical 讠 (forma simplificada de 言, palavra).']
  ]);
  B.match('zh', m, [['Associe o 成语 ao sentido:', '一举两得=dois objetivos com uma ação;入乡随俗=adaptar-se aos costumes;半途而废=desistir no meio;实事求是=basear-se nos fatos', 'Sentidos dos 成语.']]);
  B.discursive('zh', m, [['Escreva um texto curto em mandarim (120–160 caracteres) sobre o tema: “Para aprender uma língua, o mais importante é a perseverança.” Use pelo menos dois conectores formais e um 成语.', '学习外语最重要的不是聪明，而是坚持不懈。刚开始学习中文的时候，我常常觉得声调和汉字太难，难免想放弃。然而，只要每天练习半个小时，就会慢慢进步。即使工作很忙，我也坚持听课文、读句子。总而言之，学习不能半途而废，也不能急于求成。只要把每天的小进步积累起来，最后的成果一定会令人满意。', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie uso de conectores formais, 成语, coerência e correção dos caracteres.']]);

  /* ================= HSK6 · UNIDADE 2 ================= */

  A.lesson('zh', { level: 'HSK6', unitId: 'zh-hsk6-u2', topic: T3, area: 'vocabulary',
    objective: 'Compreender e usar vocabulário especializado de direito, economia, gestão, ciência e temas sociais em contexto formal.',
    explanation: 'Nível HSK6 exige léxico de áreas especializadas. Direito e cidadania: 法律 (fǎlǜ, lei/direito), 权利 (quánlì, direito), 义务 (yìwù, dever/obrigação), 制度 (zhìdù, sistema/instituição). Governo e gestão: 政策 (zhèngcè, política), 措施 (cuòshī, medida), 效率 (xiàolǜ, eficiência), 质量 (zhìliàng, qualidade). Economia e recursos: 资源 (zīyuán, recursos), 投资 (tóuzī, investimento/investir), 竞争 (jìngzhēng, competição), 创新 (chuàngxīn, inovação), 风险 (fēngxiǎn, risco). Pesquisa: 研究 (yánjiū, pesquisar/pesquisa). Observe combinações fixas: 采取措施 (adotar medidas), 提高效率 (aumentar a eficiência), 保证质量 (garantir a qualidade), 保护资源 (proteger os recursos), 吸引投资 (atrair investimentos), 面对竞争 (enfrentar a competição), 承担风险 (assumir riscos). Em textos formais, prefira essas colocações a palavras isoladas.',
    tip: 'Aprenda o termo junto com o verbo que o acompanha: 采取措施, 提高效率, 保证质量, 吸引投资. Isso evita traduções literais do português.',
    examples: [['为了保护环境，政府采取了一系列措施。', 'Para proteger o meio ambiente, o governo adotou uma série de medidas.'], ['这家公司重视创新，愿意投资新技术的研发。', 'Esta empresa valoriza a inovação e está disposta a investir em pesquisa e desenvolvimento de novas tecnologias.'], ['市场竞争越来越激烈，企业必须提高效率和质量。', 'A competição no mercado está cada vez mais acirrada; as empresas precisam aumentar a eficiência e a qualidade.']],
    vocab: [
      ['法律', 'lei; direito (campo jurídico)', '法律保护每个人的权利。', { pinyin: 'fǎlǜ', pos: 'n' }],
      ['权利', 'direito (de uma pessoa)', '每个公民都有受教育的权利。', { pinyin: 'quánlì', pos: 'n' }],
      ['义务', 'dever; obrigação', '保护环境是每个人的义务。', { pinyin: 'yìwù', pos: 'n' }],
      ['制度', 'sistema; instituição; regime', '这家公司有严格的管理制度。', { pinyin: 'zhìdù', pos: 'n' }],
      ['政策', 'política; diretriz (governamental)', '政府推出了新的环保政策。', { pinyin: 'zhèngcè', pos: 'n' }],
      ['措施', 'medida; providência', '学校采取了很多措施帮助学生。', { pinyin: 'cuòshī', pos: 'n' }],
      ['效率', 'eficiência', '新机器提高了工作效率。', { pinyin: 'xiàolǜ', pos: 'n' }],
      ['质量', 'qualidade', '这家工厂的产品质量很好。', { pinyin: 'zhìliàng', pos: 'n' }],
      ['资源', 'recursos', '水是重要的自然资源。', { pinyin: 'zīyuán', pos: 'n' }],
      ['投资', 'investir; investimento', '他们决定投资新能源项目。', { pinyin: 'tóuzī', pos: 'v/n' }],
      ['竞争', 'competição; competir', '市场竞争越来越激烈。', { pinyin: 'jìngzhēng', pos: 'n/v' }],
      ['创新', 'inovação; inovar', '科技创新改变了我们的生活。', { pinyin: 'chuàngxīn', pos: 'n/v' }],
      ['风险', 'risco', '投资有风险，需要谨慎。', { pinyin: 'fēngxiǎn', pos: 'n' }],
      ['研究', 'pesquisar; pesquisa; estudar', '科学家正在研究这个问题。', { pinyin: 'yánjiū', pos: 'v/n' }]
    ] });

  m = A.meta('zh', 'HSK6', 'zh-hsk6-u2', T3, 'vocabulary', { skill: 'vocabulary' });
  B.mcq('zh', m, [
    ['“保护环境是每个公民的义务” significa:', ['Proteger o meio ambiente é dever de cada cidadão.', 'Proteger o meio ambiente é um direito de cada cidadão.', 'Proteger o meio ambiente é opcional para os cidadãos.', 'O governo é o único responsável pelo meio ambiente.'], 0, '义务 = dever/obrigação; 权利 = direito.'],
    ['Qual verbo combina naturalmente com 措施 (medidas)?', ['采取', '提高', '吸引', '面对'], 0, 'Colocação fixa: 采取措施 = adotar medidas.'],
    ['“这家工厂的产品质量很好” significa:', ['A qualidade dos produtos desta fábrica é muito boa.', 'A quantidade de produtos desta fábrica é grande.', 'Os produtos desta fábrica são baratos.', 'A fábrica produz muito rapidamente.'], 0, '质量 = qualidade; 数量 = quantidade.'],
    ['O que significa 效率?', ['eficiência', 'eficácia', 'qualidade', 'esforço'], 0, '效率 (xiàolǜ) = eficiência.'],
    ['“投资有风险，需要谨慎” significa:', ['Investir envolve riscos; é preciso cautela.', 'Investir não tem riscos; pode fazer sem cuidado.', 'O risco é um tipo de investimento.', 'Investir sempre traz prejuízo.'], 0, '风险 = risco; 谨慎 = cauteloso.'],
    ['Qual palavra significa “recursos” (naturais, humanos etc.)?', ['资源', '资格', '资金', '资料'], 0, '资源 = recursos; 资金 = capital/fundos; 资料 = materiais/dados.'],
    ['“市场竞争越来越激烈” significa:', ['A competição no mercado está cada vez mais acirrada.', 'O mercado está cada vez mais calmo.', 'As empresas estão saindo do mercado.', 'A competição de mercado é proibida.'], 0, '竞争 = competição; 激烈 = intenso/acirrado.'],
    ['Em “这家公司重视创新”, 创新 significa:', ['inovação', 'tradição', 'publicidade', 'produção'], 0, '创新 = inovação/inovar.']
  ]);
  B.fill('zh', m, [
    ['Complete: ___ (adotar) 措施保护环境。', ['采取'], '采取措施 = adotar medidas.'],
    ['Complete: 新机器提___了工作效率。 (aumentar)', ['高'], '提高效率 = aumentar a eficiência.'],
    ['Complete: 每个公民都有受教育的权___。 (direito)', ['利'], '权利 = direito.'],
    ['Complete: 科学家正在___ (pesquisar) 这个问题。', ['研究'], '研究 = pesquisar/pesquisa.']
  ]);
  B.translate('zh', m, [
    ['Traduza: “A empresa precisa aumentar a eficiência e garantir a qualidade.”', ['公司需要提高效率，保证质量', '这家公司需要提高效率，保证质量', '公司需要提高效率保证质量', '企业需要提高效率，保证质量'], '提高效率 + 保证质量.'],
    ['Traduza para o português: 政府采取了新的环保政策。', ['O governo adotou uma nova política de proteção ambiental.', 'O governo adotou novas políticas ambientais.', 'O governo tomou uma nova política ambiental.'], '政府 = governo; 采取 = adotar; 环保政策 = política de proteção ambiental.']
  ]);
  B.order('zh', m, [['Monte: “A inovação tecnológica mudou a nossa vida.”', '科技|创新|改变|了|我们|的|生活', '科技创新改变了我们的生活。']]);
  B.match('zh', m, [['Associe o termo especializado ao português:', '法律=lei;政策=política;效率=eficiência;资源=recursos', 'Léxico especializado.']]);
  B.short('zh', m, [['Qual é a diferença entre 权利 e 义务?', ['权利 = direito (o que se pode exigir); 义务 = dever (o que se deve fazer)', '权利 é direito; 义务 é dever', 'direito e dever'], '权利 = direito; 义务 = dever/obrigação.']]);
  B.tf('zh', m, [
    ['“采取措施” é uma colocação natural em chinês formal.', true, '采取措施 = adotar medidas.'],
    ['“质量” significa quantidade.', false, '质量 = qualidade; quantidade é 数量 (shùliàng).'],
    ['“竞争力” está relacionado a 竞争 (competição).', true, '竞争 = competição; 竞争力 = competitividade.']
  ]);
  B.write('zh', m, [['Escreva em caracteres um breve texto (60–90 caracteres) sobre os desafios de uma empresa: use 竞争, 质量, 效率, 创新 e 风险.', '现在市场竞争很激烈。一家公司如果想发展，就必须提高质量和工作效率，并且重视创新。另外，投资新项目虽然有风险，但是不尝试就没有机会。政府也应该采取合适的政策帮助小企业发展。', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Verifique o uso de 竞争, 质量, 效率, 创新, 风险, 政策 e 措施.']]);

  B.reading('zh', m, '近年来，中国政府把环境保护放在越来越重要的位置，出台了一系列政策，鼓励企业发展新能源，减少污染。很多城市采取了具体措施，例如增加公共汽车和地铁线路、限制高排放汽车进入市中心等。专家指出，保护环境不仅是政府的责任，也是每个公民的义务。企业面对日益激烈的市场竞争，必须通过技术创新提高效率、保证质量，同时也要承担保护环境的社会责任。虽然新能源项目初期投资大、风险高，但从长期来看，它有利于节约资源，促进经济的可持续发展。', [
    ['Qual é a ideia central do texto?', ['A proteção ambiental envolve governo, empresas e cidadãos e exige políticas, medidas e inovação.', 'O governo deve proibir todas as empresas de produzir.', 'Os cidadãos não têm responsabilidade ambiental.', 'A energia nova não tem relação com a economia.'], 0, 'O texto trata da responsabilidade compartilhada e das ações para proteger o ambiente.'],
    ['Que medidas concretas de cidades são citadas?', ['Aumentar ônibus e metrô e restringir carros muito poluentes no centro.', 'Fechar todas as fábricas.', 'Aumentar o preço da gasolina todos os dias.', 'Proibir a construção de novas estradas.'], 0, '“增加公共汽车和地铁线路、限制高排放汽车进入市中心.”'],
    ['O que se diz sobre projetos de energia nova?', ['Têm investimento inicial alto e risco, mas ajudam a economizar recursos a longo prazo.', 'Não exigem investimento e não têm risco.', 'Prejudicam a economia a longo prazo.', 'Só funcionam em países estrangeiros.'], 0, '“初期投资大、风险高，但从长期来看，它有利于节约资源.”']
  ]);
  B.mcq('zh', m, [
    ['Ouça: o que a empresa decidiu fazer?', ['Investir em um novo projeto.', 'Fechar a fábrica.', 'Aumentar o preço dos produtos.', 'Contratar mais gerentes.'], 0, 'O áudio diz 公司决定投资一个新项目 = a empresa decidiu investir num novo projeto.', { audio: '公司决定投资一个新项目。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça: qual é o problema mencionado?', ['A qualidade dos produtos é baixa.', 'O preço dos produtos é alto.', 'A loja está fechada.', 'Não há funcionários suficientes.'], 0, 'O áudio diz 这批产品的质量有问题 = há problema na qualidade deste lote de produtos.', { audio: '这批产品的质量有问题。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça: o que aumentou?', ['A eficiência do trabalho.', 'O número de acidentes.', 'O preço dos recursos.', 'O tempo de descanso.'], 0, 'O áudio diz 新方法提高了工作效率 = o novo método aumentou a eficiência do trabalho.', { audio: '新方法提高了工作效率。', type: 'listen', hideTranscript: true, skill: 'listening' }]
  ]);
  B.dialogue('zh', m, [['— 你们公司为什么投资新能源？\\n— ___', ['因为市场竞争很激烈，我们希望通过创新降低风险，同时保护环境。', '因为新能源没有风险。', '因为投资不需要钱。', '因为市场竞争不激烈。'], 0, 'Resposta coerente com 竞争, 创新, 风险 e 环保.']]);
  B.error('zh', m, [['我们|应该|采取|措施|保护|环境|吗|。 — qual segmento está sobrando numa afirmação?', 6, 'remover 吗', 'A frase é uma afirmação com 应该; retire 吗: 我们应该采取措施保护环境。']]);
  B.rewrite('zh', m, [['Reescreva de forma mais formal usando 义务: 每个人都应该保护环境。', ['保护环境是每个人的义务', '保护环境是每个人的义务。', '每个人保护环境是义务'], '保护环境是每个人的义务 = frase formal com 义务.']]);
  B.character('zh', m, [
    ['Em 资源, qual caractere significa “origem/fonte”?', ['源', '资', '效', '率'], 0, '源 (yuán) = fonte/origem; 资源 = recursos.'],
    ['Qual caractere em 效率 significa “eficiência/rendimento”?', ['效', '率', '质', '量'], 0, '效 (xiào) = efeito/eficácia; 效率 = eficiência.']
  ]);
  B.pinyinQ('zh', m, [['Qual é o pinyin de “政策”?', ['zhèngcè', 'zhēngcè', 'zhèngcě', 'zhèngzé'], 0, '政策 = zhèngcè.']]);
  B.speak('zh', m, [['Em 35 segundos, explique em mandarim por que as empresas devem investir em inovação. Use 竞争, 效率, 质量 e 风险.', '现在市场竞争越来越激烈。企业如果想发展，就必须重视创新。创新可以提高效率，保证质量，也能帮助公司节约资源。虽然投资新技术有风险，但是不创新就会失去竞争力。因此，我认为投资创新是必要的。', 'Use conectores 如果…就…, 虽然…但是… e 因此.']]);
  B.pron('zh', m, [['Na expressão 采取措施 (cǎiqǔ cuòshī), qual é o tom de 采?', ['3º tom', '1º tom', '2º tom', '4º tom'], 0, '采 = cǎi (3º tom); 采取 = cǎiqǔ.']]);

  A.lesson('zh', { level: 'HSK6', unitId: 'zh-hsk6-u2', topic: T4, area: 'reading',
    objective: 'Compreender textos argumentativos avançados e produzir resumos, textos acadêmicos e apresentações orais com registro adequado.',
    explanation: 'Leitura avançada exige distinguir tese, argumentos, evidências, contra-argumentos e conclusão. Termos úteis: 概括 (gàikuò, resumir/sintetizar), 归纳 (guīnà, induzir/agrupar), 推理 (tuīlǐ, raciocínio/inferência), 论证 (lùnzhèng, argumentar/argumentação), 阐述 (chǎnshù, expor detalhadamente), 评价 (píngjià, avaliar/avaliação), 质疑 (zhìyí, questionar), 反驳 (fǎnbó, refutar), 协商 (xiéshāng, negociar), 倡议 (chàngyì, propor/iniciativa), 假设 (jiǎshè, hipótese), 验证 (yànzhèng, verificar), 文献 (wénxiàn, literatura), 综述 (zōngshù, revisão/resumo). Estruturas de texto acadêmico: 引言 (introdução) → 文献综述 → 研究方法 → 结果与分析 → 结论. Fórmulas úteis: 本文旨在… (este artigo visa…), 根据…的数据 (segundo os dados de…), 研究结果表明… (os resultados indicam…), 值得注意的是… (vale notar que…), 综上所述… (em suma…). Produção oral: adapte o registro ao público, use conectores explícitos e responda a perguntas com honestidade (“这一点我还没有研究，不过…”).',
    tip: 'Ao resumir, não copie frases inteiras: identifique a ideia central e as etapas do argumento e reescreva com suas palavras.',
    examples: [['本文旨在分析城市交通拥堵的主要原因。', 'Este artigo tem como objetivo analisar as principais causas do congestionamento urbano.'], ['研究结果表明，新政策有效减少了污染。', 'Os resultados da pesquisa indicam que a nova política reduziu efetivamente a poluição.'], ['综上所述，我们需要进一步验证这个假设。', 'Em suma, precisamos verificar melhor esta hipótese.']],
    vocab: [
      ['概括', 'resumir; sintetizar; generalizar', '请用一句话概括文章的主要内容。', { pinyin: 'gàikuò', pos: 'v' }],
      ['归纳', 'induzir; agrupar; resumir em tópicos', '我们可以把这些观点归纳为三点。', { pinyin: 'guīnà', pos: 'v' }],
      ['推理', 'raciocínio; inferir; deduzir', '根据这些事实，我们可以进行合理的推理。', { pinyin: 'tuīlǐ', pos: 'n/v' }],
      ['论证', 'argumentar; argumentação; demonstrar', '作者用数据来论证自己的观点。', { pinyin: 'lùnzhèng', pos: 'v/n' }],
      ['阐述', 'expor; explicar em detalhe', '他清楚地阐述了研究的目的。', { pinyin: 'chǎnshù', pos: 'v' }],
      ['评价', 'avaliar; avaliação', '老师对这篇文章的评价很高。', { pinyin: 'píngjià', pos: 'v/n' }],
      ['质疑', 'questionar; duvidar de; contestar', '有人质疑这个结论是否可靠。', { pinyin: 'zhìyí', pos: 'v' }],
      ['反驳', 'refutar; rebater', '他用事实反驳了对方的观点。', { pinyin: 'fǎnbó', pos: 'v' }],
      ['协商', 'negociar; consultar; chegar a acordo', '双方通过协商解决了问题。', { pinyin: 'xiéshāng', pos: 'v' }],
      ['倡议', 'propor; iniciativa; apelo', '他倡议大家减少使用塑料。', { pinyin: 'chàngyì', pos: 'v/n' }],
      ['假设', 'hipótese; supor', '这个假设还需要进一步验证。', { pinyin: 'jiǎshè', pos: 'n/v' }],
      ['验证', 'verificar; validar', '我们需要用实验验证这个想法。', { pinyin: 'yànzhèng', pos: 'v' }],
      ['文献', 'literatura; documentos; referências', '写论文以前要阅读相关文献。', { pinyin: 'wénxiàn', pos: 'n' }],
      ['综述', 'revisão; panorama; resumo integrador', '这篇综述介绍了最近十年的研究。', { pinyin: 'zōngshù', pos: 'n' }]
    ] });

  m = A.meta('zh', 'HSK6', 'zh-hsk6-u2', T4, 'reading', { skill: 'reading' });
  B.reading('zh', m, '近年来，不少研究者提出，人工智能将在未来二十年深刻改变教育。支持者认为，智能系统可以根据每个学生的学习情况提供个性化练习，帮助教师节省批改时间，并通过数据分析发现学生的问题。然而，也有学者对此提出质疑。他们指出，过度依赖算法可能削弱学生独立思考和推理的能力，而且系统收集的大量学习数据也带来了隐私保护的问题。作者认为，争论的关键不在于是否使用人工智能，而在于如何使用。他倡议学校在引入新技术以前，先明确教育目标，并通过长期实验验证新方法的效果。学校、教师、家长和学生应该共同协商，制定合理的使用规则。文章最后总结道：“技术是工具，教育的中心始终是人。”', [
    ['Qual é o tema central do texto?', ['O uso da inteligência artificial na educação e a necessidade de usá-la com critério.', 'A história da educação na China.', 'Como os professores devem ser substituídos por máquinas.', 'Os benefícios econômicos da tecnologia.'], 0, 'O texto discute a IA na educação, seus benefícios, riscos e a necessidade de regras claras.'],
    ['Segundo os apoiadores, qual é um benefício da IA na educação?', ['Oferecer exercícios personalizados e ajudar os professores a economizar tempo.', 'Eliminar a necessidade de professores.', 'Garantir que todos os alunos tenham as mesmas notas.', 'Reduzir o uso de dados nas escolas.'], 0, '“提供个性化练习，帮助教师节省批改时间.”'],
    ['Qual é a principal preocupação dos críticos?', ['A possível perda de autonomia de raciocínio dos alunos e questões de privacidade.', 'O alto custo dos computadores.', 'A falta de interesse dos professores por tecnologia.', 'A lentidão dos sistemas de IA.'], 0, '“削弱学生独立思考和推理的能力…隐私保护的问题.”'],
    ['O que o autor propõe antes de introduzir novas tecnologias nas escolas?', ['Definir objetivos educacionais e verificar a eficácia dos métodos com experimentos de longo prazo.', 'Comprar equipamentos para todas as salas imediatamente.', 'Proibir celulares e computadores.', 'Deixar a decisão apenas para as empresas de tecnologia.'], 0, '“先明确教育目标，并通过长期实验验证新方法的效果.”'],
    ['Qual afirmação resume a conclusão do autor?', ['A tecnologia é ferramenta; o centro da educação continua sendo a pessoa.', 'A tecnologia deve substituir os professores.', 'A IA não tem impacto na educação.', 'Os alunos devem usar IA sem regras.'], 0, 'A última frase resume a conclusão: “技术是工具，教育的中心始终是人.”']
  ]);
  B.mcq('zh', m, [
    ['“请概括文章的主要内容” pede que você:', ['resuma a ideia principal com suas palavras', 'copie todo o artigo', 'procure apenas os números', 'traduza o artigo inteiro'], 0, '概括 = resumir/sintetizar.'],
    ['Em um artigo acadêmico, 文献综述 significa:', ['revisão de literatura', 'relatório financeiro', 'resumo da aula', 'entrevista com o autor'], 0, '文献 = literatura/referências; 综述 = revisão/panorama.'],
    ['“作者用数据来论证自己的观点” significa:', ['O autor usa dados para fundamentar/argumentar seu ponto de vista.', 'O autor inventa dados para enganar o leitor.', 'O autor discorda dos dados apresentados.', 'O autor resume os dados sem opinião.'], 0, '论证 = argumentar/fundamentar.'],
    ['O que 质疑 significa em “有人质疑这个结论”?', ['questionar / duvidar da validade', 'concordar totalmente', 'copiar a conclusão', 'resumir a conclusão'], 0, '质疑 = questionar, lançar dúvida.'],
    ['“双方通过协商解决了问题” significa:', ['As duas partes resolveram o problema por meio de negociação.', 'As duas partes resolveram o problema na justiça.', 'Uma parte impôs sua vontade à outra.', 'O problema continua sem solução.'], 0, '协商 = negociar/chegar a acordo.'],
    ['Qual verbo combina com 假设 no sentido de testar/confirmar uma hipótese?', ['验证', '反驳', '质疑', '阐述'], 0, '验证假设 = testar/verificar uma hipótese.'],
    ['Em “研究结果表明…”, 表明 significa:', ['indicar; mostrar', 'esconder', 'perguntar', 'duvidar'], 0, '表明 = indicar/mostrar.']
  ]);
  B.fill('zh', m, [
    ['Complete: 研究结果___明，新方法很有效。 (indicar)', ['表'], '表明 = indicar/mostrar.'],
    ['Complete: 这个假设还需要进一步___证。 (verificar)', ['验'], '验证 = verificar/validar.'],
    ['Complete: 作者用事实___驳了对方的观点。 (refutar)', ['反'], '反驳 = refutar.'],
    ['Complete: 老师对这篇论文的___价很高。 (avaliar)', ['评'], '评价 = avaliação/avaliar.']
  ]);
  B.short('zh', m, [
    ['Explique em português a diferença entre 质疑 e 反驳.', ['质疑 = questionar/duvidar; 反驳 = refutar/rebater com argumentos', '质疑 é questionar; 反驳 é refutar'], '质疑 lança dúvida; 反驳 refuta com argumentos.'],
    ['Qual é a função de 综上所述 num texto acadêmico?', ['introduzir uma conclusão/resumo final', 'conclusão/resumo', 'em suma'], '综上所述 = em suma/em resumo, introduz a conclusão.']
  ]);
  B.translate('zh', m, [
    ['Traduza: “Segundo os resultados da pesquisa, a nova política reduziu a poluição.”', ['根据研究结果，新政策减少了污染', '研究结果表明，新政策减少了污染', '根据研究的结果，新政策减少了污染', '研究结果显示，新政策减少了污染'], '根据…结果 / 结果表明 + 减少了污染.'],
    ['Traduza para o português: 本文旨在分析人工智能对教育的影响。', ['Este artigo tem como objetivo analisar o impacto da inteligência artificial na educação.', 'Este artigo visa analisar o impacto da IA na educação.', 'O objetivo deste artigo é analisar o impacto da inteligência artificial na educação.'], '本文旨在 = este artigo tem como objetivo; 影响 = impacto.']
  ]);
  B.order('zh', m, [['Monte: “O autor usou dados para argumentar seu ponto de vista.”', '作者|用|数据|来|论证|自己|的|观点', '作者用数据来论证自己的观点。']]);
  B.match('zh', m, [['Associe o termo acadêmico ao sentido:', '概括=resumir;假设=hipótese;验证=verificar;综述=revisão', 'Termos de leitura e escrita acadêmica.']]);
  B.tf('zh', m, [
    ['Num texto argumentativo, 论证 é o processo de sustentar uma opinião com razões e evidências.', true, '论证 = argumentar/fundamentar com razões e dados.'],
    ['“倡议” significa “proibir por lei”.', false, '倡议 = propor/iniciativa; proibir seria 禁止.'],
    ['Ao resumir um texto, copiar frases inteiras do original é a melhor estratégia.', false, 'O resumo deve reformular com as próprias palavras, preservando a ideia central.']
  ]);
  B.rewrite('zh', m, [
    ['Reescreva em registro acadêmico com 本文旨在: 这篇文章要研究城市交通问题。', ['本文旨在研究城市交通问题', '本文旨在研究城市交通问题。', '本文旨在分析城市交通问题'], '本文旨在 + verbo + tema = fórmula de introdução acadêmica.'],
    ['Una as ideias com 然而: 人工智能有很多好处。它也带来了隐私问题。', ['人工智能有很多好处，然而它也带来了隐私问题', '人工智能有很多好处然而它也带来了隐私问题', '人工智能有很多好处，然而，它也带来了隐私问题'], '然而 introduz contraste em registro formal.']
  ]);
  B.error('zh', m, [['作者|用|数据|来|质疑|自己|的|观点|。 — qual verbo está inadequado para “fundamentar o próprio ponto de vista”?', 4, '论证', 'Para fundamentar o próprio ponto de vista usa-se 论证; 质疑 seria questionar.']]);
  B.write('zh', m, [['Escreva em caracteres um pequeno resumo acadêmico (100–140 caracteres) do texto sobre inteligência artificial e educação, usando 概括, 然而, 质疑, 验证 e 综上所述.', '本文讨论了人工智能在教育中的应用。支持者认为它能提供个性化练习并节省教师时间；然而，也有学者质疑它可能削弱学生的独立思考能力，并带来隐私问题。作者倡议学校在引入新技术前先明确目标，并通过长期实验验证效果。综上所述，技术是工具，教育的中心是人。', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie fidelidade ao texto, uso de conectores acadêmicos, vocabulário e correção dos caracteres.']]);

  B.mcq('zh', m, [
    ['Ouça: qual é o objetivo da pesquisa mencionada?', ['Analisar o impacto da inteligência artificial na educação.', 'Comparar escolas públicas e privadas.', 'Estudar a história da escrita chinesa.', 'Avaliar o preço dos computadores.'], 0, 'O áudio diz 这项研究旨在分析人工智能对教育的影响 = esta pesquisa visa analisar o impacto da IA na educação.', { audio: '这项研究旨在分析人工智能对教育的影响。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça: qual é a conclusão do palestrante?', ['A tecnologia é uma ferramenta; o centro da educação é a pessoa.', 'A tecnologia deve substituir os professores.', 'A educação não precisa de regras.', 'Os alunos não devem usar tecnologia.'], 0, 'O áudio diz 技术是工具，教育的中心始终是人 = a tecnologia é ferramenta; o centro da educação sempre é a pessoa.', { audio: '技术是工具，教育的中心始终是人。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça: o que os críticos questionam?', ['Se a dependência da tecnologia enfraquece o pensamento independente.', 'Se os professores são bem pagos.', 'Se as escolas são grandes.', 'Se os alunos gostam de matemática.'], 0, 'O áudio diz 有人质疑过度依赖技术会削弱学生的独立思考能力 = alguns questionam se a dependência excessiva da tecnologia enfraquece o pensamento independente dos alunos.', { audio: '有人质疑过度依赖技术会削弱学生的独立思考能力。', type: 'listen', hideTranscript: true, skill: 'listening' }]
  ]);
  B.dictation('zh', m, [
    ['研究结果表明，新政策有效减少了污染。', 'Ditado: 研究结果表明，新政策有效减少了污染 (os resultados indicam que a nova política reduziu efetivamente a poluição).'],
    ['作者用数据来论证自己的观点。', 'Ditado: 作者用数据来论证自己的观点 (o autor usa dados para fundamentar seu ponto de vista).']
  ]);
  B.pron('zh', m, [['Na frase “技术是工具，教育的中心始终是人”, qual parte costuma receber mais ênfase na conclusão?', ['“教育的中心始终是人”', '“技术是工具”', '“技术” apenas', '“始终” apenas'], 0, 'A conclusão enfatiza “教育的中心始终是人”, com pausa antes e tom mais firme.']]);
  B.character('zh', m, [
    ['Em 归纳, qual caractere significa “aceitar/receber”?', ['纳', '归', '假', '设'], 0, '纳 (nà) = receber/aceitar; 归纳 = reunir/induzir.'],
    ['Em 文献, qual caractere está relacionado a “documento/escrito”?', ['献', '文', '质', '评'], 0, '文献 = literatura/documentos; 献 aparece nessa palavra.']
  ]);
  B.pinyinQ('zh', m, [['Qual é o pinyin de “假设”?', ['jiǎshè', 'jiàshè', 'jiǎshé', 'jiáshè'], 0, '假设 = jiǎshè (3º + 4º tom).']]);
  B.speak('zh', m, [['Em 45 segundos, faça um resumo oral em mandarim do texto sobre IA e educação. Use 本文讨论了, 然而, 质疑, 倡议 e 综上所述.', '大家好。本文讨论了人工智能在教育中的应用。支持者认为，智能系统可以提供个性化练习，帮助老师节省时间。然而，也有学者质疑它可能削弱学生的独立思考能力，并且带来隐私问题。因此，作者倡议学校先明确教育目标，再通过长期实验验证效果。综上所述，技术是工具，教育的中心始终是人。谢谢大家。', 'Estrutura de resumo oral: tema → pontos positivos → críticas → proposta do autor → conclusão.']]);
  B.tf('zh', m, [['Em “根据研究结果…”, 根据 introduz a fonte/base da informação.', true, '根据 = de acordo com / com base em.'], ['O termo 综述 é usado para um resumo que integra e organiza vários estudos.', true, '综述 = revisão/panorama da literatura.']]);

  /* ================= ÁREA HSK: FORMATO E ESTRATÉGIAS ================= */

  m = A.meta('zh', 'HSK3', null, 'HSK 2.0: formato do exame e estratégias', 'hsk', { skill: 'reading' });
  B.mcq('zh', m, [
    ['Segundo a referência curricular adotada neste app (HSK 2.0), quantos níveis compõem o exame HSK?', ['Seis níveis: HSK1 a HSK6.', 'Três níveis: HSK1 a HSK3.', 'Nove níveis: HSK1 a HSK9.', 'Cinco níveis: HSK1 a HSK5.'], 0, 'O app usa o HSK 2.0 como referência: seis níveis, de HSK1 a HSK6.'],
    ['O que significa a indicação “HSK 2.0” no AOBA?', ['É a versão do padrão curricular usada como referência, sem vínculo oficial com o órgão aplicador.', 'É uma certificação oficial emitida pelo governo chinês.', 'É o nome de um aplicativo de idiomas.', 'É a nota máxima do exame.'], 0, 'O AOBA declara o HSK 2.0 como referência curricular e não possui vínculo oficial.'],
    ['No HSK, a seção de compreensão auditiva avalia principalmente:', ['a capacidade de entender diálogos e frases em mandarim padrão.', 'a caligrafia tradicional em papel.', 'a tradução escrita para o português.', 'a velocidade de digitação em pinyin.'], 0, 'A compreensão auditiva avalia escuta de diálogos e frases.'],
    ['Qual estratégia ajuda na prova de leitura em chinês?', ['Localizar palavras-chave e reconhecer o contexto antes de traduzir palavra por palavra.', 'Traduzir cada caractere isoladamente e ignorar o contexto.', 'Ler apenas o pinyin e nunca olhar os caracteres.', 'Memorizar somente o tom de cada palavra.'], 0, 'Leitura eficiente combina reconhecimento de caracteres, palavras-chave e contexto.'],
    ['Na produção escrita, qual é uma boa rotina de revisão?', ['Verificar caracteres, ordem das palavras, partículas e pontuação.', 'Trocar todos os caracteres por pinyin.', 'Escrever sem pontuação para ganhar tempo.', 'Usar apenas frases de uma palavra.'], 0, 'Revisar caracteres, estrutura, partículas e pontuação.']
  ]);
  B.tf('zh', m, [
    ['Este app afirma ter vínculo oficial com o Hanban ou com o Chinese Testing International.', false, 'O AOBA declara explicitamente que não há vínculo oficial; o HSK 2.0 é apenas referência curricular.'],
    ['Praticar os quatro tons e o tom neutro é importante para a compreensão auditiva e a fala em mandarim.', true, 'Os tons distinguem significados e são avaliados na escuta e na fala.'],
    ['Para o HSK, basta decorar palavras isoladas: contexto e ordem das palavras não importam.', false, 'Contexto, estrutura e uso das palavras são essenciais.']
  ]);
  B.short('zh', m, [
    ['Explique em português o que é o HSK 2.0 e qual é a posição do AOBA em relação a ele.', ['HSK 2.0 é o padrão curricular de seis níveis usado como referência; o AOBA não tem vínculo oficial.', 'é uma referência curricular de seis níveis, sem vínculo oficial'], 'Referência curricular HSK 2.0 (HSK1–HSK6), sem afiliação oficial.']
  ]);

  window.AOBA_ZH_HSK6_TOPICS = { T1: T1, T2: T2, T3: T3, T4: T4 };
})();
