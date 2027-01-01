/* AOBA — Espanhol A2 (CEFR): pretéritos, futuro/condicional, pronomes de objeto, viagens e falsos cognatos. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  /* ================= UNIDADE 1 · CONTAR EL PASADO ================= */

  A.lesson('es', { level: 'A2', unitId: 'es-a2-u1', topic: 'Pretérito perfecto e indefinido', area: 'verbs',
    objective: 'Contar experiências e ações passadas escolhendo entre pretérito perfecto e indefinido.',
    explanation: 'Pretérito perfecto = haber (he, has, ha, hemos, habéis, han) + particípio. Usa-se com marcadores de período aberto (hoy, esta semana, este año, alguna vez, ya, todavía no, nunca): “Hoy he desayunado tarde”. Particípios regulares: -ar → -ado; -er/-ir → -ido. Irregulares: hecho, dicho, visto, puesto, escrito, abierto, vuelto. Pretérito indefinido = ação concluída em período fechado (ayer, la semana pasada, en 2020, hace dos años): “Ayer fui al cine”. Regulares: hablé, comí, viví; irregulares: fui (ir/ser), estuve, tuve, hice, pude, puse, vine, dije, traje.',
    tip: 'Na América Latina, usa-se muito mais o indefinido; na Espanha, o perfecto é comum para hoje/esta semana. Ambos são corretos conforme a região e o marcador.',
    examples: [['Hoy he hablado con mi jefa.', 'Hoje falei com minha chefe.'], ['Ayer hablé con mi jefa.', 'Ontem falei com minha chefe.'], ['¿Has estado alguna vez en Argentina? — Sí, estuve en 2019.', 'Você já esteve na Argentina? — Sim, estive em 2019.']],
    vocab: [
      ['he hablado', 'eu falei (hoje/período aberto)', 'Hoy he hablado con mi profesora.', { pos: 'v' }],
      ['ayer fui', 'ontem fui', 'Ayer fui al mercado con mi madre.', { pos: 'expr' }],
      ['todavía no', 'ainda não', 'Todavía no he terminado la tarea.', { pos: 'adv' }]
    ] });

  A.lesson('es', { level: 'A2', unitId: 'es-a2-u1', topic: 'Pretérito imperfecto y contraste', area: 'verbs',
    objective: 'Descrever hábitos, cenários e ações em andamento no passado e contrastar com ações pontuais.',
    explanation: 'O pretérito imperfecto descreve rotinas passadas, descrições, idade, tempo e ações de fundo: “Cuando era niño, jugaba al fútbol”; “Estaba lloviendo”. Regulares: -ar → -aba (hablaba); -er/-ir → -ía (comía, vivía). Irregulares: era, iba, veía, había, podía, quería, tenía, sabía, hacía, venía, ponía, salía. Contraste: imperfecto = ação de fundo/hábito; indefinido = ação pontual que interrompe ou avança a história: “Estaba estudiando cuando sonó el teléfono”.',
    tip: 'Palavras-chave do imperfecto: antes, siempre, todos los días, de niño, mientras. Do indefinido: ayer, de repente, una vez, entonces.',
    examples: [['De pequeño, vivía en una casa con jardín.', 'Quando pequeno, morava em uma casa com jardim.'], ['Estaba lloviendo cuando salimos del cine.', 'Estava chovendo quando saímos do cinema.'], ['Mientras mi madre cocinaba, yo hacía la tarea.', 'Enquanto minha mãe cozinhava, eu fazia a lição de casa.']],
    vocab: [
      ['cuando era niño', 'quando eu era criança', 'Cuando era niño, tenía un perro llamado Toby.', { pos: 'expr' }],
      ['estaba lloviendo', 'estava chovendo', 'Estaba lloviendo cuando llegamos al hotel.', { pos: 'expr' }],
      ['de repente', 'de repente', 'Caminábamos por el parque cuando, de repente, empezó a llover.', { pos: 'adv' }]
    ] });

  let m = A.meta('es', 'A2', 'es-a2-u1', 'Pretérito perfecto e indefinido', 'verbs', { skill: 'grammar' });
  B.mcq('es', m, [
    ['Hoy ___ desayunado tarde.', ['he', 'has', 'ha', 'hemos'], 0, 'Com “yo”: he desayunado.'],
    ['Ayer ___ al cine con mis amigos.', ['fui', 'he ido', 'iba', 'voy'], 0, 'Ação concluída em período fechado (ayer): fui.'],
    ['¿___ estado alguna vez en España?', ['Has', 'Eres', 'Fuiste', 'Tienes'], 0, 'Experiência de vida com perfecto: ¿Has estado…?'],
    ['Todavía no ___ terminado el informe.', ['he', 'ha', 'soy', 'tengo'], 0, '“Todavía no” pede perfecto: no he terminado.']
  ]);
  B.fill('es', m, [['Complete com o particípio de “hacer”: ¿Has ___ la reserva?', ['hecho'], 'Particípio irregular de hacer: hecho.'], ['Complete: La semana pasada ___ (tener) que trabajar el sábado.', ['tuve'], 'Indefinido irregular de tener: tuve.']]);
  B.error('es', m, [['Ayer|he|ido|al|médico|porque|me|dolía|la|cabeza — qual trecho está errado?', 1, 'fui', 'Com “ayer” (período fechado) usamos indefinido: ayer fui al médico.']]);
  B.dialogue('es', m, [['— ¿Has visto ya la nueva película de Almodóvar?\n— ___', ['Sí, la vi la semana pasada.', 'Sí, la he visto mañana.', 'No, la veo ayer.', 'Sí, la veía.'], 0, 'Pergunta com perfecto; resposta com tempo concluído (la semana pasada) usa indefinido.']]);

  m = A.meta('es', 'A2', 'es-a2-u1', 'Pretérito imperfecto y contraste', 'verbs', { skill: 'grammar' });
  B.mcq('es', m, [
    ['Cuando ___ niño, jugaba mucho al fútbol.', ['era', 'fui', 'estuve', 'voy'], 0, 'Idade/descrição no passado: cuando era niño.'],
    ['___ lloviendo cuando salimos del cine.', ['Estaba', 'Estuvo', 'Fue', 'Está'], 0, 'Ação de fundo em andamento: estaba lloviendo.'],
    ['Mientras mi madre ___, yo hacía la tarea.', ['cocinaba', 'cocinó', 'cocina', 'ha cocinado'], 0, 'Ação simultânea/hábito no passado: cocinaba.']
  ]);
  B.error('es', m, [['Ayer|mientras|caminé|por|el|parque|de|repente|empezó|a|llover — qual trecho está errado?', 2, 'caminaba', 'Ação de fundo em andamento pede imperfecto: mientras caminaba…; “empezó” marca a interrupção no indefinido.']]);
  B.order('es', m, [['Monte a frase: “Quando eu era criança, morava em uma casa com jardim.”', 'Cuando|era|niño|vivía|en|una|casa|con|jardín', 'Cuando era niño, vivía en una casa con jardín.']]);
  B.rewrite('es', m, [['Reescreva usando o imperfecto: “Antes siempre voy a la playa en verano.”', ['Antes siempre iba a la playa en verano'], 'Hábito no passado: iba (imperfecto de ir).']]);
  B.translate('es', m, [['Traduza: “Estávamos conversando quando o professor chegou.”', ['Estábamos conversando cuando llegó el profesor', 'Estábamos hablando cuando llegó el profesor'], 'Ação de fundo no imperfecto; interrupção no indefinido.']]);
  B.pron('es', m, [['Qual palavra é esdrújula (tônica na antepenúltima sílaba)?', ['último', 'hablaba', 'ciudad', 'papel'], 0, '“Último” é esdrújula: ÚL-ti-mo.']]);

  /* ================= UNIDADE 2 · FUTURO Y OBJETOS ================= */

  A.lesson('es', { level: 'A2', unitId: 'es-a2-u2', topic: 'Futuro y condicional', area: 'verbs',
    objective: 'Fazer planos, previsões, promessas e pedidos educados usando futuro e condicional.',
    explanation: 'Futuro simples: infinitivo + é, ás, á, emos, éis, án (hablaré, comerás, vivirá). Irregulares com radical alterado: tendré, podré, querré, haré, diré, pondré, saldré, vendré, habrá. Usos: previsões, promessas, probabilidade (“Serán las cinco”). Futuro próximo: ir + a + infinitivo (“Voy a estudiar”). Condicional: infinitivo + ía, ías, ía, íamos, íais, ían (haría, podría, tendría, querría, diría). Usos: hipóteses, pedidos educados (“¿Podrías ayudarme?”), conselhos.',
    tip: 'Para planos imediatos, “ir a + infinitivo” é mais natural na fala: “Voy a llamarte luego”.',
    examples: [['Mañana iré al médico por la mañana.', 'Amanhã irei ao médico pela manhã.'], ['¿Podrías repetir más despacio, por favor?', 'Você poderia repetir mais devagar, por favor?'], ['No sé dónde está; estará en su oficina.', 'Não sei onde está; deverá estar em seu escritório.']],
    vocab: [
      ['mañana iré', 'amanhã eu irei', 'Mañana iré a la playa con mi familia.', { pos: 'expr' }],
      ['¿podrías...?', 'você poderia...? (pedido educado)', '¿Podrías abrir la ventana?', { pos: 'expr' }],
      ['voy a estudiar', 'vou estudar', 'Esta noche voy a estudiar para el examen.', { pos: 'expr' }]
    ] });

  A.lesson('es', { level: 'A2', unitId: 'es-a2-u2', topic: 'Pronombres de objeto directo e indirecto', area: 'grammar',
    objective: 'Substituir objetos diretos e indiretos por pronomes e combiná-los corretamente.',
    explanation: 'Objeto direto (o que/quem): lo, la, los, las (“¿El libro? Lo compré ayer”). Objeto indireto (para quem): me, te, le (se), nos, os, les (se) (“Le escribí a Ana” → “Le escribí”). Combinação: se + lo/la/los/las quando le/les vem antes de lo/la (“Se lo di a Juan” = dei isso a Juan). Posição: antes do verbo conjugado (“Lo veo”), depois e unido ao infinitivo (“Quiero verlo”), gerúndio (“Estoy leyéndolo”) e imperativo afirmativo (“Cómpralo”).',
    tip: '“Le” vira “se” antes de lo/la/los/las: “Se lo expliqué” (não “le lo expliqué”).',
    examples: [['¿Tienes el cargador? — Sí, lo tengo en la mochila.', 'Você tem o carregador? — Sim, tenho-o na mochila.'], ['Le mandé un mensaje a mi hermana, pero no lo leyó.', 'Mandei uma mensagem para minha irmã, mas ela não a leu.'], ['¿Me prestas tu libro? — Claro, te lo presto mañana.', 'Você me empresta seu livro? — Claro, empresto-o para você amanhã.']],
    vocab: [
      ['lo compré', 'eu comprei (objeto masculino)', '¿El pan? Lo compré esta mañana.', { pos: 'expr' }],
      ['te lo presto', 'eu o empresto a você', '¿Necesitas el bolígrafo? Te lo presto.', { pos: 'expr' }],
      ['se lo dije', 'eu disse isso a ele/ela', 'Se lo dije ayer, pero no me escuchó.', { pos: 'expr' }]
    ] });

  m = A.meta('es', 'A2', 'es-a2-u2', 'Futuro y condicional', 'verbs', { skill: 'grammar' });
  B.mcq('es', m, [
    ['Mañana ___ al médico por la mañana.', ['iré', 'voy', 'fui', 'iba'], 0, 'Futuro simples de ir: iré.'],
    ['¿___ repetir más despacio, por favor?', ['Podrías', 'Puedes', 'Pudiste', 'Podrás'], 0, 'Pedido educado: ¿Podrías…? (condicional).'],
    ['No sé dónde está Marta; ___ en su oficina.', ['estará', 'está', 'estuvo', 'estaría'], 0, 'Probabilidade no presente/futuro: estará.'],
    ['Esta noche ___ estudiar para el examen.', ['voy a', 'iré a', 'voy', 'vaya a'], 0, 'Futuro próximo: ir + a + infinitivo → voy a estudiar.']
  ]);
  B.fill('es', m, [['Complete o futuro irregular de “hacer”: Mañana ___ la reserva.', ['haré'], 'Futuro irregular: haré.'], ['Complete o condicional de “poder” para um pedido: ¿___ ayudarme?', ['Podrías'], 'Condicional irregular: podrías.']]);
  B.rewrite('es', m, [['Reescreva com futuro simples: “Voy a viajar a México el próximo año.”', ['Viajaré a México el próximo año', 'El próximo año viajaré a México'], 'Futuro simples de viajar: viajaré.']]);
  B.dialogue('es', m, [['— ¿Cuándo me devuelves el disco?\n— ___', ['Te lo devuelvo mañana sin falta.', 'Lo devuelvo a ti mañana.', 'Me lo devuelves mañana.', 'Se lo devuelvo a ti mañana.'], 0, '“Te lo devuelvo” = devolvo-o a você (indireto te + direto lo).']]);

  m = A.meta('es', 'A2', 'es-a2-u2', 'Pronombres de objeto directo e indirecto', 'grammar', { skill: 'grammar' });
  B.mcq('es', m, [
    ['¿Tienes el cargador? — Sí, ___ tengo en la mochila.', ['lo', 'la', 'le', 'los'], 0, 'Cargador é masculino singular; objeto direto = lo.'],
    ['¿Las llaves? Las ___ en la mesa.', ['dejé', 'dejó', 'dejaste', 'dejamos'], 0, '“Las llaves” (ellas) pedem “dejé” na 1ª pessoa.'],
    ['¿Me prestas tu libro? — Claro, ___ presto mañana.', ['te lo', 'te la', 'se lo', 'lo te'], 0, 'Indireto “te” + direto “lo” (livro): te lo presto.'],
    ['Quiero ver esa película. Quiero ___.', ['verla', 'verlo', 'la ver', 'verle'], 0, 'Com infinitivo, o pronome vai unido no final: verla.']
  ]);
  B.error('es', m, [['Le|lo|expliqué|varias|veces|pero|no|me|entendió — qual trecho está errado?', 0, 'Se lo', 'Antes de lo/la/los/las, “le” vira “se”: Se lo expliqué.']]);
  B.order('es', m, [['Monte a frase: “Não se preocupe, eu o ajudo amanhã.”', 'No|te|preocupes|te|ayudo|mañana', 'No te preocupes, te ayudo mañana.']]);
  B.translate('es', m, [['Traduza: “Eu disse isso a ela, mas ela não acreditou.”', ['Se lo dije, pero no me creyó', 'Se lo dije a ella, pero no me creyó'], '“Se lo dije” = disse isso a ela.']]);
  B.short('es', m, [['Em “Se lo di a Juan”, o que significa “se” e o que significa “lo”?', ['“se” = a ele (indireto); “lo” = isso (objeto direto)', 'se = ele; lo = a Juan'], '“Se” substitui “le” (a Juan); “lo” substitui a coisa dada.']]);

  /* ================= UNIDADE 3 · VIAJAR SIN FALSOS AMIGOS ================= */

  A.lesson('es', { level: 'A2', unitId: 'es-a2-u3', topic: 'Viajes y ciudad', area: 'travel-spanish',
    objective: 'Resolver situações de viagem: aeroporto, hotel, transporte, restaurante e pedir informações.',
    explanation: 'Aeroporto: billete (bilhete), vuelo (voo), equipaje (bagagem), maleta (mala), facturar (despachar), puerta de embarque, aduana (alfândega), retraso (atraso). Hotel: habitación (quarto), reserva, llave (chave), desayuno incluido. Cidade: calle (rua), plaza, estación (estação), parada de autobús, metro, billete sencillo/ida y vuelta (só ida/ida e volta). Restaurante: la cuenta (a conta), mesa para dos, primer plato, segundo plato, postre, propina (gorjeta). Frases: “¿Dónde está…?”, “¿Cuánto cuesta…?”, “Quisiera reservar…”, “¿Me puede ayudar?”.',
    tip: 'Na Espanha, “billete” = bilhete; na América Latina, é comum “boleto” (de ônibus) e “pasaje” (de avião).',
    examples: [['Quisiera reservar una habitación doble para tres noches.', 'Gostaria de reservar um quarto duplo para três noites.'], ['¿Cuánto cuesta un billete de ida y vuelta a Sevilla?', 'Quanto custa uma passagem de ida e volta para Sevilha?'], ['Nuestro vuelo tiene un retraso de dos horas.', 'Nosso voo tem um atraso de duas horas.']],
    vocab: [
      ['el vuelo', 'o voo', 'El vuelo a Madrid sale a las nueve.', { pos: 'n' }],
      ['la habitación', 'o quarto', 'La habitación tiene vista al mar.', { pos: 'n' }],
      ['¿cuánto cuesta?', 'quanto custa?', '¿Cuánto cuesta el billete sencillo?', { pos: 'expr' }]
    ] });

  A.lesson('es', { level: 'A2', unitId: 'es-a2-u3', topic: 'Falsos cognados para brasileños', area: 'false-friends',
    objective: 'Evitar armadilhas de vocabulário entre português e espanhol (falsos amigos) e usar as palavras corretas.',
    explanation: 'Falsos amigos clássicos: embarazada = grávida (não “embaraçada”); exquisito = refinado, requintado (não “esquisito”); oficina = oficina mecânica (não “escritório”); apellido = sobrenome (não “apelido”); acordarse = lembrar-se (não “acordar”); rato = momento, instante (não “rato”); vaso = copo (não “vaso”); largo = comprido (não “largo”); cartera = carteira (não “carteira de trabalho”); firmar = assinar; constipado = resfriado (não “constipado”); molestar = incomodar; realizar = fazer, concretizar; todavía = ainda; apenas = mal, quase não; luego = depois; libro = livro; biblioteca = biblioteca.',
    tip: '“Estoy embarazada” = estou grávida. Para “estou embaraçada/encabulada”, use “estoy avergonzada” ou “me da vergüenza”.',
    examples: [['Mi hermana está embarazada; tendrá un bebé en mayo.', 'Minha irmã está grávida; terá um bebê em maio.'], ['El restaurante es exquisito: la comida es deliciosa.', 'O restaurante é requintado: a comida é deliciosa.'], ['¿Cómo te apellidas? — Me apellido Silva.', 'Qual é o seu sobrenome? — Meu sobrenome é Silva.']],
    vocab: [
      ['embarazada', 'grávida', 'Ana está embarazada de cinco meses.', { pos: 'adj' }],
      ['exquisito', 'requintado; delicioso', 'La cena estuvo exquisita.', { pos: 'adj' }],
      ['el apellido', 'o sobrenome', '¿Cuál es tu apellido?', { pos: 'n' }]
    ] });

  m = A.meta('es', 'A2', 'es-a2-u3', 'Viajes y ciudad', 'travel-spanish', { skill: 'vocabulary' });
  B.reading('es', m, 'El verano pasado, viajé a Sevilla con dos amigos. Llegamos al aeropuerto a las seis de la mañana, pero nuestro vuelo tenía un retraso de dos horas. Mientras esperábamos, desayunamos en una cafetería y reservamos un hotel por internet. Cuando por fin llegamos, dejamos el equipaje en la habitación y salimos a caminar por el centro. Visitamos la catedral, probamos tapas en un bar del barrio de Santa Cruz y, por la noche, vimos un espectáculo de flamenco. Fue un viaje inolvidable.', [
    ['Qual foi o problema no aeroporto?', ['O voo tinha um atraso de duas horas.', 'Eles perderam o equipamento.', 'O hotel estava lotado.', 'Eles esqueceram os bilhetes.'], 0, '“Nuestro vuelo tenía un retraso de dos horas.”'],
    ['O que eles fizeram enquanto esperavam?', ['Tomaram café da manhã e reservaram um hotel.', 'Visitaram a catedral.', 'Assistiram a um show de flamenco.', 'Foram ao bar de Santa Cruz.'], 0, '“Desayunamos en una cafetería y reservamos un hotel por internet.”'],
    ['O que eles fizeram à noite?', ['Assistiram a um espetáculo de flamenco.', 'Reservaram o hotel.', 'Chegaram ao aeroporto.', 'Desayunaram.'], 0, '“Por la noche, vimos un espectáculo de flamenco.”']
  ]);
  B.dialogue('es', m, [
    ['— Buenas tardes, tengo una reserva a nombre de Silva.\n— ___', ['Un momento, por favor. ¿Puede darme su documento?', 'La cuenta, por favor.', 'No, gracias, solo estoy mirando.', 'El vuelo sale a las nueve.'], 0, 'No check-in de hotel, o recepcionista pede um documento para confirmar a reserva.'],
    ['— ¿Dónde está la parada de autobús para ir al centro?\n— ___', ['Está al salir del aeropuerto, a la derecha.', 'Cuesta diez euros.', 'Sí, gracias.', 'En dos horas.'], 0, 'A pergunta pede localização; a resposta indica onde fica.']
  ]);
  B.fill('es', m, [['Complete: Quisiera reservar una ___ doble para dos noches. (quarto)', ['habitación'], 'Quarto de hotel = habitación.'], ['Complete: Nuestro vuelo tiene un ___ de una hora. (atraso)', ['retraso'], 'Atraso = retraso.']]);
  B.match('es', m, [['Associe os termos de viagem:', 'billete=bilhete;equipaje=bagagem;habitación=quarto;cuenta=conta', 'Termos úteis de viagem.']]);
  B.order('es', m, [['Monte a frase: “Gostaria de reservar uma mesa para dois.”', 'Quisiera|reservar|una|mesa|para|dos', 'Quisiera reservar una mesa para dos.']]);
  B.speak('es', m, [['Você está em um hotel e quer pedir informações em espanhol. Em 25 segundos, pergunte onde fica o restaurante, a que horas é o café da manhã e peça a senha do wi-fi.', 'Buenas tardes, ¿podría ayudarme? ¿Dónde está el restaurante del hotel? ¿A qué hora se sirve el desayuno? Y ¿me puede dar la contraseña del wifi, por favor?', 'Use “¿Podría ayudarme?”, “¿Dónde está…?”, “¿A qué hora…?” e “¿Me puede dar…?”.']]);

  m = A.meta('es', 'A2', 'es-a2-u3', 'Falsos cognados para brasileños', 'false-friends', { skill: 'vocabulary' });
  B.mcq('es', m, [
    ['“Estoy embarazada” significa:', ['Estou grávida.', 'Estou embaraçada.', 'Estou com vergonha.', 'Estou constipada.'], 0, 'Em espanhol, “embarazada” = grávida. Para embaraçada, “avergonzada”.'],
    ['“¿Cómo te apellidas?” pergunta sobre:', ['Seu sobrenome.', 'Seu apelido.', 'Sua idade.', 'Seu endereço.'], 0, '“Apellido” = sobrenome; “apodo” = apelido.'],
    ['“La comida está exquisita” significa que a comida está:', ['Deliciosa, requintada.', 'Esquisita, estranha.', 'Estragada.', 'Apimentada.'], 0, '“Exquisito” = refinado, delicioso; “esquisito” (estranho) é “raro” ou “extraño”.'],
    ['Para consertar o carro, você vai a:', ['un taller mecánico', 'una oficina de abogados', 'una biblioteca', 'una cartera'], 0, 'Oficina mecânica = taller mecánico (oficina também pode ser usada, mas “taller” é mais específico).'],
    ['Qual palavra significa “copo” em espanhol?', ['vaso', 'copa', 'taza', 'botella'], 0, 'Copo = vaso. “Copa” é taça; “taza” é xícara.']
  ]);
  B.tf('es', m, [
    ['“Todavía” significa “ainda” em português.', true, 'Correto: “todavía no” = ainda não.'],
    ['Em espanhol, “largo” significa “comprido” em português.', true, 'Correto: “largo” = comprido. Para “largo” (largura), o espanhol usa “ancho”.'],
    ['“Acordarse” significa “lembrar-se”, enquanto “acordar” (dormir) é “despertarse”.', true, 'Correto: “acordarse de” = lembrar-se de.']
  ]);
  B.fill('es', m, [['Complete com o falso amigo correto: Tengo que ___ (assinar) el contrato.', ['firmar'], 'Assinar = firmar (não “assinar”); “firma” = assinatura.'], ['Complete: Mi hermana está ___; tendrá un bebé en junio.', ['embarazada'], 'Grávida = embarazada.']]);
  B.error('es', m, [['Estoy|muy|embarazada|porque|dije|algo|equivocado|en|la|reunión — qual palavra está inadequada para “com vergonha”?', 2, 'avergonzada', 'Para “com vergonha/embaraçada” use “avergonzada”; “embarazada” = grávida.']]);
  B.translate('es', m, [['Traduza sem portunhol: “Meu irmão está resfriado e ficou até tarde no escritório.”', ['Mi hermano está constipado y se quedó hasta tarde en la oficina', 'Mi hermano está resfriado y se quedó hasta tarde en el despacho'], 'Constipado = resfriado; escritório = oficina/despacho (não “escritório”); “até” = hasta.']]);
  B.short('es', m, [['Qual é a diferença entre “exquisito” e “esquisito” em português?', ['exquisito = requintado, delicioso; esquisito = raro, estranho', 'exquisito é falso amigo'], 'Exquisito (ES) = refinado/delicioso; esquisito (PT) = estranho/raro.']]);
})();
