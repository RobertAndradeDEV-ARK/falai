/* AOBA — Construção de frases (tipo "build"): o aluno recebe as palavras-base
   e reconstrói a frase correta a partir do significado/contexto em português.
   Tipo distinto do "order" (ordenar palavras de uma frase já quase pronta). */
(function () {
  'use strict';
  const B = window.AOBA_Bank;
  const A = window.AOBA_Author;

  /* ---------------- INGLÊS ---------------- */

  B.build('en', A.meta('en', 'A0', 'en-a0-u1', 'Saudações e apresentações', 'everyday-english', { skill: 'sentence-building' }), [
    ['Construa a frase em inglês para “Bom dia, meu nome é Ana.”', 'Good morning,|my|name|is|Ana.', 'Good morning, my name is Ana. — saudação e apresentação com “my name is”.'],
    ['Monte a pergunta: “Como se soletrar o seu nome?”', 'How|do|you|spell|your|name?', 'How do you spell your name? — estrutura interrogativa com do.']
  ]);

  B.build('en', A.meta('en', 'A0', 'en-a0-u2', 'Verbo to be: afirmativa e pronomes', 'grammar', { skill: 'grammar' }), [
    ['Construa: “Ela é minha amiga.”', 'She|is|my|friend.', 'She is my friend. — pronome + verbo to be + complemento.'],
    ['Construa: “Nós somos estudantes.”', 'We|are|students.', 'We are students. — we + are + substantivo no plural.']
  ]);

  B.build('en', A.meta('en', 'A0', 'en-a0-u2', 'Verbo to be: perguntas e respostas curtas', 'grammar', { skill: 'grammar' }), [
    ['Monte a pergunta: “De onde você é?”', 'Where|are|you|from?', 'Where are you from? — pergunta com where + verbo to be.'],
    ['Construa a resposta curta: “Sim, eu sou.”', 'Yes,|I|am.', 'Yes, I am. — resposta curta com o mesmo verbo da pergunta.']
  ]);

  /* ---------------- ESPANHOL ---------------- */

  B.build('es', A.meta('es', 'A1', 'es-a1-u1', 'Saludos y presentaciones', 'grammar', { skill: 'sentence-building' }), [
    ['Construye la frase: “Bom dia, meu nome é Carlos.”', 'Buenos|días,|me|llamo|Carlos.', 'Buenos días, me llamo Carlos. — presentación con “me llamo”.'],
    ['Construye: “Mucho gusto.”', 'Mucho|gusto.', 'Mucho gusto. — expresión fija de cortesía.']
  ]);

  B.build('es', A.meta('es', 'A1', 'es-a1-u2', 'Verbos SER y ESTAR', 'grammar', { skill: 'grammar' }), [
    ['Construye: “Eu sou do Brasil.”', 'Yo|soy|de|Brasil.', 'Yo soy de Brasil. — SER para origen.'],
    ['Construye: “Ela está em casa.”', 'Ella|está|en|casa.', 'Ella está en casa. — ESTAR para ubicación.'],
    ['Monte la pregunta: “¿Dónde están los libros?”', '¿Dónde|están|los|libros?', '¿Dónde están los libros? — dónde + estar + sujeto plural.']
  ]);

  /* ---------------- MANDARIM ---------------- */

  B.build('zh', A.meta('zh', 'HSK1', 'zh-hsk1-u2', 'Cumprimentos e apresentações', 'speaking', { skill: 'sentence-building' }), [
    ['用汉字组句：“你好，我叫李明。” (Olá, meu nome é Li Ming.)', '你好，|我|叫|李明。', '你好，我叫李明。 — 你好 + 我叫 + nome.'],
    ['组句：“我是巴西人。” (Eu sou brasileiro.)', '我|是|巴西人。', '我是巴西人。 — 我 + 是 + nacionalidade.']
  ]);

  B.build('zh', A.meta('zh', 'HSK1', 'zh-hsk1-u2', 'Números e tempo', 'vocabulary', { skill: 'vocabulary' }), [
    ['组句：“今天星期几？” (Que dia da semana é hoje?)', '今天|星期|几？', '今天星期几？ — pergunta sobre o dia da semana.'],
    ['组句：“现在三点。” (Agora são três horas.)', '现在|三|点。', '现在三点。 — 现在 + número + 点 (hora).']
  ]);
})();
