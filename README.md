# 🗺️ Mappins — Guia do Projeto & Contexto para IA

> **Versão atual:** `2.7.12`  
> **Repositório:** `MarcusViniciusB/Viagens-Sofia` (branch `main`, deploy estático via GitHub Pages)  
> **Firebase Project:** `viagens-9fbcb` (`authDomain: viagens-9fbcb.firebaseapp.com`)  
> **Visão:** A ideia é que o projeto evolua para virar um **produto**.

Este README foi estruturado para **reduzir o custo de tokens em novos chats**. Ao iniciar uma nova conversa, peça para a IA ler apenas este arquivo antes de mexer no código.

---

## 🤖 Instruções Obrigatórias para a IA (Novo Chat)

### 1. Regra de Versionamento (`XX.YY.ZZ`)
**Toda alteração no código deve incrementar a versão** seguindo exatamente o padrão `XX.YY.ZZ`:
- **`XX`** — Atualizações significativas / mudanças de arquitetura
- **`YY`** — Novas funcionalidades (zera `ZZ`)
- **`ZZ`** — Correções de bugs e pequenos ajustes

**Onde atualizar a versão em toda entrega de código:**
1. `js/config.js` → `const APP_VERSION = "XX.YY.ZZ";`
2. `index.html` → badge `#app-version-badge` (`Versão XX.YY.ZZ`)
3. `index.html` → query string `?v=XX.YY.ZZ` em **`styles.css`** e em **todos os `<script src="js/..."></script>`** (obrigatório para evitar cache antigo no navegador/celular).

### 2. Fluxo de Git & Validação
- Sempre validar a sintaxe dos arquivos JS alterados antes de commitar:
  ```bash
  node --check js/arquivo.js
  ```
- Sempre fazer **commit e push para `origin main`** ao concluir alterações (o usuário testa direto pelo GitHub Pages).
- Os arquivos têm histórico com terminações mistas (`CRLF`/`LF`). Ao editar blocos grandes em `index.html`, `js/storage.js` ou `js/ui.js`, prefira edições pequenas e direcionadas.

### 3. Mapa Rápido de Arquivos (evite ler arquivos desnecessários)
| Arquivo | Responsabilidade | Onde mexer para... |
|---|---|---|
| `index.html` | Layout, SVG do mapa de MG, barra superior, todos os modais e login | UI de login/cadastro, modal de mapas, modal Admin, aviso de efeitos, `?v=` |
| `css/styles.css` | Estilo cartoon, pinos, clusters, animações e regras de GPU mobile | Bugs visuais/zoom/pan no celular, estilos de pinos |
| `js/config.js` | `APP_VERSION`, limites de zoom, `DEFAULT_MAPS = []` | Atualizar versão |
| `js/state.js` | Variáveis globais (`placesMap`, `mapsList`, `currentMapId`, `currentAuthUser`, `isTempSession`) | Novo estado global |
| `js/firebase-sync.js` | Firebase Auth (`inMemoryPersistence`), Firestore (`mapas`, `usuarios`, `usernames`), convites e métricas Admin | Login, cadastro, regras de nuvem, convites, métricas Admin |
| `js/storage.js` | `localStorage` isolado por `uid`, CRUD de mapas, onboarding do 1º mapa, solicitações de entrada | Lista de mapas, chave de 6 dígitos, aceitar/negar solicitações |
| `js/ui.js` | `initAuthGate()`, erros de Auth, pop-up de efeitos visuais, painel Admin, lista lateral, diário | Fluxo de login/cadastro, botão/modal Admin, pop-up de aviso |
| `js/photos.js` | Upload/compressão Canvas (`800px` JPEG `0.72`), metadados de dono, lightbox | Galeria de fotos e permissões de visualização |
| `js/map-engine.js` | Pan/zoom, projeção dos pinos em screen-space (`#pins-layer`), clusters | Performance e alinhamento de pinos/clusters no mapa |
| `js/app.js` | Inicialização síncrona da UI (dados só carregam após Auth ou Modo Visitante) | Ordem de boot |
| `firestore.rules` | Regras de segurança do Firestore (publicar manualmente no Firebase Console quando alterado) | Permissões de leitura/escrita |

