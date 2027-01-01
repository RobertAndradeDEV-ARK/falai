/* AOBA — Mandarim HSK5 (HSK 2.0): passiva com 被, causativos, leitura longa, sociedade, cultura, escrita e fala. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  const T1 = 'Estruturas avançadas: 被, 使, 让';
  const T2 = 'Leitura de textos longos';
  const T3 = 'Sociedade, cultura e temas abstratos';
  const T4 = 'Escrita e expressão oral';

  /* ================= HSK5 · UNIDADE 1 ================= */

  A.lesson('zh', { level: 'HSK5', unitId: 'zh-hsk5-u1', topic: T1, area: 'grammar',
    objective: 'Usar a passiva com 被, os causativos 使/让 e verbos de mudança e influência para descrever relações complexas.',
    explanation: 'Passiva com 被 (bèi): sujeito paciente + 被 (+ agente) + verbo + resultado: 杯子被弟弟打破了 (o copo foi quebrado pelo irmão mais novo); 我的自行车被人偷走了 (minha bicicleta foi roubada). A passiva com 被 costuma ter conotação de algo sofrido/inesperado; em voz passiva neutra usa-se muito mais a frase com o objeto no início (sem 被): 杯子打破了 (o copo quebrou). Causativos: 使 (shǐ, fazer com que), 让 (ràng, fazer/deixar), 令 (lìng, fazer, formal), 叫 (jiào): 这个消息使大家很高兴 (esta notícia deixou todos muito felizes). Verbos de influência/mudança: 受到 (receber/ser alvo de), 影响 (influenciar), 造成 (causar, geralmente algo negativo), 引起 (provocar/despertar), 解决 (resolver), 增加/减少 (aumentar/diminuir), 改变 (mudar), 保护 (proteger).',
    tip: '被 não é obrigatório para toda passiva: use 被 quando o foco é o paciente afetado por uma ação concreta, geralmente inesperada. Para “diz-se/ouve-se/fala-se”, o chinês usa sujeito genérico (人们, 大家).',
    examples: [['我的杯子被弟弟打破了。', 'Meu copo foi quebrado pelo meu irmão mais novo.'], ['这条新闻引起了大家的讨论。', 'Esta notícia provocou a discussão de todos.'], ['我们应该保护环境，减少污染。', 'Devemos proteger o meio ambiente e reduzir a poluição.']],
    vocab: [
      ['被', 'partícula da voz passiva (bèi); cobertor', '杯子被弟弟打破了。', { pinyin: 'bèi', pos: 'prep/n' }],
      ['使', 'fazer com que; causar (shǐ); usar', '这个消息使大家很高兴。', { pinyin: 'shǐ', pos: 'v' }],
      ['受到', 'receber; ser alvo de; sofrer', '他受到了大家的欢迎。', { pinyin: 'shòudào', pos: 'v' }],
      ['影响', 'influenciar; influência', '天气影响了我们的计划。', { pinyin: 'yǐngxiǎng', pos: 'v/n' }],
      ['造成', 'causar; provocar (geralmente algo negativo)', '大雨造成了交通堵塞。', { pinyin: 'zàochéng', pos: 'v' }],
      ['引起', 'provocar; despertar; originar', '他的话引起了大家的注意。', { pinyin: 'yǐnqǐ', pos: 'v' }],
      ['解决', 'resolver; solucionar', '我们一定要解决这个问题。', { pinyin: 'jiějué', pos: 'v' }],
      ['增加', 'aumentar; acrescentar', '今年学生增加了百分之十。', { pinyin: 'zēngjiā', pos: 'v' }],
      ['改变', 'mudar; transformar', '我想改变我的生活习惯。', { pinyin: 'gǎibiàn', pos: 'v' }],
      ['保护', 'proteger', '我们要保护环境。', { pinyin: 'bǎohù', pos: 'v' }]
    ] });

  A.lesson('zh', { level: 'HSK5', unitId: 'zh-hsk5-u1', topic: T2, area: 'reading',
    objective: 'Ler textos longos em mandarim, identificando ideia central, argumentos, exemplos e conclusão.',
    explanation: 'Para ler textos longos de nível HSK5: (1) leia o primeiro e o último parágrafo para captar tema e conclusão; (2) em cada parágrafo, procure a frase-tópico, muitas vezes no início; (3) acompanhe os conectores (首先, 其次, 另外, 例如, 因此, 总之, 然而); (4) separe o que é fato do que é opinião do autor (作者认为, 在我看来); (5) palavras desconhecidas podem ser inferidas pelo contexto e pelo radical. Termos de leitura: 内容 (nèiróng, conteúdo), 作者 (zuòzhě, autor), 观点 (guāndiǎn, ponto de vista), 看法 (kànfǎ, opinião), 讨论 (tǎolùn, discutir/discussão), 证明 (zhèngmíng, provar), 总结 (zǒngjié, resumir/resumo), 段落 (duànluò, parágrafo), 中心 (zhōngxīn, centro/ideia central), 例如 (lìrú, por exemplo), 因此 (yīncǐ, portanto).',
    tip: 'Não traduza palavra por palavra: primeiro encontre a ideia central e a opinião do autor; depois volte aos detalhes pedidos nas perguntas.',
    examples: [['作者的观点很明确：教育应该更注重实践。', 'O ponto de vista do autor é claro: a educação deveria dar mais atenção à prática.'], ['例如，很多学生毕业后发现学校学的东西不够用。', 'Por exemplo, muitos estudantes percebem, após se formarem, que o que aprenderam na escola não basta.'], ['因此，我们可以总结出两个主要原因。', 'Portanto, podemos resumir duas razões principais.']],
    vocab: [
      ['内容', 'conteúdo', '这本书的内容很有意思。', { pinyin: 'nèiróng', pos: 'n' }],
      ['作者', 'autor; autora', '作者在文章里谈到了教育。', { pinyin: 'zuòzhě', pos: 'n' }],
      ['观点', 'ponto de vista; perspectiva', '我同意作者的观点。', { pinyin: 'guāndiǎn', pos: 'n' }],
      ['看法', 'opinião; modo de ver', '你对这个问题有什么看法？', { pinyin: 'kànfǎ', pos: 'n' }],
      ['讨论', 'discutir; discussão', '我们下课后继续讨论。', { pinyin: 'tǎolùn', pos: 'v/n' }],
      ['证明', 'provar; demonstrar; provar (documento)', '这个例子证明了作者的观点。', { pinyin: 'zhèngmíng', pos: 'v/n' }],
      ['总结', 'resumir; resumo', '请总结一下这段话的中心。', { pinyin: 'zǒngjié', pos: 'v/n' }],
      ['段落', 'parágrafo', '第二段的意思不太清楚。', { pinyin: 'duànluò', pos: 'n' }],
      ['中心', 'centro; ideia central', '这篇文章的中心思想是什么？', { pinyin: 'zhōngxīn', pos: 'n' }],
      ['例如', 'por exemplo', '例如，很多年轻人喜欢网上购物。', { pinyin: 'lìrú', pos: 'conj' }],
      ['因此', 'portanto; por isso', '他每天坚持练习，因此进步很快。', { pinyin: 'yīncǐ', pos: 'conj' }]
    ] });

  let m = A.meta('zh', 'HSK5', 'zh-hsk5-u1', T1, 'grammar', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['“杯子被弟弟打破了” significa:', ['O copo foi quebrado pelo irmão mais novo.', 'O irmão mais novo foi quebrado pelo copo.', 'O copo quebrou o irmão mais novo.', 'O copo já estava quebrado.'], 0, '被 introduz o agente (弟弟) da ação que afeta o paciente (杯子).'],
    ['“这个消息使我们很高兴” significa:', ['Esta notícia nos deixou muito felizes.', 'Nós demos esta notícia a eles.', 'Esta notícia foi feliz.', 'Estamos ocupados com esta notícia.'], 0, '使 + pessoa + adjetivo = deixar/fazer alguém….'],
    ['Em “他受到了大家的欢迎”, 受到 indica:', ['receber (ser alvo de uma atitude)', 'enviar', 'proteger', 'vender'], 0, '受到 + substantivo = receber/ser alvo de.'],
    ['Qual verbo combina com “交通堵塞” em “大雨___了交通堵塞”?', ['造成', '受到', '改变', '保护'], 0, '造成 = causar/provocar (algo negativo).'],
    ['“他的发言引起了大家的注意” significa:', ['A fala dele despertou a atenção de todos.', 'A fala dele recebeu atenção de todos.', 'Todos falaram sobre ele.', 'A fala dele foi ignorada.'], 0, '引起 = provocar/despertar; 注意 = atenção.']
  ]);
  B.fill('zh', m, [
    ['Complete com a passiva 被: 我的自行车___人偷走了。', ['被'], '被 + agente + verbo + resultado: 被人偷走了.'],
    ['Complete com “causar”: 大雨___了交通堵塞。', ['造成'], '造成 = causar/provocar.'],
    ['Complete com “resolver”: 我们一定要___这个问题。', ['解决'], '解决问题 = resolver o problema.']
  ]);
  B.rewrite('zh', m, [['Transforme em passiva com 被: 弟弟打破了杯子。', ['杯子被弟弟打破了', '杯子被弟弟打破了。'], 'Paciente + 被 + agente + verbo + resultado: 杯子被弟弟打破了.']]);
  B.order('zh', m, [['Monte: “Devemos proteger o meio ambiente.”', '我们|应该|保护|环境', '我们应该保护环境。']]);
  B.translate('zh', m, [['Traduza: “Esta notícia provocou uma grande mudança.”', ['这条新闻引起了很大的变化', '这条新闻引起了很大的变化。', '这个消息引起了很大的变化', '这个消息引起了很大的变化。', '这条新闻引起了很大变化'], '引起 + 变化 = provocar mudança.']]);
  B.error('zh', m, [['杯子|被|打破了|弟弟|。 — qual segmento está fora de ordem?', 2, '杯子被弟弟打破了。', 'O agente deve vir logo depois de 被: 杯子 + 被 + 弟弟 + 打破了.']]);
  B.tf('zh', m, [
    ['A partícula 被 introduz o agente da passiva em “杯子被弟弟打破了”.', true, '被 marca o paciente antes e o agente depois.'],
    ['A frase “我的钱包被人偷走了” descreve algo inesperado/negativo para o falante.', true, 'A passiva com 被 é típica de eventos que afetam o sujeito de forma inesperada.'],
    ['使 e 让 nunca podem ser usados para expressar causa (“fazer com que”).', false, '使 e 让 são causativos: 这个消息使大家很高兴 / 这个消息让大家很高兴.']
  ]);
  B.short('zh', m, [['Explique em português a diferença entre 使 e 被.', ['使 = fazer com que (causativo); 被 = voz passiva (ser feito por)', '使 é causativo; 被 é passiva'], '使 introduz o efeito causado; 被 introduz o agente na passiva.']]);
  B.character('zh', m, [
    ['Qual caractere é a partícula da voz passiva em “___弟弟打破了”?', ['被', '保', '改', '使'], 0, '被 (bèi) marca a passiva.'],
    ['Na palavra 保护, qual caractere significa “proteger”?', ['保', '护', '环', '境'], 0, '保 (bǎo) carrega o sentido de proteger; 保护 = proteger.']
  ]);
  B.match('zh', m, [['Associe o verbo ao sentido:', '影响=influenciar;解决=resolver;增加=aumentar;减少=diminuir', 'Verbos de mudança e influência.']]);
  B.speak('zh', m, [['Em 30 segundos, descreva em mandarim uma mudança que aconteceu na sua cidade ou na sua vida. Use 被, 使 ou 受到 e 改变.', '这几年我的家乡发生了很大的变化。新地铁使人们的出行更方便了，但是老房子被拆掉了，很多传统的东西受到了影响。我觉得发展很重要，但是我们也应该保护环境。', 'Use estruturas como 使…更方便, 被…, 受到了…的影响 e 改变.']]);

  m = A.meta('zh', 'HSK5', 'zh-hsk5-u1', T2, 'reading', { skill: 'reading' });
  B.reading('zh', m, '随着智能手机的普及，越来越多的年轻人习惯在手机上阅读新闻和文章。有人认为，这种阅读方式让人变得没有耐心，因为人们总是快速地看，不愿意花时间想一想。作者不同意这种简单的看法。他指出，手机阅读的内容非常丰富，很多人因此接触到了以前很难找到的信息。例如，一个在小城市的学生，可以通过手机听到最好的老师的课，也可以读到国外的新闻。因此，问题不在于手机本身，而在于读者是否愿意选择有质量的内容，并且养成认真思考的习惯。作者在文章最后总结说：“工具改变了阅读的方式，但是阅读的中心还是人。”', [
    ['Qual é o tema central do texto?', ['A leitura no celular e a importância de escolher bem o conteúdo.', 'Os problemas causados pelos celulares nas escolas.', 'A história do jornal impresso.', 'Como ganhar dinheiro com aplicativos.'], 0, 'O texto discute a leitura no celular e defende que o problema está no uso, não na ferramenta.'],
    ['Qual é a opinião do autor sobre a leitura no celular?', ['Pode ser muito positiva se o leitor escolher bons conteúdos e pensar com calma.', 'É sempre pior que a leitura em papel.', 'Faz todos os jovens perderem a paciência.', 'Deveria ser proibida para estudantes.'], 0, '“O problema não está no celular em si…”, e ele valoriza o acesso à informação.'],
    ['Por que o autor menciona “um estudante numa pequena cidade”?', ['Para dar um exemplo dos benefícios do acesso à informação.', 'Para provar que o celular prejudica os estudos.', 'Para mostrar que estudantes não gostam de ler.', 'Para resumir a opinião dos pais.'], 0, '“例如…” introduz um exemplo que sustenta o argumento.'],
    ['O que significa a conclusão “阅读的中心还是人”?', ['Que o ser humano, com suas escolhas, é o centro da leitura.', 'Que os livros impressos ainda são o centro.', 'Que a tecnologia deve substituir as pessoas.', 'Que ler no celular é mais importante que pensar.'], 0, 'A ferramenta muda o modo de ler, mas o leitor e suas escolhas continuam no centro.'],
    ['Qual conector do texto introduz uma conclusão?', ['因此', '例如', '首先', '另外'], 0, '因此 (portanto/por isso) introduz conclusão/consequência.']
  ]);
  B.mcq('zh', m, [
    ['No texto, “作者的观点” significa:', ['o ponto de vista do autor', 'o nome do autor', 'o resumo do editor', 'a opinião do leitor'], 0, '观点 = ponto de vista.'],
    ['Qual é a diferença entre 观点 e 看法?', ['观点 é ponto de vista (mais elaborado); 看法 é opinião/modo de ver', '观点 é fato; 看法 é mentira', 'Os dois significam “notícia”', '看法 significa “argumento escrito”'], 0, 'Ambos são próximos; 看法 é “opinião” mais cotidiana, 观点 é “ponto de vista”.']
  ]);
  B.fill('zh', m, [
    ['Complete: 请___ (resumir) 一下这篇文章的中心。', ['总结'], '总结 = resumir.'],
    ['Complete: 很多年轻人喜欢网上购物，___如买衣服和书。 (por exemplo)', ['例'], '例如 = por exemplo.'],
    ['Complete: 他每天坚持练习，___此进步很快。 (portanto)', ['因'], '因此 = portanto.']
  ]);
  B.order('zh', m, [['Monte: “Qual é a ideia central deste artigo?”', '这|篇|文章|的|中心|思想|是|什么', '这篇文章的中心思想是什么？']]);
  B.translate('zh', m, [['Traduza: “Por exemplo, muitos jovens preferem ler no celular.”', ['例如，很多年轻人喜欢在手机上看书', '例如，很多年轻人喜欢用手机阅读', '例如，很多年轻人喜欢在手机上看新闻'], '例如 = por exemplo; 在手机上看/阅读 = ler no celular.']]);
  B.short('zh', m, [['Responda em português: qual é a função de 例如 e de 因此 num texto?', ['例如 introduz exemplo; 因此 introduz conclusão/consequência', '例如 = por exemplo; 因此 = portanto'], '例如 exemplifica; 因此 conclui.']]);
  B.match('zh', m, [['Associe o termo de leitura ao sentido:', '作者=autor;段落=parágrafo;中心=ideia central;内容=conteúdo', 'Termos para comentar textos.']]);
  B.tf('zh', m, [['“作者” significa “leitor”.', false, '作者 = autor; leitor é 读者 (dúzhě).'], ['No texto, 因此 liga uma causa/argumento à conclusão.', true, '因此 = portanto/por isso.']]);
  B.character('zh', m, [['Qual caractere aparece em 阅读 (ler) e significa “ler”?', ['读', '作', '段', '总'], 0, '读 (dú) = ler; 阅读 = leitura/ler.']]);
  B.dictation('zh', m, [['这篇文章的内容很有意思。', 'Ditado: 这篇文章的内容很有意思 (o conteúdo deste artigo é muito interessante).']]);

  /* ================= HSK5 · UNIDADE 2 ================= */

  A.lesson('zh', { level: 'HSK5', unitId: 'zh-hsk5-u2', topic: T3, area: 'vocabulary',
    objective: 'Discutir temas sociais, culturais e econômicos com vocabulário abstrato e argumentos fundamentados.',
    explanation: 'Temas sociais: 社会 (shèhuì, sociedade), 文化 (wénhuà, cultura), 环境 (huánjìng, meio ambiente/ambiente), 教育 (jiàoyù, educação), 经济 (jīngjì, economia), 科技 (kējì, ciência e tecnologia), 传统 (chuántǒng, tradição/tradicional), 发展 (fāzhǎn, desenvolvimento/desenvolver), 变化 (biànhuà, mudança/mudar), 人口 (rénkǒu, população), 政府 (zhèngfǔ, governo), 公平 (gōngpíng, justo/igualitário). Estruturas úteis para argumentar: 随着…的发展 (com o desenvolvimento de…), 一方面…另一方面… (por um lado… por outro…), 不仅…而且… (não só… mas também…), 与…有关 (estar relacionado com…), 对…产生…影响 (causar impacto em…), 越来越多的人认为… (cada vez mais pessoas acham que…), 我认为… (eu acho que…). Evite generalizações: prefira 很多, 一些, 大部分人 a “所有人”.',
    tip: '“环境” pode ser meio ambiente ou ambiente geral (工作环境). “传统” pode ser substantivo (a tradição) ou adjetivo ( tradicional: 传统文化).',
    examples: [['随着经济的发展，人们的生活水平提高了。', 'Com o desenvolvimento da economia, o nível de vida das pessoas melhorou.'], ['我们应该保护环境，让社会更可持续发展。', 'Devemos proteger o meio ambiente para tornar a sociedade mais sustentável.'], ['一方面科技给生活带来方便，另一方面也带来了新的问题。', 'Por um lado, a tecnologia traz conveniência à vida; por outro, também traz novos problemas.']],
    vocab: [
      ['社会', 'sociedade', '社会发展需要每个人的努力。', { pinyin: 'shèhuì', pos: 'n' }],
      ['文化', 'cultura', '我对中国文化很感兴趣。', { pinyin: 'wénhuà', pos: 'n' }],
      ['环境', 'meio ambiente; ambiente', '保护环境是大家的责任。', { pinyin: 'huánjìng', pos: 'n' }],
      ['教育', 'educação', '教育对国家的发展很重要。', { pinyin: 'jiàoyù', pos: 'n' }],
      ['经济', 'economia', '这几年经济发展得很快。', { pinyin: 'jīngjì', pos: 'n' }],
      ['科技', 'ciência e tecnologia', '现代科技改变了我们的生活。', { pinyin: 'kējì', pos: 'n' }],
      ['传统', 'tradição; tradicional', '春节是中国的传统节日。', { pinyin: 'chuántǒng', pos: 'n/adj' }],
      ['发展', 'desenvolvimento; desenvolver', '这个城市发展得很快。', { pinyin: 'fāzhǎn', pos: 'v/n' }],
      ['变化', 'mudança; mudar', '家乡的变化很大。', { pinyin: 'biànhuà', pos: 'n/v' }],
      ['人口', 'população', '中国人口很多。', { pinyin: 'rénkǒu', pos: 'n' }],
      ['政府', 'governo', '政府应该帮助贫困家庭。', { pinyin: 'zhèngfǔ', pos: 'n' }],
      ['公平', 'justo; equitativo; justiça', '每个孩子都应该得到公平的教育机会。', { pinyin: 'gōngpíng', pos: 'adj' }]
    ] });

  m = A.meta('zh', 'HSK5', 'zh-hsk5-u2', T3, 'vocabulary', { skill: 'vocabulary' });
  B.mcq('zh', m, [
    ['“随着科技的发展，人们的生活发生了很大的变化” significa:', ['Com o desenvolvimento da tecnologia, a vida das pessoas mudou muito.', 'A tecnologia parou de mudar a vida das pessoas.', 'As pessoas desenvolveram tecnologia para mudar de vida.', 'A vida das pessoas não mudou com a tecnologia.'], 0, '随着…的发展 = com o desenvolvimento de…; 发生了变化 = sofreu mudanças.'],
    ['O que significa 环境?', ['ambiente / meio ambiente', 'economia', 'educação', 'população'], 0, '环境 = ambiente/meio ambiente.'],
    ['Qual palavra significa “governo”?', ['政府', '社会', '传统', '人口'], 0, '政府 (zhèngfǔ) = governo.'],
    ['“教育公平” significa:', ['igualdade de oportunidades na educação', 'educação tradicional', 'ensino técnico', 'sistema econômico'], 0, '公平 = justo/equitativo; 教育公平 = justiça educacional.'],
    ['Qual expressão contrapõe dois aspectos?', ['一方面…另一方面…', '因为…所以…', '首先…然后…', '虽然…但是…'], 0, '一方面…另一方面… = por um lado… por outro lado….'],
    ['O que significa 传统?', ['tradição; tradicional', 'tecnologia', 'mudança', 'população'], 0, '传统 = tradição/tradicional.']
  ]);
  B.fill('zh', m, [
    ['Complete: 我们要保护___。 (meio ambiente)', ['环境'], '保护环境 = proteger o meio ambiente.'],
    ['Complete: 中国___很多，政府也在想办法解决交通问题。 (governo)', ['政府'], '政府 = governo.'],
    ['Complete: 我对中国文___很感兴趣。 (cultura)', ['化'], '文化 = cultura.']
  ]);
  B.reading('zh', m, '近年来，中国很多城市的经济发展得很快，人们的生活水平也有了明显提高。但是，发展也带来了一些新的问题。例如，大城市的人口越来越多，房价越来越高，交通也越来越堵。另一方面，一些传统文化和手工艺正在慢慢消失。因此，许多专家认为，发展不能只看经济数字，还要注意环境保护和文化保护。政府应该投入更多资金发展教育，让更多人享受到公平的机会。只有这样，社会才能健康、可持续地发展。', [
    ['Quais problemas o texto menciona como consequência do desenvolvimento?', ['População crescente, imóveis caros e trânsito congestionado.', 'Falta de escolas e de hospitais.', 'Queda da economia e do turismo.', 'Aumento da população rural.'], 0, '“人口越来越多，房价越来越高，交通也越来越堵.”'],
    ['Segundo os especialistas, o que o desenvolvimento não pode ignorar?', ['A proteção do meio ambiente e da cultura.', 'Apenas os números da economia.', 'A construção de mais estradas.', 'O turismo internacional.'], 0, '“发展不能只看经济数字，还要注意环境保护和文化保护.”'],
    ['Qual é a conclusão do texto?', ['É preciso investir em educação e oportunidades justas para um desenvolvimento saudável e sustentável.', 'As cidades devem parar de crescer.', 'A economia é mais importante que a cultura.', 'A população deve diminuir.'], 0, '“政府应该投入更多资金发展教育…社会才能健康、可持续地发展.”']
  ]);
  B.dialogue('zh', m, [['— 你觉得教育公平重要吗？\n— ___', ['非常重要，因为每个孩子都应该有同样的机会。', '是的，教育很公平吗？', '我觉得政府。', '重要吗？非常重要。'], 0, 'Resposta completa: 非常重要 + 因为 (justificativa).']]);
  B.translate('zh', m, [['Traduza: “A economia se desenvolveu e a vida das pessoas melhorou.”', ['经济发展了，人们的生活也更好了', '经济发展了，人们的生活更好了', '经济发展了，人们的生活好了很多', '经济发展了，人们的生活变好了'], '经济发展 + 生活更好了/变好了.']]);
  B.order('zh', m, [['Monte: “A tecnologia mudou a nossa vida.”', '科技|改变|了|我们|的|生活', '科技改变了我们的生活。']]);
  B.match('zh', m, [['Associe o termo ao português:', '政府=governo;社会=sociedade;教育=educação;环境=ambiente', 'Temas sociais.']]);
  B.short('zh', m, [['Responda em português: o que significa 传统?', ['tradição; tradicional', 'tradição/tradicional', 'tradição'], '传统 = tradição/tradicional.']]);
  B.tf('zh', m, [['“人口” significa população.', true, '人口 (rénkǒu) = população.'], ['“发展” significa apenas “diminuir”.', false, '发展 = desenvolver/desenvolvimento; diminuir é 减少.'], ['“公平” é o oposto de injusto: significa justo/equitativo.', true, '公平 = justo, imparcial.']]);
  B.error('zh', m, [['随着|科技|的|发展|，|人们|的|生活|发生|了|很大|的|变化|吗|。 — qual partícula final está sobrando numa afirmação?', 13, 'remover 吗', 'A frase é uma afirmação; retire 吗: …发生了很大的变化。']]);
  B.speak('zh', m, [['Em 40 segundos, dê sua opinião em mandarim: “O desenvolvimento econômico deve vir antes da proteção ambiental?” Use 一方面…另一方面… e 我认为.', '我认为经济发展和环境保护都很重要。一方面，经济发展可以提高人们的生活水平，创造更多工作机会；另一方面，如果只追求经济数字，环境就会被破坏，影响了人们的健康。因此，政府和企业应该一起寻找可持续的发展方式。', 'Estruture: opinião + 一方面 + 另一方面 + 因此/conclusão.']]);
  B.write('zh', m, [['Escreva em caracteres um pequeno texto argumentativo (80–120 caracteres) sobre o tema: “A tecnologia aproxima ou afasta as pessoas?” Use 一方面…另一方面…, 例如 e 因此.', '我认为科技既能让人们更近，也能让人们更远。一方面，通过手机和网络，我们可以随时和远方的朋友交流；另一方面，很多人吃饭时只看手机，不愿意和家人说话。例如，我弟弟常常一边吃饭一边玩游戏。因此，我们应该学会合理使用科技，多和身边的人交流。', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie tese, dois lados, exemplo e conclusão; uso de conectores e vocabulário abstrato.']]);

  A.lesson('zh', { level: 'HSK5', unitId: 'zh-hsk5-u2', topic: T4, area: 'speaking',
    objective: 'Produzir textos e apresentações orais sobre temas do cotidiano e da sociedade, com coesão e boa pronúncia.',
    explanation: 'Para escrever e falar bem em HSK5: (1) organize com 开头 (introdução), 中间 (desenvolvimento) e 结尾 (conclusão); (2) use conectores variados (首先/其次/另外/例如/因此/总之/另一方面); (3) empregue expressões de opinião (我认为, 在我看来, 据我了解); (4) em apresentações, cumprimente (大家好), apresente o tema (今天我想谈谈…), desenvolva com exemplos e conclua (总而言之…谢谢大家). Vocabulário de aprendizagem e comunicação: 表达 (biǎodá, expressar/expressão), 交流 (jiāoliú, comunicar/intercâmbio), 演讲 (yǎnjiǎng, discurso/palestra), 准备 (zhǔnbèi, preparar), 紧张 (jǐnzhāng, nervoso/tenso), 自信 (zìxìn, confiante), 流利 (liúlì, fluente), 发音 (fāyīn, pronúncia/pronunciar), 语法 (yǔfǎ, gramática), 词汇 (cíhuì, vocabulário), 提高 (tígāo, melhorar/elevar). Para melhorar a fala: grave-se, ouça, compare com o modelo e repita em voz alta; preste atenção aos tons e ao ritmo.',
    tip: 'Falar devagar e com clareza é melhor que falar rápido e errar os tons. Use pausas para pensar na próxima frase sem encher com “嗯…” repetido.',
    examples: [['大家好！今天我想谈谈科技对教育的影响。', 'Olá a todos! Hoje quero falar sobre o impacto da tecnologia na educação.'], ['虽然我有点儿紧张，但是我有信心把演讲做好。', 'Embora eu esteja um pouco nervoso, tenho confiança de fazer um bom discurso.'], ['多听、多说、多练习，才能提高口语水平。', 'Só ouvindo, falando e praticando muito é que se melhora o nível de fala.']],
    vocab: [
      ['表达', 'expressar; expressão', '我不知道怎么用中文表达这个意思。', { pinyin: 'biǎodá', pos: 'v/n' }],
      ['交流', 'comunicar; intercâmbio; troca', '留学生应该多和中国人交流。', { pinyin: 'jiāoliú', pos: 'v/n' }],
      ['演讲', 'discurso; palestra', '明天我要做一个五分钟的演讲。', { pinyin: 'yǎnjiǎng', pos: 'n' }],
      ['准备', 'preparar; preparação', '我正在准备明天的考试。', { pinyin: 'zhǔnbèi', pos: 'v' }],
      ['紧张', 'nervoso; tenso; tensão', '第一次上台，我有点儿紧张。', { pinyin: 'jǐnzhāng', pos: 'adj' }],
      ['自信', 'confiante; autoconfiança', '她回答问题的时候很自信。', { pinyin: 'zìxìn', pos: 'adj' }],
      ['流利', 'fluente; fluência', '他说汉语说得很流利。', { pinyin: 'liúlì', pos: 'adj' }],
      ['发音', 'pronúncia; pronunciar', '他的发音很标准。', { pinyin: 'fāyīn', pos: 'n/v' }],
      ['语法', 'gramática', '这句话的语法有问题。', { pinyin: 'yǔfǎ', pos: 'n' }],
      ['词汇', 'vocabulário; léxico', '我的词汇量还不够大。', { pinyin: 'cíhuì', pos: 'n' }],
      ['提高', 'melhorar; elevar; aumentar', '我想提高我的口语水平。', { pinyin: 'tígāo', pos: 'v' }]
    ] });

  m = A.meta('zh', 'HSK5', 'zh-hsk5-u2', T4, 'speaking', { skill: 'speaking' });
  B.mcq('zh', m, [
    ['“他的汉语说得很流利” significa:', ['Ele fala chinês com muita fluência.', 'Ele fala chinês devagar.', 'Ele está aprendendo chinês.', 'Ele não fala chinês.'], 0, '流利 = fluente.'],
    ['“我明天要做演讲，有点儿紧张” significa:', ['Amanhã vou fazer um discurso e estou um pouco nervoso.', 'Amanhã vou assistir a uma palestra na reunião.', 'Amanhã vou viajar e estou animado.', 'Amanhã vou me apresentar e estou confiante.'], 0, '做演讲 = fazer um discurso; 紧张 = nervoso.'],
    ['Para melhorar a pronúncia, o texto recomenda:', ['ouvir, repetir em voz alta e prestar atenção aos tons', 'estudar apenas gramática', 'decorar listas de palavras sem falar', 'ler muito rápido'], 0, 'A prática de ouvir e repetir com atenção aos tons é destacada.'],
    ['O que significa 自信?', ['confiante; autoconfiança', 'nervoso', 'tímido', 'cansado'], 0, '自信 = confiança em si mesmo.'],
    ['Qual expressão é adequada para concluir uma apresentação?', ['总而言之，谢谢大家。', '首先，大家好。', '例如，我很紧张。', '另外，你叫什么名字？'], 0, '总而言之 = em suma/concluindo.']
  ]);
  B.fill('zh', m, [
    ['Complete: 多听多说能提___你的汉语水平。 (melhorar)', ['高'], '提高 = melhorar/elevar.'],
    ['Complete: 他说汉语很___。 (fluente)', ['流利'], '流利 = fluente.'],
    ['Complete: 我正在___ (preparar) 明天的演讲。', ['准备'], '准备 = preparar.']
  ]);
  B.order('zh', m, [['Monte: “Eu quero melhorar minha expressão oral.”', '我|想|提高|我的|口语|表达', '我想提高我的口语表达。']]);
  B.translate('zh', m, [['Traduza: “Estou nervoso, mas quero melhorar meu vocabulário.”', ['我很紧张，但是我想提高我的词汇量', '我有点紧张，但是我想提高词汇量', '我很紧张，但是我想提高词汇量', '我有点紧张，但是我想提高我的词汇量'], '紧张 = nervoso; 提高词汇量 = melhorar o vocabulário.']]);
  B.pinyinQ('zh', m, [['Qual é o pinyin de “语法”?', ['yǔfǎ', 'yúfǎ', 'yǔfá', 'yùfǎ'], 0, '语法 = yǔfǎ (3º + 3º; na fala, yúfǎ).']]);
  B.short('zh', m, [['Como se diz “pronúncia” em mandarim?', ['发音', 'fāyīn'], '发音 (fāyīn) = pronúncia.']]);
  B.tf('zh', m, [['“提高” significa melhorar ou aumentar (nível, qualidade).', true, '提高 = elevar/melhorar.'], ['Em uma apresentação, é inadequado começar com uma saudação como 大家好.', false, 'Cumprimentar (大家好) é uma abertura natural e educada.'], ['“紧张” descreve alguém calmo e relaxado.', false, '紧张 = nervoso/tenso; calmo seria 放松.']]);
  B.match('zh', m, [['Associe o termo de comunicação ao sentido:', '表达=expressar;交流=comunicar;演讲=discurso;流利=fluente', 'Aprender e comunicar.']]);
  B.reading('zh', m, '很多外国学生觉得汉语的声调最难。其实，声调并不只是“四声音乐”，它和意义、语法都有关系。例如，“我买书”和“我卖书”只差一个声调：买 (mǎi) 和卖 (mài)。如果发音不清楚，听的人可能会误解你的意思。老师建议学生每天做三件事：第一，跟读课文，注意每个字的声调；第二，把自己的声音录下来，和标准录音比较；第三，大胆和中国人交流，不要怕说错。学生小李说：“刚开始我很紧张，也不自信。但是坚持练习三个月以后，我说话流利多了，也更愿意表达自己的想法。”', [
    ['Por que os tons são importantes segundo o texto?', ['Porque mudam o significado (买 mǎi / 卖 mài) e podem causar mal-entendidos.', 'Porque são apenas uma questão de estilo.', 'Porque só existem em textos escritos.', 'Porque substituem a gramática.'], 0, 'O texto dá o par 买/卖 para mostrar que o tom altera o sentido.'],
    ['Qual é a primeira sugestão do professor?', ['Repetir o texto acompanhando o áudio e observando os tons.', 'Gravar a própria voz todos os dias.', 'Ler apenas diálogos.', 'Escrever caracteres.'], 0, '“第一，跟读课文，注意每个字的声调.”'],
    ['O que mudou para Xiao Li depois de três meses?', ['Ficou mais fluente e mais disposto a expressar suas ideias.', 'Decorou todo o dicionário.', 'Deixou de estudar tons.', 'Passou a evitar conversar com chineses.'], 0, '“说话流利多了，也更愿意表达自己的想法.”']
  ]);
  B.write('zh', m, [['Escreva em caracteres um pequeno texto (70–100 caracteres) sobre como você estuda mandarim e o que quer melhorar. Use 首先…然后…, 提高, 发音, 词汇 e 流利.', '我每天学习中文。首先我听课文录音，然后跟读，注意发音和声调。我也用手机记新词汇，例如“紧张”“自信”“流利”。虽然我说得还不流利，但是我想继续练习，提高我的口语表达能力。', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie clareza, conectores de sequência, vocabulário e correção dos caracteres.']]);
  B.speak('zh', m, [['Em 40 segundos, faça uma breve apresentação em mandarim: “Como eu estudo chinês e o que quero melhorar”. Use 大家好, 首先, 然后, 例如, 因此 e pelo menos três palavras desta aula.', '大家好！今天我想谈谈我怎么学习汉语。首先，我每天听课文录音，然后跟读，注意发音和声调。例如，我常常练习“买”和“卖”这两个词。我有点儿紧张的时候，我会告诉自己要自信。因此，我的口语比以前流利了。以后我想继续提高我的词汇量。谢谢大家！', 'Use saudação, conectores, exemplos e conclusão (谢谢大家).']]);

  window.AOBA_ZH_HSK5_TOPICS = { T1: T1, T2: T2, T3: T3, T4: T4 };
})();
