# AOBA — Menos XP, mais conversa.

Site estático de um produto fictício (mas funcional) de idiomas para brasileiros — **Inglês, Espanhol e Mandarim** — com foco em fala desde o primeiro dia, currículo completo por níveis, avaliações, revisão espaçada, progresso honesto e **três ambientes de idioma independentes**. Sem vidas, sem energia, sem XP.

O projeto tem duas partes:

- **Landing page** (`index.html`) - a apresentação do produto, com páginas de vendas, planos, FAQ e CTAs que levam ao app.
- **App** (`app.html`) - o produto em si: onboarding com diagnóstico, **Inglês A0–C2**, **Espanhol A1–C2** e **Mandarim HSK 1–6** (HSK 2.0, sem vínculo oficial), aulas, banco de questões, provas por assunto/unidade/nível/área, simulados, preparação para exames internacionais, Central de Revisão SRS, progresso e domínio — além da trilha legada de inglês (5 unidades) preservada em `#trilha-antiga`.

Não precisa de build, npm, bundler ou backend. É só HTML, CSS e JavaScript clássicos.

## Identidade AOBA

Redesign completo (antes “Falaí”): SaaS premium / EdTech moderno, minimalismo sofisticado, azul como cor principal e microinterações discretas.

- **Nome oficial:** AOBA (wordmark minúsculo `aoba.` com ponto ciano/azul).
- **Símbolo:** tile azul em gradiente arredondado com um “A” em chevron branco e uma barra de onda/fala ciano — remete a idioma, comunicação e progresso. Funciona sozinho (favicon, ícone do app) e acompanhado do wordmark (landing, sidebar, topbar mobile, onboarding).
- **Paleta:** azul principal `#2563EB`, azul profundo `#102A56`, navy `#0B1B35`, azul claro `#EAF3FF`, fundo `#F4F8FF`, azul secundário `#60A5FA`, ciano `#38BDF8`; texto `#142B4A`, texto secundário `#69809E`, bordas `#DCE8F7`.
- **Tipografia:** Plus Jakarta Sans (títulos, 500–800) + Inter (texto, 400–700), com fallbacks do sistema.
- **Ícones:** biblioteca SVG própria no estilo Lucide em `assets/js/icons.js` (`AOBAIcons` / `window.icon`), sem emojis como ícones de navegação.
- **Movimento:** transições suaves de página, entrada em cascata dos cards, hovers/cliques nos botões, animação de progresso e sidebar; tudo respeita `prefers-reduced-motion`.
- **Responsivo:** desktop, notebook, tablet e celulares (testado de 320px a 1440px), com sidebar fixa no desktop e barra inferior no celular/tablet.

Os dados de progresso salvos na versão anterior (`falai.state.v1`) são **migrados automaticamente** para a nova chave `aoba.state.v1` na primeira abertura.

## Site publicado

- **Online:** https://falai-iota.vercel.app/ — landing page; app em https://falai-iota.vercel.app/app.html (demo: `?demo=1`)
- **Código:** https://github.com/RobertAndradeDEV-ARK/falai
- **GitHub Pages:** https://robertandradedev-ark.github.io/falai/ (configurado; o primeiro deploy depende de uma fila do GitHub Actions)

---

## Como rodar