*Outros módulos independentes (só leia se a tarefa for sobre eles):* `js/states/registry.js`, `js/states/mg.js`, `js/states/sp.js`, `js/states/rj.js`, `js/states/es.js`, `js/states/pr.js`, `js/states/sc.js`, `js/states/rs.js`, `js/states/go.js`, `js/states/df.js`, `js/states/mt.js`, `js/states/ms.js`, `js/brazil-selector.js`, `js/navigation.js`, `js/city-visibility.js`, `js/data-places.js`, `js/icons.js`, `js/place-photos.js`, `js/hotels.js`, `js/calculator.js`, `js/retrospective.js`, `js/graphics-settings.js`, `js/vehicle.js`, `js/exploration.js`, `js/tailwind-config.js`.

---

## 🏗️ Arquitetura Atual & Regras Críticas

### 🔐 Autenticação & Sessão
- **Firebase Authentication** (E-mail/Senha + Google + Redefinição de senha) + **Modo Visitante** (demonstração local sem salvar).
- **Persistência em memória (`inMemoryPersistence`)**: exige login toda vez que o site é aberto ou recarregado.
- **Nome de usuário único**: reservado na coleção `usernames/{usernameLower}` (`3–20` chars `[a-zA-Z0-9._-]`) antes de finalizar o cadastro; salvo também em `user.displayName`.
- **Cache local isolado**: todas as chaves do `localStorage` usam o `uid` do usuário (`getUserStorageScope()` em `js/storage.js`).

### 🗺️ Mapas Compartilháveis & Convites
- **Sem mapas padrão fixos**: contas novas e Modo Visitante começam com `mapsList = []` e abrem obrigatoriamente o modal de criação/entrada no 1º mapa (`openMapsModal(true)`).
- **Chave de 6 dígitos**: todo mapa criado gera um ID alfanumérico de 6 caracteres (ex.: `M83HA5`), salvo em `mapas/{inviteCode}`.
- **Solicitações de entrada**:
  - Usuário digita a chave de 6 dígitos → cria `mapas/{mapId}/solicitacoes/{uid}` (`status: "pending"`).
  - Dono do mapa (`ownerUid`) vê notificação em tempo real com **Aceitar** (adiciona em `memberUids` e `members`) ou **Negar**.
  - Membros aceitos podem editar o mapa, cidades, orçamentos, e **adicionar/remover fotos**.

### 📊 Painel Admin
- Exclusivo para o usuário cujo nome de usuário é **`admin`** (`usernames/admin` + `user.displayName`).
- Botão **`📊 Admin`** na barra superior abre `#admin-modal` com contagem de usuários, mapas, cidades marcadas/visitadas, fotos (com tamanho estimado em MB) e orçamentos.
- Protegido no servidor via função `isAdmin()` em `firestore.rules`.

### 📱 Cuidados Visuais no Mobile (Chrome Android)
- `#pan-zoom-layer` usa `will-change: transform` **sem** `backface-visibility: hidden`.
- O `filter: drop-shadow(...)` em `#mg-3d-base` (que usa `clip-path`) é restrito a desktop (`@media (hover: hover) and (pointer: fine)`), pois no Skia/Android recorta a metade inferior do mapa verde.
- Durante pan puro, apenas `#pins-layer` move com `translate3d(panX, panY, 0)` (sem recalcular 80+ pinos a cada frame).
- Pop-up `#gfx-warning-modal` avisa sobre possíveis bugs de efeitos visuais na entrada (com checkbox *"Não mostrar esta mensagem novamente"* salvo em `nosso_mapa_gfx_warning_dismissed_v1`).

---

## 🔥 Lembrete Firebase Console
Sempre que `firestore.rules` for modificado, copie o conteúdo para:  
**Firebase Console → Firestore Database → Rules → Publicar**.
