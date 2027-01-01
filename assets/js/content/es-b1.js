/* AOBA — Espanhol B1 (CEFR): subjuntivo, imperativo, conectores, discurso indireto, léxico, cultura e lectura. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  /* ================= UNIDADE 1 · SUBJUNTIVO E IMPERATIVO ================= */

  A.lesson('es', { level: 'B1', unitId: 'es-b1-u1', topic: 'Subjuntivo presente', area: 'grammar',
    objective: 'Expressar desejos, opiniões, emoções, dúvidas e necessidades com o presente do subjuntivo.',
    explanation: 'O presente do subjuntivo aparece após “que” em orações dependentes de vontade (querer que), emoção (me alegra que), dúvida/possibilidade (no creo que), necessidade/valor (es necesario que), pedidos e recomendações. Formas: verbos em -ar → e (hable, hables, hable, hablemos, habléis, hablen); -er/-ir → a (coma, comas, coma, comamos, comáis, coman; viva, vivas…). Irregulares: sea, esté, vaya, tenga, haga, pueda, quiera, sepa, dé, venga, diga, ponga, salga. Algumas conjunções sempre pedem subjuntivo: para que, antes de que, sin que, cuando (futuro), hasta que, a menos que.',
    tip: 'Indicativo = fato/crença (“Creo que viene”); subjuntivo = desejo/emoção/dúvida (“Quiero que venga”, “No creo que venga”).',
    examples: [['Quiero que vengas a la fiesta esta noche.', 'Quero que você venha à festa esta noite.'], ['Es importante que practiques todos los días.', 'É importante que você pratique todos os dias.'], ['No creo que el examen sea tan difícil.', 'Não acho que a prova seja tão difícil.']],
    vocab: [
      ['que vengas', 'que você venha', 'Espero que vengas pronto a las ocho.', { pos: 'expr' }],
      ['es importante que', 'é importante que (+ subjuntivo)', 'Es importante que llegues a tiempo.', { pos: 'expr' }],
      ['no creo que', 'não acho que (+ subjuntivo)', 'No creo que tengamos tiempo.', { pos: 'expr' }]
    ] });

  A.lesson('es', { level: 'B1', unitId: 'es-b1-u1', topic: 'Imperativo', area: 'grammar',
    objective: 'Dar ordens, instruções, conselhos e pedidos em afirmativo e negativo, formais e informais.',
    explanation: 'Imperativo afirmativo informal (tú): coincide com a 3ª pessoa do presente: habla, come, vive; irregulares: ven, di, haz, pon, sal, sé, ten, ve. Negativo (tú): no + subjuntivo: no hables, no comas, no vengas. Formal (usted/ustedes): subjuntivo: hable, coma, venga; hablen, coman, vengan. “Nosotros” (vamos a… / ¡Vamos!), “vosotros”: hablad, comed, vivid; negativa no habléis. Pronomes unidos no afirmativo (dímelo, cómpralo) e antes no negativo (no me lo digas).',
    tip: 'Pedidos educados muitas vezes preferem o condicional ou presente de cortesia: “¿Podría…?”, “¿Me trae…?” em vez do imperativo seco.',
    examples: [['Habla más despacio, por favor.', 'Fale mais devagar, por favor.'], ['No te preocupes; todo saldrá bien.', 'Não se preocupe; tudo vai dar certo.'], ['Venga a mi oficina mañana a las diez.', 'Venha ao meu escritório amanhã às dez.']],
    vocab: [
      ['habla', 'fala (imperativo informal)', 'Habla más despacio, por favor.', { pos: 'v' }],
      ['no te preocupes', 'não se preocupe', 'No te preocupes por el retraso.', { pos: 'expr' }],
      ['venga', 'venha (imperativo formal)', 'Venga conmigo, por favor.', { pos: 'v' }]
    ] });

  let m = A.meta('es', 'B1', 'es-b1-u1', 'Subjuntivo presente', 'grammar', { skill: 'grammar' });
  B.mcq('es', m, [
    ['Quiero que ___ a la fiesta.', ['vengas', 'vienes', 'vendrás', 'venir'], 0, 'Desejo com “querer que” pede subjuntivo: vengas.'],
    ['Es importante que ___ todos los días.', ['practiques', 'practicas', 'practicarás', 'practicar'], 0, 'Valor/necessidade: es importante que practiques.'],
    ['No creo que el examen ___ tan difícil.', ['sea', 'es', 'será', 'fue'], 0, 'Dúvida/opinião negativa: no creo que sea.'],
    ['Te llamo antes de que ___ del trabajo.', ['salgas', 'sales', 'saldrás', 'salir'], 0, '“Antes de que” pede subjuntivo: salgas.']
  ]);
  B.fill('es', m, [['Complete: Espero que ___ (tener) un buen viaje.', ['tengas'], 'Subjuntivo de tener: tengas.'], ['Complete: Es necesario que ___ (ir) al médico.', ['vayas'], 'Subjuntivo irregular de ir: vayas.']]);
  B.error('es', m, [['Quiero|que|vienes|a|mi|casa|este|fin|de|semana — qual trecho está errado?', 2, 'vengas', '“Quiero que” exige subjuntivo: vengas.']]);
  B.rewrite('es', m, [['Reescreva com subjuntivo: “No creo que Ana está en casa.”', ['No creo que Ana esté en casa'], 'Dúvida com “no creo que” → subjuntivo: esté.']]);
  B.dialogue('es', m, [['— ¿Puedes ayudarme con la mudanza el sábado?\n— ___', ['Claro, espero que tengas todo listo temprano.', 'Claro, espero que tienes todo listo.', 'No, gracias, lo siento.', 'Sí, ayer ayudé.'], 0, '“Espero que” + subjuntivo: tengas.']]);
  B.pron('es', m, [['Qual é a sílaba tônica de “subjuntivo”?', ['sub-jun-TI-vo', 'SUB-jun-ti-vo', 'sub-JUN-ti-vo', 'sub-jun-ti-VO'], 0, 'Palavra grave terminada em vogal: sub-jun-TI-vo.']]);

  m = A.meta('es', 'B1', 'es-b1-u1', 'Imperativo', 'grammar', { skill: 'grammar' });
  B.mcq('es', m, [
    ['___ más despacio, por favor. (tú, hablar)', ['Habla', 'Hables', 'Hablas', 'Hable'], 0, 'Imperativo afirmativo informal: habla.'],
    ['___ te preocupes por el retraso. (tú)', ['No', 'Nunca', 'Nada', 'Ni'], 0, 'Negativa informal: no + subjuntivo → no te preocupes.'],
    ['___ conmigo, por favor. (usted, venir)', ['Venga', 'Ven', 'Vienes', 'Vengas'], 0, 'Imperativo formal de venir: venga.'],
    ['Para pedir algo com educação, qual opção é mais adequada?', ['¿Podría ayudarme, por favor?', 'Ayúdame ahora.', 'Tienes que ayudarme.', 'Me ayudas ya.'], 0, 'O condicional “¿Podría…?” soa mais educado que o imperativo direto.']
  ]);
  B.fill('es', m, [['Complete com o imperativo afirmativo informal de “hacer”: ___ la tarea ahora.', ['Haz'], 'Imperativo irregular de hacer: haz.'], ['Complete: No me lo ___ (decir, tú, negativo).', ['digas'], 'Negativa: no + subjuntivo → no me lo digas.']]);
  B.rewrite('es', m, [['Transforme em pedido formal: “Cierra la ventana.”', ['Cierre la ventana, por favor', '¿Podría cerrar la ventana, por favor?'], 'Formal: Cierre (usted) + por favor; ou condicional de cortesia.']]);
  B.order('es', m, [['Monte a frase: “Não se preocupe, eu ajudo você.”', 'No|te|preocupes|yo|te|ayudo', 'No te preocupes, yo te ayudo.']]);
  B.tf('es', m, [['No imperativo negativo informal (tú), usa-se o presente do subjuntivo: “no hables”.', true, 'Correto: no + subjuntivo.']]);

  /* ================= UNIDADE 2 · CONECTAR IDEAS ================= */

  A.lesson('es', { level: 'B1', unitId: 'es-b1-u2', topic: 'Preposiciones y conectores', area: 'grammar',
    objective: 'Usar preposições e conectores para ligar ideias com causa, contraste, finalidade e sequência.',
    explanation: 'Preposições: a, ante, bajo, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, sobre, tras. Contraste: por vs para — por (causa, meio, lugar aproximado, troca, duração: “por eso”, “por teléfono”, “por dos horas”); para (finalidade, destino, prazo, opinião: “para aprender”, “para Madrid”, “para el lunes”). Conectores: además, también, sin embargo, pero, aunque, porque, ya que, como, por eso, así que, por lo tanto, primero, luego, después, por último, en resumen, por ejemplo.',
    tip: '“Por” e “para” não são intercambiáveis: pergunte “por quê?” (por) ou “para quê / para quem / para onde?” (para).',
    examples: [['Estudio español para viajar por Sudamérica.', 'Estudo espanhol para viajar pela América do Sul.'], ['Aunque llueve, vamos a salir esta noche.', 'Embora esteja chovendo, vamos sair esta noite.'], ['No fui a clase porque estaba enfermo; por eso, pedí los apuntes.', 'Não fui à aula porque estava doente; por isso, pedi as anotações.']],
    vocab: [
      ['sin embargo', 'no entanto; porém', 'El hotel era caro; sin embargo, valió la pena.', { pos: 'conn' }],
      ['aunque', 'embora; ainda que', 'Aunque estoy cansado, voy a terminar.', { pos: 'conn' }],
      ['por eso', 'por isso', 'Llovía mucho; por eso no salimos.', { pos: 'expr' }]
    ] });

  A.lesson('es', { level: 'B1', unitId: 'es-b1-u2', topic: 'Estilo indirecto', area: 'grammar',
    objective: 'Relatar o que outras pessoas disseram, perguntaram ou pediram, ajustando tempos, pronomes e referências.',
    explanation: 'Discurso indireto com verbo introdutor no passado (dijo que…, preguntó si…, pidió que…): presente → imperfecto (“Estoy cansado” → Dijo que estaba cansado); pretérito indefinido → pluscuamperfecto (“Llegué tarde” → Dijo que había llegado tarde); futuro → condicional (“Vendré” → Dijo que vendría); imperativo → subjuntivo (“Ven” → Me pidió que fuera/vineira). Perguntas: sí/no com “si” (Preguntó si tenía hambre); com interrogativo mantém a palavra (Preguntó dónde vivía). Mudanças: yo → él/ella, aquí → allí, ahora → entonces, mañana → al día siguiente.',
    tip: 'Se a informação continua válida, o presente pode permanecer: “Dijo que vive en Madrid” (ainda mora).',
    examples: [['Ana dijo que estaba cansada y que no vendría a la reunión.', 'Ana disse que estava cansada e que não viria à reunião.'], ['Me preguntó si había terminado el informe.', 'Ele me perguntou se eu tinha terminado o relatório.'], ['El profesor nos pidió que leyéramos el texto antes de la clase.', 'O professor pediu que lêssemos o texto antes da aula.']],
    vocab: [
      ['dijo que', 'disse que', 'Ella dijo que llegaría tarde.', { pos: 'expr' }],
      ['preguntó si', 'perguntou se', 'Me preguntó si conocía la ciudad.', { pos: 'expr' }],
      ['pidió que', 'pediu que (+ subjuntivo)', 'Nos pidió que esperáramos un momento.', { pos: 'expr' }]
    ] });

  m = A.meta('es', 'B1', 'es-b1-u2', 'Preposiciones y conectores', 'grammar', { skill: 'grammar' });
  B.mcq('es', m, [
    ['Estudio español ___ viajar por Sudamérica.', ['para', 'por', 'de', 'desde'], 0, 'Finalidade = para + infinitivo.'],
    ['El hotel era caro; ___, valió la pena.', ['sin embargo', 'por eso', 'además', 'ya que'], 0, 'Contraste = sin embargo.'],
    ['Llovía mucho; ___ no salimos.', ['por eso', 'aunque', 'sin embargo', 'para que'], 0, 'Consequência = por eso.'],
    ['___ estoy cansado, voy a terminar el trabajo.', ['Aunque', 'Por eso', 'Sin embargo', 'Ya que'], 0, 'Concessão + contraste: aunque + indicativo aqui.'],
    ['Pasé ___ tu casa ___ la tarde.', ['por / por', 'para / por', 'por / para', 'para / para'], 0, 'Lugar aproximado/passagem = por; duração = por la tarde.']
  ]);
  B.error('es', m, [['Voy|a|Madrid|por|estudiar|español|el|próximo|año — qual preposição está inadequada para finalidade?', 3, 'para', 'Finalidade = para: voy a Madrid para estudiar español.']]);
  B.rewrite('es', m, [['Una as frases com “aunque”: “Llueve mucho. Vamos a salir.”', ['Aunque llueve mucho, vamos a salir', 'Aunque llueve mucho vamos a salir'], 'Concessão com aunque + indicativo.']]);
  B.order('es', m, [['Monte a frase: “Primeiro estudo, depois trabalho e por último descanso.”', 'Primero|estudio|después|trabajo|y|por|último|descanso', 'Conectores de sequência.']]);
  B.translate('es', m, [['Traduza: “Embora seja tarde, eu ainda vou estudar.”', ['Aunque es tarde, todavía voy a estudiar', 'Aunque sea tarde, todavía voy a estudiar'], 'Aunque + indicativo (fato) ou subjuntivo (hipótese): ambas aceitas conforme a nuance.']]);

  m = A.meta('es', 'B1', 'es-b1-u2', 'Estilo indirecto', 'grammar', { skill: 'grammar' });
  B.mcq('es', m, [
    ['“Estoy cansado”, dijo Luis. → Luis dijo que ___ cansado.', ['estaba', 'está', 'estuvo', 'estaría'], 0, 'Presente → imperfecto: dijo que estaba cansado.'],
    ['“Vendré mañana”, prometió Ana. → Ana prometió que ___ al día siguiente.', ['vendría', 'vendrá', 'venía', 'vino'], 0, 'Futuro → condicional: vendría.'],
    ['“¿Tienes hambre?”, me preguntó. → Me preguntó si ___ hambre.', ['tenía', 'tengo', 'tendré', 'tuve'], 0, 'Pergunta indireta: preguntó si tenía hambre.'],
    ['“Ven aquí”, me dijo. → Me pidió que ___ allí.', ['fuera', 'voy', 'vengo', 'iría'], 0, 'Imperativo → subjuntivo imperfecto: fuera (ou viniera).']
  ]);
  B.fill('es', m, [['Complete: “He terminado”, dijo. → Dijo que ___ terminado.', ['había'], 'Perfecto → pluscuamperfecto: había terminado.'], ['Complete: “¿Dónde vives?”, preguntó. → Preguntó dónde ___.', ['vivía'], 'Presente → imperfecto: vivía.']]);
  B.rewrite('es', m, [['Passe para o discurso indireto: “Llegaré a las ocho”, me aseguró Pedro.', ['Pedro me aseguró que llegaría a las ocho', 'Me aseguró que llegaría a las ocho'], 'Futuro → condicional: llegaría.']]);
  B.tf('es', m, [['Em “Dijo que vivía en Madrid”, o verbo “vivía” está no imperfecto de indicativo.', true, 'Correto: vivía (imperfecto).']]);
  B.dialogue('es', m, [['— ¿Qué te dijo el médico?\n— ___', ['Me dijo que descansara y que bebiera mucha agua.', 'Me dijo que descansa y bebe agua.', 'Me dijo descansar y beber agua.', 'Me preguntó que descansaba.'], 0, 'Relato de conselho/imperativo no passado: dijo que descansara y que bebiera.']]);

  /* ================= UNIDADE 3 · CULTURA Y LECTURA ================= */

  A.lesson('es', { level: 'B1', unitId: 'es-b1-u3', topic: 'Vocabulario cotidiano y expresiones', area: 'vocabulary',
    objective: 'Ampliar vocabulário cotidiano e usar expressões frequentes em situações do dia a dia.',
    explanation: 'Situações: hacer la compra (fazer compras), pedir la vez (pedir a vez), echar una mano (dar uma mão), tener ganas de (estar com vontade de), dar igual (ser indiferente), caer bien/mal (simpatizar/antipatizar), llevarse bien con (dar-se bem com), darse cuenta de (perceber), hacer caso (dar atenção), poner en marcha (colocar em funcionamento), valer la pena (valer a pena). Lugares: mercado, farmacia, estación, comisaría, ayuntamiento, peluquería, lavandería.',
    tip: '“Tener ganas de” usa “de” + infinitivo/substantivo: “Tengo ganas de salir”, “Tengo ganas de viajar”.',
    examples: [['¿Me echas una mano con las maletas?', 'Você me dá uma mão com as malas?'], ['Me cae muy bien tu hermano; siempre se lleva bien con todos.', 'Gosto muito do seu irmão; ele sempre se dá bem com todos.'], ['No me di cuenta de que la tienda había cerrado.', 'Não percebi que a loja tinha fechado.']],
    vocab: [
      ['echar una mano', 'dar uma mão; ajudar', '¿Me echas una mano con la mudanza?', { pos: 'expr' }],
      ['tener ganas de', 'estar com vontade de', 'Tengo ganas de probar la comida peruana.', { pos: 'expr' }],
      ['darse cuenta de', 'perceber; dar-se conta de', 'Me di cuenta de que faltaba mi cartera.', { pos: 'expr' }]
    ] });

  A.lesson('es', { level: 'B1', unitId: 'es-b1-u3', topic: 'Expresiones idiomáticas', area: 'expressions',
    objective: 'Compreender e usar expressões idiomáticas frequentes do espanhol em contexto.',
    explanation: 'Expressões frequentes: “estar en las nubes” (estar distraído), “ser pan comido” (ser moleza), “costar un ojo de la cara” (custar os olhos da cara), “sentirse como pez en el agua” (sentir-se em casa/à vontade), “ponerse de acuerdo” (entrar em acordo), “de vez en cuando” (de vez em quando), “hacer buenas migas” (dar-se bem logo), “no tener pelos en la lengua” (falar sem rodeios), “estar hecho polvo” (estar exausto), “dar en el clavo” (acertar na mosca), “llover a cántaros” (chover canivetes).',
    tip: 'Muitas expressões têm equivalente funcional, não literal: “ser pan comido” = ser moleza; “estar hecho polvo” = estar acabado.',
    examples: [['El examen fue pan comido: terminé en veinte minutos.', 'A prova foi moleza: terminei em vinte minutos.'], ['Después de la caminata, estoy hecho polvo.', 'Depois da caminhada, estou acabado.'], ['Dio en el clavo con su respuesta.', 'Ele acertou na mosca com a resposta.']],
    vocab: [
      ['ser pan comido', 'ser moleza; ser muito fácil', 'El ejercicio era pan comido.', { pos: 'idiom' }],
      ['estar hecho polvo', 'estar exausto; acabado', 'Llegué a casa hecho polvo después del viaje.', { pos: 'idiom' }],
      ['dar en el clavo', 'acertar na mosca', 'Con esa solución, diste en el clavo.', { pos: 'idiom' }]
    ] });

  A.lesson('es', { level: 'B1', unitId: 'es-b1-u3', topic: 'Lectura y comprensión', area: 'reading',
    objective: 'Ler textos narrativos e informativos, identificar ideia principal, detalhes e inferir vocabulário pelo contexto.',
    explanation: 'Estratégias: ler título e primeira frase para o tema; skimming para a ideia geral; scanning para dados específicos (nomes, cifras, datas); observar conectores (sin embargo, por eso, aunque) para seguir a lógica; inferir palavras pelo contexto; distinguir fato de opinião. Em textos narrativos, identifique narrador, personagens, tempo, lugar, conflito e desfecho.',
    tip: 'Não pare em cada palavra desconhecida: marque-a mentalmente e siga; muitas vezes o sentido se esclarece na frase seguinte.',
    examples: [['El texto trata de… / La idea principal es…', 'O texto trata de… / A ideia principal é…'], ['Según el texto, …', 'De acordo com o texto, …'], ['En cambio, … / Por ejemplo, …', 'Em contrapartida, … / Por exemplo, …']],
    vocab: [
      ['la idea principal', 'a ideia principal', 'La idea principal aparece en el primer párrafo.', { pos: 'n' }],
      ['según el texto', 'de acordo com o texto', 'Según el texto, el autor vive en Lisboa.', { pos: 'expr' }],
      ['sin embargo', 'no entanto', 'El texto es corto; sin embargo, es difícil.', { pos: 'conn' }]
    ] });

  m = A.meta('es', 'B1', 'es-b1-u3', 'Vocabulario cotidiano y expresiones', 'vocabulary', { skill: 'vocabulary' });
  B.dialogue('es', m, [
    ['— ¿Me echas una mano con la mudanza?\n— ___', ['Claro, cuento contigo para cargar las cajas.', 'No, no tengo manos.', 'Sí, ayer fui al médico.', 'Estoy en las nubes.'], 0, '“Echar una mano” = ajudar; a resposta aceita naturalmente.'],
    ['— ¿Te apetece ir al cine esta noche?\n— ___', ['Sí, tengo ganas de ver una película.', 'Sí, me apetece muchísimo.', 'No, me doy cuenta de que sí.', 'Sí, me cae bien.'], 0, '“Tener ganas de” + infinitivo expressa vontade.'],
    ['— ¿Cuándo te diste cuenta del error?\n— ___', ['Me di cuenta de que faltaba una cifra.', 'Me doy cuenta mañana.', 'Di cuenta de que falta.', 'Doy cuenta del error.'], 0, 'Passado de “darse cuenta de que”: me di cuenta de que…']
  ]);
  B.mcq('es', m, [
    ['Me ___ muy bien con los compañeros del trabajo.', ['llevo', 'caigo', 'doy', 'echo'], 0, '“Llevarse bien con” = dar-se bem com.'],
    ['¿Me ___ una mano con la cena?', ['echas', 'das', 'tomas', 'pones'], 0, 'Expressão: echar una mano.'],
    ['No ___ ganas de salir; prefiero quedarme en casa.', ['tengo', 'hago', 'doy', 'llevo'], 0, '“Tener ganas de” = estar com vontade de.']
  ]);
  B.fill('es', m, [['Complete: No me di ___ de que la tienda estaba cerrada.', ['cuenta'], '“Darse cuenta de” = perceber.']]);
  B.match('es', m, [['Associe as expressões cotidianas:', 'echar una mano=ajudar;tener ganas de=estar com vontade;darse cuenta=perceber;llevarse bien=dar-se bem', 'Expressões frequentes em contexto.']]);
  B.order('es', m, [['Monte a frase: “Você me dá uma mão com as malas?”', '¿Me|echas|una|mano|con|las|maletas?', '¿Me echas una mano con las maletas?']]);

  m = A.meta('es', 'B1', 'es-b1-u3', 'Expresiones idiomáticas', 'expressions', { skill: 'vocabulary' });
  B.mcq('es', m, [
    ['El examen fue ___; terminé en quince minutos.', ['pan comido', 'hecho polvo', 'en las nubes', 'ojo de la cara'], 0, '“Pan comido” = moleza, muito fácil.'],
    ['Después de trabajar doce horas, estoy ___.', ['hecho polvo', 'pan comido', 'en las nubes', 'de acuerdo'], 0, '“Hecho polvo” = exausto.'],
    ['Con esa respuesta, diste en el ___.', ['clavo', 'ojo', 'pez', 'cántaro'], 0, '“Dar en el clavo” = acertar na mosca.'],
    ['No tiene pelos en la ___: dice siempre lo que piensa.', ['lengua', 'cara', 'mano', 'cabeza'], 0, '“No tener pelos en la lengua” = falar sem rodeios.']
  ]);
  B.tf('es', m, [
    ['“Estar en las nubes” significa estar distraído.', true, 'Correto: estar distraído, pensando em outra coisa.'],
    ['“Llover a cántaros” significa chover muito forte.', true, 'Correto: chover canivetes.'],
    ['“Sentirse como pez en el agua” significa sentir-se desconfortável.', false, 'Incorreto: significa sentir-se à vontade, em casa.']
  ]);
  B.dialogue('es', m, [['— ¿Cómo te fue en la entrevista?\n— ___', ['Muy bien; creo que di en el clavo con mis respuestas.', 'Estoy hecho polvo, gracias.', 'Fue pan comido, no fui.', 'Me caí en las nubes.'], 0, '“Dar en el clavo” = acertar; a resposta é coerente com “muy bien”.']]);
  B.fill('es', m, [['Complete: Llegó a casa ___ polvo después de la caminata. (exausto)', ['hecho'], '“Hecho polvo” = exausto.']]);
  B.short('es', m, [['O que significa “ser pan comido”?', ['ser muito fácil; ser moleza', 'ser moleza'], '“Pan comido” = algo muito fácil.']]);

  m = A.meta('es', 'B1', 'es-b1-u3', 'Lectura y comprensión', 'reading', { skill: 'reading' });
  B.reading('es', m, 'Cada mañana, don Emilio abre su panadería a las cinco y media. Hace pan casero desde los dieciséis años, cuando empezó a trabajar con su padre en el mismo local. Aunque ahora hay una panadería nueva en la esquina, muchos vecinos siguen comprando en la suya porque, según dicen, el olor del pan recién hecho les recuerda a su infancia. Don Emilio no tiene redes sociales ni reparto a domicilio, pero conoce el nombre de casi todos sus clientes y siempre guarda el pan preferido de cada uno. Sin embargo, admite que el negocio es cada vez más difícil: el precio de la harina ha subido y los jóvenes prefieren desayunar en cafeterías del centro.', [
    ['Qual é a ideia principal do texto?', ['A panaderia tradicional de don Emilio mantém clientes fiéis, mas enfrenta dificuldades.', 'A panaderia nova da esquina é melhor que a de don Emilio.', 'Don Emilio quer fechar a panaderia para descansar.', 'Os jovens preferem pão caseiro.'], 0, 'O texto destaca a fidelidade dos clientes e as dificuldades atuais do negócio.'],
    ['Por que muitos vizinhos continuam comprando na panaderia de don Emilio?', ['Porque o pão caseiro e o atendimento os conectam à infância e à confiança.', 'Porque é a única panaderia do bairro.', 'Porque don Emilio faz entregas em domicílio.', 'Porque os preços são mais baixos que os da concorrência.'], 0, '“El olor del pan recién hecho les recuerda a su infancia” e ele conhece os clientes.'],
    ['Qual dificuldade don Emilio admite no final do texto?', ['O aumento do preço da farinha e a preferência dos jovens por cafeterias.', 'A falta de clientes fiéis.', 'A concorrência de uma padaria no centro.', 'A falta de redes sociais.'], 0, '“El precio de la harina ha subido y los jóvenes prefieren desayunar en cafeterías del centro.”'],
    ['A palavra “aunque” no texto introduz:', ['uma concessão em relação à nova panaderia concorrente.', 'uma causa do sucesso de don Emilio.', 'uma conclusão do texto.', 'uma comparação de preços.'], 0, '“Aunque ahora hay una panadería nueva…” apresenta uma objeção/concessão.']
  ]);
  B.mcq('es', m, [['No texto, “guardar el pan preferido de cada uno” significa:', ['separar o pão que cada cliente prefere.', 'esconder o pão dos clientes.', 'vender o pão mais caro.', 'fazer o pão todos os dias.'], 0, '“Guardar” aqui é reservar/separar o pão favorito de cada cliente.']]);
  B.short('es', m, [['Responda em português: qual estratégia de leitura você usaria para achar rapidamente o preço da farinha mencionado no texto?', ['scanning (procura de informação específica)', 'scanning', 'leitura de varredura'], 'Scanning = procurar dados específicos sem ler tudo.']]);
  B.write('es', m, [['Escreva um parágrafo de 90–120 palavras em espanhol resumindo o texto sobre don Emilio e opinando sobre o futuro das pequenas lojas de bairro.', 'Don Emilio regenta una panadería tradicional que abre desde las cinco y media. Sus clientes valoran el pan casero, el trato personal y el olor que les recuerda su infancia. Sin embargo, el negocio enfrenta dificultades: la harina es más cara y los jóvenes prefieren las cafeterías del centro. En mi opinión, las pequeñas tiendas de barrio merecen apoyo porque crean comunidad y mantienen tradiciones. Si combinan lo artesanal con redes sociales y pedidos sencillos, pueden atraer a nuevos clientes sin perder su esencia.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Use conectores (sin embargo, además, en mi opinión) e o presente.']]);
})();
