/* AOBA — Inglês C1 (CEFR): precisão, registro, léxico avançado, produção e compreensão de linguagem natural. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  /* ================= UNIDADE 1 · PRECISÃO E REGISTRO ================= */

  A.lesson('en', { level: 'C1', unitId: 'en-c1-u1', topic: 'Nuances gramaticais e estruturas complexas', area: 'grammar',
    objective: 'Usar estruturas avançadas (subjuntivo, inversão, particípios, discurso indireto complexo) com precisão.',
    explanation: 'No C1, a gramática serve à nuance: subjuntivo mandativo (“The committee recommended that he resign” / “It is essential that every applicant be interviewed”); inversão enfática; orações participiais (“Having been warned, they changed the plan”); “would rather / it’s high time + past”; “as if / as though + past”; verbos de relato com matizes (allege, concede, contend, imply). Escolha a estrutura conforme o efeito de sentido, não apenas pela correção.',
    tip: 'Depois de “recommend/suggest/insist/It is vital that”, use o verbo base para todas as pessoas: “that she be”, “that he go”.',
    vocab: [
      ['resign', 'renunciar; pedir demissão', 'The board recommended that he resign immediately.', { pos: 'v' }],
      ['it is imperative that', 'é imperativo que (+ subjuntivo)', 'It is imperative that every document be checked.', { pos: 'expr' }],
      ['would rather', 'preferiria', 'I would rather you didn’t mention this to anyone.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'C1', unitId: 'en-c1-u1', topic: 'Linguagem formal e informal', area: 'formal-english',
    objective: 'Adequar o registro ao contexto, alternando entre formal, neutro e informal.',
    explanation: 'Registro formal: vocabulário de origem latina (commence, purchase, request, assist, sufficient), sem contrações, voz passiva e estruturas impessoais. Informal: phrasal verbs (start, buy, ask, help, enough), contrações, perguntas diretas e vocativos. Compare: “We regret to inform you…” vs “Sorry to say…”; “Please find attached…” vs “Here’s the file”. A escolha errada de registro soa inadequada mesmo quando a gramática está correta.',
    tip: 'Em e-mails profissionais, evite “Hey” e gírias; prefira “Dear…”, “I am writing to…” e “Kind regards”.',
    vocab: [
      ['commence', 'começar (formal)', 'The ceremony will commence at 7 p.m.', { pos: 'v' }],
      ['purchase', 'comprar; compra (formal)', 'Please retain your receipt as proof of purchase.', { pos: 'v' }],
      ['sufficient', 'suficiente (formal)', 'We do not have sufficient information to decide.', { pos: 'adj' }]
    ] });

  let m = A.meta('en', 'C1', 'en-c1-u1', 'Nuances gramaticais e estruturas complexas', 'grammar', { skill: 'grammar' });
  B.mcq('en', m, [
    ['The committee recommended that he ___ immediately.', ['resign', 'resigns', 'resigned', 'will resign'], 0, 'Subjuntivo mandativo após “recommend that”: verbo base (resign).'],
    ['It is imperative that every document ___ checked.', ['be', 'is', 'will be', 'was'], 0, 'Subjuntivo após “It is imperative that”: be.'],
    ['I’d rather you ___ mention this to anyone.', ['didn’t', 'don’t', 'won’t', 'haven’t'], 0, '“Would rather + sujeito + past simple”: didn’t mention.']
  ]);
  B.error('en', m, [['The|board|insisted|that|she|resigns|before|the|merger — qual trecho está errado?', 5, 'resign', 'Após “insisted that” (subjuntivo) usamos o verbo base: resign.']]);
  B.rewrite('en', m, [['Reescreva com “Having been + particípio”: “After she had been warned twice, she changed her attitude.”', ['Having been warned twice, she changed her attitude'], 'Oração participial perfeita: Having been warned…']]);
  B.translate('en', m, [['Traduza: “É essencial que todos os candidatos sejam entrevistados.”', ['It is essential that every candidate be interviewed', 'It is essential that all candidates be interviewed'], 'Subjuntivo: It is essential that… be interviewed.']]);

  m = A.meta('en', 'C1', 'en-c1-u1', 'Linguagem formal e informal', 'formal-english', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['Qual frase é a mais formal?', ['We regret to inform you that your application was unsuccessful.', 'Sorry, you didn’t get the job.', 'Bad news — you’re out.', 'No luck this time!'], 0, '“We regret to inform you…” é a fórmula formal clássica.'],
    ['Em um e-mail formal, “I am writing to ___” é mais adequado que “I wanna…”.', ['request information', 'ask stuff', 'get info', 'know things'], 0, '“Request information” é formal e preciso.'],
    ['Qual é o equivalente formal de “enough”?', ['sufficient', 'plenty', 'loads', 'a bunch'], 0, '“Sufficient” é o equivalente formal de “enough”.']
  ]);
  B.rewrite('en', m, [['Reescreva em registro formal: “We can’t fix the problem right now, so we’ll do it later.”', ['We are unable to resolve the problem at present; therefore, it will be addressed at a later stage', 'We are unable to resolve the issue at present and will address it at a later stage', 'We cannot resolve the problem at present, so it will be fixed later'], 'Evite contrações e phrasal verbs informais; use vocabulário latino e conectores formais.']]);
  B.match('en', m, [['Associe informal → formal:', 'start=commence;buy=purchase;ask=request;help=assist', 'Start → commence; buy → purchase; ask → request; help → assist.']]);
  B.tf('en', m, [['“Please find attached my report” é uma fórmula adequada para e-mail profissional.', true, 'Correto: expressão formal padrão em e-mails profissionais.']]);

  /* ================= UNIDADE 2 · LÉXICO E ESTILO ================= */

  A.lesson('en', { level: 'C1', unitId: 'en-c1-u2', topic: 'Vocabulário acadêmico avançado', area: 'academic-english',
    objective: 'Usar vocabulário acadêmico avançado com precisão em textos e discussões.',
    explanation: 'Léxico acadêmico avançado: empirical (empírico), paradigm (paradigma), scrutiny (escrutínio), discrepancy (discrepância), caveat (ressalva), nuanced (cheio de nuances), corroborate (corroborar), substantiate (fundamentar), refute (refutar), imply vs infer, conspicuous (evidente), prevalent (predominante), inherent (inerente), arbitrary (arbitrário), mitigate (mitigar), viable (viável), undermine (minar).',
    tip: '“Imply” é o que o autor sugere; “infer” é o que o leitor conclui. Não troque os dois.',
    vocab: [
      ['empirical', 'empírico (baseado em observação/dados)', 'The theory lacks empirical support.', { pos: 'adj' }],
      ['mitigate', 'mitigar; atenuar', 'New policies were introduced to mitigate the effects of the crisis.', { pos: 'v' }],
      ['undermine', 'minar; enfraquecer', 'The scandal undermined public trust in the government.', { pos: 'v' }]
    ] });
  A.lesson('en', { level: 'C1', unitId: 'en-c1-u2', topic: 'Idioms avançados', area: 'idioms',
    objective: 'Interpretar e usar expressões idiomáticas avançadas em contextos profissionais e sociais.',
    explanation: 'Idioms avançados: “a blessing in disguise” (um mal que vem para o bem), “the tip of the iceberg” (a ponta do iceberg), “cut corners” (fazer as coisas às pressas/por baixo), “bite the bullet” (encarar algo difícil), “sit on the fence” (ficar em cima do muro), “burn bridges” (romper relações), “play devil’s advocate” (fazer o advogado do diabo), “the ball is in your court” (a decisão é sua), “throw in the towel” (desistir), “in the same boat” (na mesma situação).',
    tip: 'Observe o contexto: “cut corners” tem conotação negativa (economizar de forma arriscada), não “economizar tempo”.',
    vocab: [
      ['a blessing in disguise', 'um mal que vem para o bem', 'Losing that job was a blessing in disguise.', { pos: 'idiom' }],
      ['bite the bullet', 'encarar algo difícil; aguentar firme', 'We have to bite the bullet and cut costs.', { pos: 'idiom' }],
      ['the ball is in your court', 'a decisão é sua; a bola está com você', 'We made our offer; now the ball is in your court.', { pos: 'idiom' }]
    ] });
  A.lesson('en', { level: 'C1', unitId: 'en-c1-u2', topic: 'Precisão lexical e coesão textual', area: 'writing',
    objective: 'Escolher palavras precisas e garantir coesão entre frases e parágrafos.',
    explanation: 'Precisão lexical: evite verbos vagos (do, make, get, thing, stuff) e prefira termos específicos (conduct an analysis, obtain approval, a factor). Coesão: use referência (this trend, such measures, the former/the latter), substituição (one, ones, do so), elipse, conectores e repetição intencional de termos-chave. Coerência: cada parágrafo tem uma ideia central e progride logicamente. Evite “paragraphs” de uma frase e frases longas demais.',
    tip: 'Ao revisar, pergunte de cada frase: “o que esta frase acrescenta à anterior?”.',
    vocab: [
      ['the former / the latter', 'o primeiro / o último (entre dois)', 'Both proposals were considered; the former was cheaper, the latter more effective.', { pos: 'expr' }],
      ['such measures', 'tais medidas', 'Such measures proved effective in reducing emissions.', { pos: 'expr' }],
      ['in this respect', 'nesse aspecto', 'In this respect, the policy has been successful.', { pos: 'expr' }]
    ] });

  m = A.meta('en', 'C1', 'en-c1-u2', 'Vocabulário acadêmico avançado', 'academic-english', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['The theory lacks ___ support; it is based mostly on speculation.', ['empirical', 'arbitrary', 'viable', 'prevalent'], 0, '“Empirical support” = apoio baseado em dados/observação.'],
    ['New policies were introduced to ___ the effects of the crisis.', ['mitigate', 'undermine', 'refute', 'corroborate'], 0, '“Mitigate” = atenuar, reduzir.'],
    ['The scandal ___ public trust in the government.', ['undermined', 'corroborated', 'substantiated', 'viable'], 0, '“Undermine” = enfraquecer, minar.']
  ]);
  B.fill('en', m, [['Complete: The author does not provide a single ___ for his claim. (evidência)', ['evidence'], '“Evidence” = evidência/comprovação.']]);
  B.match('en', m, [['Associe o termo acadêmico ao significado:', 'mitigate=atenuar;undermine=minar;corroborate=corroborar;refute=refutar', 'Mitigate = atenuar; undermine = minar; corroborate = corroborar; refute = refutar.']]);
  B.error('en', m, [['The|data|does|not|corroborate|with|the|hypothesis — qual trecho está errado?', 5, '(remover “with”)', '“Corroborate” é transitivo direto: corroborate the hypothesis.']]);

  m = A.meta('en', 'C1', 'en-c1-u2', 'Idioms avançados', 'idioms', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['Losing that job turned out to be a ___ in disguise: I found a much better one.', ['blessing', 'bullet', 'towel', 'fence'], 0, '“A blessing in disguise” = algo ruim que acaba sendo bom.'],
    ['We have to ___ the bullet and cut costs.', ['bite', 'throw', 'burn', 'sit'], 0, '“Bite the bullet” = encarar algo difícil.'],
    ['The ball is in your ___ now: we’ve made our offer.', ['court', 'field', 'iceberg', 'boat'], 0, '“The ball is in your court” = a decisão/vez é sua.']
  ]);
  B.tf('en', m, [
    ['“To cut corners” significa fazer algo gastando menos dinheiro ou esforço, geralmente com risco de pior qualidade.', true, 'Correto: conotação negativa de economizar de forma arriscada.'],
    ['“To sit on the fence” significa tomar uma decisão firme rapidamente.', false, 'Incorreto: significa ficar em cima do muro, sem se posicionar.']
  ]);
  B.dialogue('en', m, [['— Should we accept their offer or wait for a better one?\n— We’ve given you all the information; ___.', ['the ball is in your court', 'it’s the tip of the iceberg', 'you’re in the same boat', 'it’s a blessing in disguise'], 0, 'A expressão indica que a decisão cabe ao interlocutor.']]);
  B.fill('en', m, [['Complete: Don’t ___ bridges — you might need their help in the future.', ['burn'], '“Burn bridges” = romper relações de forma definitiva.']]);

  m = A.meta('en', 'C1', 'en-c1-u2', 'Precisão lexical e coesão textual', 'writing', { skill: 'writing' });
  B.mcq('en', m, [
    ['Qual opção é mais precisa que “do an analysis”?', ['conduct an analysis', 'make an analysis thing', 'get an analysis', 'take an analysis'], 0, '“Conduct an analysis” é a colocação precisa e formal.'],
    ['“Both proposals were considered; the former was cheaper.” “The former” refere-se a:', ['à primeira proposta mencionada', 'à segunda proposta', 'a nenhuma das duas', 'a uma terceira proposta'], 0, '“The former” = o primeiro de dois; “the latter” = o último.'],
    ['Qual frase contribui melhor para a coesão de um parágrafo sobre poluição?', ['Such measures proved effective in reducing emissions.', 'Things are bad.', 'I like pizza.', 'Do it.'], 0, '“Such measures” retoma o que foi dito antes e mantém o tema.']
  ]);
  B.rewrite('en', m, [['Reescreva evitando repetição: “The company launched a product. The product is innovative. The product sold well.”', ['The company launched a product; it is innovative and sold well', 'The company launched an innovative product, which sold well'], 'Use pronomes relativos ou coordenação para evitar repetição.']]);
  B.correction('en', m, [['Corrija a precisão lexical: “The researchers made a research about the topic.”', ['The researchers conducted research on the topic', 'The researchers did research on the topic', 'The researchers carried out research on the topic'], 'Colocação correta: conduct/do/carry out research (on a topic).']]);
  B.discursive('en', m, [['Escreva um parágrafo de 90–120 palavras sobre a importância da precisão lexical na escrita acadêmica, usando pelo menos dois conectores de coesão e um exemplo.', 'Precision in academic writing is not mere stylistic preference; vague words such as “thing” or “do” blur distinctions that carry meaning. When an author writes “conduct an analysis” instead of “do an analysis”, the register becomes clearer and the action more specific. In addition, cohesive devices such as “such measures” or “the former” allow the writer to connect sentences without tedious repetition. In this respect, precision and cohesion work together: precise terms give readers the exact concept, while cohesive links show how concepts relate. Without these tools, even well-researched arguments can appear imprecise or fragmented.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie se o parágrafo tem ideia central, conectores e exemplo concreto.']]);
  B.pron('en', m, [['Qual sílaba é tônica em “empirical”?', ['em-PI-ri-cal', 'EM-pi-ri-cal', 'em-pi-RI-cal', 'em-pi-ri-CAL'], 0, 'A tônica é a segunda sílaba: em-PI-ri-cal (/ɪmˈpɪrɪkl/).']]);

  /* ================= UNIDADE 3 · PRODUÇÃO E LEITURA ================= */

  A.lesson('en', { level: 'C1', unitId: 'en-c1-u3', topic: 'Writing: textos extensos e ensaios', area: 'writing',
    objective: 'Planejar, escrever e revisar ensaios e textos extensos com argumentação sofisticada.',
    explanation: 'Estrutura de ensaio: introdução com contextualização e tese; parágrafos de desenvolvimento (um argumento por parágrafo, com evidência e análise); contra-argumento e refutação; conclusão que retoma a tese e projeta implicações. Recursos: nominalização (the decline of…), hedging (it could be argued that…), variação sintática (inversão, orações relativas, participiais), coesão lexical (sinônimos e referência). Reserve tempo para revisar: tese, progressão, gramática e vocabulário.',
    tip: 'Uma tese forte é específica e discutível. Evite “This essay will talk about…”.',
    vocab: [
      ['it could be argued that', 'poder-se-ia argumentar que (hedging)', 'It could be argued that the policy has failed.', { pos: 'expr' }],
      ['drawback', 'desvantagem; ponto negativo', 'The main drawback of the plan is its cost.', { pos: 'n' }],
      ['outweigh', 'superar; pesar mais que', 'The benefits outweigh the risks.', { pos: 'v' }]
    ] });
  A.lesson('en', { level: 'C1', unitId: 'en-c1-u3', topic: 'Speaking: apresentações e debates', area: 'speaking',
    objective: 'Estruturar apresentações, sinalizar partes do discurso e participar de debates complexos.',
    explanation: 'Apresentação: abertura (“Today I’d like to focus on…”), roteiro (“I’ll begin by…, then…, and finally…”), transições (“Moving on to…”, “Having discussed X, let’s turn to Y”), ênfase (“What matters most is…”), encerramento (“To conclude…”). Debates: concordar parcialmente, pedir esclarecimento (“Could you elaborate on that?”), reformular (“What I mean is…”), responder a objeções com evidência e concluir.',
    tip: 'Fale em blocos curtos e faça pausas; não leia o texto palavra por palavra.',
    vocab: [
      ['Moving on to', 'passando para', 'Moving on to the next point, let’s examine the costs.', { pos: 'expr' }],
      ['Could you elaborate on that?', 'Você poderia detalhar isso?', 'Could you elaborate on that? I’m not sure I follow.', { pos: 'expr' }],
      ['To conclude', 'para concluir', 'To conclude, I’d like to leave you with one question.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'C1', unitId: 'en-c1-u3', topic: 'Reading: artigos e interpretação', area: 'critical-reading',
    objective: 'Interpretar artigos de opinião e acadêmicos, identificando argumento, evidência e recursos retóricos.',
    explanation: 'Ao ler artigos: mapeie a estrutura (tese, argumentos, evidências, objeções, conclusão); avalie a qualidade das evidências (fontes, dados, exemplos); identifique recursos retóricos (analogias, perguntas retóricas, apelo à autoridade, hipérbole); reconheça o público-alvo e a intenção; compare com outros textos. Separe o que o texto afirma do que você acha que ele insinua.',
    tip: 'Anote em uma frase a tese do autor e as duas principais evidências antes de responder às questões.',
    vocab: [
      ['thesis', 'tese; argumento central', 'The thesis appears at the end of the introduction.', { pos: 'n' }],
      ['rhetoric', 'retórica', 'The author uses rhetoric to persuade the reader.', { pos: 'n' }],
      ['underlying', 'subjacente; por trás', 'The underlying assumption is that people act rationally.', { pos: 'adj' }]
    ] });

  m = A.meta('en', 'C1', 'en-c1-u3', 'Writing: textos extensos e ensaios', 'writing', { skill: 'writing' });
  B.mcq('en', m, [
    ['Qual é a melhor tese para um ensaio argumentativo?', ['Although remote work increases productivity for some roles, it should be combined with regular in-person collaboration.', 'This essay will talk about remote work.', 'Remote work is good and bad.', 'Many people work from home nowadays.'], 0, 'Uma tese forte é específica, discutível e delimitada.'],
    ['Qual expressão é típica de “hedging” acadêmico?', ['It could be argued that…', 'Everyone knows that…', 'Obviously…', 'It is 100% certain that…'], 0, 'Hedging suaviza a afirmação e evita generalizações absolutas.']
  ]);
  B.rewrite('en', m, [['Transforme em linguagem mais acadêmica: “The government did a lot of things to fix the problem.”', ['The government implemented several measures to address the problem', 'The government took various measures to address the issue'], 'Evite “do things”; prefira nominalizações e verbos precisos.']]);
  B.discursive('en', m, [['Escreva um ensaio curto (180–220 palavras) sobre: “O acesso à internet deveria ser considerado um direito básico?” Inclua introdução com tese, dois argumentos, um contra-argumento e conclusão.', 'Access to the internet can reasonably be considered a basic right in societies where education, public services and work increasingly depend on it. First, students without a reliable connection are excluded from online learning, homework platforms and much of the information available today. Second, many government services and job applications are now digital by default, which places citizens without access at a serious disadvantage. Opponents argue that internet access is a commodity rather than a right, and that public money should prioritize food, health and housing. This objection is understandable; nevertheless, connectivity is precisely what helps people access information about health, jobs and public assistance. Therefore, guaranteeing basic internet access does not mean providing luxury; it means removing a barrier to participation. In conclusion, while governments must continue to fund essential services, treating connectivity as a basic right is a practical step toward equal opportunity.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Verifique: tese delimitada, argumentos com evidência, contra-argumento respondido, conclusão coerente.']]);

  m = A.meta('en', 'C1', 'en-c1-u3', 'Speaking: apresentações e debates', 'speaking', { skill: 'speaking' });
  B.dialogue('en', m, [
    ['— ___ Could you explain how the budget will be funded?\n— Certainly. Half will come from local taxes and half from a national grant.', ['Could you elaborate on that?', 'Moving on to another topic.', 'To conclude,', 'I totally disagree.'], 0, 'Pedir detalhamento: “Could you elaborate on that?”'],
    ['— ___, I’d like to summarize the three main points.', ['To conclude', 'To begin with', 'By the way', 'On the contrary'], 0, 'Encerramento de apresentação: “To conclude…”.']
  ]);
  B.speak('en', m, [['Faça uma apresentação oral de 60 segundos sobre um tema da sua área (trabalho, estudos ou interesse pessoal). Use abertura, dois pontos com transição e encerramento.', 'Today I’d like to talk about the importance of sleep for learning. I’ll begin by explaining how sleep affects memory, then I’ll mention two practical habits, and finally I’ll give a short conclusion. First, during sleep the brain consolidates what we learned during the day. Second, a regular schedule and less screen time before bed improve sleep quality. To conclude, studying hard is not enough; resting well is part of learning.', 'Use “Today I’d like to…”, “Moving on to…”, “To conclude…”.']]);
  B.tf('en', m, [['Em uma apresentação, “Moving on to…” sinaliza uma transição para o próximo ponto.', true, 'Correto: é uma expressão de transição.']]);

  m = A.meta('en', 'C1', 'en-c1-u3', 'Reading: artigos e interpretação', 'critical-reading', { skill: 'reading' });
  B.reading('en', m, 'For decades, economists treated GDP growth as the ultimate measure of national success. Yet a growing number of scholars argue that this metric is fundamentally flawed. GDP counts spending on cleaning up an oil spill as a contribution to the economy, while ignoring unpaid care work and the depletion of natural resources. Critics of the GDP-centric view do not deny that growth matters; rather, they contend that it captures only one dimension of well-being. Their proposal is not to abandon growth altogether, but to complement it with indicators that reflect health, education, inequality and environmental sustainability. The debate is less technical than it seems: what we measure shapes what governments prioritize.', [
    ['What is the author’s central argument?', ['GDP alone is an insufficient measure of national success.', 'GDP growth should be completely abandoned.', 'Governments should not measure well-being.', 'Unpaid care work increases GDP.'], 0, 'O autor defende que o PIB é insuficiente e deve ser complementado.'],
    ['Why does the author mention an oil spill?', ['To show that GDP can count harmful cleanup spending as economic growth.', 'To argue that oil companies should pay more taxes.', 'To give an example of unpaid care work.', 'To prove that GDP ignores inequality.'], 0, 'O texto diz que o PIB conta gastos com limpeza de vazamentos como contribuição econômica.'],
    ['The phrase “rather, they contend” is closest in meaning to:', ['instead, they argue', 'however, they deny', 'therefore, they agree', 'for example, they measure'], 0, '“Contend” = argumentar, sustentar; “rather” = em vez disso.'],
    ['What underlying assumption supports the author’s view?', ['What societies measure influences their priorities.', 'Economic growth never matters.', 'Health and education cannot be measured.', 'Economists always agree with each other.'], 0, 'O texto conclui: “what we measure shapes what governments prioritize.”']
  ]);
  B.mcq('en', m, [['O recurso retórico em “what we measure shapes what governments prioritize” é:', ['uma generalização persuasiva que resume a tese', 'uma citação de autoridade', 'uma pergunta retórica', 'uma hipérbole'], 0, 'A frase final sintetiza a tese de forma enfática.']]);
  B.fill('en', m, [['Complete com o termo do texto: os críticos não negam que o crescimento importa; eles ___ que o PIB captura só uma dimensão. (sustentam)', ['contend', 'argue'], '“Contend” = sustentar/argumentar.']]);
  B.short('en', m, [['Qual é a proposta dos críticos, segundo o texto? (em português)', ['complementar o PIB com indicadores de saúde, educação, desigualdade e sustentabilidade', 'abandonar o crescimento'], 'O texto diz: “complement it with indicators that reflect health, education, inequality and environmental sustainability”.']]);

  /* ================= UNIDADE 4 · COMPREENSÃO NATURAL ================= */

  A.lesson('en', { level: 'C1', unitId: 'en-c1-u4', topic: 'Listening: linguagem natural em contexto', area: 'listening',
    objective: 'Compreender fala natural em diferentes contextos e sotaques, inferindo intenção e atitude.',
    explanation: 'Na fala natural, o significado vai além das palavras: entonação, hesitações, marcadores de discurso (well, you know, I mean, actually, sort of, kind of), elipses e reduced forms (“What do you wanna do?” → “Whaddya wanna do?”). Pratique ouvir em velocidade normal, identificar a atitude do falante (entusiasmo, dúvida, ironia) e tomar notas de palavras-chave em vez de tentar captar cada som.',
    tip: 'Ouça uma vez sem texto para a ideia geral; só depois confira a transcrição e repita em voz alta.',
    vocab: [
      ['actually', 'na verdade; na realidade', 'Actually, I’ve never been there.', { pos: 'adv' }],
      ['kind of', 'meio; um pouco (informal)', 'I’m kind of tired today.', { pos: 'expr' }],
      ['I mean', 'quer dizer; digo', 'It’s not bad, I mean, it could be better.', { pos: 'expr' }]
    ] });

  m = A.meta('en', 'C1', 'en-c1-u4', 'Listening: linguagem natural em contexto', 'listening', { skill: 'listening' });
  B.mcq('en', m, [
    ['Ouça e responda: qual é a atitude do falante em relação ao novo plano?', ['Ele tem ressalvas, mas o considera aceitável.', 'Ele está entusiasmado e não vê problemas.', 'Ele se recusa completamente a discutir o plano.', 'Ele não entendeu o plano.'], 0, 'O áudio diz: “Well, it’s not perfect, but I kind of like it.”', { audio: 'Well, it’s not perfect, but I kind of like it.', type: 'listen', hideTranscript: true }],
    ['Ouça e responda: o que a pessoa está fazendo?', ['Se desculpando por não ter respondido antes.', 'Reclamando do atraso de um voo.', 'Pedindo ajuda com um relatório.', 'Convidando alguém para jantar.'], 0, 'O áudio diz: “I’m really sorry I didn’t get back to you earlier — things have been crazy.”', { audio: 'I’m really sorry I didn’t get back to you earlier — things have been crazy.', type: 'listen', hideTranscript: true }],
    ['Ouça e responda: o que a pessoa quer dizer com “I mean”?', ['Ela está reformulando ou esclarecendo o que disse.', 'Ela está discordando totalmente.', 'Ela está fazendo uma pergunta.', 'Ela está encerrando a conversa.'], 0, 'O áudio diz: “It’s not that I don’t like the idea, I mean, I just think we need more time.”', { audio: 'It’s not that I don’t like the idea, I mean, I just think we need more time.', type: 'listen', hideTranscript: true }]
  ]);
  B.dictation('en', m, [
    ['To be honest, I kind of expected a different result.', 'Ditado: “To be honest, I kind of expected a different result.”'],
    ['Well, it’s not perfect, but I kind of like it.', 'Ditado: “Well, it’s not perfect, but I kind of like it.”']
  ]);
  B.dialogue('en', m, [
    ['— So, what did you think of the presentation?\n— ___ It was clear, although the ending felt a bit rushed.', ['To be honest, I quite liked it.', 'I don’t know what to say about that.', 'Yes, I think so too.', 'Never mind.'], 0, 'Avaliação educada com ressalva combina com “although the ending felt rushed”.'],
    ['— You’re coming to the meeting, right?\n— ___ I have a doctor’s appointment at the same time.', ['Actually, I don’t think I can make it.', 'I mean, of course.', 'Kind of, yes.', 'You know, definitely.'], 0, '“Actually, I don’t think I can make it” recusa de forma natural e explica em seguida.']
  ]);
  B.pron('en', m, [['Em fala rápida, “What do you want to do?” costuma soar como:', ['“Whaddya wanna do?”', '“What do you wanting do?”', '“Water you want do?”', '“Whatcha wanted doing?”'], 0, 'Reduções naturais: What do you → whaddya; want to → wanna.']]);
  B.fill('en', m, [['Complete com o marcador de reformulação: “It’s not bad, ___ , it could be better.”', ['I mean'], '“I mean” introduz esclarecimento/reformulação.']]);
})();
