/* AOBA — Espanhol C2 (CEFR): subjuntivo avançado, ênfase, idiomatismos, registro, léxico especializado e variação regional. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  A.lesson('es', { level: 'C2', unitId: 'es-c2-u1', topic: 'Subjuntivo avanzado y estructuras enfáticas', area: 'grammar',
    objective: 'Dominar usos avançados do subjuntivo e empregar estruturas enfáticas para destacar informação.',
    explanation: 'Subjuntivo avançado: futuro de subjuntivo em linguagem jurídica/fixa (“sea como fuere”, “todo cuanto se disponga”); “por más que + subjuntivo” (por mais que); “a menos que”, “salvo que”, “con tal de que”; relativo com antecedente indefinido (“busco a alguien que hable inglés”); “el hecho de que + subjuntivo”; “no es que… sino que…” (+ subjuntivo); “que + subjuntivo” em desejo (“¡Que tengas suerte!”). Ênfase: clivagem “Es Ana quien tiene la culpa”; “Lo que más me sorprende es que…”; “Fue en Madrid donde lo conocí”; “Así es como se hace”; “Tal es su dedicación que…”; inversão com “tanto, tan, tal, nunca, apenas”.',
    tip: '“No es que no quiera, es que no puedo” usa subjuntivo depois de “no es que”. “Es que…” explica, não nega.',
    examples: [['Por más que lo intentes, no cambiarás su opinión.', 'Por mais que você tente, não mudará a opinião dele.'], ['Lo que más me sorprende es que nadie haya avisado antes.', 'O que mais me surpreende é que ninguém tenha avisado antes.'], ['Fue en Sevilla donde conocí a mi mejor amiga.', 'Foi em Sevilha que conheci minha melhor amiga.']],
    vocab: [
      ['por más que', 'por mais que (+ subjuntivo)', 'Por más que llueva, saldremos.', { pos: 'expr' }],
      ['lo que más', 'o que mais', 'Lo que más valoro es tu sinceridad.', { pos: 'expr' }],
      ['no es que', 'não é que (+ subjuntivo)', 'No es que no me guste, es que estoy lleno.', { pos: 'expr' }]
    ] });

  A.lesson('es', { level: 'C2', unitId: 'es-c2-u1', topic: 'Idiomatismos y registro', area: 'expressions',
    objective: 'Compreender e empregar idiomatismos e escolher o registro adequado (formal, neutro, coloquial).',
    explanation: 'Idiomatismos: “a fin de cuentas” (no fim das contas), “de buenas a primeras” (de repente, sem mais nem menos), “en un abrir y cerrar de ojos” (num piscar de olhos), “hacerse el sueco” (fingir que não entende), “irse por las ramas” (fugir do assunto), “meter la pata” (meter os pés pelas mãos), “poner el dedo en la llaga” (tocar na ferida), “quedarse con la miel en los labios” (ficar com água na boca), “sin ton ni son” (sem pé nem cabeça), “tirar la casa por la ventana” (gastar sem limites), “estar en juego” (estar em jogo). Registro: formal (solicitar, cabe destacar, en relación con), neutro (pedir, es importante), coloquial (dar, oye, qué fuerte).',
    tip: 'Em contexto profissional ou acadêmico, evite idiomatismos coloquiais como “meter la pata”; use equivalentes formais (“cometer un error”).',
    examples: [['A fin de cuentas, lo importante es que todos estemos de acuerdo.', 'No fim das contas, o importante é que todos estejamos de acordo.'], ['No te vayas por las ramas y responde a la pregunta.', 'Não fuja do assunto e responda à pergunta.'], ['Con ese comentario, puso el dedo en la llaga.', 'Com esse comentário, tocou na ferida.']],
    vocab: [
      ['a fin de cuentas', 'no fim das contas', 'A fin de cuentas, todo salió bien.', { pos: 'idiom' }],
      ['irse por las ramas', 'fugir do assunto; enrolar', 'No te vayas por las ramas; ve al grano.', { pos: 'idiom' }],
      ['meter la pata', 'meter os pés pelas mãos; cometer um erro', 'Metí la pata al enviar el correo antes de revisarlo.', { pos: 'idiom' }]
    ] });

  let m = A.meta('es', 'C2', 'es-c2-u1', 'Subjuntivo avanzado y estructuras enfáticas', 'grammar', { skill: 'grammar' });
  B.mcq('es', m, [
    ['Por más que lo ___, no cambiarás su opinión.', ['intentes', 'intentas', 'intentarás', 'intentaste'], 0, '“Por más que” pede subjuntivo: intentes.'],
    ['Lo que más me sorprende es que nadie ___ avisado antes.', ['haya', 'ha', 'había', 'habrá'], 0, 'Valoración com “es que” + subjuntivo: haya avisado.'],
    ['No es que no me ___ la idea, es que es muy cara.', ['guste', 'gusta', 'gustará', 'gustó'], 0, '“No es que” + subjuntivo: guste.'],
    ['Fue en Sevilla ___ conocí a mi mejor amiga.', ['donde', 'que', 'cuando', 'la que'], 0, 'Clivagem de lugar: fue en Sevilla donde…'],
    ['Busco a alguien que ___ inglés y español.', ['hable', 'habla', 'hablará', 'habló'], 0, 'Antecedente indefinido (“alguien que”) pede subjuntivo: hable.']
  ]);
  B.fill('es', m, [['Complete: ___ como fuere, la decisión ya está tomada. (seja como for)', ['Sea'], 'Fórmula fixa com subjuntivo: “Sea como fuere”.']]);
  B.rewrite('es', m, [['Reescreva com clivagem enfática: “Ana tiene la culpa.”', ['Es Ana quien tiene la culpa', 'Es Ana la que tiene la culpa'], 'Clivagem: Es + foco + quien/la que + resto.']]);
  B.order('es', m, [['Monte a frase: “O que mais me surpreende é que ninguém tenha avisado antes.”', 'Lo|que|más|me|sorprende|es|que|nadie|haya|avisado|antes', 'Estrutura enfática + subjuntivo.']]);
  B.tf('es', m, [['Em “No es que no quiera, es que no puedo”, “quiero” seria incorreto; usa-se “quiera” (subjuntivo).', true, 'Correto: “no es que” pede subjuntivo.']]);
  B.dialogue('es', m, [['— ¿Por qué no vienes a la cena?\n— ___', ['No es que no quiera, es que ya tengo otro compromiso.', 'No es que no quiero, es que ya tengo otro compromiso.', 'No es que quiero, es que no puedo.', 'No es que no quería, es que no voy.'], 0, '“No es que” + subjuntivo (quiera) + “es que” + indicativo (tengo).']]);
  B.translate('es', m, [['Traduza com ênfase: “Foi ele quem me contou a verdade.”', ['Fue él quien me contó la verdad', 'Fue él el que me contó la verdad'], 'Clivagem: Fue él quien…']]);
  B.pron('es', m, [['Em “Lo que más me sorprende es que nadie haya avisado”, qual palavra costuma receber o pico melódico principal?', ['“sorprende” ou “más” (foco informativo)', '“Lo”', '“que”', '“nadie” apenas'], 0, 'O foco da clivagem (“lo que más me sorprende”) costuma concentrar a ênfase melódica.']]);

  m = A.meta('es', 'C2', 'es-c2-u1', 'Idiomatismos y registro', 'expressions', { skill: 'vocabulary' });
  B.mcq('es', m, [
    ['No te ___ por las ramas y ve al grano.', ['vayas', 'metas', 'pongas', 'quedes'], 0, '“Irse por las ramas” = fugir do assunto.'],
    ['Metí la ___ al enviar el correo antes de revisarlo.', ['pata', 'mano', 'cabeza', 'llaga'], 0, '“Meter la pata” = cometer um erro/gaffe.'],
    ['A ___ de cuentas, lo importante es que estemos de acuerdo.', ['fin', 'pie', 'ojo', 'lado'], 0, '“A fin de cuentas” = no fim das contas.'],
    ['Con ese comentario, ___ el dedo en la llaga.', ['puso', 'metió', 'dio', 'hizo'], 0, '“Poner el dedo en la llaga” = tocar no ponto sensível.']
  ]);
  B.tf('es', m, [
    ['“Hacerse el sueco” significa fingir que no entende ou não percebe.', true, 'Correto: fingir desconhecimento.'],
    ['“Tirar la casa por la ventana” significa economizar ao máximo.', false, 'Incorreto: significa gastar muito, sem contenção.'],
    ['“Quedarse con la miel en los labios” indica uma oportunidade ou prazer que não se completou.', true, 'Correto: ficar com a expectativa sem realizá-la.']
  ]);
  B.dialogue('es', m, [
    ['— ¿Puedo mencionar tu nombre en el informe?\n— ___', ['Prefiero que no lo hagas, por favor; todavía no es oficial.', 'Tira la casa por la ventana.', 'No te vayas por las ramas.', 'Me quedo con la miel en los labios.'], 0, 'Em contexto profissional, uma recusa educada e formal é adequada; os idiomatismos não respondem à pergunta.'],
    ['— ¿Qué te pareció la propuesta?\n— ___', ['A fin de cuentas, es interesante, aunque le faltan detalles.', 'Le faltan detalles, sin ton ni son.', 'Se fue por las ramas.', 'Metió la pata.'], 0, '“A fin de cuentas” introduz uma avaliação conclusiva.']
  ]);
  B.fill('es', m, [['Complete: No te vayas por las ___; responde directamente. (assunto)', ['ramas'], '“Irse por las ramas” = fugir do assunto.']]);
  B.match('es', m, [['Associe o idiomatismo ao sentido:', 'meter la pata=cometer un error;irse por las ramas=fugir del tema;poner el dedo en la llaga=tocar un tema sensible;a fin de cuentas=en definitiva', 'Idiomatismos e registros.']]);
  B.rewrite('es', m, [['Reescreva em registro formal: “Metimos la pata con el presupuesto y ahora estamos en un lío.”', ['Cometimos un error en el presupuesto y ahora tenemos un problema', 'Hubo un error en el presupuesto y ahora nos encontramos en una situación complicada'], 'Substitua “meter la pata” por “cometer un error” e “en un lío” por “en un problema/situación complicada”.']]);
  B.short('es', m, [['Explique em português o que significa “de buenas a primeras”.', ['de repente, sem mais nem menos', 'inesperadamente'], '“De buenas a primeras” = de repente/sem aviso.']]);

  A.lesson('es', { level: 'C2', unitId: 'es-c2-u2', topic: 'Léxico especializado y cultural', area: 'vocabulary',
    objective: 'Empregar léxico especializado e referências culturais do mundo hispânico com precisão.',
    explanation: 'Léxico especializado: arancel (tarifa aduaneira), enmienda (emenda), jurisprudencia, potestad, sine qua non, estamento, coyuntura, paradigma, disyuntiva, matiz, corolario, salvaguarda, menoscabo (prejuízo), acervo (acervo), patrimonio, caudal. Expressões latinas: “a priori”, “a posteriori”, “motu proprio”, “statu quo”, “de facto”. Cultura: referências compartilhadas (Quijote, García Lorca, Frida Kahlo, tango, flamenco, corrido, cumbia), refrões (“No hay mal que por bien no venga”, “A quien madruga, Dios le ayuda”), diferenças de protocolo e tratamento.',
    tip: 'Use termos especializados somente quando dominar o sentido exato; em dúvida, prefira uma paráfrase clara.',
    examples: [['La enmienda constitucional fue aprobada por amplia mayoría.', 'A emenda constitucional foi aprovada por ampla maioria.'], ['La salvaguarda de los derechos fundamentales es una prioridad.', 'A salvaguarda dos direitos fundamentais é uma prioridade.'], ['El Quijote es una referencia cultural compartida en todo el mundo hispánico.', 'Dom Quixote é uma referência cultural compartilhada em todo o mundo hispânico.']],
    vocab: [
      ['la enmienda', 'a emenda', 'La enmienda fue aprobada por el Senado.', { pos: 'n' }],
      ['la salvaguarda', 'a salvaguarda; proteção', 'La ley establece salvaguardas para los usuarios.', { pos: 'n' }],
      ['el acervo', 'o acervo; patrimônio cultural', 'El museo conserva un valioso acervo.', { pos: 'n' }]
    ] });

  A.lesson('es', { level: 'C2', unitId: 'es-c2-u2', topic: 'Diferencias regionales y debate', area: 'culture',
    objective: 'Reconhecer diferenças regionais do espanhol e participar de debates argumentando com respeito e precisão.',
    explanation: 'Diferenças regionais: léxico (papa/patata, jugo/zumo, carro/coche, computadora/ordenador; “plata” = dinheiro no Cone Sul; cuidado com palavras que podem ser vulgares em outro país, como “concha” e “pija”), morfologia (voseo: vos hablás; ustedeo em partes da Colômbia/Costa Rica: usted dijo), sintaxe e entonação. No debate: “Quisiera matizar…”, “Eso es cierto hasta cierto punto, sin embargo…”, “Los datos indican que…”, “No comparto esa interpretación porque…”, “¿Podría aclarar…?”. Evite estereótipos nacionais e generalizações: “en todos los países latinoamericanos…” é falso; use “en muchas regiones”.',
    tip: 'Cuidado com palavras regionais que podem ser vulgares em outro país (ex.: “concha”, “pija”, “bicho”); prefira termos neutros em contexto formal.',
    examples: [['En España se dice “ordenador”; en México y Argentina, “computadora”.', 'Na Espanha diz-se “ordenador”; no México e na Argentina, “computadora”.'], ['En Argentina se usa “vos” y formas como “hablás” y “tenés”.', 'Na Argentina usa-se “vos” e formas como “hablás” e “tenés”.'], ['Quisiera matizar esa afirmación: los datos no son concluyentes.', 'Eu gostaria de matizar essa afirmação: os dados não são conclusivos.']],
    vocab: [
      ['la papa', 'a batata (América)', 'En Perú hay muchas variedades de papa.', { pos: 'n' }],
      ['la patata', 'a batata (Espanha)', 'La tortilla de patata es típica de España.', { pos: 'n' }],
      ['el carro', 'o carro (América); o carrinho de compras', 'Vamos en carro al centro comercial.', { pos: 'n' }]
    ] });

  m = A.meta('es', 'C2', 'es-c2-u2', 'Léxico especializado y cultural', 'vocabulary', { skill: 'vocabulary' });
  B.mcq('es', m, [
    ['La ___ constitucional fue aprobada por amplia mayoría.', ['enmienda', 'coyuntura', 'salvaguarda', 'disyuntiva'], 0, 'Enmienda = emenda.'],
    ['El museo conserva un valioso ___ de arte precolombino.', ['acervo', 'arancel', 'menoscabo', 'corolario'], 0, 'Acervo = acervo/patrimônio.'],
    ['La ley establece ___ para proteger los datos personales.', ['salvaguardas', 'disyuntivas', 'coyunturas', 'matices'], 0, 'Salvaguardas = proteções/garantias.'],
    ['Debemos elegir entre dos opciones; estamos ante una ___.', ['disyuntiva', 'enmienda', 'jurisprudencia', 'potestad'], 0, 'Disyuntiva = dilema/encruzilhada.']
  ]);
  B.match('es', m, [['Associe o termo especializado ao significado:', 'enmienda=emenda;salvaguarda=proteção;acervo=patrimônio;disyuntiva=dilema', 'Léxico especializado e cultural.']]);
  B.fill('es', m, [['Complete: La expresión latina “___ qua non” indica una condición indispensable. (sine)', ['sine'], '“Sine qua non” = sem a qual não; condição indispensável.']]);
  B.short('es', m, [['O que significa “menoscabo” em português?', ['prejuízo; diminuição; dano', 'prejuízo'], 'Menoscabo = prejuízo, diminuição.']]);
  B.reading('es', m, 'El debate sobre la preservación del patrimonio cultural rara vez es sencillo. Por un lado, los museos y archivos cumplen una función esencial: conservan un acervo que de otro modo se perdería y lo ponen al alcance del público. Por otro lado, la historia de muchas colecciones está vinculada a procesos coloniales y a compras o expropiaciones cuestionables. La disyuntiva no se resuelve simplemente devolviendo objetos o conservándolos donde están. Los especialistas proponen soluciones intermedias: acuerdos de custodia compartida, réplicas de alta calidad, exposiciones itinerantes y cooperación en investigación. En definitiva, la salvaguarda del patrimonio exige diálogo y no una respuesta única para todos los casos.', [
    ['Qual é a disyuntiva apresentada no texto?', ['Devolver objetos ou conservá-los onde estão, sem solução simples.', 'Fechar todos os museus.', 'Vender as coleções ao mercado privado.', 'Proibir exposições itinerantes.'], 0, 'O texto diz que a disyuntiva entre devolver e conservar não se resolve simplesmente.'],
    ['Que soluções intermediárias os especialistas propõem?', ['Custódia compartilhada, réplicas, exposições itinerantes e cooperação em pesquisa.', 'Apenas a devolução imediata de todas as peças.', 'Apenas manter tudo onde está.', 'Leiloar as obras.'], 0, 'O texto lista essas quatro soluções intermediárias.']
  ]);
  B.tf('es', m, [['O texto defende uma resposta única para todos os casos de patrimônio cultural.', false, 'O texto conclui que a salvaguarda exige diálogo e não uma resposta única para todos os casos.']]);

  m = A.meta('es', 'C2', 'es-c2-u2', 'Diferencias regionales y debate', 'culture', { skill: 'speaking' });
  B.reading('es', m, 'En una reunión internacional, una delegada española propone “coger el toro por los cuernos” y “ordenador” para referirse a la computadora. Un colega mexicano sonríe porque “coger” puede tener un sentido sexual en su país y prefiere “tomar el toro por los cuernos”. Más tarde, una participante argentina dice “¿Vos podés revisar esto?” y un español tarda un segundo en procesar el voseo. Ninguno de los tres habla mal español: cada uno aplica las convenciones de su variedad. La comunicación eficaz en equipos internacionales no exige eliminar las diferencias, sino reconocerlas y negociar el registro cuando es necesario.', [
    ['O que o texto mostra sobre “coger” no México?', ['Pode ter sentido sexual; por isso o colega prefere “tomar”.', 'É a forma mais formal.', 'Não existe em espanhol.', 'Significa “computadora”.'], 0, 'O texto menciona o sentido sexual de “coger” no México e a preferência por “tomar”.'],
    ['Qual é a conclusão do texto sobre equipes internacionais?', ['Reconhecer e negociar as diferenças regionais, sem eliminá-las.', 'Todos devem falar apenas o espanhol da Espanha.', 'O voseo deve ser evitado.', 'As diferenças regionais impedem a comunicação.'], 0, '“No exige eliminar las diferencias, sino reconocerlas y negociar el registro cuando es necesario.”']
  ]);
  B.mcq('es', m, [
    ['Qual expressão é mais adequada para discordar com respeito em um debate?', ['Quisiera matizar esa afirmación; los datos no son concluyentes.', 'Eso es una tontería.', 'No tengo ni idea de qué hablas.', 'Da igual lo que digas.'], 0, '“Quisiera matizar…” é cortês e preciso.'],
    ['Qual é o termo usado na Espanha para “computador”?', ['ordenador', 'computadora', 'carro', 'celular'], 0, 'Na Espanha usa-se “ordenador”; na América Latina, “computadora” (e “computador” em algumas regiões).'],
    ['“En todos los países latinoamericanos se habla igual” é uma afirmação:', ['falsa e estereotipada: há enorme variação regional.', 'verdadeira.', 'correta apenas no México.', 'válida para o léxico, mas não para a pronúncia.'], 0, 'A América Latina tem grande diversidade linguística; generalizações são imprecisas.']
  ]);
  B.dialogue('es', m, [['— ¿Vos podés revisar el informe antes del viernes?\n— ___', ['Sí, claro. ¿Querés que te mande mis comentarios por correo?', 'Sí, vosotros podéis.', 'No, no entiendo “informe”.', 'Sí, cogeré el informe.'], 0, 'Resposta coerente em voseo argentino/rioplatense: “¿Querés que te mande…?”.']]);
  B.match('es', m, [['Associe a palavra à região onde é mais comum:', 'ordenador=Espanha;computadora=México e parte da América;papa=América;patata=Espanha', 'Variação lexical regional.']]);
  B.discursive('es', m, [['Escreva um texto argumentativo de 140–170 palavras sobre: “Las variantes regionales del español deberían enseñarse por igual; ninguna es más correcta que otra.” Defenda uma posição, reconheça uma objeção e conclua.', 'Ninguna variante regional del español es lingüísticamente superior a otra: todas son sistemas completos y coherentes. Sin embargo, enseñarlas todas “por igual” en un curso es poco realista. Lo más adecuado es adoptar una variedad de referencia para la producción y, al mismo tiempo, desarrollar la comprensión de las principales variantes. Quien aprende español debe poder entender “ordenador” y “computadora”, “vos” y “tú”, y reconocer que una palabra inocua en un país puede ser vulgar en otro. Una objeción frecuente es que tanta diversidad confunde al principiante; es cierto, por eso la exposición debe ser gradual y contextualizada. En conclusión, no se trata de negar la norma de referencia, sino de enriquecerla con conciencia sociolingüística y respeto por todas las variedades.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie tese, reconhecimento da objeção, exemplos de variação e conclusão.']]);
  B.speak('es', m, [['Em 40 segundos, em espanhol, explique por que é importante conhecer as variantes regionais ao trabalhar em um time internacional. Dê pelo menos um exemplo de palavra diferente entre países.', 'Conocer las variantes regionales es clave para evitar malentendidos. Por ejemplo, en España se dice “ordenador” y en México “computadora”; además, “coger” puede ser ofensivo en algunos países y por eso conviene decir “tomar”. En equipos internacionales, no hace falta eliminar las diferencias: lo importante es reconocerlas y adaptar el registro al interlocutor.', 'Use exemplos regionais e conectores de justificativa.']]);

  /* ================= ÁREA: FORMAL E INFORMAL ================= */

  const TFI = 'Registro formal e informal (tratamiento y cortesía)';
  A.lesson('es', { level: 'B1', unitId: null, topic: TFI, area: 'formal-informal', kind: 'area',
    objective: 'Escolher entre registro formal e informal em espanhol, dominando formas de tratamento, pedidos e fórmulas de cortesia.',
    explanation: 'Em espanhol, o tratamento muda conforme a relação e a região. “Tú” é informal e usado na Espanha e em grande parte da América; “usted” é formal (ou respeitoso) e usa verbos na 3ª pessoa: ¿Cómo está usted?; “vos” é informal e aparece em Argentina, Uruguai, Paraguai e partes da América Central, com conjugações próprias (vos hablás, vos tenés, vos sos). Em pedidos, a cortesia aumenta com condicional e subjuntivo: ¿Podría ayudarme? / ¿Sería posible que…? / ¿Le importaría…? Compare informal: ¿Me ayudas? / ¿Puedes ayudarme? Fórmulas formais: Le agradezco de antemano… / Quedo a la espera de su respuesta. Informais: Gracias, ¡nos vemos! No contexto profissional, evite “tú” com desconhecidos mais velhos ou clientes até que a outra pessoa proponha. Na Espanha, “vosotros” é o plural informal; na América Latina usa-se “ustedes” tanto formal quanto informal.',
    tip: 'Não misture “tú” e “usted” na mesma frase: “¿Cómo estás usted?” está errado. Escolha um tratamento e mantenha até o fim.',
    examples: [['¿Podría usted confirmarme la reserva, por favor?', 'O senhor poderia confirmar-me a reserva, por favor?'], ['¿Me pasás el cuaderno, por favor? (voseo rioplatense)', 'Você me passa o caderno, por favor?'], ['Le agradezco de antemano su atención.', 'Agradeço antecipadamente sua atenção.']],
    vocab: [
      ['usted', 'você (formal); o senhor/a senhora', '¿Cómo está usted?', { pos: 'pron' }],
      ['tú', 'você (informal)', '¿Tú hablas español?', { pos: 'pron' }],
      ['vos', 'você (informal, voseo argentino/uruguaio)', '¿Vos hablás español?', { pos: 'pron' }],
      ['cortesía', 'cortesia', 'La cortesía es importante en los correos formales.', { pos: 'n' }]
    ],
    formats: ['meaning', 'reverse'] });

  m = A.meta('es', 'B1', null, TFI, 'formal-informal', { skill: 'grammar' });
  B.mcq('es', m, [
    ['Qual é a forma mais adequada para perguntar a um cliente desconhecido como está?', ['¿Cómo está usted?', '¿Cómo estás tú?', '¿Cómo estás vos?', '¿Cómo está tú?'], 0, 'Com desconhecido/cliente, usa-se “usted” + 3ª pessoa: ¿Cómo está usted?'],
    ['Em Buenos Aires, qual forma é natural para “Você tem tempo?”', ['¿Vos tenés tiempo?', '¿Vos tienes tiempo?', '¿Tú tenés tiempo?', '¿Usted tenés tiempo?'], 0, 'Voseo rioplatense: vos tenés.'],
    ['Qual pedido é mais formal e cortês?', ['¿Sería posible que me enviara el informe hoy?', 'Mándame el informe ya.', 'Pásame el informe hoy, ¿sí?', 'Quiero el informe hoy.'], 0, 'Condicional + subjuntivo (“sería posible que…”) marca cortesia formal.'],
    ['Qual fechamento é adequado em um e-mail profissional?', ['Le agradezco de antemano su atención.', '¡Nos vemos, che!', 'Gracias, socio.', 'Ahí te veo.'], 0, '“Le agradezco de antemano su atención” é fórmula formal.'],
    ['Na América Latina, qual pronome é usado tanto para tratamento formal quanto informal no plural?', ['ustedes', 'vosotros', 'tú', 'vos'], 0, 'Na América Latina usa-se “ustedes” nos dois registros; “vosotros” é usado na Espanha.'],
    ['Qual frase está correta?', ['¿Le importaría ayudarme?', '¿Le importaría me ayudar?', '¿Le importas ayudarme?', '¿Te importaría ayudarle a usted?'], 0, '“¿Le importaría ayudarme?” combina cortesia e verbo no infinitivo.']
  ]);
  B.fill('es', m, [
    ['Complete com a forma formal: ¿Cómo ___ usted? (estar)', ['está'], 'Com “usted”, verbo na 3ª pessoa: está.'],
    ['Complete com a forma de voseo de “tener”: ¿Vos ___ tiempo?', ['tenés'], 'Voseo: vos tenés.'],
    ['Complete: ¿Le ___ (importar) ayudarme con la reserva?', ['importaría'], 'Condicional de cortesia: ¿Le importaría…?']
  ]);
  B.dialogue('es', m, [
    ['— Buenos días, ¿en qué puedo ayudarle?\\n— ___', ['Buenos días, ¿sería posible cambiar mi reserva para mañana?', 'Buenas, ¿me cambiás la reserva?', 'Quiero cambiar la reserva ya.', 'Oye, cambia mi reserva.'], 0, 'Contexto formal (cliente/atendente): “¿Sería posible…?” é adequado.'],
    ['— ¿Cómo andás, vos?\\n— ___', ['Todo bien, ¿y vos?', 'Muy bien, gracias, ¿y usted?', 'Bien, ¿y vosotros?', 'Buenos días, ¿en qué puedo ayudarle?'], 0, 'Resposta informal com voseo: “Todo bien, ¿y vos?”.']
  ]);
  B.rewrite('es', m, [['Torne o pedido formal: “Pásame el informe.”', ['¿Podría pasarme el informe?', '¿Sería posible que me pasaras el informe?', '¿Me pasaría el informe, por favor?', '¿Podría usted pasarme el informe?'], 'Use condicional + cortesia (“¿Podría…?”, “¿Sería posible que…?”).']]);
  B.short('es', m, [['Qual é a diferença entre “tú” e “usted”?', ['tú é informal; usted é formal', 'tú é informal e usted é formal'], 'Tú = informal; usted = formal/respeitoso.']]);
  B.tf('es', m, [['Misturar “tú” e “usted” na mesma frase é natural em espanhol padrão.', false, 'Misturar tratamentos na mesma frase é inconsistente: escolha um.'], ['“Vos” é usado informalmente em várias regiões da América Latina, com formas verbais próprias (vos hablás).', true, 'Voseo = vos + conjugação própria.']]);
  B.write('es', m, [['Escreva um e-mail formal curto (50–70 palavras) a um hotel solicitando a mudança da data da reserva. Use “usted”, condicional de cortesia e uma fórmula de fechamento formal.', 'Estimados señores:\\nLes escribo para solicitar un cambio en mi reserva. ¿Sería posible cambiar la fecha de llegada del 10 al 12 de mayo? Le agradecería que me confirmaran la disponibilidad y el nuevo precio.\\nLe agradezco de antemano su atención.\\nCordialmente,\\nAna Silva', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Verifique tratamento formal consistente, condicional de cortesia e fechamento.']]);
})();
