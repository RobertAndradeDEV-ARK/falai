/* AOBA — Espanhol A1 (CEFR): pronúncia, saudações, identidade, SER/ESTAR, família, rotina e presente. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  /* ================= UNIDADE 1 · PRIMEROS PASOS ================= */

  A.lesson('es', { level: 'A1', unitId: 'es-a1-u1', topic: 'Alfabeto, pronunciación y saludos', area: 'pronunciation',
    objective: 'Reconhecer o alfabeto, os sons característicos do espanhol e cumprimentar em diferentes situações.',
    explanation: 'O espanhol é quase fonético. Letras e sons importantes: h é sempre muda (hola = /ˈola/); ll soa como “lh” em “ella” (/ˈeʝa/); ñ soa como “nh” (España); j soa como “r” aspirado (trabajo); c antes de e/i e z soam como /θ/ na Espanha e /s/ na América Latina (gracias, zapato); b e v têm o mesmo som; r simples é suave (pero) e rr é vibrante (perro). O alfabeto tem 27 letras (a, b, c, d, e, f, g, h, i, j, k, l, m, n, ñ, o, p, q, r, s, t, u, v, w, x, y, z). Saudações: Hola, Buenos días (até ~12h), Buenas tardes (tarde), Buenas noches (noite), ¿Qué tal? / ¿Cómo está? / ¿Cómo estás?; respostas: Bien, gracias, ¿y tú? / Muy bien, ¿y usted?; despedidas: Adiós, Hasta luego, Hasta mañana, Chao.',
    tip: '“Hola” tem h muda: pronuncia-se “ola”. Nunca diga “hola” com som de h aspirado como em inglês.',
    examples: [['Hola, buenos días. ¿Cómo estás?', 'Olá, bom dia. Como você está?'], ['Me llamo Ana y soy de Brasil.', 'Meu nome é Ana e sou do Brasil.'], ['Muchas gracias. ¡Hasta luego!', 'Muito obrigado. Até logo!']],
    vocab: [
      ['hola', 'olá', 'Hola, ¿qué tal?', { pos: 'interj' }],
      ['buenos días', 'bom dia', 'Buenos días, profesora.', { pos: 'expr' }],
      ['gracias', 'obrigado(a)', 'Muchas gracias por tu ayuda.', { pos: 'interj' }]
    ] });

  A.lesson('es', { level: 'A1', unitId: 'es-a1-u1', topic: 'Saludos y presentaciones', area: 'speaking',
    objective: 'Apresentar-se, perguntar nome e origem e usar formas de tratamento (tú/vos/usted).',
    explanation: 'Apresentação: Me llamo… / Mi nombre es…; Soy de Brasil / Soy brasileño(a); Mucho gusto / Encantado(a) (muito prazer); ¿Cómo te llamas? (informal) / ¿Cómo se llama? (formal); ¿De dónde eres? / ¿De dónde es?; ¿A qué te dedicas? (o que você faz). Tratamento: tú (informal, Espanha e América), vos (informal em Argentina, Uruguai, Paraguai e partes da América Central, com verbos próprios: vos sos, vos tenés), usted (formal, comum na América Latina; na Espanha usar “tú” é mais comum). Em contexto profissional, prefira usted até que a pessoa ofereça tutear.',
    tip: '“Mucho gusto” é usado no primeiro encontro; “Encantado(a)” concorda com quem fala: encantado (homem), encantada (mulher).',
    examples: [['¿Cómo te llamas? — Me llamo Pedro, mucho gusto.', 'Como você se chama? — Meu nome é Pedro, muito prazer.'], ['¿De dónde eres? — Soy de Brasil, de São Paulo.', 'De onde você é? — Sou do Brasil, de São Paulo.'], ['Disculpe, ¿cómo se llama usted?', 'Com licença, como o(a) senhor(a) se chama?']],
    vocab: [
      ['me llamo', 'meu nome é', 'Me llamo Lucas y soy de Recife.', { pos: 'expr' }],
      ['mucho gusto', 'muito prazer', 'Mucho gusto, soy la nueva vecina.', { pos: 'expr' }],
      ['¿de dónde eres?', 'de onde você é?', '¿De dónde eres? — Soy de Colombia.', { pos: 'expr' }]
    ] });

  let m = A.meta('es', 'A1', 'es-a1-u1', 'Alfabeto, pronunciación y saludos', 'pronunciation', { skill: 'pronunciation' });
  B.mcq('es', m, [
    ['Como se pronuncia a letra “h” em “hola”?', ['É muda.', 'Soa como “r” aspirado.', 'Soa como “j” em português.', 'Soa como “ch”.'], 0, 'A letra h em espanhol é muda: “hola” soa /ˈola/.'],
    ['Na Espanha, como se pronuncia “gracias”?', ['Com o som /θ/ em “gracias” (como “th” inglês).', 'Com o som /g/ no início.', 'Com o som /k/ no início.', 'Sem o som de “s” ou “θ”.'], 0, 'Na Espanha, c antes de e/i e z soam /θ/; na América Latina, /s/.'],
    ['Qual par de palavras é pronunciado com sons de vogal e consoante iguais em espanhol?', ['“vaca” e “baca”', '“perro” e “pero”', '“casa” e “caza” (na Espanha)', '“hola” e “ola” (com h aspirado)'], 0, 'Em espanhol, b e v representam o mesmo som; “pero/perro” diferem (r simples vs. rr).']
  ]);
  B.pron('es', m, [['Qual palavra tem o som vibrante múltiplo (rr) de “perro”?', ['carro', 'caro', 'coro', 'cero'], 0, '“Carro” tem rr vibrante; “caro”, “coro” e “cero” têm r simples.']]);
  B.tf('es', m, [['Na maior parte da América Latina, “z” e “c” (antes de e/i) soam como /s/.', true, 'Correto: é o fenômeno do seseo; na Espanha soam /θ/.'], ['A letra “ñ” tem o mesmo som do dígrafo português “nh”.', true, 'Correto: España soa como “Espanha”.']]);

  m = A.meta('es', 'A1', 'es-a1-u1', 'Saludos y presentaciones', 'speaking', { skill: 'speaking' });
  B.dialogue('es', m, [
    ['— Buenos días, ¿cómo está usted?\n— ___', ['Muy bien, gracias. ¿Y usted?', 'Me llamo bien.', 'Hasta luego, gracias.', 'Soy de Brasil.'], 0, 'A pergunta formal “¿cómo está usted?” pede uma resposta de estado e devolução cortês: “Muy bien, gracias. ¿Y usted?”.'],
    ['— Mucho gusto, soy Marta.\n— ___', ['Encantado, soy Paulo.', 'Bien, gracias.', 'Hasta mañana.', 'No, gracias.'], 0, 'Ao ser apresentado, respondemos com “Encantado(a)” + nosso nome.']
  ]);
  B.fill('es', m, [['Complete: ¿Cómo te ___? — Me llamo Sofía.', ['llamas'], 'Pergunta informal com “tú”: ¿Cómo te llamas?'], ['Complete: Soy ___ Brasil, de Río de Janeiro.', ['de'], 'Origem: “Soy de Brasil”.']]);
  B.order('es', m, [['Monte a frase: “Muito prazer, sou brasileiro.”', 'Mucho|gusto|soy|brasileño', 'Mucho gusto, soy brasileño.']]);
  B.translate('es', m, [['Traduza para o espanhol: “Boa noite, até amanhã!”', ['Buenas noches, hasta mañana', 'Buenas noches, hasta mañana!'], 'Boa noite = Buenas noches; até amanhã = hasta mañana.']]);
  B.speak('es', m, [['Apresente-se em espanhol em 20 segundos: cumprimente, diga seu nome, sua origem e pergunte o nome do interlocutor.', 'Hola, buenos días. Me llamo Ana, soy de Brasil, de Curitiba. Mucho gusto. ¿Cómo te llamas?', 'Use “Hola”, “Me llamo…”, “Soy de…”, “Mucho gusto” e “¿Cómo te llamas?”.']]);

  /* ================= UNIDADE 2 · IDENTIDAD ================= */

  A.lesson('es', { level: 'A1', unitId: 'es-a1-u2', topic: 'Pronombres, artículos, género y número', area: 'grammar',
    objective: 'Usar pronomes pessoais, artigos definidos/indefinidos e flexionar gênero e número.',
    explanation: 'Pronomes sujeito: yo, tú, usted, él, ella, nosotros/as, vosotros/as (Espanha), ustedes, ellos/ellas. Artigos definidos: el (m. sing.), la (f. sing.), los (m. pl.), las (f. pl.); indefinidos: un, una, unos, unas. Gênero: geralmente -o (masculino) e -a (feminino), mas há exceções: el problema, el mapa, el sistema, el día, la mano, la foto, la moto. Número: vogal final + s (libro → libros); consoante + es (ciudad → ciudades); z → ces (lápiz → lápices). Artigos e adjetivos concordam: “las casas blancas”.',
    tip: 'Cuidado com as exceções: “el problema” é masculino, “la mano” é feminina, apesar do -a e -o.',
    examples: [['El libro está sobre la mesa.', 'O livro está sobre a mesa.'], ['Tengo una idea y dos preguntas.', 'Tenho uma ideia e duas perguntas.'], ['Las ciudades grandes tienen más problemas.', 'As cidades grandes têm mais problemas.']],
    vocab: [
      ['la ciudad', 'a cidade', 'Madrid es una ciudad muy grande.', { pos: 'n' }],
      ['el problema', 'o problema', 'Tenemos un problema con la reserva.', { pos: 'n' }],
      ['las personas', 'as pessoas', 'Las personas son amables aquí.', { pos: 'n' }]
    ] });

  A.lesson('es', { level: 'A1', unitId: 'es-a1-u2', topic: 'Verbos SER y ESTAR', area: 'verbs',
    objective: 'Distinguir SER (identidade, origem, características) de ESTAR (estado, localização, situações).',
    explanation: 'SER: soy, eres, es, somos, sois, son. Usado para identidade, nacionalidade, profissão, origem, aparência e características permanentes: “Soy brasileño”, “Ella es médica”, “Madrid es grande”. ESTAR: estoy, estás, está, estamos, estáis, están. Usado para estados físicos/emocionais, localização e situações temporárias: “Estoy cansado”, “El baño está a la derecha”, “La comida está fría”. Alguns adjetivos mudam de sentido: ser aburrido (é chato) vs estar aburrido (está entediado); ser listo (é esperto) vs estar listo (está pronto).',
    tip: 'Pergunte: é característica/identidade (SER) ou estado/localização (ESTAR)?',
    examples: [['Soy estudiante y estoy en la biblioteca.', 'Sou estudante e estou na biblioteca.'], ['Ella es muy simpática, pero hoy está cansada.', 'Ela é muito simpática, mas hoje está cansada.'], ['¿Dónde está el baño? — Está a la derecha.', 'Onde fica o banheiro? — Fica à direita.']],
    vocab: [
      ['soy', 'sou', 'Soy estudiante de diseño.', { pos: 'v' }],
      ['estoy', 'estou', 'Estoy un poco cansado hoy.', { pos: 'v' }],
      ['está', 'está; fica', 'El museo está cerca del parque.', { pos: 'v' }]
    ] });

  m = A.meta('es', 'A1', 'es-a1-u2', 'Pronombres, artículos, género y número', 'grammar', { skill: 'grammar' });
  B.mcq('es', m, [
    ['___ problema es muy difícil.', ['El', 'La', 'Los', 'Las'], 0, '“Problema” é masculino singular, apesar de terminar em -a: el problema.'],
    ['Tengo ___ idea para el proyecto.', ['una', 'un', 'unos', 'el'], 0, '“Idea” é feminino singular: una idea.'],
    ['Quiero comprar ___ manzanas y ___ pan.', ['unas / el', 'unos / el', 'unas / la', 'un / el'], 0, '“Manzanas” é feminino plural (unas); “pan” é masculino singular (el).']
  ]);
  B.fill('es', m, [['Complete com o plural: lápiz → ___', ['lápices'], 'Palavras terminadas em z fazem plural em -ces: lápices.'], ['Complete: ___ mano de mi hermana es pequeña.', ['La'], '“Mano” é feminino, apesar do -o: la mano.']]);
  B.error('es', m, [['La|mapa|está|en|la|pared — qual trecho está errado?', 0, 'El', '“Mapa” é masculino: el mapa.']]);
  B.order('es', m, [['Monte a frase: “As cidades grandes têm muitos problemas.”', 'Las|ciudades|grandes|tienen|muchos|problemas', 'Las ciudades grandes tienen muchos problemas.']]);
  B.tf('es', m, [['“El día” é masculino, apesar de terminar em -a.', true, 'Correto: el día, los días.']]);

  m = A.meta('es', 'A1', 'es-a1-u2', 'Verbos SER y ESTAR', 'verbs', { skill: 'grammar' });
  B.mcq('es', m, [
    ['Yo ___ brasileño y ___ en Madrid ahora.', ['soy / estoy', 'estoy / soy', 'soy / soy', 'estoy / estoy'], 0, 'Nacionalidade = SER; localização temporária = ESTAR.'],
    ['El baño ___ a la derecha.', ['está', 'es', 'son', 'estás'], 0, 'Localização = ESTAR: el baño está a la derecha.'],
    ['Ella ___ médica en un hospital.', ['es', 'está', 'están', 'eres'], 0, 'Profissão = SER: ella es médica.'],
    ['Hoy ___ muy cansado; prefiero quedarme en casa.', ['estoy', 'soy', 'es', 'está'], 0, 'Estado físico temporário = ESTAR: estoy cansado.']
  ]);
  B.error('es', m, [['Mi|hermana|es|en|el|trabajo|ahora|mismo — qual trecho está errado?', 2, 'está', 'Localização = ESTAR: mi hermana está en el trabajo.']]);
  B.dialogue('es', m, [['— ¿Dónde está la estación de tren?\n— ___', ['Está a cinco minutos de aquí.', 'Es a cinco minutos de aquí.', 'Soy de cinco minutos.', 'Están a cinco minutos.'], 0, 'Localização com ESTAR: “Está a cinco minutos de aquí.”']]);
  B.rewrite('es', m, [['Corrija a frase: “Yo soy muy feliz hoy porque mi examen es mañana.”', ['Yo estoy muy feliz hoy porque mi examen es mañana', 'Estoy muy feliz hoy porque mi examen es mañana'], 'Estado emocional temporário = ESTAR: estoy feliz.']]);
  B.translate('es', m, [['Traduza: “Nós somos estudantes e estamos na biblioteca.”', ['Somos estudiantes y estamos en la biblioteca', 'Nosotros somos estudiantes y estamos en la biblioteca'], 'SER para identidade; ESTAR para localização.']]);
  B.pron('es', m, [['Em “estoy”, qual sílaba é tônica?', ['es-TOY', 'ES-toy', 'es-to-Y', 'TODAS'], 0, '“Estoy” é uma palavra aguda terminada em y: a tônica é a última sílaba (es-TOY).']]);

  /* ================= UNIDADE 3 · PRESENTE Y RUTINA ================= */

  A.lesson('es', { level: 'A1', unitId: 'es-a1-u3', topic: 'Familia y rutina', area: 'vocabulary',
    objective: 'Falar da família e da rotina diária com vocabulário e expressões de frequência.',
    explanation: 'Família: padre, madre, padres, hijo/a, hermano/a, abuelo/a, tío/a, primo/a, esposo/a, pareja, suegro/a. Rotina: levantarse (levantar-se), ducharse, desayunar (tomar café da manhã), almorzar (almoçar), cenar (jantar), trabajar, estudiar, acostarse (deitar-se), dormir. Frequência: siempre, casi siempre, normalmente, a menudo, a veces, de vez en cuando, casi nunca, nunca. Horários: “Me levanto a las siete”, “Trabajo de lunes a viernes”.',
    tip: '“Padres” = pais (pai e mãe); “padre” = pai. “Hermano” = irmão; “hermana” = irmã.',
    examples: [['Me levanto a las siete y desayuno con mi familia.', 'Levanto-me às sete e tomo café da manhã com minha família.'], ['Los sábados casi siempre almuerzo con mis abuelos.', 'Aos sábados, quase sempre almoço com meus avós.'], ['Mi hermana trabaja de lunes a viernes.', 'Minha irmã trabalha de segunda a sexta.']],
    vocab: [
      ['la familia', 'a família', 'Mi familia es pequeña pero unida.', { pos: 'n' }],
      ['me levanto', 'eu me levanto', 'Me levanto temprano todos los días.', { pos: 'v' }],
      ['casi siempre', 'quase sempre', 'Casi siempre ceno a las ocho.', { pos: 'adv' }]
    ] });

  A.lesson('es', { level: 'A1', unitId: 'es-a1-u3', topic: 'Presente de indicativo', area: 'verbs',
    objective: 'Conjugar verbos regulares e irregulares frequentes no presente do indicativo.',
    explanation: 'Verbos regulares: -ar (hablo, hablas, habla, hablamos, habláis, hablan); -er (como, comes, come, comemos, coméis, comen); -ir (vivo, vives, vive, vivimos, vivís, viven). Alguns irregulares essenciais: ser (soy, eres, es…), ir (voy, vas, va, vamos, vais, van), tener (tengo, tienes, tiene…), hacer (hago, haces, hace…), estar (estoy, estás, está…), querer (quiero, quieres, quiere…), poder (puedo, puedes, puede…), dormir (duermo, duermes, duerme…).',
    tip: 'Na América Latina, “ustedes” substitui “vosotros”: ustedes hablan/ comen/viven.',
    examples: [['Hablo español un poco y estudio todos los días.', 'Falo espanhol um pouco e estudo todos os dias.'], ['¿Tienes hermanos? — Sí, tengo una hermana.', 'Você tem irmãos? — Sim, tenho uma irmã.'], ['Los domingos comemos en casa de mi abuela.', 'Aos domingos, comemos na casa da minha avó.']],
    vocab: [
      ['hablo', 'eu falo', 'Hablo un poco de español.', { pos: 'v' }],
      ['tengo', 'eu tenho', 'Tengo dos hermanos y una hermana.', { pos: 'v' }],
      ['vamos', 'nós vamos', 'Los sábados vamos al cine.', { pos: 'v' }]
    ] });

  m = A.meta('es', 'A1', 'es-a1-u3', 'Familia y rutina', 'vocabulary', { skill: 'vocabulary' });
  B.reading('es', m, 'Me llamo Carmen y tengo veintidós años. Vivo en Valencia con mi familia: mis padres, mi hermano pequeño y mi abuela. De lunes a viernes me levanto a las siete, desayuno rápido y voy a la universidad. Estudio Administración. Por la tarde trabajo en una cafetería del centro. Casi nunca ceno tarde; normalmente ceno a las nueve con mi familia. Los domingos no trabajo: como con mis abuelos y después paseo por la playa.', [
    ['Onde Carmen vive?', ['Em Valencia, com a família.', 'Em Madri, sozinha.', 'Em uma residência universitária.', 'Na casa dos avós.'], 0, 'O texto diz: “Vivo en Valencia con mi familia”.'],
    ['O que Carmen faz por la tarde?', ['Trabalha em uma cafeteria no centro.', 'Estuda Administração.', 'Almoça com os avós.', 'Passeia na praia.'], 0, '“Por la tarde trabajo en una cafetería del centro.”'],
    ['Quando Carmen costuma jantar?', ['Normalmente às nove, com a família.', 'Nunca janta.', 'Às sete, antes da universidade.', 'Aos domingos, na praia.'], 0, '“Normalmente ceno a las nueve con mi familia.”']
  ]);
  B.dialogue('es', m, [['— ¿A qué hora te levantas entre semana?\n— ___', ['A las siete de la mañana.', 'Los lunes y martes.', 'En mi casa.', 'Sí, me levanto.'], 0, 'Pergunta sobre horário: “A las siete de la mañana.”']]);
  B.match('es', m, [['Associe os membros da família:', 'hermano=irmão;abuelo=avô;tío=tio;sobrina=sobrinha', 'Vocabulário de família.']]);
  B.fill('es', m, [['Complete: Mi ___ es la madre de mi padre. (avó)', ['abuela'], 'A mãe do meu pai é minha avó: abuela.']]);

  m = A.meta('es', 'A1', 'es-a1-u3', 'Presente de indicativo', 'verbs', { skill: 'grammar' });
  B.mcq('es', m, [
    ['Yo ___ español todos los días.', ['estudio', 'estudias', 'estudia', 'estudiamos'], 0, 'Primeira pessoa do singular de estudiar: estudio.'],
    ['Ella ___ dos hermanos.', ['tiene', 'tienes', 'tengo', 'tenemos'], 0, 'Tener na terceira pessoa do singular: tiene.'],
    ['Nosotros ___ al cine los sábados.', ['vamos', 'van', 'voy', 'vas'], 0, 'Ir na primeira pessoa do plural: vamos.'],
    ['¿Tú ___ café por la mañana?', ['tomas', 'toma', 'tomo', 'tomamos'], 0, 'Segunda pessoa do singular de tomar: tomas.']
  ]);
  B.fill('es', m, [['Complete: Yo no ___ (poder) ir a la fiesta el viernes.', ['puedo'], '“Poder” é irregular: yo puedo (o → ue).']]);
  B.error('es', m, [['Mi|padre|trabaja|en|una|oficina|y|mi|madre|también|trabaja|en|una|escuela — qual forma está inadequada se o sujeito fosse “mis padres”?', 2, 'trabajan', 'Com “mis padres” (eles), o verbo fica na 3ª pessoa do plural: trabajan.']]);
  B.order('es', m, [['Monte a frase: “Eu me levanto às sete e tomo café da manhã.”', 'Me|levanto|a|las|siete|y|desayuno', 'Me levanto a las siete y desayuno.']]);
  B.translate('es', m, [['Traduza: “Nós estudamos espanhol e falamos um pouco.”', ['Estudiamos español y hablamos un poco', 'Nosotros estudiamos español y hablamos un poco'], 'Presente: estudiamos, hablamos.']]);
  B.write('es', m, [['Escreva 4–5 frases em espanhol sobre sua rotina diária: que horas você se levanta, o que faz de manhã, à tarde e à noite, e o que faz nos fins de semana.', 'Me levanto a las seis y media. Desayuno café con pan y luego voy al trabajo en autobús. Por la tarde estudio español durante una hora. Casi siempre ceno a las ocho con mi familia. Los sábados salgo con mis amigos o veo una película.', 'Gramática;Vocabulário;Organização;Coerência;Adequação à proposta', 'Use o presente do indicativo e advérbios de frequência.']]);
})();
