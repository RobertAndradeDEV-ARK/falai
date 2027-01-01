/* AOBA — Mandarim HSK4 (HSK 2.0): complementos de direção/resultado, 把, discurso indireto, trabalho, leitura e escuta. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  const T1 = 'Complementos de direção e resultado';
  const T2 = 'Discurso indireto e 把';
  const T3 = 'Trabalho e estudos';
  const T4 = 'Leitura e compreensão auditiva';

  /* ================= HSK4 · UNIDADE 1 ================= */

  A.lesson('zh', { level: 'HSK4', unitId: 'zh-hsk4-u1', topic: T1, area: 'grammar',
    objective: 'Usar complementos de direção (来/去, 进/出, 上/下) e de resultado (完, 到, 见, 开, 上) depois de verbos.',
    explanation: 'Complementos de direção indicam a direção do movimento em relação a quem fala: 来 (para cá, aproximando-se) e 去 (para lá, afastando-se): 进来 (entrar para cá), 出去 (sair para lá), 上来/上去 (subir), 下来/下去 (descer), 回来/回去 (voltar), 过来/过去 (vir/ir até). Combinam com verbos de movimento: 走进来 (entrar caminhando), 跑出去 (sair correndo), 拿出来 (tirar para fora). Complementos de resultado indicam o resultado da ação: 完 (terminar: 吃完饭, 做完作业), 到 (atingir/encontrar: 找到, 看到, 买到), 见 (perceber: 看见, 听见), 开 (abrir/separar: 打开, 分开), 上 (fechar/ligar: 关上, 穿上, 爱上), 会 (dominar: 学会), 懂 (entender: 看懂, 听懂), 好 (completar: 做好, 准备好). Estrutura: verbo + complemento (+ 了).',
    tip: 'Não confunda 看 (olhar/ler, ação) com 看见 (ver, resultado): “我看了，但是没看见” = olhei, mas não vi.',
    examples: [['请打开窗户，然后关上灯。', 'Por favor, abra a janela e depois apague a luz.'], ['他走进来了，手里拿着一本书。', 'Ele entrou caminhando, com um livro na mão.'], ['我做完作业以后才看电视。', 'Só assisto à TV depois de terminar a lição.']],
    vocab: [
      ['出', 'sair; para fora', '他走出了房间。', { pinyin: 'chū', pos: 'v' }],
      ['进', 'entrar; para dentro', '请进！', { pinyin: 'jìn', pos: 'v' }],
      ['上', 'subir; acima; sobre', '他上了车。', { pinyin: 'shàng', pos: 'v/prep' }],
      ['下', 'descer; abaixo; embaixo', '我们下车吧。', { pinyin: 'xià', pos: 'v/prep' }],
      ['看见', 'ver; avistar (resultado)', '我看见他了。', { pinyin: 'kànjiàn', pos: 'v' }],
      ['听见', 'ouvir; escutar (resultado)', '你听见了吗？', { pinyin: 'tīngjiàn', pos: 'v' }],
      ['找到', 'encontrar; achar', '我找到了我的护照。', { pinyin: 'zhǎodào', pos: 'v' }],
      ['打开', 'abrir', '请打开窗户。', { pinyin: 'dǎkāi', pos: 'v' }],
      ['关上', 'fechar', '请关上灯。', { pinyin: 'guānshàng', pos: 'v' }],
      ['做完', 'terminar de fazer; concluir', '我做完作业了。', { pinyin: 'zuòwán', pos: 'v' }]
    ] });

  A.lesson('zh', { level: 'HSK4', unitId: 'zh-hsk4-u1', topic: T2, area: 'grammar',
    objective: 'Relatar o que alguém disse ou pediu e usar a estrutura com 把 para destacar o objeto e seu resultado.',
    explanation: 'Discurso indireto: use 他说/她问/老师告诉我/妈妈让我 + conteúdo. O conteúdo mantém a ordem e geralmente não muda tempos verbais (o chinês não conjuga): 他说他很忙 (ele disse que estava muito ocupado); 她问我明天去不去 (ela me perguntou se eu iria amanhã — perguntas alternativas A不A / V不V servem para “se”); 老师让我们交作业 (o professor mandou a gente entregar a lição). Verbos introdutórios: 说 (dizer), 问 (perguntar), 告诉 (contar/avisar), 让 (mandar/deixar), 请 (pedir/convidar), 答应 (prometer). Estrutura com 把: sujeito + 把 + objeto + verbo + complemento (+ 了): 我把书放在桌子上了 (coloquei o livro na mesa); 请把门打开 (abra a porta); 他把作业做完了 (ele terminou a lição). O objeto é definido/conhecido e sofre a ação; o verbo precisa de complemento (结果, 在/到 + lugar, 给 + pessoa).',
    tip: 'Com 把, nunca coloque o verbo sozinho: “我把作业做” está errado; diga 我把作业做完了. E 把 não combina bem com verbos de percepção/estado como 看见, 喜欢, 是.',
    examples: [['妈妈让我早点回家。', 'Minha mãe me mandou voltar cedo para casa.'], ['我把书放在桌子上了。', 'Coloquei o livro na mesa.'], ['他问我明天有没有时间。', 'Ele me perguntou se eu tinha tempo amanhã.']],
    vocab: [
      ['让', 'deixar; mandar; fazer (alguém fazer algo)', '妈妈让我早点回家。', { pinyin: 'ràng', pos: 'v' }],
      ['请', 'por favor; convidar; pedir', '请把门关上。', { pinyin: 'qǐng', pos: 'v/adv' }],
      ['给', 'dar; para; a alguém', '他给我一本书。', { pinyin: 'gěi', pos: 'v/prep' }],
      ['送', 'dar de presente; entregar; acompanhar', '我送她一个礼物。', { pinyin: 'sòng', pos: 'v' }],
      ['借', 'emprestar; pedir emprestado', '我可以借你的笔吗？', { pinyin: 'jiè', pos: 'v' }],
      ['还', 'devolver', '我明天还你的书。', { pinyin: 'huán', pos: 'v' }],
      ['放', 'colocar; pôr; soltar', '请把杯子放在桌子上。', { pinyin: 'fàng', pos: 'v' }],
      ['拿', 'pegar; segurar; levar', '他拿走了一本书。', { pinyin: 'ná', pos: 'v' }],
      ['忘', 'esquecer', '我忘了他的名字。', { pinyin: 'wàng', pos: 'v' }],
      ['记', 'lembrar; memorizar; anotar', '请记住我的电话号码。', { pinyin: 'jì', pos: 'v' }]
    ] });

  let m = A.meta('zh', 'HSK4', 'zh-hsk4-u1', T1, 'grammar', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['“请打开窗户” significa:', ['Por favor, abra a janela.', 'Por favor, feche a janela.', 'Por favor, limpe a janela.', 'Por favor, quebre a janela.'], 0, '打开 = abrir.'],
    ['Em “我吃完饭了”, 完 indica:', ['resultado: terminei de comer', 'direção para cima', 'passado distante', 'lugar'], 0, '完 é complemento de resultado: ação levada até o fim.'],
    ['“他走进来了” significa:', ['Ele entrou (caminhando para dentro).', 'Ele saiu (caminhando para fora).', 'Ele subiu (caminhando).', 'Ele correu para longe.'], 0, '走 + 进 (para dentro) + 来 (em direção a quem fala) = entrou.'],
    ['Qual é a diferença entre 看 e 看见?', ['看 é olhar/ler; 看见 é ver (perceber com a visão), resultado da ação.', '看见 é olhar; 看 é ver.', 'São sinônimos perfeitos.', '看 é passado; 看见 é futuro.'], 0, '看 foca a ação; 看见 indica que a percepção ocorreu.'],
    ['“你听见了吗？” pergunta se a pessoa:', ['ouviu (percebeu o som)', 'está ouvindo agora', 'falou', 'viu algo'], 0, '听见 = ouvir (perceber o som).']
  ]);
  B.fill('zh', m, [
    ['Complete com “abrir”: 请___门。', ['打开'], '打开 = abrir.'],
    ['Complete com “fechar”: 请___窗户。', ['关上'], '关上 = fechar.'],
    ['Complete com o resultado “terminar”: 我做完作业___。 (partícula de mudança)', ['了'], '“我做完作业了” indica que a tarefa foi concluída.']
  ]);
  B.order('zh', m, [
    ['Monte: “Por favor, abra a janela.”', '请|打开|窗户', '请打开窗户。'],
    ['Monte: “Eu terminei de fazer a lição.”', '我|做完|作业|了', '我做完作业了。']
  ]);
  B.translate('zh', m, [['Traduza: “Eu terminei de fazer a lição de casa.”', ['我做完了作业', '我做完了作业。', '我做完作业了', '我做完作业了。'], '做完 + (了) = terminar de fazer.']]);
  B.error('zh', m, [['我|没|看见|了|他|。 — qual segmento está sobrando?', 3, 'remover 了', 'Com 没 (negação no passado), não se usa 了: 我没看见他。']]);
  B.short('zh', m, [['Explique em português a diferença entre 看 e 看见.', ['看 é olhar/ler (ação); 看见 é ver (resultado/percepção)', '看 = olhar; 看见 = ver'], '看 = ação de olhar; 看见 = resultado de perceber visualmente.']]);
  B.tf('zh', m, [['Em 关上, 上 funciona como complemento de resultado indicando fechar.', true, '关上 = fechar; 上 marca o resultado.'], ['Em “走出去”, 去 indica movimento em direção a quem fala.', false, '去 indica movimento para longe de quem fala; para perto usa-se 来 (走进来).']]);
  B.dialogue('zh', m, [['— 你找到你的行李了吗？\n— ___', ['找到了，在出口旁边。', '找到吗？在出口。', '我找行李了。', '没找到吗？'], 0, 'Pergunta no passado com 找到; resposta natural: 找到了.']]);
  B.mcq('zh', m, [
    ['Ouça: o que a pessoa quer que você faça?', ['Feche a porta.', 'Abra a janela.', 'Apague a luz.', 'Pegue o livro.'], 0, 'O áudio diz 请把门关上 = por favor, feche a porta.', { audio: '请把门关上。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça: onde a pessoa colocou o livro?', ['Na mesa.', 'Na cadeira.', 'Na mochila.', 'No chão.'], 0, 'O áudio diz 我把书放在桌子上了 = coloquei o livro na mesa.', { audio: '我把书放在桌子上了。', type: 'listen', hideTranscript: true, skill: 'listening' }]
  ]);

  m = A.meta('zh', 'HSK4', 'zh-hsk4-u1', T2, 'grammar', { skill: 'grammar' });
  B.mcq('zh', m, [
    ['O que 把 faz em “我把书放在桌子上”?', ['destaca o objeto (书) antes do verbo com seu complemento de resultado/lugar', 'marca o passado', 'transforma a frase em pergunta', 'indica posse'], 0, 'Sujeito + 把 + objeto + verbo + complemento.'],
    ['“妈妈让我早点回家” significa:', ['Minha mãe me mandou voltar cedo para casa.', 'Minha mãe voltou cedo para casa.', 'Minha mãe me perguntou se eu voltei.', 'Eu mandei minha mãe voltar.'], 0, '让 = mandar/deixar alguém fazer algo.'],
    ['Qual frase com 把 está correta?', ['请把门打开。', '请把门开打。', '请门把打开。', '把请门打开。'], 0, '请 + 把 + objeto + verbo + complemento.'],
    ['“他问我明天去不去” significa:', ['Ele me perguntou se eu ia amanhã.', 'Ele me disse que iria amanhã.', 'Ele me mandou ir amanhã.', 'Ele foi amanhã comigo.'], 0, '问 + pergunta alternativa 去不去 = perguntou se ia.'],
    ['Qual frase está correta?', ['我把作业做完了。', '我把作业做。', '我作业把做完了。', '把我把作业做完了。'], 0, 'Com 把, o verbo precisa de complemento: 做完了.'],
    ['“老师让我们交作业” significa:', ['O professor mandou a gente entregar a lição.', 'O professor entregou a lição.', 'A gente perguntou ao professor.', 'O professor esqueceu a lição.'], 0, '让 + pessoa + verbo = mandar alguém fazer algo.']
  ]);
  B.fill('zh', m, [
    ['Complete com 把: 我___作业做完了。', ['把'], '我 + 把 + objeto + verbo + complemento.'],
    ['Complete com 放: 请把杯子___在桌子上。', ['放'], '放 + 在 + lugar = colocar em.'],
    ['Complete com “devolver”: 我明天___你的书。', ['还'], '还 (huán) = devolver.']
  ]);
  B.order('zh', m, [['Monte: “Por favor, abra a porta.”', '请|把|门|打开', '请把门打开。']]);
  B.rewrite('zh', m, [
    ['Reescreva com 把: 我打开了窗户。', ['我把窗户打开了', '我把窗户打开了。'], 'Objeto definido antes do verbo: 我 + 把 + 窗户 + 打开了.'],
    ['Transforme em discurso indireto: 他说：“我明天来。” → 他说…', ['他说他明天来', '他说他明天来。', '他说他明天会来'], 'Sem mudança de tempo verbal: 他说 + 他明天来.']
  ]);
  B.translate('zh', m, [['Traduza: “Por favor, coloque o livro na mesa.”', ['请把书放在桌子上', '请把书放在桌子上。', '请把书放在桌上', '请把书放在桌上。'], '请 + 把 + 书 + 放 + 在桌子上.']]);
  B.error('zh', m, [['请|你|把|窗户|打开|吗|。 — qual segmento está inadequado num pedido educado?', 5, 'remover 吗 (ou usar “好吗？” no final)', 'Pedido com 请…把… não leva 吗; pode-se dizer 请你把窗户打开，好吗？']]);
  B.tf('zh', m, [['Em “我把书放在桌子上了”, o objeto 书 aparece antes do verbo.', true, 'Com 把, o objeto vai antes do verbo e o verbo recebe complemento.'], ['Com 把, o verbo pode ficar sozinho, sem complemento.', false, 'O verbo com 把 precisa de complemento de resultado, direção, lugar (在/到) ou 给.']]);
  B.dialogue('zh', m, [['— 你把我的书放在哪儿了？\n— ___', ['我把你的书放在桌子上了。', '我把你的书放在。', '你把我放书了。', '我把放你的书了。'], 0, 'Resposta completa com 把: 我把你的书放在桌子上了.']]);
  B.short('zh', m, [['Como se diz “Eu esqueci o nome dele” em mandarim?', ['我忘了他的名字', '我忘了他的名字。', '我忘记了他的名字', '我忘记了他的名字。'], '忘(记) + 了 + objeto: 我忘了他的名字。']]);
  B.mcq('zh', m, [
    ['Ouça: o que a mãe pediu?', ['Voltar cedo para casa.', 'Comprar pão.', 'Lavar a louça.', 'Estudar mais.'], 0, 'O áudio diz 妈妈让我早点回家 = a mãe me mandou voltar cedo para casa.', { audio: '妈妈让我早点回家。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça: quem vai devolver o livro amanhã?', ['A pessoa que fala.', 'O professor.', 'A mãe.', 'Ninguém.'], 0, 'O áudio diz 我明天还你的书 = eu devolvo seu livro amanhã.', { audio: '我明天还你的书。', type: 'listen', hideTranscript: true, skill: 'listening' }]
  ]);
  B.write('zh', m, [[' escreva um pequeno recado em caracteres (3 a 5 frases) pedindo a um colega que faça três coisas usando 请 e 把 (abra a janela, coloque os livros na mesa, feche a porta).', '小王：请把窗户打开，把桌子上的书放在书架上，然后请把门关上。谢谢你！', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Verifique a estrutura 把 + objeto + verbo + complemento e o uso de 请.']]);

  /* ================= HSK4 · UNIDADE 2 ================= */

  A.lesson('zh', { level: 'HSK4', unitId: 'zh-hsk4-u2', topic: T3, area: 'vocabulary',
    objective: 'Falar de trabalho, estudos, entrevistas, reuniões e vida acadêmica com vocabulário do HSK4.',
    explanation: 'Trabalho: 公司 (gōngsī, empresa), 经理 (jīnglǐ, gerente), 同事 (tóngshì, colega de trabalho), 会议 (huìyì, reunião), 面试 (miànshì, entrevista), 简历 (jiǎnlì, currículo), 工资 (gōngzī, salário), 经验 (jīngyàn, experiência), 加班 (jiābān, fazer hora extra), 出差 (chūchāi, viagem de trabalho). Estudos: 大学 (dàxué, universidade), 专业 (zhuānyè, curso/especialização), 毕业 (bìyè, formar-se), 考试 (kǎoshì, exame/prova), 成绩 (chéngjì, nota/desempenho), 奖学金 (jiǎngxuéjīn, bolsa de estudos), 硕士 (shuòshì, mestrado). Frases: 我在一家公司工作 (trabalho numa empresa), 我明年大学毕业 (formo-me ano que vem), 他面试了一个新工作 (ele fez entrevista para um novo emprego).',
    tip: '“毕业” é verbo intransitivo: 我大学毕业 (formei-me na universidade); não diga “我毕业大学”. Para “formar-se em X”, use 我学的是X专业.',
    examples: [['我下个月大学毕业，正在找工作。', 'Formo-me na universidade no mês que vem e estou procurando trabalho.'], ['明天的会议很重要，请大家不要迟到。', 'A reunião de amanhã é importante; por favor, não se atrasem.'], ['他在这家公司工作了三年，经验很丰富。', 'Ele trabalha nesta empresa há três anos e tem bastante experiência.']],
    vocab: [
      ['公司', 'empresa; companhia', '我在一家中国公司工作。', { pinyin: 'gōngsī', pos: 'n' }],
      ['经理', 'gerente', '经理今天不在办公室。', { pinyin: 'jīnglǐ', pos: 'n' }],
      ['同事', 'colega de trabalho', '我的同事都很友好。', { pinyin: 'tóngshì', pos: 'n' }],
      ['会议', 'reunião', '明天上午有一个会议。', { pinyin: 'huìyì', pos: 'n' }],
      ['面试', 'entrevista (de emprego)', '我下午去面试。', { pinyin: 'miànshì', pos: 'n/v' }],
      ['简历', 'currículo', '请发给我你的简历。', { pinyin: 'jiǎnlì', pos: 'n' }],
      ['工资', 'salário', '这份工作的工资怎么样？', { pinyin: 'gōngzī', pos: 'n' }],
      ['经验', 'experiência', '他有三年工作经验。', { pinyin: 'jīngyàn', pos: 'n' }],
      ['专业', 'especialização; curso universitário', '我的专业是汉语。', { pinyin: 'zhuānyè', pos: 'n' }],
      ['毕业', 'formar-se; graduar-se', '我明年大学毕业。', { pinyin: 'bìyè', pos: 'v' }],
      ['大学', 'universidade', '他在大学学习经济。', { pinyin: 'dàxué', pos: 'n' }],
      ['考试', 'exame; prova', '下周我们有汉语考试。', { pinyin: 'kǎoshì', pos: 'n' }],
      ['成绩', 'nota; resultado; desempenho', '他的考试成绩很好。', { pinyin: 'chéngjì', pos: 'n' }]
    ] });

  m = A.meta('zh', 'HSK4', 'zh-hsk4-u2', T3, 'vocabulary', { skill: 'vocabulary' });
  B.mcq('zh', m, [
    ['“我下个月大学毕业” significa:', ['Eu me formo na universidade no mês que vem.', 'Eu começo a universidade no mês que vem.', 'Eu trabalho na universidade.', 'Eu prestei vestibular no mês passado.'], 0, '毕业 = formar-se; 大学 = universidade.'],
    ['“他在这家公司工作了三年” indica:', ['Ele trabalha nesta empresa há três anos.', 'Ele trabalhou três anos e saiu.', 'Ele trabalhará três anos nesta empresa.', 'Ele é dono da empresa há três anos.'], 0, 'Verbo + 了 + duração = ação que dura até o presente.'],
    ['O que significa 面试?', ['entrevista', 'reunião', 'salário', 'currículo'], 0, '面试 = entrevista (de emprego).'],
    ['Qual palavra significa “salário”?', ['工资', '简历', '成绩', '专业'], 0, '工资 = salário; 简历 = currículo; 成绩 = nota/resultado.'],
    ['“下周我们有汉语考试” significa:', ['Na semana que vem temos exame de chinês.', 'Na semana passada tivemos exame de chinês.', 'Hoje temos aula de chinês.', 'O exame de chinês foi cancelado.'], 0, '下周 = próxima semana; 考试 = exame.']
  ]);
  B.fill('zh', m, [
    ['Complete: 明天我有一个重要的___。 (reunião)', ['会议'], '会议 = reunião.'],
    ['Complete: 我明年大学___。 (formar-se)', ['毕业'], '毕业 = formar-se.'],
    ['Complete: 他有三年的工作___。 (experiência)', ['经验'], '经验 = experiência.']
  ]);
  B.order('zh', m, [['Monte: “Eu quero trabalhar numa empresa chinesa.”', '我|想|在|一家|中国|公司|工作', '我想在一家中国公司工作。']]);
  B.translate('zh', m, [
    ['Traduza: “Ele tem experiência e um bom currículo.”', ['他有经验，而且简历很好', '他有经验而且简历很好', '他有经验，简历也很好', '他有经验和很好的简历'], '有经验 + 简历很好.'],
    ['Traduza para o português: 我的专业是经济，明年毕业。', ['Minha especialização é Economia; formo-me no ano que vem.', 'Meu curso é Economia e eu me formo no próximo ano.'], '专业 = curso/especialização; 明年毕业 = formo-me no ano que vem.']
  ]);
  B.dialogue('zh', m, [['— 你为什么想换工作？\n— ___', ['因为我想找一份工资更高、能学习新东西的工作。', '因为我不喜欢工资。', '因为我想换公司吗？', '我工作了三年。'], 0, 'A resposta justifica com 因为 e menciona salário e aprendizado.']]);
  B.reading('zh', m, '李明今年二十二岁，下个月就要大学毕业了。他的专业是计算机，成绩一直很好。去年暑假，他去了一家小公司实习。虽然工作很忙，但是他学到了很多东西，还认识了不少同事。现在他正在准备一家大公司的面试。他说：“我希望找到一份好工作，工资不用最高，但是环境要好，能让我继续学习。”', [
    ['Qual é a situação de Li Ming?', ['Ele vai se formar na universidade no mês que vem.', 'Ele já trabalha há dez anos.', 'Ele entrou na universidade este ano.', 'Ele desistiu da universidade.'], 0, '“下个月就要大学毕业了.”'],
    ['O que ele fez no verão passado?', ['Fez estágio numa pequena empresa.', 'Viajou para o exterior.', 'Abriu uma empresa.', 'Prestou exame de mestrado.'], 0, '“去年暑假，他去了一家小公司实习.”'],
    ['O que Li Ming mais valoriza num emprego?', ['Um bom ambiente em que possa continuar aprendendo.', 'O salário mais alto do mercado.', 'Viajar todos os meses.', 'Trabalhar sozinho.'], 0, '“工资不用最高，但是环境要好，能让我继续学习.”']
  ]);
  B.match('zh', m, [['Associe o termo ao português:', '工资=salário;面试=entrevista;简历=currículo;同事=colega de trabalho', 'Vocabulário de trabalho e estudos.']]);
  B.short('zh', m, [['Como se diz “reunião” em mandarim?', ['会议', 'huìyì'], '会议 (huìyì) = reunião.']]);
  B.tf('zh', m, [['“毕业” é usado com 大学 antes do verbo: 我大学毕业.', true, '大学毕业 = formar-se na universidade.'], ['“成绩” significa salário.', false, '成绩 = nota/resultado/desempenho; salário é 工资.']]);
  B.write('zh', m, [['Escreva em caracteres (4 a 6 frases) uma pequena apresentação profissional: nome, o que estuda ou onde trabalha, experiência, o que procura e uma qualidade.', '我叫王小雨，今年二十三岁。我在大学学习中文，明年毕业。我在一家公司实习过六个月，有很多经验。我想找一份能用中文工作的工作。我工作很认真，也喜欢学习新东西。', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Verifique uso de 毕业, 经验, 公司, 面试 e conectores.']]);

  A.lesson('zh', { level: 'HSK4', unitId: 'zh-hsk4-u2', topic: T4, area: 'reading',
    objective: 'Ler textos informativos e narrativos de nível intermediário e compreender áudios com detalhes específicos.',
    explanation: 'Estratégias de leitura em HSK4: localize quem, quando, onde, o que aconteceu e por quê; observe conectores (因为…所以…, 但是, 虽然…但是…, 先…然后…, 最后); separe fatos de opiniões (“我觉得”, “他说”); infira o sentido de palavras desconhecidas pelo contexto. Vocabulário útil: 文章 (wénzhāng, artigo/texto), 新闻 (xīnwén, notícias), 故事 (gùshi, história), 报告 (bàogào, relatório), 计划 (jìhuà, plano/planejar), 安排 (ānpái, organizar/agendar), 约 (yuē, marcar encontro/combinar), 迟到 (chídào, chegar atrasado), 平时 (píngshí, normalmente), 周末 (zhōumò, fim de semana), 首先 (shǒuxiān, em primeiro lugar). Na escuta, identifique primeiro o tema geral e depois números, horários, lugares e nomes. Ao ouvir “我先…然后…最后…”, acompanhe a ordem das ações.',
    tip: 'Em textos e áudios, não pare na primeira palavra desconhecida: continue e volte depois para inferir pelo contexto.',
    examples: [['首先，我们要看新闻；然后，写报告；最后，安排明天的会议。', 'Primeiro, vamos ver as notícias; depois, escrever o relatório; por fim, agendar a reunião de amanhã.'], ['他平时不迟到，今天却迟到了。', 'Normalmente ele não se atrasa, mas hoje se atrasou.'], ['周末我约了同事看电影。', 'No fim de semana combinei com um colega de ir ao cinema.']],
    vocab: [
      ['文章', 'artigo; texto', '这篇文章很有意思。', { pinyin: 'wénzhāng', pos: 'n' }],
      ['新闻', 'notícias', '我每天早上看新闻。', { pinyin: 'xīnwén', pos: 'n' }],
      ['故事', 'história; conto', '他给我们讲了一个故事。', { pinyin: 'gùshi', pos: 'n' }],
      ['报告', 'relatório', '请明天把报告发给我。', { pinyin: 'bàogào', pos: 'n' }],
      ['计划', 'plano; planejar', '我们的计划是周末去爬山。', { pinyin: 'jìhuà', pos: 'n/v' }],
      ['安排', 'organizar; agendar; arranjar', '我来安排明天的会议。', { pinyin: 'ānpái', pos: 'v' }],
      ['约', 'combinar; marcar (encontro)', '我约了朋友周末看电影。', { pinyin: 'yuē', pos: 'v' }],
      ['迟到', 'chegar atrasado', '对不起，我迟到了。', { pinyin: 'chídào', pos: 'v' }],
      ['平时', 'normalmente; em geral', '他平时七点起床。', { pinyin: 'píngshí', pos: 'n' }],
      ['周末', 'fim de semana', '周末你有什么计划？', { pinyin: 'zhōumò', pos: 'n' }],
      ['首先', 'em primeiro lugar; primeiro', '首先，我想说谢谢大家。', { pinyin: 'shǒuxiān', pos: 'adv' }]
    ] });

  m = A.meta('zh', 'HSK4', 'zh-hsk4-u2', T4, 'reading', { skill: 'reading' });
  B.reading('zh', m, '上周五，公司经理给每个同事发了一封邮件，说下周二有一个重要的会议，请大家准备好自己的报告。小王平时工作很认真，但是这次他忘了准备。星期一的晚上，他的同事小李给他打电话：“你准备好了吗？明天上午九点开会，经理不喜欢迟到的人。” 小王听了以后，马上打开电脑，工作到半夜。第二天，他的报告得到了经理的表扬。', [
    ['Quando será a reunião importante?', ['Na terça-feira da semana seguinte, às 9h.', 'Na sexta-feira passada.', 'Na segunda-feira à noite.', 'No domingo pela manhã.'], 0, '“下周二有一个重要的会议” e “明天上午九点开会” (a ligação é segunda à noite).'],
    ['Por que Xiaoli ligou para Xiao Wang?', ['Para avisá-lo da reunião e que o gerente não gosta de atrasos.', 'Para pedir o relatório emprestado.', 'Para convidá-lo para jantar.', 'Para contar que foi promovido.'], 0, 'Ela pergunta se ele está pronto e avisa sobre a reunião e o horário.'],
    ['O que aconteceu com o relatório de Xiao Wang?', ['Foi elogiado pelo gerente.', 'Foi recusado pelo gerente.', 'Ele esqueceu o relatório em casa.', 'O gerente não leu o relatório.'], 0, '“他的报告得到了经理的表扬.”']
  ]);
  B.mcq('zh', m, [
    ['Ouça e responda: qual é o plano para o fim de semana?', ['Ir escalar a montanha.', 'Ficar em casa estudando.', 'Viajar de avião.', 'Trabalhar no relatório.'], 0, 'O áudio diz 我们的计划是周末去爬山 = nosso plano é ir escalar a montanha no fim de semana.', { audio: '我们的计划是周末去爬山。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e responda: que horas é a reunião?', ['Às nove da manhã.', 'Às duas da tarde.', 'Às sete da noite.', 'Às oito e meia.'], 0, 'O áudio diz 明天上午九点开会 = a reunião é amanhã às 9h.', { audio: '明天上午九点开会。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e responda: por que ele chegou atrasado?', ['Porque havia muito trânsito.', 'Porque esqueceu a hora.', 'Porque perdeu o ônibus.', 'Porque estava doente.'], 0, 'O áudio diz 对不起，我迟到了，路上堵车了 = desculpe, estou atrasado, houve congestionamento.', { audio: '对不起，我迟到了，路上堵车了。', type: 'listen', hideTranscript: true, skill: 'listening' }],
    ['Ouça e responda: o que a pessoa faz primeiro?', ['Lê as notícias.', 'Escreve o relatório.', 'Marca a reunião.', 'Toma café.'], 0, 'O áudio diz 首先我看新闻，然后写报告 = primeiro leio as notícias, depois escrevo o relatório.', { audio: '首先我看新闻，然后写报告。', type: 'listen', hideTranscript: true, skill: 'listening' }]
  ]);
  B.dictation('zh', m, [
    ['我平时七点起床，周末八点起床。', 'Ditado: 我平时七点起床，周末八点起床 (normalmente acordo às 7h; nos fins de semana, às 8h).'],
    ['他约了朋友周末去看电影。', 'Ditado: 他约了朋友周末去看电影 (ele combinou com um amigo de ir ao cinema no fim de semana).']
  ]);
  B.mcq('zh', m, [
    ['No texto, “得到了经理的表扬” significa:', ['recebeu elogio do gerente', 'foi repreendido pelo gerente', 'foi demitido pelo gerente', 'foi ignorado pelo gerente'], 0, '表扬 = elogio; 得到 = receber.']
  ]);
  B.fill('zh', m, [
    ['Complete: 他___常工作很认真，今天却迟到了。 (normalmente)', ['平'], '平时 = normalmente: 他平时工作很认真。'],
    ['Complete: 请明天把报告发___我。 (para mim)', ['给'], '发给我 = enviar para mim.']
  ]);
  B.order('zh', m, [['Monte: “Primeiro leio as notícias, depois escrevo o relatório.”', '首先|我|看|新闻|然后|写|报告', '首先我看新闻然后写报告。']]);
  B.match('zh', m, [['Associe o termo ao sentido:', '新闻=notícias;报告=relatório;计划=plano;迟到=chegar atrasado', 'Vocabulário de leitura e comunicação.']]);
  B.short('zh', m, [['Responda em português: qual é a diferença entre “平时” e “周末”?', ['平时 = normalmente, durante a semana/dia comum; 周末 = fim de semana', '平时 = em dias normais; 周末 = sábado e domingo'], '平时 = em dias normais; 周末 = sábado e domingo.']]);
  B.tf('zh', m, [['Em “首先…然后…最后…”, os conectores indicam a ordem das ações.', true, 'Indicam sequência: primeiro, depois, por fim.'], ['“迟到” significa chegar cedo.', false, '迟到 = chegar atrasado; chegar cedo seria 早到.']]);
  B.speak('zh', m, [['Em 30 segundos, conte em mandarim o que você fez no fim de semana passado. Use 首先…然后…最后… e pelo menos uma expressão de tempo (周末, 上午, 晚上).', '周末我先去商店买水果，然后和朋友一起吃饭，最后在家里看电影。晚上十点睡觉。', 'Use verbos no passado com 了 e conectores de sequência.']]);

  window.AOBA_ZH_HSK4_TOPICS = { T1: T1, T2: T2, T3: T3, T4: T4 };
})();
