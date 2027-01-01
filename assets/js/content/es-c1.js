/* AOBA — Espanhol C1 (CEFR): perífrases, matizes, escrita acadêmica, léxico profissional e leitura crítica. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  A.lesson('es', { level: 'C1', unitId: 'es-c1-u1', topic: 'Perífrasis verbales y matices', area: 'grammar',
    objective: 'Usar perífrases verbais para expressar aspecto, modalidade e nuances de significado.',
    explanation: 'Perífrases aspectuais: estar + gerúndio (ação em curso: está lloviendo); ir + gerúndio (progressivo: va mejorando); llevar + gerúndio + tempo (llevo dos horas estudiando); acabar de + infinitivo (acabou de: acaba de llegar); volver a + infinitivo (voltar a: volvió a llamar); dejar de + infinitivo (parar de); seguir + gerúndio (continuar); soler + infinitivo (costumar); empezar a + infinitivo. Modais: tener que, haber que, deber, poder, querer; “deber de + infinitivo” = suposição (“Debe de estar cansado”); “deber + infinitivo” = obrigação. “Venir a + infinitivo” = aproximadamente (“Viene a costar cien euros”).',
    tip: '“Deber de” indica suposição; “deber” indica obrigação. “Debe de estar en casa” (suposição) ≠ “Debe estar en casa” (obrigação).',
    examples: [['Llevo dos horas esperando el autobús y todavía no ha llegado.', 'Estou há duas horas esperando o ônibus e ele ainda não chegou.'], ['Acaba de salir el tren; tendremos que esperar al siguiente.', 'O trem acabou de sair; teremos que esperar o próximo.'], ['Debe de estar preocupado: no ha contestado ninguna llamada.', 'Ele deve estar preocupado: não atendeu a nenhuma chamada.']],
    vocab: [
      ['llevo dos horas', 'estou há duas horas', 'Llevo dos horas estudiando sin descansar.', { pos: 'expr' }],
      ['acaba de', 'acabou de', 'La película acaba de empezar.', { pos: 'expr' }],
      ['debe de', 'deve (suposição)', 'Debe de estar enfermo; no vino a clase.', { pos: 'expr' }]
    ] });

  A.lesson('es', { level: 'C1', unitId: 'es-c1-u1', topic: 'Escritura académica y formal', area: 'writing',
    objective: 'Escrever textos acadêmicos e formais com estrutura, coesão, registro adequado e recursos de impessoalidade.',
    explanation: 'Recursos acadêmicos: impessoalidade com “se” passivo (“se observó”, “se puede concluir”); nominalizações (“el aumento de la demanda”); conectores formais (asimismo, por consiguiente, en consecuencia, no obstante, cabe señalar, en relación con); cita e paráfrase (“según el autor”, “como sostiene García”); hedging (“parece indicar”, “podría afirmarse que”); evitar contrações, gírias e primeira pessoa excessiva. Estrutura: introdução com objeto e tese; desenvolvimento com argumentos e evidências; conclusão com síntese e implicações. Revisar: concordância, pontuação, repetições, registro.',
    tip: 'Em textos acadêmicos, prefira “se observa que” ou “los resultados indican que” a “eu acho que” ou “a gente vê que”.',
    examples: [['Se observó un aumento significativo en el número de participantes.', 'Observou-se um aumento significativo no número de participantes.'], ['En relación con los objetivos, cabe señalar que la muestra fue limitada.', 'Em relação aos objetivos, cabe destacar que a amostra foi limitada.'], ['Por consiguiente, los resultados deben interpretarse con cautela.', 'Por conseguinte, os resultados devem ser interpretados com cautela.']],
    vocab: [
      ['cabe señalar', 'cabe destacar; vale ressaltar', 'Cabe señalar que el estudio tiene limitaciones.', { pos: 'expr' }],
      ['se observa que', 'observa-se que (impessoal)', 'Se observa que los participantes mejoraron.', { pos: 'expr' }],
      ['en relación con', 'em relação a', 'En relación con el tema, existen pocos estudios.', { pos: 'expr' }]
    ] });

  let m = A.meta('es', 'C1', 'es-c1-u1', 'Perífrasis verbales y matices', 'grammar', { skill: 'grammar' });
  B.mcq('es', m, [
    ['___ dos horas estudiando y todavía no he terminado.', ['Llevo', 'Estoy', 'Tengo', 'Voy'], 0, 'Duração até o presente: llevar + gerúndio + tempo → Llevo dos horas estudiando.'],
    ['El tren ___ de salir; tendremos que esperar al siguiente.', ['acaba', 'lleva', 'deja', 'vuelve'], 0, 'Ação recém-concluída: acabar de + infinitivo.'],
    ['No contesta el teléfono; ___ de estar durmiendo.', ['debe', 'debería', 'tiene', 'suele'], 0, 'Suposição: deber de + infinitivo → debe de estar durmiendo.'],
    ['Después de la discusión, nunca ___ a hablarme.', ['volvió', 'acabó', 'llevó', 'solía'], 0, 'Repetição: volver a + infinitivo → volvió a hablarme.'],
    ['Aquí ___ fumar; es una zona libre de humo.', ['no se puede', 'no se debe de', 'no lleva', 'no acaba de'], 0, 'Proibição/permissão: no se puede fumar.']
  ]);
  B.fill('es', m, [['Complete: ___ de terminar el informe; ahora puedo ayudarte. (acabar)', ['Acabo'], 'Acabar de + infinitivo: acabo de terminar.'], ['Complete: Debe ___ estar enfermo; tiene fiebre. (suposição)', ['de'], 'Suposição: deber de + infinitivo.']]);
  B.rewrite('es', m, [['Reescreva com “llevar + gerundio”: “Empecé a trabajar aquí hace tres años.”', ['Llevo tres años trabajando aquí', 'Llevo trabajando aquí tres años'], 'Duração até o presente: llevar + tempo + gerúndio.']]);
  B.error('es', m, [['Los|estudiantes|deben|de|estudiar|para|el|examen|final — qual trecho está errado?', 3, '(remover “de”: deben estudiar)', 'Para obrigação usa-se “deben estudar”, sem “de”; “deber de” indica suposição.']]);
  B.translate('es', m, [['Traduza: “Ele acabou de chegar e já quer sair de novo.”', ['Acaba de llegar y ya quiere volver a salir', 'Acaba de llegar y ya quiere salir otra vez'], 'Acabar de + infinitivo; volver a + infinitivo.']]);
  B.pron('es', m, [['Em “llevo dos horas estudiando”, onde costuma cair a ênfase melódica principal?', ['Em “dos horas”, núcleo da duração', 'Em “llevo”, início da frase', 'No artigo “las”', 'Na sílaba final de “estudiando” apenas'], 0, 'O foco informativo recai sobre a duração (“dos horas”), normalmente com pico melódico.']]);

  m = A.meta('es', 'C1', 'es-c1-u1', 'Escritura académica y formal', 'writing', { skill: 'writing' });
  B.mcq('es', m, [
    ['Qual opção é mais adequada a um texto acadêmico?', ['Se observó un aumento significativo de participantes.', 'Vi un montón de gente en el estudio.', 'La gente que vino era mucha.', 'Nosotros vimos que había mucha gente.'], 0, '“Se observó” é impessoal e formal.'],
    ['Qual expressão introduz uma ressalva/limitação com hedging?', ['Cabe señalar que la muestra fue limitada.', 'Esto es totalmente falso.', 'Todo el mundo lo sabe.', 'Los resultados son perfectos.'], 0, '“Cabe señalar que…” + limitação é típico de escrita acadêmica.'],
    ['Qual conector indica consequência em registro formal?', ['Por consiguiente', 'Por cierto', 'O sea', 'Pues nada'], 0, '“Por consiguiente” = portanto, formal.']
  ]);
  B.rewrite('es', m, [['Reescreva de forma impessoal e acadêmica: “Eu acho que os alunos aprenderam mais com o projeto.”', ['Se considera que los alumnos aprendieron más con el proyecto', 'Los resultados sugieren que los alumnos aprendieron más con el proyecto', 'Se observó que los alumnos aprendieron más con el proyecto'], 'Use “se” impessoal ou sujeito de estudo + verbo formal.']]);
  B.correction('es', m, [['Corrija o registro: “A gente viu que o negócio deu certo pra caramba.”', ['Se observó que el proyecto tuvo un gran éxito', 'Se comprobó que el proyecto funcionó muy bien'], 'Substitua linguagem coloquial por impessoal e vocabulário formal.']]);
  B.discursive('es', m, [['Escreva uma introdução acadêmica de 90–120 palavras para um artigo sobre os efeitos do teletrabalho na produtividade. Inclua contexto, objeto de estudo, objetivo e uma ressalva (hedging).', 'En las últimas décadas, el teletrabajo ha pasado de ser una práctica excepcional a una modalidad habitual en numerosas empresas. Sin embargo, la evidencia sobre sus efectos en la productividad sigue siendo heterogénea y depende del sector, del tipo de tarea y de las condiciones del entorno laboral. El presente estudio analiza la relación entre el teletrabajo y el rendimiento percibido en una muestra de empleados administrativos. El objetivo principal es identificar qué factores organizativos —autonomía, claridad de objetivos y apoyo tecnológico— moderan dicha relación. Cabe señalar que los datos son de naturaleza correlacional, por lo que los resultados deberán interpretarse con cautela y no permiten establecer relaciones causales.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie impessoalidade, vocabulário acadêmico, objetivo claro e ressalva.']]);
  B.write('es', m, [['Reescreva um e-mail formal para uma universidade solicitando informações sobre um programa de pós-graduação (saudação, apresentação, pedido claro, agradecimento formal).', 'Estimado equipo de admisiones: Me dirijo a ustedes para solicitar información sobre el programa de Máster en Lingüística Aplicada. Agradecería que me indicaran los requisitos de admisión, los plazos de inscripción y las opciones de becas disponibles. Quedo a la espera de su respuesta. Atentamente, Ana Ribeiro.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie registro formal, estrutura e clareza do pedido.']]);
  B.fill('es', m, [['Complete com a expressão impessoal: ___ observó un aumento del 20 %. (Se)', ['Se'], '“Se observó” = observou-se.']]);

  A.lesson('es', { level: 'C1', unitId: 'es-c1-u2', topic: 'Vocabulario académico y profesional', area: 'academic-spanish',
    objective: 'Ampliar vocabulário acadêmico e profissional para compreender e produzir textos e contextos de trabalho.',
    explanation: 'Léxico acadêmico: hipótesis, evidencia, enfoque, marco teórico, metodología, muestra, hallazgos, conclusión, implicaciones, limitaciones, sesgo (viés), fiabilidad, validez, variable, correlación. Profissional: reunión, agenda, acta (ata), presupuesto, plazo, proveedor, contrato, negociación, informe, propuesta, objetivo, desempeño (desempenho), capacitación, rentabilidad. Verbos frequentes: plantear (levantar/propor), señalar (apontar), destacar, analizar, evaluar, contrastar, corroborar, refutar, inferir, matizar.',
    tip: 'Distinga “hipótesis” (proposição a testar) de “tesis” (argumento central de um texto) e “hallazgos” (resultados/descobertas).',
    examples: [['La hipótesis inicial no se corroboró con los datos obtenidos.', 'A hipótese inicial não foi corroborada pelos dados obtidos.'], ['El informe destaca las implicaciones del hallazgo para la práctica profesional.', 'O relatório destaca as implicações da descoberta para a prática profissional.'], ['Debemos matizar la conclusión y señalar sus limitaciones.', 'Devemos matizar a conclusão e apontar suas limitações.']],
    vocab: [
      ['los hallazgos', 'os resultados; as descobertas', 'Los hallazgos confirman la tendencia inicial.', { pos: 'n' }],
      ['el sesgo', 'o viés; a tendência', 'La muestra presenta un sesgo geográfico.', { pos: 'n' }],
      ['matizar', 'matizar; nuançar', 'Conviene matizar esa afirmación.', { pos: 'v' }]
    ] });

  A.lesson('es', { level: 'C1', unitId: 'es-c1-u2', topic: 'Lectura crítica y artículos', area: 'reading',
    objective: 'Ler artigos de opinião e acadêmicos de forma crítica, avaliando argumentos, evidências, intenção e tom.',
    explanation: 'Leitura crítica: identifique tese, argumentos, evidências e contra-argumentos; avalie a qualidade das fontes e dos dados; distinga fato de opinião; perceba recursos retóricos (perguntas retóricas, analogias, apelos à autoridade, hipérboles, ironia); identifique o tom (objetivo, crítico, irônico, entusiasta) e o público-alvo; questione generalizações (“todos sabem”, “é evidente”) e correlações apresentadas como causas. Perguntas úteis: O que o autor quer que eu creia? Que evidência oferece? O que fica de fora?',
    tip: 'Correlação não implica causalidade. Desconfie de textos que apresentam apenas dados que confirmam sua tese (viés de confirmação).',
    examples: [['El autor sostiene que…, pero la evidencia presentada es limitada.', 'O autor sustenta que…, mas a evidência apresentada é limitada.'], ['El texto presenta una clara tendencia a favor de…', 'O texto apresenta uma clara tendência em favor de…'], ['La afirmación “todo el mundo sabe” es una generalización sin respaldo.', 'A afirmação “todo mundo sabe” é uma generalização sem respaldo.']],
    vocab: [
      ['la tesis', 'a tese; o argumento central', 'La tesis del artículo aparece en el segundo párrafo.', { pos: 'n' }],
      ['la evidencia', 'a evidência', 'La evidencia presentada es débil.', { pos: 'n' }],
      ['el sesgo de confirmación', 'o viés de confirmação', 'El sesgo de confirmación lleva a ignorar datos contrarios.', { pos: 'expr' }]
    ] });

  m = A.meta('es', 'C1', 'es-c1-u2', 'Vocabulario académico y profesional', 'academic-spanish', { skill: 'vocabulary' });
  B.mcq('es', m, [
    ['La ___ inicial no se corroboró con los datos obtenidos.', ['hipótesis', 'agenda', 'rentabilidad', 'acta'], 0, 'Hipótesis = hipótese.'],
    ['La muestra presenta un ___ geográfico: solo incluye zonas urbanas.', ['sesgo', 'plazo', 'desempeño', 'proveedor'], 0, 'Sesgo = viés/tendência.'],
    ['Conviene ___ esa afirmación: la realidad es más compleja.', ['matizar', 'plantear', 'evaluar', 'refutar'], 0, 'Matizar = nuançar.'],
    ['Los ___ del estudio confirman la tendencia inicial.', ['hallazgos', 'plazos', 'sesgos', 'presupuestos'], 0, 'Hallazgos = resultados/descobertas.']
  ]);
  B.match('es', m, [['Associe o termo acadêmico:', 'hallazgos=resultados;sesgo=viés;hipótesis=hipótese;muestra=amostra', 'Léxico acadêmico.']]);
  B.fill('es', m, [['Complete: El informe ___ (destacar) las implicaciones del estudio. (presente)', ['destaca'], '“Destacar” na 3ª pessoa: destaca.']]);
  B.translate('es', m, [['Traduza: “Os resultados devem ser interpretados com cautela devido às limitações da amostra.”', ['Los resultados deben interpretarse con cautela debido a las limitaciones de la muestra', 'Los resultados deben ser interpretados con cautela debido a las limitaciones de la muestra'], 'Use “deber + infinitivo” e vocabulário acadêmico.']]);
  B.error('es', m, [['La|muestra|presenta|un|sesgo|geográfico|pero|los|hallazgos|son|generalizables|a|todo|el|país — qual trecho está errado?', 10, 'no son generalizables', 'Se há sesgo geográfico, os resultados não podem ser generalizados a todo o país.']]);
  B.reading('es', m, 'Un informe muy difundido afirma que el uso de aplicaciones de idiomas “está revolucionando” el aprendizaje y que, en poco tiempo, sustituirá a los profesores. El estudio se basa en una encuesta a 800 usuarios que declaran sentirse más motivados. Sin embargo, la muestra se limita a personas que ya usan las aplicaciones, no compara sus resultados con los de estudiantes en cursos presenciales y mide la percepción de aprendizaje, no el aprendizaje demostrado. Los autores reconocen estas limitaciones en una nota final, pero el titular y la difusión del informe las omiten. Un análisis más cuidadoso sugiere que las aplicaciones pueden complementar la enseñanza, no reemplazarla.', [
    ['Qual é a principal fragilidade apontada no texto?', ['A amostra é limitada a usuários e mede percepção, não aprendizagem demonstrada.', 'A pesquisa entrevistou 800 professores.', 'Os dados foram coletados em laboratório.', 'As aplicações não têm usuários.'], 0, 'O texto aponta amostra restrita, ausência de comparação e medida de percepção.'],
    ['Qual é a intenção do autor do texto ao mencionar o “titular”?', ['Criticar a divulgação que omite as limitações do estudo.', 'Elogiar o título do informe.', 'Resumir a metodologia.', 'Propor novas aplicações.'], 0, 'O autor contrasta a nota final dos autores com o título e a difusão que omitem limitações.']
  ]);
  B.short('es', m, [['Qual a diferença entre “aprendizaje percibido” e “aprendizaje demostrado”? (em português)', ['o primeiro é a percepção do aluno; o segundo é medido por testes/desempenho', 'percepção vs desempenho comprovado'], 'Percepção de aprender ≠ aprendizagem comprovada por desempenho.']]);
  B.tf('es', m, [['O texto conclui que aplicativos podem complementar o ensino, não substituí-lo.', true, '“Las aplicaciones pueden complementar la enseñanza, no reemplazarla.”']]);

  m = A.meta('es', 'C1', 'es-c1-u2', 'Lectura crítica y artículos', 'reading', { skill: 'reading' });
  B.reading('es', m, 'La idea de que los jóvenes “ya no leen” se repite con tanta frecuencia que casi nadie la cuestiona. Sin embargo, las encuestas de consumo cultural muestran un panorama más complejo. Es cierto que ha disminuido la lectura de libros en papel en algunos grupos, pero al mismo tiempo ha crecido el consumo de textos digitales, el audiolibro y la lectura de cómics y mangas. Además, la lectura en pantalla suele ser fragmentada, mientras que la lectura profunda exige tiempo y concentración. El problema, por tanto, no parece ser la ausencia de lectura, sino la transformación de sus formatos y la desigualdad en el acceso a experiencias de lectura sostenida. Simplificar el diagnóstico en “los jóvenes no leen” oculta estas diferencias y dificulta diseñar políticas eficaces.', [
    ['Qual é a tese do texto?', ['A leitura jovem mudou de formato; reduzi-la a “não leem” é simplista.', 'Os jovens realmente não leem mais nada.', 'O audiolivro é pior que o livro em papel.', 'As políticas públicas devem proibir telas.'], 0, 'O autor critica a generalização e destaca transformação de formatos e desigualdade de acesso.'],
    ['Qual recurso argumentativo o autor usa em “casi nadie la cuestiona”?', ['Generalização para criticar um senso comum.', 'Dado estatístico comprovado.', 'Citação de autoridade.', 'Pergunta retórica.'], 0, 'A expressão descreve uma crença repetida para então questioná-la.'],
    ['O que o texto considera o verdadeiro problema?', ['A transformação dos formatos e a desigualdade de acesso à leitura sustentada.', 'A falta total de leitura entre jovens.', 'O excesso de bibliotecas.', 'O fim dos livros em papel.'], 0, '“El problema… no parece ser la ausencia de lectura, sino la transformación de sus formatos y la desigualdad en el acceso…”']]
  );
  B.mcq('es', m, [['Qual afirmação é um fato verificável, e não uma opinião?', ['As encuestas de consumo cultural mostram mudanças nos formatos de leitura.', 'Os jovens de hoje são preguiçosos.', 'Ler no papel é sempre melhor.', 'A tecnologia destruiu a leitura.'], 0, 'A primeira remete a dados verificáveis; as demais são juízos.']]);
  B.discursive('es', m, [['Escreva uma resenha crítica de 130–160 palavras sobre o texto “Los jóvenes ya no leen”, avaliando a tese, as evidências e a conclusão do autor. Use conectores formais e vocabulário acadêmico.', 'El texto cuestiona con acierto la generalización de que los jóvenes ya no leen. Su tesis resulta convincente porque no se limita a negar el diagnóstico, sino que lo reformula: existen transformaciones en los formatos y desigualdades en el acceso a la lectura sostenida. El autor aporta ejemplos pertinentes —audiolibros, cómics y lectura digital—, aunque no presenta cifras detalladas ni cita investigaciones concretas, lo que debilita parcialmente su argumentación. Tampoco desarrolla qué políticas públicas serían eficaces. No obstante, la conclusión se sostiene: simplificar el problema en una supuesta ausencia de lectura oculta diferencias relevantes. En conjunto, es un artículo sugerente que invita a matizar el debate, aunque requeriría mayor respaldo empírico.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie tese, evidências, limitações e conclusão.']]);
})();
