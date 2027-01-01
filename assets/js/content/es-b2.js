/* AOBA — Espanhol B2 (CEFR): subjuntivo imperfecto, condicionais, discurso indireto, trabalho, argumentação e variantes. */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  /* ================= UNIDADE 1 · ARGUMENTAR ================= */

  A.lesson('es', { level: 'B2', unitId: 'es-b2-u1', topic: 'Subjuntivo imperfecto y usos avanzados', area: 'grammar',
    objective: 'Usar o subjuntivo imperfecto em hipóteses, desejos, dúvidas e orações com “como si”, e reconhecer o pluscuamperfecto de subjuntivo.',
    explanation: 'Formas do subjuntivo imperfecto: -ar → -ara/-ase (hablara/hablase); -er/-ir → -iera/-iese (comiera/comiese, viviera/viviese). Usos: após verbo no passado (Me pidió que llegara temprano); hipóteses impossíveis ou pouco prováveis (Si tuviera dinero, viajaría); desejos (Ojalá lloviera); “como si” + imperfecto (Habla como si lo supiera todo); em fórmulas de cortesia (Quisiera pedirle un favor). Pluscuamperfecto de subjuntivo: hubiera/hubiese + particípio (Si hubiera estudiado, habría aprobado). O subjuntivo imperfecto também substitui o condicional em “hubiera + particípio” na América e na linguagem formal.',
    tip: 'Na oração com “si” do segundo condicional, use subjuntivo imperfecto; nunca condicional: “Si tendría tiempo” está errado — o correto é “Si tuviera tiempo”.',
    examples: [['Me pidió que llegara temprano a la reunión.', 'Ele me pediu que chegasse cedo à reunião.'], ['Si tuviera más tiempo, aprendería otro idioma.', 'Se tivesse mais tempo, aprenderia outro idioma.'], ['Habla como si lo supiera todo, pero aún es nuevo.', 'Fala como se soubesse tudo, mas ainda é novo.']],
    vocab: [
      ['quisiera', 'gostaria; queria (cortesia)', 'Quisiera pedirle un favor.', { pos: 'v' }],
      ['ojalá', 'tomara que; quem dera (+ subjuntivo)', 'Ojalá pudiéramos viajar juntos en julio.', { pos: 'expr' }],
      ['como si', 'como se (+ subjuntivo)', 'Habla como si fuera el jefe.', { pos: 'expr' }]
    ] });

  A.lesson('es', { level: 'B2', unitId: 'es-b2-u1', topic: 'Condicionales y estilo indirecto avanzado', area: 'grammar',
    objective: 'Formar condicionais reais, hipotéticas e irreais e relatar discursos complexos com verbos de fala variados.',
    explanation: 'Condicional real: Si + presente, presente/imperativo/futuro (“Si estudias, apruebas”). Hipotético: Si + imperfecto de subjuntivo, condicional (“Si estudiaras/estudiases, aprobarías”). Irreal no passado: Si + pluscuamperfecto de subjuntivo, condicional composto (“Si hubieras estudiado, habrías aprobado”) ou “hubiera aprobado”. Verbos de fala no discurso indireto: dijo, afirmó, aseguró, negó, prometió, sugirió, aconsejó, insistió, admitió, se quejó de. Estruturas: aconsejar que + subjuntivo; sugerir que + subjuntivo; prometer que + condicional; negar que + subjuntivo; disculparse por + infinitivo.',
    tip: 'Nunca use de + subjuntivo no lugar de se: “Si tuviera tiempo” (não “de tuviera”).',
    examples: [['Si hubieras estudiado más, habrías aprobado el examen.', 'Se você tivesse estudado mais, teria passado na prova.'], ['El jefe nos aconsejó que reuniéramos más datos antes de decidir.', 'O chefe nos aconselhou a reunir mais dados antes de decidir.'], ['Se disculpó por no haber respondido antes y prometió enviar el informe.', 'Ele se desculpou por não ter respondido antes e prometeu enviar o relatório.']],
    vocab: [
      ['si hubiera sabido', 'se eu tivesse sabido', 'Si hubiera sabido la verdad, habría actuado distinto.', { pos: 'expr' }],
      ['habría aprobado', 'teria passado (aprovado)', 'Habría aprobado si hubiera estudiado más.', { pos: 'expr' }],
      ['aconsejó que', 'aconselhou que (+ subjuntivo)', 'Me aconsejó que hablara con un abogado.', { pos: 'expr' }]
    ] });

  A.lesson('es', { level: 'B2', unitId: 'es-b2-u1', topic: 'Trabajo, estudios y sociedad', area: 'vocabulary',
    objective: 'Falar de trabalho, estudos e temas sociais com vocabulário preciso e argumentos articulados.',
    explanation: 'Trabalho: puesto de trabajo (vaga/cargo), currículum, entrevista, jornada laboral (jornada de trabalho), sueldo (salário), contrato, teletrabajo, reunión, plazo (prazo), ascenso (promoção), desempleo (desemprego). Estudos: matrícula (matrícula/inscrição), beca (bolsa), asignatura (disciplina), carrera (curso universitário), aprobar/suspender, título. Sociedade: desigualdad, pobreza, medio ambiente, derechos, brecha salarial, conciliación, inmigración, sanidad pública. Para argumentar: “Por un lado…, por otro…”, “En mi opinión…”, “Cabe destacar que…”, “Según los datos…”.',
    tip: '“Aprobar” = passar de ano/ser aprovado em exame (falso amigo com “aprovar” = aprovar uma lei). Para lei, use “aprobar una ley” também, mas cuidado com contexto.',
    examples: [['Solicité un puesto en una empresa de tecnología y me llamaron para la entrevista.', 'Candidatei-me a uma vaga em uma empresa de tecnologia e me chamaram para a entrevista.'], ['Muchos estudiantes necesitan una beca para pagar la matrícula.', 'Muitos estudantes precisam de uma bolsa para pagar a matrícula.'], ['La desigualdad y la conciliación laboral son temas centrales del debate.', 'A desigualdade e a conciliação entre trabalho e vida pessoal são temas centrais do debate.']],
    vocab: [
      ['el puesto', 'o cargo; a vaga', 'Solicité un puesto de asistente.', { pos: 'n' }],
      ['la beca', 'a bolsa de estudos', 'Obtuvo una beca para estudiar en Madrid.', { pos: 'n' }],
      ['la desigualdad', 'a desigualdade', 'La desigualdad sigue siendo un reto social.', { pos: 'n' }]
    ] });

  let m = A.meta('es', 'B2', 'es-b2-u1', 'Subjuntivo imperfecto y usos avanzados', 'grammar', { skill: 'grammar' });
  B.mcq('es', m, [
    ['Me pidió que ___ temprano a la reunión.', ['llegara', 'llego', 'llegaré', 'llegar'], 0, 'Verbo no passado + que + subjuntivo imperfecto: llegara.'],
    ['Si ___ más tiempo, aprendería otro idioma.', ['tuviera', 'tengo', 'tendría', 'tener'], 0, 'Segundo condicional: si + imperfecto de subjuntivo (tuviera).'],
    ['Habla como si lo ___ todo, pero aún es nuevo.', ['supiera', 'sabe', 'sabrá', 'saber'], 0, '“Como si” + subjuntivo imperfecto: supiera.'],
    ['Ojalá ___ viajar juntos en julio.', ['pudiéramos', 'podemos', 'podremos', 'poder'], 0, '“Ojalá” pede subjuntivo: pudiéramos.'],
    ['Quisiera ___ un favor.', ['pedirle', 'pido', 'pide', 'pidiendo'], 0, '“Quisiera” + infinitivo = gostaria de pedir; “pedirle” retoma o destinatário.']
  ]);
  B.fill('es', m, [['Complete: Si ___ (tener) dinero, viajaría por el mundo.', ['tuviera', 'tuviese'], 'Imperfecto de subjuntivo de tener: tuviera/tuviese.']]);
  B.rewrite('es', m, [['Reescreva com “como si”: “Habla y parece que lo sabe todo.”', ['Habla como si lo supiera todo', 'Habla como si lo supiese todo'], '“Como si” + subjuntivo imperfecto: supiera/supiese.']]);
  B.dialogue('es', m, [['— ¿Por qué no fuiste a la excursión?\n— ___', ['Si hubiera tenido tiempo, habría ido con ustedes.', 'Si tendría tiempo, iba con ustedes.', 'Si tengo tiempo, habría ido.', 'Si tuviera tiempo, fui con ustedes.'], 0, 'Terceiro condicional: si + pluscuamperfecto de subjuntivo, condicional composto.']]);
  B.error('es', m, [['Me|pidió|que|llego|temprano|a|la|reunión|de|la|tarde — qual trecho está errado?', 3, 'llegara', 'Verbo no passado + que + subjuntivo imperfecto: llegara.']]);

  m = A.meta('es', 'B2', 'es-b2-u1', 'Condicionales y estilo indirecto avanzado', 'grammar', { skill: 'grammar' });
  B.mcq('es', m, [
    ['Si hubieras estudiado más, ___ el examen.', ['habrías aprobado', 'aprobarías', 'habías aprobado', 'aprobarás'], 0, 'Terceiro condicional: si + pluscuamperfecto de subjuntivo, condicional composto (habrías aprobado).'],
    ['El jefe nos ___ que reuniéramos más datos.', ['aconsejó', 'dijo', 'prometió', 'preguntó'], 0, 'Aconsejar que + subjuntivo: nos aconsejó que reuniéramos.'],
    ['Se disculpó por no ___ respondido antes.', ['haber', 'ha', 'había', 'habiendo'], 0, 'Disculparse por + infinitivo composto: por no haber respondido.'],
    ['Si ___ el mapa, no nos habríamos perdido.', ['hubiéramos llevado', 'lleváramos', 'habíamos llevado', 'llevaríamos'], 0, 'Terceiro condicional: si + pluscuamperfecto de subjuntivo (hubiéramos llevado).']
  ]);
  B.fill('es', m, [['Complete: Me prometió que ___ (venir) a la inauguración.', ['vendría'], 'Prometer que + condicional: vendría.'], ['Complete: Si tuviera más paciencia, ___ (escuchar) mejor a los demás.', ['escucharía'], 'Segundo condicional: condicional simples.']]);
  B.rewrite('es', m, [['Passe para o discurso indireto: “No puedo asistir a la reunión”, me dijo Marta.', ['Marta me dijo que no podía asistir a la reunión', 'Me dijo que no podía asistir a la reunión'], 'Presente → imperfecto: podía.']]);
  B.order('es', m, [['Monte a frase: “Ele se desculpou por não ter avisado antes.”', 'Se|disculpó|por|no|haber|avisado|antes', 'Se disculpó por no haber avisado antes.']]);
  B.translate('es', m, [['Traduza: “Se eu tivesse sabido, teria ido à festa.”', ['Si hubiera sabido, habría ido a la fiesta', 'Si lo hubiera sabido, habría ido a la fiesta'], 'Terceiro condicional.']]);
  B.pron('es', m, [['Em “habríamos”, qual é a sílaba tônica?', ['ha-BRÍ-a-mos', 'ha-brí-A-mos', 'HA-brí-a-mos', 'ha-bri-a-MOS'], 0, 'Palavra esdrújula: a tônica é a antepenúltima sílaba (ha-BRÍ-a-mos).']]);

  m = A.meta('es', 'B2', 'es-b2-u1', 'Trabajo, estudios y sociedad', 'vocabulary', { skill: 'vocabulary' });
  B.reading('es', m, 'Según un informe reciente, la mitad de los jóvenes entre 25 y 34 años ha considerado cambiar de país para encontrar mejores oportunidades laborales. Las razones principales son la falta de puestos estables, los sueldos bajos y la dificultad para acceder a una vivienda. El informe también señala que muchos graduados aceptan trabajos temporales mientras esperan una oportunidad en su área. Los autores recomiendan tres medidas: invertir en formación continua, facilitar el teletrabajo y reducir la burocracia para crear nuevas empresas. Sin embargo, advierten que ninguna medida funcionará sin una mejora real del poder adquisitivo.', [
    ['Qual é o dado principal do informe?', ['Metade dos jovens de 25 a 34 anos já considerou mudar de país.', 'Todos os jovens querem emigrar imediatamente.', 'A metade dos jovens encontrou emprego estável.', 'Os jovens rejeitam o teletrabalho.'], 0, 'O texto diz: “la mitad de los jóvenes entre 25 y 34 años ha considerado cambiar de país”.'],
    ['Segundo o texto, o que muitos graduados fazem enquanto esperam oportunidade na área?', ['Aceitam trabalhos temporários.', 'Abandonam os estudos.', 'Criam suas próprias empresas.', 'Mudam-se para o exterior.'], 0, '“Muchos graduados aceptan trabajos temporales mientras esperan una oportunidad en su área.”'],
    ['Qual é a condição apontada como essencial para que as medidas funcionem?', ['Uma melhora real do poder de compra.', 'Reduzir o teletrabalho.', 'Aumentar a burocracia.', 'Investir apenas em formação contínua.'], 0, '“Ninguna medida funcionará sin una mejora real del poder adquisitivo.”']
  ]);
  B.mcq('es', m, [
    ['Ela pediu uma ___ para pagar seus estudos.', ['beca', 'sueldo', 'plazo', 'puesto'], 0, 'Beca = bolsa de estudos.'],
    ['A empresa oferece um ___ estável e bom salário.', ['puesto', 'plazo', 'desempleo', 'ascenso'], 0, 'Puesto = cargo/vaga.'],
    ['A ___ entre homens e mulheres ainda existe no mercado.', ['desigualdad', 'matrícula', 'beca', 'entrevista'], 0, 'Desigualdade = desigualdad.']
  ]);
  B.match('es', m, [['Associe o vocabulário de trabalho e estudos:', 'puesto=cargo/ vaga;sueldo=salário;beca=bolsa;plazo=prazo', 'Vocabulário de trabalho e estudos.']]);
  B.dialogue('es', m, [['— ¿Qué tal te fue en la entrevista de trabajo?\n— ___', ['Bien, aunque me preguntaron por mis expectativas salariales.', 'Sí, gracias, voy al mercado.', 'Fue un puesto muy amable.', 'No, no tengo entrevista.'], 0, '“Expectativas salariales” = expectativas salariais; resposta coerente com entrevista.']]);
  B.fill('es', m, [['Complete: Necesito una ___ para pagar la matrícula de la universidad. (bolsa de estudos)', ['beca'], 'Bolsa de estudos = beca.']]);
  B.discursive('es', m, [['Escreva um texto de 110–140 palavras em espanhol sobre a seguinte afirmação: “O teletrabalho deveria ser um direito de todos os trabalhadores.” Defenda uma posição, apresente um contra-argumento e conclua.', 'El teletrabajo debería ser un derecho para los trabajadores cuyas tareas puedan realizarse a distancia, aunque no de forma universal. Por un lado, reduce el tiempo y el coste del transporte, facilita la conciliación familiar y permite contratar a personas con movilidad reducida. Por otro lado, puede aumentar el aislamiento, dificultar la colaboración espontánea y trasladar gastos de oficina al empleado. Además, no todos los puestos son teletrabajables. Por ello, la solución no es un derecho absoluto, sino un marco claro: derecho a solicitar el teletrabajo, condiciones negociadas y espacios de encuentro presencial. En conclusión, regularlo con flexibilidad protege a los trabajadores sin perjudicar la cooperación.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Use conectores (por un lado, por otro lado, además, en conclusión) e estruturas de opinião.']]);

  /* ================= UNIDADE 2 · CONECTORES Y ESCUCHA ================= */

  A.lesson('es', { level: 'B2', unitId: 'es-b2-u2', topic: 'Conectores avanzados y argumentación', area: 'writing',
    objective: 'Argumentar com conectores avançados e organizar textos opinativos e acadêmicos.',
    explanation: 'Conectores avançados: por consiguiente, en consecuencia, por lo tanto, así pues (consequência); no obstante, sin embargo, ahora bien, en cambio (contraste); asimismo, igualmente, del mismo modo (adição); en definitiva, en resumen, en síntesis, en conclusión (síntese); en cuanto a, respecto a, por lo que respecta a (tema); dado que, puesto que, en vista de que (causa); con el fin de, a fin de (finalidade); por ejemplo, en concreto, en particular (exemplificação). Estrutura: tese → argumentos com evidências → contra-argumento → refutação → conclusão.',
    tip: '“No obstante” e “sin embargo” são mais formais que “pero”; evite repeti-los em todas as frases.',
    examples: [['Los datos muestran un aumento de la demanda; por consiguiente, es necesario ampliar el servicio.', 'Os dados mostram um aumento da demanda; portanto, é necessário ampliar o serviço.'], ['El presupuesto es limitado; no obstante, el proyecto continuará.', 'O orçamento é limitado; não obstante, o projeto continuará.'], ['En síntesis, la propuesta es viable, aunque requiere ajustes.', 'Em síntese, a proposta é viável, embora exija ajustes.']],
    vocab: [
      ['por consiguiente', 'portanto; por conseguinte', 'No había plazas; por consiguiente, ampliaron el horario.', { pos: 'conn' }],
      ['no obstante', 'não obstante; contudo', 'La medida es popular; no obstante, tiene críticos.', { pos: 'conn' }],
      ['en cuanto a', 'quanto a', 'En cuanto al precio, podemos negociarlo.', { pos: 'conn' }]
    ] });

  A.lesson('es', { level: 'B2', unitId: 'es-b2-u2', topic: 'Comprensión auditiva y variantes del español', area: 'listening',
    objective: 'Compreender espanhol falado em diferentes variantes (Espanha, México, Argentina) e reconhecer traços regionais.',
    explanation: 'Variantes: Espanha (distinción /θ/ e /s/, uso de “vosotros”, “coger”, “ordenador”, “zapatillas”); México e América Central (seseo, “ustedes”, “platicar”, “computadora”, “celular”, “ahorita”); Argentina e Uruguai (voseo: “vos hablás/tenés/sos”, “che”, “pibe”, “laburo”, “plata”, “remera”; yeísmo com som “sh” em algumas regiões). Na escuta: reconheça o ritmo, as reduções (“pa’l” = para el), o seseo, e as diferenças de entonação. Ouça a ideia geral primeiro; depois, detalhes específicos.',
    tip: 'Ative o sotaque em Ajustes: você pode ouvir a mesma frase em espanhol da Espanha, do México ou da Argentina.',
    examples: [['¿Vos tenés hora? (Argentina) / ¿Tienes hora? (Espanha e México)', 'Você tem horas?'], ['¿Ustedes quieren un café? (América) / ¿Vosotros queréis un café? (Espanha)', 'Vocês querem um café?'], ['Acá decimos “celular”; en España se dice “móvil”.', 'Aqui dizemos “celular”; na Espanha se diz “móvil”.']],
    vocab: [
      ['el celular', 'o celular (América)', '¿Me prestas tu celular?', { pos: 'n' }],
      ['el móvil', 'o celular (Espanha)', 'Se me olvidó el móvil en casa.', { pos: 'n' }],
      ['el pibe', 'o rapaz; o garoto (Argentina/Uruguai)', 'Ese pibe juega muy bien al fútbol.', { pos: 'n' }]
    ] });

  m = A.meta('es', 'B2', 'es-b2-u2', 'Conectores avanzados y argumentación', 'writing', { skill: 'writing' });
  B.mcq('es', m, [
    ['No había plazas; ___, ampliaron el horario.', ['por consiguiente', 'no obstante', 'en cambio', 'aunque'], 0, 'Consequência: por consiguiente.'],
    ['La medida es popular; ___, tiene críticos.', ['no obstante', 'por lo tanto', 'así pues', 'dado que'], 0, 'Contraste: no obstante.'],
    ['___ al precio, podemos negociarlo.', ['En cuanto', 'Por ejemplo', 'En conclusión', 'Del mismo modo'], 0, 'Tema: en cuanto a.'],
    ['___ que no había fondos, el proyecto continuó.', ['Dado', 'No obstante', 'En cambio', 'Asimismo'], 0, 'Causa: dado que.']
  ]);
  B.error('es', m, [['La|propuesta|es|viable|pero|sin|embargo|requiere|ajustes — qual expressão está redundante?', 4, 'sin embargo', 'Use apenas “pero” ou “sin embargo” (não ambos juntos).']]);
  B.rewrite('es', m, [['Una as frases com “por consiguiente”: “La demanda aumentó. Necesitamos más personal.”', ['La demanda aumentó; por consiguiente, necesitamos más personal', 'La demanda aumentó, por consiguiente necesitamos más personal'], 'Consequência formal com por consiguiente.']]);
  B.order('es', m, [['Monte a frase: “Em síntese, a proposta é viável, embora exija ajustes.”', 'En|síntesis|la|propuesta|es|viable|aunque|requiere|ajustes', 'Conector de síntese + concessão.']]);
  B.match('es', m, [['Associe o conector à função:', 'por consiguiente=consequência;no obstante=contraste;asimismo=adição;en síntesis=síntese', 'Conectores avançados.']]);
  B.fill('es', m, [['Complete: ___ cuanto al presupuesto, no hay problemas. (Quanto a)', ['En'], '“En cuanto a” = quanto a.']]);
  B.discursive('es', m, [['Escreva um parágrafo argumentativo de 100–130 palavras sobre: “As redes sociais fazem mais mal do que bem.” Use pelo menos três conectores avançados.', 'Las redes sociales no son en sí mismas perjudiciales; el problema depende del uso. Por un lado, facilitan la comunicación, el acceso a la información y la organización de causas sociales. Por otro lado, su diseño busca captar la atención, y el uso excesivo se asocia con ansiedad y desinformación. No obstante, culpar a la tecnología oculta la responsabilidad de las plataformas y la falta de educación mediática. Por consiguiente, la respuesta más eficaz no es prohibirlas, sino regular los algoritmos y enseñar a usarlas críticamente. En síntesis, hacen más mal que bien solo cuando se usan sin control ni pensamiento crítico.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie a presença de conectores variados e a estrutura argumentativa.']]);

  m = A.meta('es', 'B2', 'es-b2-u2', 'Comprensión auditiva y variantes del español', 'listening', { skill: 'listening' });
  B.mcq('es', m, [
    ['Ouça e responda: o que a pessoa quer saber?', ['As horas.', 'O caminho para o metrô.', 'O preço do café.', 'O nome do hotel.'], 0, 'O áudio diz: “Che, ¿vos tenés hora?” (Argentina).', { audio: 'Che, ¿vos tenés hora?', type: 'listen', hideTranscript: true }],
    ['Ouça e responda: onde a pessoa deixou o celular?', ['Em casa.', 'No carro.', 'No trabalho.', 'Na escola.'], 0, 'O áudio diz: “Se me olvidó el móvil en casa.” (Espanha).', { audio: 'Se me olvidó el móvil en casa.', type: 'listen', hideTranscript: true }],
    ['Ouça e responda: o que os amigos vão fazer?', ['Tomar um café.', 'Ir ao cinema.', 'Estudar para a prova.', 'Comprar um celular.'], 0, 'O áudio diz: “¿Ustedes quieren un café?” (América).', { audio: '¿Ustedes quieren un café?', type: 'listen', hideTranscript: true }]
  ]);
  B.dictation('es', m, [['Acá decimos “celular”; en España se dice “móvil”.', 'Ditado: “Acá decimos ‘celular’; en España se dice ‘móvil’.”']]);
  B.match('es', m, [['Associe a variante ao uso típico:', 'España=vale, vosotros, móvil;México=platicar, computadora, ahorita;Argentina=che, vos, laburo', 'Traços regionais do espanhol.']]);
  B.mcq('es', m, [['Na Argentina, “¿Vos tenés…?” é uma forma de:', ['voseo (tratamento informal com “vos”)', 'tratamento formal com “usted”', 'imperativo', 'futuro'], 0, 'Voseo: uso de “vos” com formas verbais próprias (tenés, sos, hablás).']]);
  B.tf('es', m, [
    ['Na Espanha, é comum usar “vosotros” para “vocês” em contexto informal.', true, 'Correto: “¿Vosotros queréis…?”; na América, usa-se “ustedes”.'],
    ['Na América Latina, o seseo faz “casa” e “caza” soarem iguais (na maioria das regiões).', true, 'Correto: seseo: c/z antes de e/i soam como s.']
  ]);
  B.short('es', m, [['Qual é a diferença de uso entre “móvil” e “celular”?', ['móvil é usado na Espanha; celular na América Latina', 'móvil = Espanha; celular = América'], 'Ambos significam celular; a escolha depende da região.']]);
  B.write('es', m, [['Escreva um pequeno diálogo (6–8 linhas) em espanhol entre duas pessoas de países diferentes descobrindo palavras regionais para “celular”, “trabalho” e “rapaz”. Use pelo menos uma forma de voseo e uma de “vosotros” ou “ustedes”.', '— ¡Hola! ¿Qué tal? Soy Lucía, de Madrid.\n— ¡Hola, Lucía! Yo soy Mateo, de Buenos Aires.\n— Oye, ¿qué es “laburo”? Lo escuché en una serie.\n— Es “trabajo”, che. ¿Y “móvil” es “celular” en España, no?\n— Sí, aquí decimos “móvil”. Y en Argentina, ¿ustedes usan “vos” en vez de “tú”?\n— Sí, decimos “vos sos” y “vos tenés”. ¿Y en España usáis “vosotros”?\n— Sí, con amigos: “¿Vosotros queréis tomar algo?”.\n— ¡Qué interesante! El español cambia mucho de un país a otro.', 'Gramática;Vocabulário;Organização;Clareza;Coerência;Adequação à proposta', 'Avalie o uso de variantes regionais e a naturalidade do diálogo.']]);
})();