**Opção 1 — abrir direto (file://):** dê dois cliques em `index.html` (ou `app.html`). Funciona no Chrome, Edge, Firefox e Safari atuais, sem servidor.

**Opção 2 — servidor local (opcional):**

```powershell
# na pasta do projeto
python -m http.server 4173 --bind 127.0.0.1
```

Depois abra:

- `http://127.0.0.1:4173/index.html` — landing page
- `http://127.0.0.1:4173/app.html` — app (abre o onboarding se ainda não houver plano salvo)
- `http://127.0.0.1:4173/app.html?onboarding=1` — força o onboarding
- `http://127.0.0.1:4173/app.html?demo=1` — carrega o **modo demonstração** (personagem Marina, A2, com progresso de exemplo)

### Atalhos e rotas do app

O app usa rotas por hash, então dá para linkar direto qualquer tela:

| Hash | Tela |
| --- | --- |
| `#inicio` | Novo início (idiomas, próxima aula, metas do dia, recomendações reais, recentes) |
| `#idiomas` | Meus idiomas (ativos, nível, sotaque/variante, metas por idioma) |
| `#trilha` | Trilha do idioma ativo (unidades e aulas) |
| `#areas` | Áreas de conhecimento do idioma ativo (aulas por área) |
| `#provas` | Provas: assuntos, unidades, níveis, simulados e histórico |
| `#exames` | Preparação para exames internacionais (Cambridge, IELTS, TOEFL iBT, DET) |
| `#revisao` | Central de Revisão SRS (fila vencida, caixas, intervalos e histórico) |
| `#progresso` | Progresso e domínio (estudado/praticado/revisado/dominado), habilidades e tópicos |
| `#conversar` | Treinador de conversa legado (6 cenários, somente Inglês) |
| `#ajustes` | Perfil, preferências, backup e reset |
| `#trilha-antiga` | Trilha legada de Inglês (5 unidades, 15 etapas) |

Exemplos: `app.html?demo=1#provas`, `app.html?demo=1#revisao`, `app.html#idiomas`.

---

## O que o app faz

### Início (painel)

Saudação personalizada com o nome, mensagem motivacional curta e foco do objetivo; card principal de **próxima missão** com CTA de continuar; plano do dia (missão, revisão e conversa); quatro indicadores reais (sequência, minutos nos últimos 7 dias, cartas revisadas e conversas concluídas); “Consigo fazer” por unidade e “Últimos passos”. Todos os números vêm do progresso salvo — nada é inventado.

### Onboarding + diagnóstico (5 passos)

1. Nome
2. Objetivo (trabalho, viagem, estudos, dia a dia)
3. Como você se sente falando inglês
4. Tempo por dia (5, 10, 15 ou 20 min)
5. Diagnóstico rápido com 2 perguntas (dá para pular)

O diagnóstico não vale nota: se errar, o app explica a resposta e você já aprende uma expressão. O **ponto de partida** (A1, A2 ou B1) sai da combinação do nível declarado com o desempenho no diagnóstico:

| Nível declarado | Padrão | Se acertar bem o diagnóstico |
| --- | --- | --- |
| Nunca estudei | A1 | — |
| Me viro no básico | A1 | A2 |
| Converso com dificuldade | A2 | B1 |
| Quero polir | B1 | — |

### Trilha (15 etapas, 5 unidades)

| Unidade | Tema | Nível |
| --- | --- | --- |
| 1 | Primeiro contato | A1 |
| 2 | Dia a dia | A2 |
| 3 | Na rua & viagem | A2 |
| 4 | Trabalho & reuniões | B1 |
| 5 | Entrevista | B1 |

Cada unidade tem **2 missões** (lições de 5 exercícios) e **1 prova de fala**. As etapas destravam em sequência; cada nó mostra o “consigo fazer” e a melhor pontuação. Nada de vidas ou punição: errar só gera feedback.

**Lições** misturam 5 tipos de exercício: ouvir e entender, escolher a melhor tradução/interpretação, montar a frase com blocos, falar em voz alta (com transcrição ou modo “já repeti em voz alta”) e mais uma de escolha. No fim: acerto, tempo, takeaway, vocabulário novo que entra na revisão e conquistas.

**Provas de fala** têm 4 fases: intro com critérios e frases de apoio → execução cronometrada (microfone contínuo ou resposta escrita) → revisão com autoavaliação guiada (checkboxes e sugestões) → resultado com critérios atingidos. A pontuação é uma **autoavaliação guiada**, não uma nota oficial de proficiência.

### Treinador de conversa (6 cenários)

Pedindo um café, Check-in no hotel, Papo com um novo amigo, Na reunião de trabalho, Entrevista de emprego, Se achando na cidade. Você escolhe a resposta mais natural em cada turno, ouve o modelo em inglês, recebe feedback do treinador (com sugestão “mais natural” quando faz sentido) e, no fim, vê o breakdown turno a turno e as frases novas que vão para a revisão.

> **Honestidade em primeiro lugar:** as conversas são um **simulador pedagógico com roteiro fixo** — não são uma IA generativa. As falas do treinador são pré-escritas e cada resposta é avaliada pela naturalidade no contexto. É ótimo para treinar sem medo; não substitui uma conversa livre com uma pessoa.

### Revisão espaçada

Tudo o que aparece nas lições e conversas vira carta no baralho. A revisão usa caixas (0 a 5) e intervalos de 0, 1, 3, 7, 14 e 30 dias:

- Você vê a frase em português e tenta dizer em inglês em voz alta.
- Revela a resposta (com áudio, exemplo e caixa atual).
- Diz com honestidade como foi: **De novo** (volta hoje), **Difícil** (1 dia), **Bom** ou **Fácil** (intervalos maiores).

A tela inicial mostra as cartas prontas, o baralho completo e o estado “tudo em dia”. Quando não há nada vencido, ainda dá para “revisar mesmo assim”.

### Progresso

Ponto de partida, etapas concluídas, sequência de dias, minutos praticados, revisões e conversas; “Consigo fazer” unidade por unidade; gráfico dos últimos 7 dias; histórico recente e 10 conquistas.

### Ajustes

Muda nome, objetivo, tempo por dia e nível declarado (recalcula o ponto de partida); preferências de traduções nas conversas, áudio automático e velocidade da voz; **exportar/importar backup** em JSON (`aoba-backup-AAAA-MM-DD.json`); carregar dados de demonstração; e recomeçar do zero (com confirmação).

---

## Expansão educacional — três idiomas

A expansão adiciona **três ambientes de idioma independentes**: Inglês (prioridade), Espanhol e Mandarim. Trocar o idioma ativo em **Meus idiomas** (ou no seletor do início) não mistura nem apaga progresso: cada idioma tem currículo, nível, aulas, banco de questões, provas, simulados, histórico, revisão, metas e gráficos próprios. A interface continua em **pt-BR**.

### Números reais do banco (conferidos por teste)

| Idioma | Currículo | Unidades | Notas de aula | Áreas | Questões | Autorais | Derivadas do léxico | Provas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Inglês | A0–C2 (CEFR) | 30 | 103 | 20 | 2.003 | 908 | 1.095 | 214 |
| Espanhol | A1–C2 (CEFR) | 15 | 33 | 14 | 630 | 313 | 317 | 90 |
| Mandarim | HSK 1–6 (HSK 2.0) | 15 | 32 | 12 | 1.899 | 597 | 1.302 | 88 |
| **Total** |  | **60** | **168** | **46** | **4.532** | **1.818** | **2.714** | **392** |

- **Questões autorais (1.818):** escritas à mão para o currículo — múltipla escolha contextual, leitura, diálogo, tradução, escrita, fala, discursiva, correção, reescrita, construção de frases etc.
- **Derivadas do léxico (2.714):** geradas automaticamente por `Bank.ensureVocab()` a partir do **léxico autoral** (palavra → significado, significado → palavra, lacuna na frase de exemplo e ditado por áudio), em até quatro formatos por entrada. São questões reais e corrigíveis, mas não são contadas como autorais.
- **Notas de aula (168):** todas com objetivo, explicação, exemplos, vocabulário, aplicação e revisão redigidos por autoria.
- **Provas (392):** Inglês 214 (100 assuntos, 30 unidades, 7 níveis, 30 simulados, 20 áreas, 27 preparação); Espanhol 90 (40 assuntos, 15 unidades, 6 níveis, 15 simulados, 14 áreas); Mandarim 88 (40 assuntos, 15 unidades, 6 níveis, 15 simulados, 12 áreas). Nenhuma prova é encurtada silenciosamente: o número anunciado é o número de questões.
- **Formatos:** os 20 formatos pedagógicos pedidos (diálogo cobre interpretação e completação) — 19 tipos únicos em Inglês/Espanhol e 23 em Mandarim, com 5 tipos específicos de mandarim (pinyin, tom, caractere, radical e ordem de traços).

### O que há em cada idioma

- **Inglês (A0–C2):** 30 unidades e 83 aulas ao longo dos 7 níveis CEFR, além de 20 áreas de conhecimento (gramática, vocabulário, leitura, escuta, escrita, fala, pronúncia, preparação etc.). Inclui trilha legada preservada em `#trilha-antiga`.
- **Espanhol (A1–C2):** 15 unidades e 32 aulas nos 6 níveis CEFR, com notas de falsos cognatos e contrastes português–espanhol, 14 áreas e prática de leitura, escuta, escrita e fala.
- **Mandarim (HSK 1–6):** 15 unidades e 30 aulas no recorte HSK 2.0, com pinyin, tons, caracteres, radicais, ordem de traços, leitura, escuta, escrita e fala. **Sem vínculo, patrocínio ou endosso oficial do Hanban/Chinese Testing International**; os níveis são uma organização pedagógica inspirada na escala HSK 2.0.
- **Aulas:** cada aula tem nota completa (objetivo, explicação, exemplos, vocabulário, aplicação e revisão), prática com questões reais do banco e registro de progresso pela origem (aula, prática, prova, revisão).
- **Áreas:** cada área reúne aulas e prática filtrável por tópico, com questões reais do banco daquele idioma.

### Avaliações e simulados

- **Tipos de prova:** por assunto, por unidade, por nível, por área, simulados integrados e provas de preparação. Todos os itens vêm do banco do idioma ativo.
- **Modos estudo e prova:** no modo estudo há feedback e explicação após cada questão; no modo prova o gabarito e as explicações só aparecem após o envio.
- **Fluxo de prova:** introdução com instruções, contagem de questões, tempo estimado, dificuldade e critério de aprovação; navegação livre; mapa de questões; marcar/desmarcar para revisão; cronômetro; **rascunho salvo automaticamente por idioma** com retomada e descarte; envio com confirmação; autoavaliação guiada das questões abertas.
- **Resultado:** pontuação, acertos/parciais/erros, tempo, desempenho por tópico e por habilidade, pontos fortes e fracos, recomendações geradas do histórico real, gabarito completo e histórico de tentativas por idioma.
- **Preparação para exames internacionais (Inglês):** trilhas autorais inspiradas em **Cambridge** (A2 Key, B1 Preliminary, B2 First, C1 Advanced, C2 Proficiency), **IELTS**, **TOEFL iBT** e **Duolingo English Test**, organizadas por habilidade e com simulados integrados. O material é original do AOBA, não reproduz provas oficiais e **não prevê nota oficial**; as marcas pertencem aos seus titulares (veja os avisos em `#exames`).

### Central de Revisão (SRS) e domínio

- **Central de Revisão:** fila de itens vencidos por idioma, caixas 0–5, intervalos configuráveis (0/1/3/7/14/30 dias por padrão), avaliação honesta (De novo, Difícil, Bom, Fácil), histórico de revisões e “revisar mesmo assim”. Erros e acertos lentos/difíceis entram na fila; itens de vocabulário, questões erradas e notas viram cartões.
- **Domínio (progresso):** cada tópico é acompanhado em **estudado, praticado, revisado e dominado**. “Dominado” exige critérios objetivos: **≥ 80% de acerto, ≥ 4 tentativas, ≥ 3 questões distintas e revisão feita** — nada de selo decorativo.
- **Painel de progresso:** cartões de domínio, estatísticas por idioma, gráfico dos últimos 7 dias, desempenho por habilidade, tópicos fortes/fracos, histórico de provas e lista completa de tópicos. Recomendações do início e dos resultados usam apenas o histórico real do idioma ativo.

### Correção e limites honestos

- **Objetivas:** correção automática com normalização de acentuação/pontuação, variações aceitas, tolerância a contrações em inglês e comparação exata para ordenar/montar frases. Sem “pontuação mágica”.
- **Escrita, discursiva e fala:** correção por **rubrica de autoavaliação guiada** (o app mostra modelo e critérios, o estudante marca o que realmente atendeu; a nota é a proporção de critérios). O app **não** finge avaliar estilo ou pronúncia automaticamente.
- **Microfone/escuta:** o reconhecimento de voz do navegador (quando disponível) apenas **transcreve** a fala; não há análise acústica de pronúncia. As atividades de pronúncia são de identificação/consciência fonológica, não diagnóstico de sotaque. **Nenhum áudio é gravado ou armazenado.**
- **Voz (TTS):** usa `speechSynthesis` do navegador, adaptada ao idioma ativo; vozes e qualidade variam por sistema. Em mandarim, o pinyin está sempre visível como apoio.
- **Sem backend, sem conta, sem pagamentos:** tudo fica no `localStorage` deste navegador (`aoba.state.v1`). Backup/importação em JSON continua disponível em Ajustes.

---

## Dados, privacidade e limites

- **Tudo fica no seu navegador**, na chave `aoba.state.v1` do `localStorage`. Não há backend, conta, login, analytics nem envio de dados.
- **Migração:** quem já usava a versão anterior tem o progresso de `falai.state.v1` copiado automaticamente para `aoba.state.v1`.
- **Áudio não é gravado nem armazenado.** O reconhecimento de voz (quando disponível) é feito pelo próprio navegador; nada é enviado por este app.
- **O modo demo é seguro:** `?demo=1` só carrega a demonstração se não existir um plano salvo ou se o plano existente já for demo. Ele nunca sobrescreve um progresso real; nesse caso, avisa e ignora.
- **Limpar os dados do navegador apaga o progresso.** Para guardar, use “Exportar backup” em Ajustes e depois “Importar backup”.
- **Reconhecimento de voz:** usa a Web Speech API (Chrome/Edge; costuma precisar de internet e permissão de microfone). Se não existir ou for bloqueado, o app oferece “Já repeti em voz alta” ou digitar a resposta — nenhuma atividade fica travada.
- **Voz (TTS):** usa `speechSynthesis` do navegador; as vozes e a qualidade variam conforme o sistema. O seletor de ritmo está em Ajustes.
- **Marca e conteúdo são fictícios** (produto, planos e preços da landing fazem parte de um protótipo/estudo de produto). Os botões de plano levam ao app; não há checkout nem cobrança reais.
- **Currículo e trilha legada:** o novo currículo segue o nível do idioma ativo (Inglês A0–C2, Espanhol A1–C2, Mandarim HSK 1–6) e não mistura idiomas. A antiga trilha fixa de 5 unidades de Inglês continua acessível em `#trilha-antiga`; o “ponto de partida” do onboarding é um rótulo de perfil, não um teste que pula conteúdo.

---

## Estrutura de arquivos

```
index.html                  Landing page
app.html                    Shell do app (sidebar, topbar, main, overlay de foco, onboarding)
assets/
  favicon.svg               Símbolo AOBA (tile azul + A em chevron + onda ciano)
  css/
    base.css                Tokens, reset, botões, chips, ícones, animações e reduced-motion
    landing.css             Estilos da landing
    app.css                 Shell, sidebar, topbar, onboarding, início, trilha
    pages.css               Conversar, revisão, progresso, ajustes, modal, toast, responsivo
    player.css              Overlay de foco: lição, prova de fala, conversa, conclusão
    expand.css              Expansão: notas de aula, players de questão, provas, SRS, resultados
    expand-views.css        Expansão: início, idiomas, trilha, áreas, provas, exames, revisão, progresso
  js/
    icons.js                Símbolo/wordmark AOBA, biblioteca de ícones SVG e hydrate de [data-icon]
    landing.js              Interações da landing (menu, reveal, demo de diagnóstico, planos)
    data.js                 Objetivos, níveis, diagnóstico, dicas, conquistas
    data/u1.js … u5.js      Unidades legadas: lições, exercícios, provas de fala e vocabulário
    data/scenarios-a.js, scenarios-b.js   Seis cenários de conversa
    store.js                Estado legado em localStorage, progresso, SRS, conquistas, demo, import/export
    expand-store.js         Wrapper do store + estado multilíngue independente (langs.en/es/zh), metas, revisão, provas
    app-core.js             window.AOBA: DOM, toast, modal, TTS, reconhecimento, formatação
    app-onboarding.js       Fluxo de onboarding + diagnóstico
    app-lesson.js           Player de lição e helpers do modo foco
    app-challenge.js        Player da prova de fala
    app-convo.js            Player de conversa
    app-views.js            Chrome, router, início, trilha, boot (base legada)
    app-pages.js            Lista de conversas + revisão espaçada
    app-pages2.js           Progresso + ajustes
    expand-core.js          Helpers da expansão, metadados de tipos, TTS/ESC multi-idioma, cards de recomendação
    expand-quiz.js          Motor de aula, prática, prova/simulado, revisão SRS e correção guiada
    expand-exams.js         Views Provas e Preparação para exames
    expand-views-lang.js    View Meus idiomas
    expand-views-home.js    Novo início
    expand-views-curriculum.js  Views Trilha e Áreas
    expand-views-review.js  Central de Revisão
    expand-views-progress.js    Progresso e domínio
    expand-shell.js         Roteador/chrome finais e ações globais [data-ax]
    content/
      bank-core.js          Registro do banco, construtores de questões, normalização e correção
      bank-build.js         Vocabulário derivado do léxico, seleção, provas, aulas e estatísticas
      languages.js          Configuração dos 3 idiomas (níveis, moedas, sotaques, etc.)
      author.js             Atalhos de autoria de aulas (A.lesson)
      en-a0.js … en-c2.js   Currículo de Inglês por nível CEFR
      en-areas.js           Aulas/questões das 20 áreas de Inglês
      en-prep.js            Preparação autoral Cambridge/IELTS/TOEFL iBT/DET
      es-a1.js … es-c2.js   Currículo de Espanhol por nível CEFR
      zh-hsk1.js … zh-hsk6.js   Currículo de Mandarim por nível HSK
      zh-extra-notes.js     Notas extras de caracteres e HSK
      build-sentences.js    Questões de construção de frases (order/build)
      exams.js              Geração das provas de assunto/unidade/nível/área/simulado/preparação
tests/
  bank-sandbox.js           Carrega o banco em Node (sandbox) na ordem do app.html
  integrity.js              Testes de integridade do banco, provas, wiring, store, SRS e idiomas
  pw-browser.js             Helper de lançamento do Chrome/Playwright
  functional.js             Teste funcional de ponta a ponta (Playwright)
  smoke.js                  Teste de fumaça visual/funcional das rotas (Playwright)
```

Ordem dos scripts em `app.html` (importa — são scripts clássicos, sem módulos):

`icons.js` → `data.js` → `data/u1..u5.js` → `data/scenarios-a.js` → `data/scenarios-b.js` → `content/bank-core.js` → `content/bank-build.js` → `content/languages.js` → `content/author.js` → `content/en-a0..c2.js` → `content/en-areas.js` → `content/en-prep.js` → `content/es-a1..c2.js` → `content/zh-hsk1..hsk6.js` → `content/zh-extra-notes.js` → `content/build-sentences.js` → `content/exams.js` → `store.js` → `expand-store.js` → `app-core.js` → `app-onboarding.js` → `app-lesson.js` → `app-challenge.js` → `app-convo.js` → `app-views.js` → `app-pages.js` → `app-pages2.js` → `expand-core.js` → `expand-quiz.js` → `expand-exams.js` → `expand-views-lang.js` → `expand-views-home.js` → `expand-views-curriculum.js` → `expand-views-review.js` → `expand-views-progress.js` → `expand-shell.js`

---

## Testes feitos

Fluxos verificados de ponta a ponta em Chrome headless (via Playwright), em **desktop (1440×960 / 1280×860)**, **tablet (768×1024)** e **celular (390×844, 375×812, 320×568)**, tanto por servidor local quanto por `file://`, sem erros de console:

- **Landing:** marca e fontes carregadas, menu mobile, abas “como funciona”, alternância mensal/anual, FAQ, âncoras, demo de pronúncia do herói, reveal ao rolar, links para o app, sem rolagem horizontal em 320–1440px.
- **Onboarding:** fluxo completo (5 passos + diagnóstico) e caminho de pular diagnóstico; layout em 320px, 390px e 768px.
- **Demo:** carga via `?demo=1`, banner, lição aberta, `?demo=1` sobre estado real (não sobrescreve).
- **Lição:** ouvir, escolher, montar frase, falar (fallback sem microfone) e tela de conclusão.
- **Prova de fala:** intro, rota digitada, revisão com critérios, conclusão e desbloqueio da próxima unidade.
- **Conversa:** cenário completo, feedback por turno, resultado e registro de estatísticas.
- **Revisão:** sessão inteira até o resumo, “tudo em dia”, saída com confirmação.
- **Progresso e Ajustes:** salvar perfil, toggles, exportar backup (`aoba-backup-*.json`), importar backup (válido e inválido), carregar demo e recomeçar do zero.
- **Migração:** estado salvo em `falai.state.v1` é levado para `aoba.state.v1` sem perder o nome/progresso.
- **Responsividade:** sem rolagem horizontal em nenhuma tela do app nem nos players em 320, 375, 390, 430, 768, 1024, 1280 e 1440px; navegação inferior no celular/tablet.

### Testes automatizados da expansão

- **`node tests/integrity.js`** — valida metas de conteúdo, IDs únicos, campos obrigatórios, cobertura dos 20 formatos, todas as áreas, provas sem encurtamento, wiring de scripts/CSS no `app.html`, store/SRS, independência de idiomas, critérios de domínio e recomendações. Resultado: **0 falhas, 0 avisos**. Gera `tests/integrity-report.json` (artefato sob demanda).
- **`node tests/functional.js`** — navegador real: onboarding novo, prática com todos os formatos nos 3 idiomas (Inglês 19, Espanhol 19, Mandarim 23), áudio e fala com rubrica, rascunho/retomada de prova, mobile sem overflow, `file://` e zero erros de console. Resultado: **23/23 PASS**.
- **`node tests/smoke.js`** — fumaça das 11 rotas, troca de idioma, aula, prova com mapa e rascunho, resultado, gabarito, revisão SRS, progresso e mobile, com capturas de tela. Resultado: **28/28 PASS**.
- **`node tests/bank-sandbox.js`** — imprime as contagens reais do banco por idioma e por tipo de questão.
- **Pré-requisitos dos testes de navegador:** servidor local em `http://127.0.0.1:4173` (ou `AOBA_BASE`), Playwright (`playwright-core`/`playwright`) e Chrome/Chromium (ou `AOBA_CHROME`). Os testes funcionais foram executados em Chrome headless; o teste de integridade roda só com Node.js.

---

## Próximos passos possíveis

- Teste real de microfone em Chrome/Edge com permissão de voz (a transcrição depende do navegador)
- Mais cenários de conversa e variações de resposta
- Adaptar a trilha ao ponto de partida (pular unidades já dominadas, se o produto quiser)
- Áudio gravado (com consentimento) para comparar sua pronúncia com o modelo
- Sincronização opcional entre dispositivos e conta de usuário (exigiria backend)
- PWA instalável com cache offline
- Trocar as URLs/repositório `falai` por um domínio/repositório com o nome AOBA, se desejado
- Ampliar o banco com mais questões autorais (hoje 1.818 autorais + 2.714 derivadas do léxico) e revisão pedagógica por professores nativos
- Adicionar mais exames de preparação para Espanhol (DELE/SIELE) e Mandarim (HSK oficial não afiliado)
