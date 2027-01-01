/* AOBA — Inglês C2 (nível avançado opcional): nuance, ironia, idiomatismos, textos acadêmicos e cultura. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  A.lesson('en', { level: 'C2', unitId: 'en-c2-u1', topic: 'Nuances semânticas e registro', area: 'grammar',
    objective: 'Distinguir palavras e estruturas quase sinônimas e escolher o registro exato para cada contexto.',
    explanation: 'No C2, a diferença está na nuance: “childish” (negativo: imaturo) vs “childlike” (positivo: inocente); “slim” (neutro/positivo) vs “skinny” (informal, magro demais) vs “thin” (neutro); “famous” vs “notorious” (fama negativa); “house” vs “home”; “question” vs “query” vs “inquiry”; “complain” vs “protest” vs “object”. Verbos de fala carregam atitude: admit, concede, claim, allege, insist, hint. Escolha lexical e estrutura (passiva, subjuntivo, hedging) definem o registro e a posição do falante.',
    tip: 'Pergunte sempre: qual é a conotação (positiva, negativa, neutra) e qual é o registro (formal, neutro, informal)?',
    vocab: [
      ['childish', 'infantil (conotação negativa)', 'Stop being so childish about the result.', { pos: 'adj' }],
      ['notorious', 'notório; de má fama', 'The area is notorious for its traffic jams.', { pos: 'adj' }],
      ['concede', 'admitir; conceder (em um argumento)', 'He conceded that the plan had some flaws.', { pos: 'v' }]
    ] });
  A.lesson('en', { level: 'C2', unitId: 'en-c2-u1', topic: 'Linguagem figurada, ironia e subentendidos', area: 'critical-reading',
    objective: 'Reconhecer linguagem figurada, ironia, sarcasmo, eufemismo e implicaturas em textos e falas.',
    explanation: 'Ironia: dizer o oposto do que se pretende, com pista no contexto/entonação (“Oh, great — another meeting!”). Sarcasmo: ironia mordaz dirigida a alguém. Eufemismo: suavizar (“passed away” = died; “let go” = fired). Metáfora e metonímia: “the crown” = a monarquia; “Wall Street” = o mercado financeiro. Implicatura: o que se sugere sem dizer (“Some of the guests left early” sugere que não todos saíram cedo). Understatement: “It’s a bit of a problem” pode significar uma crise grave.',
    tip: 'Ironia depende de contexto e entonação; na escrita, muitas vezes aparece com aspas, exclamação ou contraste inesperado.',
    vocab: [
      ['understatement', 'atenuação; dizer menos do que os fatos indicam', 'Calling the crisis “a minor setback” was a massive understatement.', { pos: 'n' }],
      ['euphemism', 'eufemismo', '“Let go” is a common euphemism for “fired”.', { pos: 'n' }],
      ['tongue-in-cheek', 'em tom de brincadeira; ironicamente', 'His tongue-in-cheek comment made everyone laugh.', { pos: 'adj' }]
    ] });
  A.lesson('en', { level: 'C2', unitId: 'en-c2-u2', topic: 'Idiomatismos avançados', area: 'idioms',
    objective: 'Compreender e empregar idiomatismos avançados e expressões de registro elevado.',
    explanation: 'Expressões avançadas: “come to terms with” (conformar-se com), “take something with a pinch of salt” (não levar ao pé da letra), “have a vested interest in” (ter interesse próprio), “cut to the chase” (ir direto ao ponto), “on the back foot” (em desvantagem), “a double-edged sword” (faca de dois gumes), “the writing is on the wall” (os sinais estão claros), “in the grand scheme of things” (no panorama geral), “put paid to” (acabar com), “be caught red-handed” (ser pego em flagrante).',
    tip: 'Muitos idiomatismos têm equivalente funcional em português; aprenda pelo contexto em vez da tradução literal.',
    vocab: [
      ['come to terms with', 'conformar-se com; aceitar (algo difícil)', 'She eventually came to terms with the decision.', { pos: 'expr' }],
      ['with a pinch of salt', 'com um pé atrás; sem levar ao pé da letra', 'Take his promises with a pinch of salt.', { pos: 'expr' }],
      ['a double-edged sword', 'faca de dois gumes', 'Social media is a double-edged sword.', { pos: 'expr' }]
    ] });
  A.lesson('en', { level: 'C2', unitId: 'en-c2-u2', topic: 'Vocabulário especializado e idiomático', area: 'vocabulary',
    objective: 'Empregar vocabulário especializado e expressões idiomáticas próprias de contextos profissionais e culturais.',
    explanation: 'Léxico especializado (negócios, direito, ciência, cultura): liability (responsabilidade/passivo), leverage (alavancagem; influência), jurisdiction (jurisdição), due diligence (diligência prévia), benchmark (referência), caveat (ressalva), consensus, rhetoric, discourse, nuance, ambivalence, mitigating circumstances (circunstâncias atenuantes), fiduciary duty (dever fiduciário), stakeholder (parte interessada). Termos culturais: “the elephant in the room” (assunto óbvio que ninguém quer mencionar), “red tape” (burocracia), “catch-22” (situação sem saída).',
    tip: 'Use termos especializados com moderação e precisão: um termo técnico mal empregado prejudica mais do que uma paráfrase simples.',
    vocab: [
      ['liability', 'responsabilidade; passivo', 'The company accepted liability for the accident.', { pos: 'n' }],
      ['leverage', 'alavancagem; poder de influência', 'Her expertise gives her leverage in negotiations.', { pos: 'n' }],
      ['stakeholder', 'parte interessada', 'All stakeholders were invited to the meeting.', { pos: 'n' }]
    ] });

  let m = A.meta('en', 'C2', 'en-c2-u1', 'Nuances semânticas e registro', 'grammar', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['Stop being so ___ about the result — you’re acting like a child.', ['childish', 'childlike', 'innocent', 'naive'], 0, '“Childish” tem conotação negativa (comportamento imaturo).'],
    ['The area is ___ for its terrible traffic.', ['notorious', 'famous', 'renowned', 'celebrated'], 0, '“Notorious” = de má fama.'],
    ['He ___ that the plan had some flaws, although he still supported it.', ['conceded', 'claimed', 'insisted', 'alleged'], 0, '“Concede” = admitir um ponto contra si mesmo.']
  ]);
  B.error('en', m, [['She|is|famous|for|being|the|most|corrupt|politician|in|the|country — qual palavra está empregada com conotação inadequada?', 2, 'notorious', 'Para má fama, o adjetivo preciso é “notorious”.']]);
  B.tf('en', m, [
    ['“Childlike” costuma ter conotação positiva (inocência, curiosidade), enquanto “childish” tem conotação negativa.', true, 'Correto: “childlike wonder” (positivo) vs “childish behavior” (negativo).'],
    ['“Slim” e “skinny” têm exatamente o mesmo registro e conotação.', false, 'Incorreto: “slim” é neutro/positivo; “skinny” é informal e pode soar crítico.']
  ]);
  B.rewrite('en', m, [['Reescreva com “notorious” em vez de “famous”: “The street is famous for its pickpockets.”', ['The street is notorious for its pickpockets'], '“Notorious” expressa fama negativa.']]);
  B.translate('en', m, [['Traduza com nuance: “Ela admitiu, a contragosto, que o plano tinha falhas.” (use um verbo de fala preciso)', ['She reluctantly conceded that the plan had flaws', 'She reluctantly admitted that the plan had flaws'], '“Concede/admit” capturam a admissão contra a própria posição.']]);

  m = A.meta('en', 'C2', 'en-c2-u1', 'Linguagem figurada, ironia e subentendidos', 'critical-reading', { skill: 'reading' });
  B.mcq('en', m, [
    ['“Oh, great — another meeting that could have been an email!” O falante está sendo:', ['irônico', 'entusiasmado', 'literal', 'formal'], 0, 'A exclamação “great” com conteúdo negativo sinaliza ironia.'],
    ['Em “Some of the guests left early”, a implicatura mais provável é:', ['que nem todos os convidados saíram cedo', 'que todos os convidados saíram cedo', 'que nenhum convidado saiu', 'que os convidados chegaram tarde'], 0, 'Dizer “some” sugere que não foi “all”.'],
    ['“Calling the crisis a minor setback was a massive ___.”', ['understatement', 'euphemism', 'metaphor', 'hyperbole'], 0, 'Dizer menos do que os fatos indicam é “understatement”.']
  ]);
  B.dialogue('en', m, [['— How did the interview go?\n— Oh, wonderfully. I only forgot my CV, arrived late and spilled coffee on the interviewer.\nO tom da resposta é:', ['irônico', 'entusiasmado', 'neutro', 'formal'], 0, 'Os fatos negativos contrastam com “wonderfully”, marcando ironia.']]);
  B.reading('en', m, 'The minister’s statement that the reforms would “take time to bear fruit” was received with polite silence in the press room. Nobody present seriously believed that the changes would be visible within a year; the phrase was widely understood as a way of preparing the public for disappointment. Political commentators noted that “taking time” has become the standard euphemism for “unlikely to happen before the next election”.', [
    ['The phrase “take time to bear fruit” is best understood in the text as:', ['a euphemistic way of lowering expectations', 'a precise economic forecast', 'a promise of immediate results', 'a metaphor for agriculture'], 0, 'O texto diz que a frase prepara o público para a decepção e funciona como eufemismo.'],
    ['What does the “polite silence” in the press room suggest?', ['Skepticism and disbelief', 'Enthusiastic approval', 'Confusion about the date', 'Anger and protests'], 0, 'O silêncio educado diante da frase revela ceticismo.']
  ]);
  B.short('en', m, [['Explique em português o que é “understatement”, segundo o texto. (uma frase)', ['dizer menos do que os fatos indicam', 'atenuar a realidade', 'minimizar algo'], 'Understatement = atenuar/minimizar algo, dizendo menos do que os fatos indicam.']]);
  B.pron('en', m, [['Qual entonação expressa mais claramente ironia em “Oh, great — another meeting!”?', ['Queda melódica alongada em “great”, seguida de pausa', 'Subida melódica de surpresa genuína em “great”', 'Tom neutro e monótono', 'Volume muito baixo e rápido'], 0, 'A ironia costuma ser marcada por alongamento e queda melódica contrastando com o conteúdo negativo.']]);

  m = A.meta('en', 'C2', 'en-c2-u2', 'Idiomatismos avançados', 'idioms', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['She eventually ___ terms with the decision.', ['came to', 'took to', 'made to', 'got to'], 0, '“Come to terms with” = conformar-se/aceitar.'],
    ['Take his promises with a ___ of salt.', ['pinch', 'spoon', 'drop', 'piece'], 0, '“With a pinch of salt” = sem levar ao pé da letra.'],
    ['Social media is a double-edged ___.', ['sword', 'knife', 'shield', 'blade'], 0, '“Double-edged sword” = faca de dois gumes.']
  ]);
  B.tf('en', m, [
    ['“To cut to the chase” significa ir direto ao ponto.', true, 'Correto: “cut to the chase” = ir direto ao assunto.'],
    ['“The ball is in your court” significa que a pessoa perdeu o controle da situação.', false, 'Incorreto: significa que a decisão ou o próximo passo cabe à outra pessoa.']
  ]);
  B.match('en', m, [['Associe o idiomatismo ao sentido:', 'cut to the chase=ir direto ao ponto;caught red-handed=pego em flagrante;the writing is on the wall=os sinais são claros;in the grand scheme of things=no panorama geral', 'Idiomatismos avançados em contexto.']]);
  B.fill('en', m, [['Complete: ___, the salary is good, even if the hours are long. (No panorama geral)', ['In the grand scheme of things'], '“In the grand scheme of things” = no panorama geral.']]);
  B.dialogue('en', m, [['— Their team has lost three key players and the sponsors are leaving.\n— ___', ['The writing is on the wall for the club.', 'They are caught red-handed.', 'They have a vested interest.', 'Let’s cut to the chase.'], 0, 'Os sinais de crise são evidentes: “the writing is on the wall”.']]);
  B.order('en', m, [['Monte a expressão: “Ele tem interesse próprio no resultado.”', 'He|has|a|vested|interest|in|the|result', 'Have a vested interest in = ter interesse próprio em.']]);
  B.pron('en', m, [['A expressão “take it with a pinch of salt” costuma ter entonação de:', ['conselho cauteloso', 'ordem militar', 'elogio entusiasmado', 'despedida formal'], 0, 'É um conselho para não levar algo ao pé da letra.']]);

  m = A.meta('en', 'C2', 'en-c2-u2', 'Vocabulário especializado e idiomático', 'business-english', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['The company accepted ___ for the environmental damage.', ['liability', 'leverage', 'benchmark', 'discourse'], 0, '“Liability” = responsabilidade legal/financeira.'],
    ['Her expertise gives her ___ in negotiations.', ['leverage', 'liability', 'red tape', 'caveat'], 0, '“Leverage” = poder de influência/alavancagem.'],
    ['The deal was delayed by ___ — endless forms and approvals.', ['red tape', 'due diligence', 'a catch-22', 'a benchmark'], 0, '“Red tape” = burocracia excessiva.']
  ]);
  B.match('en', m, [['Associe o termo especializado ao sentido:', 'liability=responsabilidade;leverage=influência/alavancagem;stakeholder=parte interessada;due diligence=diligência prévia', 'Termos de negócios e direito.']]);
  B.reading('en', m, 'Before acquiring the startup, the investment fund conducted extensive due diligence. The lawyers reviewed every contract, while the analysts examined the customer data and the company’s intellectual property. One caveat stood out: twelve percent of the revenue depended on a single client. Although the startup’s technology was widely regarded as a benchmark in the sector, the fund insisted on a price adjustment to reflect the concentration risk. The founders, who had a vested interest in closing the deal quickly, eventually conceded.', [
    ['Why did the fund insist on a price adjustment?', ['Because a large share of revenue came from one client.', 'Because the startup had no intellectual property.', 'Because the lawyers found no contracts.', 'Because the technology was obsolete.'], 0, 'O texto cita que 12% da receita dependia de um único cliente (risco de concentração).'],
    ['What does “caveat” mean in the text?', ['A warning or reservation', 'A legal contract', 'A type of investment', 'A customer'], 0, '“Caveat” = ressalva/alerta.'],
    ['Who had a vested interest in closing the deal quickly?', ['The founders', 'The analysts', 'The lawyers', 'The customers'], 0, 'O texto diz: “The founders, who had a vested interest in closing the deal quickly…”']
  ]);
  B.discursive('en', m, [['Escreva uma breve análise (120–150 palavras) do caso descrito no texto de leitura, usando pelo menos três termos especializados (due diligence, caveat, vested interest, liability, benchmark).', 'The case illustrates why due diligence is essential in acquisitions. Although the startup’s technology was a benchmark in its sector, the analysis revealed a serious caveat: twelve percent of revenue depended on a single client. This concentration risk justified the fund’s insistence on a price adjustment. The episode also shows how incentives shape behavior: the founders, who had a vested interest in closing the deal quickly, eventually conceded. From the fund’s perspective, the process protected it from taking on hidden liability. The lesson is that a strong product does not eliminate the need to scrutinize contracts, customers and revenue structure before signing.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Use os termos técnicos corretamente e conecte a análise ao caso.']]);
  B.speak('en', m, [['Explique em 45 segundos, em inglês, por que “due diligence” é importante antes de uma aquisição. Use um exemplo.', 'Due diligence matters because a company’s public image rarely tells the whole story. Before buying a business, investors need to check contracts, debts, customer concentration and legal risks. For example, a startup may look successful but depend on one big client, which is a serious caveat for the buyer. Without due diligence, the fund could inherit unexpected liability.', 'Use termos como “caveat”, “liability” e “risk”.']]);

  m = A.meta('en', 'C2', 'en-c2-u3', 'Reading: textos acadêmicos complexos', 'critical-reading', { skill: 'reading' });
  B.reading('en', m, 'The claim that bilingualism confers a general cognitive advantage has been one of the most celebrated findings in popular science. Yet recent large-scale replications have failed to reproduce several of the original effects, prompting a lively debate about publication bias and the influence of socioeconomic factors. None of this implies that learning a second language is worthless; on the contrary, the evidence for benefits in metalinguistic awareness and certain executive tasks remains reasonably robust, if more modest than early reports suggested. The controversy is therefore less about whether bilingualism matters than about the danger of allowing a compelling narrative to outrun the data.', [
    ['What is the author’s main point?', ['A compelling narrative about bilingualism may have outrun the evidence.', 'Bilingualism has no cognitive benefits at all.', 'Early studies on bilingualism were entirely fabricated.', 'Socioeconomic factors do not affect cognition.'], 0, 'O autor defende que a narrativa atraente pode ter superado os dados.'],
    ['Which statement would the author most likely agree with?', ['Evidence for some metalinguistic benefits remains reasonably robust but modest.', 'All original effects have been confirmed by replication.', 'Publication bias is irrelevant in psychology.', 'Learning a second language is worthless.'], 0, 'O texto afirma que a evidência de benefícios metalinguísticos permanece razoavelmente robusta, embora mais modesta.'],
    ['The phrase “to outrun the data” means:', ['to go beyond what the evidence supports', 'to be slower than the data', 'to contradict common sense', 'to replicate an experiment'], 0, '“Outrun the data” = ir além do que os dados sustentam.'],
    ['What rhetorical function does the sentence beginning “None of this implies…” serve?', ['To qualify the argument and avoid overgeneralization', 'To introduce a completely new topic', 'To attack the authors of the original studies', 'To provide statistical proof'], 0, 'A frase delimita o alcance da crítica: não nega todo valor do bilinguismo.']
  ]);
  B.mcq('en', m, [['O termo “replications” no texto refere-se a:', ['estudos que tentam reproduzir resultados anteriores', 'réplicas de idiomas', 'críticas informais', 'traduções dos estudos originais'], 0, 'Replications = replicações/estudos de reprodução.']]);
  B.short('en', m, [['Qual é a “mensagem” final do texto sobre a narrativa e os dados? (em português)', ['o perigo de deixar uma narrativa convincente ir além dos dados', 'não devemos confiar em narrativas'], 'O texto alerta sobre o perigo de uma narrativa convincente ultrapassar os dados.']]);
  B.tf('en', m, [['Segundo o texto, a evidência de benefícios metalinguísticos é totalmente inexistente.', false, 'O texto diz o contrário: “remains reasonably robust, if more modest than early reports suggested”.']]);

  m = A.meta('en', 'C2', 'en-c2-u3', 'Writing: argumentação avançada', 'writing', { skill: 'writing' });
  B.discursive('en', m, [['Escreva um texto argumentativo (180–220 palavras) sobre a seguinte afirmação: “A controvérsia científica é um sinal de fraqueza, não de força.” Defenda ou refute a afirmação, usando exemplos e estrutura argumentativa sofisticada.', 'Scientific controversy is often portrayed as a sign of weakness, yet it is more accurately understood as a sign of health. A field in which claims are never contested is not necessarily a field with secure knowledge; it may simply be one in which replication and criticism are discouraged. The debate over bilingualism illustrates the point: when large-scale replications failed to reproduce earlier effects, researchers began examining publication bias and socioeconomic variables. The result was not the collapse of the field but a more modest, more careful account of what the evidence actually supports. Admittedly, controversy can confuse the public and be exploited by those who deny well-established findings, such as the safety of vaccines. This risk, however, stems less from controversy itself than from poor communication and bad faith. The remedy is not to silence disagreement but to insist on transparent methods and clear standards of evidence. In conclusion, controversy is a strength when it is governed by evidence and argument; what would truly weaken science is the absence of scrutiny.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie a tese, a qualidade dos exemplos, a refutação e a conclusão.']]);
  B.correction('en', m, [['Corrija a regência: “The authors argue about that bilingualism benefits cognition.”', ['The authors argue that bilingualism benefits cognition'], '“Argue” no sentido de defender uma tese é transitivo direto: argue that… (sem “about”).']]);
  B.rewrite('en', m, [['Reescreva com hedging (menos categórico): “Bilingualism improves memory.”', ['Bilingualism may improve certain aspects of memory', 'It has been suggested that bilingualism improves certain aspects of memory', 'Bilingualism appears to improve certain aspects of memory'], 'Hedging: may / appears to / it has been suggested that…']]);

  m = A.meta('en', 'C2', 'en-c2-u3', 'Diferenças culturais e linguísticas', 'everyday-english', { skill: 'vocabulary' });
  B.mcq('en', m, [
    ['Em uma reunião de negócios no Reino Unido, “That’s an interesting idea” frequentemente funciona como:', ['uma discordância educada e indireta', 'um entusiasmo inequívoco', 'uma ordem direta', 'uma pergunta técnica'], 0, 'No estilo britânico, “interesting” pode sinalizar reserva ou discordância polida.'],
    ['“High-context” cultures tend to:', ['rely heavily on implicit cues and shared context', 'state everything explicitly and literally', 'avoid all forms of politeness', 'prefer written contracts to relationships'], 0, 'Culturas de alto contexto dependem de subentendidos e relação.'],
    ['“To be direct” em uma cultura de baixo contexto é geralmente visto como:', ['claro e eficiente', 'ofensivo em qualquer situação', 'irônico', 'irrelevante'], 0, 'Culturas de baixo contexto valorizam clareza e franqueza.']
  ]);
  B.reading('en', m, 'When a Japanese team politely said the proposal “might need some further consideration”, the Brazilian managers initially interpreted the phrase as mild interest. Their Japanese colleagues, however, understood it as a gentle refusal. The misunderstanding was not linguistic but pragmatic: each group applied its own conventions about indirectness. In international negotiations, becoming aware of these high-context and low-context patterns is often more valuable than vocabulary drills alone.', [
    ['What caused the misunderstanding?', ['Different pragmatic conventions about indirectness', 'A translation error', 'A lack of vocabulary', 'A scheduling conflict'], 0, 'O texto diz: “The misunderstanding was not linguistic but pragmatic”.'],
    ['How did the Japanese colleagues understand the phrase?', ['As a gentle refusal', 'As enthusiastic agreement', 'As a request for a discount', 'As a joke'], 0, 'O texto diz que os colegas japoneses entenderam como uma recusa gentil.']
  ]);
  B.match('en', m, [['Associe o conceito cultural à descrição:', 'high-context=comunicação implícita e contextual;low-context=comunicação explícita e direta;hedging=suavizar afirmações;pragmatics=uso da linguagem em contexto', 'Conceitos de comunicação intercultural.']]);
  B.pron('en', m, [['Na frase “That’s an interesting idea” dita com entonação descendente e pausa, o efeito provável é:', ['discordância educada', 'entusiasmo genuíno', 'pergunta', 'elogio entusiástico'], 0, 'A entonação descendente e a pausa sugerem reserva/discordância polida.']]);
  B.fill('en', m, [['Complete: In high-___ cultures, much of the message is implicit.', ['context'], 'High-context = comunicação dependente de contexto.']]);

  /* ================= C2 · UNIDADE 3 — NOTAS DAS AULAS ================= */

  A.lesson('en', { level: 'C2', unitId: 'en-c2-u3', topic: 'Reading: textos acadêmicos complexos', area: 'critical-reading',
    objective: 'Ler textos acadêmicos complexos em inglês, avaliando a força da evidência, identificando hedging, qualificações e a função retórica de cada parágrafo.',
    explanation: 'Textos acadêmicos de nível C2 raramente fazem afirmações absolutas. Eles usam hedging (may, tends to, it has been suggested that, appears to), qualificações (“if more modest than early reports suggested”) e concessões (“None of this implies that…”). Ao ler, pergunte: qual é a tese? Que evidência a sustenta? O autor reconhece limites? Como ele qualifica a conclusão? Preste atenção a verbos de atribuição (claim, argue, contend, suggest, concede) e a conectores de contraste e consequência (yet, nevertheless, thereby, therefore, on the contrary). Vocabulário útil: evidence (evidência), claim (afirmação), replication (reprodução de estudo), bias (viés), robust (robusto), modest (modesto), to outrun (ir além de), to qualify (qualificar/matizar), caveat (ressalva), scope (alcance).',
    tip: 'Não confunda “qualify” no sentido acadêmico (matizar/limitar uma afirmação) com “qualificar” no sentido de treinar alguém. Em textos acadêmicos, “to qualify a claim” = restringir o alcance da afirmação.',
    examples: [['The evidence remains robust, if more modest than early reports suggested.', 'A evidência permanece robusta, ainda que mais modesta do que os primeiros relatos sugeriam.'], ['None of this implies that the practice is worthless.', 'Nada disso implica que a prática seja sem valor.'], ['The findings should be interpreted with caution.', 'Os resultados devem ser interpretados com cautela.']],
    formats: ['meaning', 'reverse']
  });

  A.lesson('en', { level: 'C2', unitId: 'en-c2-u3', topic: 'Writing: argumentação avançada', area: 'writing',
    objective: 'Produzir argumentação avançada em inglês com tese clara, contra-argumento, refutação, evidências e conclusão coerente.',
    explanation: 'Uma argumentação C2 bem-sucedida: (1) apresenta uma tese específica, não uma opinião vaga; (2) reconhece o ponto de vista oposto com honestidade (“Admittedly…”, “Critics may object that…”); (3) refuta ou qualifica esse ponto com critérios explícitos; (4) usa evidências e exemplos pertinentes; (5) conclui reafirmando a tese sem introduzir ideias novas. Estruturas úteis: “It is often argued that…, yet…”, “While X has merit, it overlooks…”, “This distinction matters because…”, “In conclusion, …”. Evite generalizações (“everyone knows”), superlativos vazios e falácias de autoridade. Vocabulário: claim (tese), concession (concessão), rebuttal (refutação), premise (premissa), assumption (pressuposto), nuance (matiz), compelling (convincente), flawed (falho), overstated (exagerado).',
    tip: 'Ao revisar, sublinhe sua tese e a conclusão: elas devem dizer a mesma coisa, com a conclusão mais desenvolvida.',
    examples: [['It is often argued that controversy weakens science, yet disagreement is central to how evidence is tested.', 'Costuma-se argumentar que a controvérsia enfraquece a ciência; no entanto, a discordância é central para testar evidências.'], ['Admittedly, controversy can confuse the public.', 'Certamente, a controvérsia pode confundir o público.'], ['This objection has merit, but it conflates disagreement with bad faith.', 'Essa objeção tem mérito, mas confunde discordância com má-fé.']],
    formats: ['meaning', 'reverse']
  });

  A.lesson('en', { level: 'C2', unitId: 'en-c2-u3', topic: 'Diferenças culturais e linguísticas', area: 'everyday-english',
    objective: 'Reconhecer diferenças pragmáticas e culturais entre o inglês e o português, interpretando indiretas, cortesia e contexto.',
    explanation: 'A comunicação intercultural depende de pragmática: o uso da linguagem em contexto. Culturas de alto contexto (high-context) confiam em pistas implícitas, relação e contexto; culturas de baixo contexto (low-context) valorizam explicitação e franqueza. No Reino Unido, “That’s an interesting idea” pode sinalizar discordância educada; “I’ll think about it” pode significar recusa. Já em contextos acadêmicos e profissionais, hedging (may, perhaps, it seems) suaviza afirmações e protege contra generalizações. Verbos modais e expressões de cortesia variam entre culturas. Vocabulário: high-context, low-context, hedging, pragmatics, indirectness, face (imagem social), politeness, explicit, implicit, misunderstand.',
    tip: 'Pergunte-se sempre: “O que essa frase comunica neste contexto?”, não apenas “O que essas palavras significam?”.',
    examples: [['When a British colleague says “That’s an interesting idea”, listen for polite disagreement.', 'Quando um colega britânico diz “That’s an interesting idea”, atente para uma discordância educada.'], ['High-context communication relies on shared understanding.', 'A comunicação de alto contexto depende de entendimento compartilhado.'], ['Hedging can make a claim more precise, not weaker.', 'O hedging pode tornar uma afirmação mais precisa, não mais fraca.']],
    formats: ['meaning', 'reverse']
  });
})();
