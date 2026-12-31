# AOBA — Menos XP, mais conversa.

Site estático de um produto fictício (mas funcional) de inglês **focado em fala para brasileiros**: você fala desde o primeiro dia, treina situações reais, recebe **uma correção por vez** e acompanha o progresso em “consigo fazer” — sem vidas, sem energia, sem XP.

O projeto tem duas partes:

- **Landing page** (`index.html`) — a apresentação do produto, com páginas de vendas, planos, FAQ e CTAs que levam ao app.
- **App** (`app.html`) — o produto em si: onboarding com diagnóstico, trilha de 5 unidades, lições de fala, provas de fala, treinador de conversa, revisão espaçada, progresso e ajustes.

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
| `#inicio` | Início (missão do dia, plano, “consigo fazer”) |
| `#trilha` | Trilha (5 unidades, 15 etapas) |
| `#conversar` | Treinador de conversa (6 cenários) |
| `#revisao` | Revisão espaçada (flashcards) |
| `#progresso` | Progresso, gráfico de 7 dias, conquistas |
| `#ajustes` | Perfil, preferências, backup e reset |

Exemplos: `app.html?demo=1#conversar`, `app.html?demo=1#revisao`, `app.html#trilha`.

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

## Dados, privacidade e limites

- **Tudo fica no seu navegador**, na chave `aoba.state.v1` do `localStorage`. Não há backend, conta, login, analytics nem envio de dados.
- **Migração:** quem já usava a versão anterior tem o progresso de `falai.state.v1` copiado automaticamente para `aoba.state.v1`.
- **Áudio não é gravado nem armazenado.** O reconhecimento de voz (quando disponível) é feito pelo próprio navegador; nada é enviado por este app.
- **O modo demo é seguro:** `?demo=1` só carrega a demonstração se não existir um plano salvo ou se o plano existente já for demo. Ele nunca sobrescreve um progresso real; nesse caso, avisa e ignora.
- **Limpar os dados do navegador apaga o progresso.** Para guardar, use “Exportar backup” em Ajustes e depois “Importar backup”.
- **Reconhecimento de voz:** usa a Web Speech API (Chrome/Edge; costuma precisar de internet e permissão de microfone). Se não existir ou for bloqueado, o app oferece “Já repeti em voz alta” ou digitar a resposta — nenhuma atividade fica travada.
- **Voz (TTS):** usa `speechSynthesis` do navegador; as vozes e a qualidade variam conforme o sistema. O seletor de ritmo está em Ajustes.
- **Marca e conteúdo são fictícios** (produto, planos e preços da landing fazem parte de um protótipo/estudo de produto). Os botões de plano levam ao app; não há checkout nem cobrança reais.
- **Trilha fixa:** as 5 unidades são iguais para todo mundo e sempre começam pela Unidade 1. O “ponto de partida” é um rótulo de perfil, não um teste que pula conteúdo.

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
  js/
    icons.js                Símbolo/wordmark AOBA, biblioteca de ícones SVG e hydrate de [data-icon]
    landing.js              Interações da landing (menu, reveal, demo de diagnóstico, planos)
    data.js                 Objetivos, níveis, diagnóstico, dicas, conquistas
    data/u1.js … u5.js      Unidades: lições, exercícios, provas de fala e vocabulário
    data/scenarios-a.js, scenarios-b.js   Seis cenários de conversa
    store.js                Estado em localStorage, progresso, SRS, conquistas, demo, import/export
    app-core.js             window.AOBA: DOM, toast, modal, TTS, reconhecimento, formatação
    app-onboarding.js       Fluxo de onboarding + diagnóstico
    app-lesson.js           Player de lição e helpers do modo foco
    app-challenge.js        Player da prova de fala
    app-convo.js            Player de conversa
    app-views.js            Chrome, router, início, trilha, boot
    app-pages.js            Lista de conversas + revisão espaçada
    app-pages2.js           Progresso + ajustes
```

Ordem dos scripts em `app.html` (importa — são scripts clássicos, sem módulos):

`icons.js` → `data.js` → `data/u1..u5.js` → `data/scenarios-a.js` → `data/scenarios-b.js` → `store.js` → `app-core.js` → `app-onboarding.js` → `app-lesson.js` → `app-challenge.js` → `app-convo.js` → `app-views.js` → `app-pages.js` → `app-pages2.js`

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

---

## Próximos passos possíveis

- Teste real de microfone em Chrome/Edge com permissão de voz (a transcrição depende do navegador)
- Mais cenários de conversa e variações de resposta
- Adaptar a trilha ao ponto de partida (pular unidades já dominadas, se o produto quiser)
- Áudio gravado (com consentimento) para comparar sua pronúncia com o modelo
- Sincronização opcional entre dispositivos e conta de usuário (exigiria backend)
- PWA instalável com cache offline
- Trocar as URLs/repositório `falai` por um domínio/repositório com o nome AOBA, se desejado
