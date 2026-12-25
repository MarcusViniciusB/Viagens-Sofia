# 🗺️ Nosso Mapa de Minas — Diário de Viagens

Aplicação web interativa em estilo **cartoon / diorama 2.5D** desenvolvida para planejar roteiros, acompanhar o progresso de exploração e guardar memórias e fotos de viagens por **Minas Gerais**.

---

## ✨ Funcionalidades Principais

### 🧊 Mapa Vetorial Interativo (Visão 2.5D e 2D)
- **Diorama 100% Vetorial (SVG):** Mapa ilustrado de Minas Gerais com extrusão 3D em terracota, relevo, rios principais (*São Francisco, Rio Grande & Lago de Furnas, Rio Doce e Jequitinhonha*), rotas turísticas pontilhadas, nuvens animadas e rosa dos ventos.
- **Alternância 2.5D / 2D:** Botão dedicado para alternar entre a perspectiva inclinada de diorama (`Visão 2.5D`) e a vista cartográfica plana (`Visão 2D`).
- **Zoom & Pan de Alta Nitidez:** Navegação fluida (`0.6x` a `6.0x`) redimensionando o vetor sem perda de qualidade, com suporte a:
  - Scroll do mouse focado na posição do cursor e arraste (*drag*).
  - Gestos *touch* em celulares e tablets (arraste com 1 dedo e pinça com 2 dedos).
  - Controles flutuantes para aproximar (`+`), afastar (`−`) e centralizar o mapa (`🎯`).

### 📍 Catálogo de Destinos & Lugares Personalizados
- **36 Destinos Mineiros Pré-cadastrados:** Curadoria inicial distribuída pelas principais regiões turísticas (*BH e Entorno, Cidades Históricas, Estrada Real / Jequitinhonha, Capitólio e Canastra, Sul de Minas e Mantiqueira, Zona da Mata, Serra do Cipó, Triângulo e Alto Paranaíba* e *Norte de Minas*), incluindo destaques do que fazer e distância rodoviária a partir de Belo Horizonte.
- **Adicionar Novos Lugares no Mapa:** Modo interativo que permite clicar em qualquer ponto do mapa para cadastrar um destino personalizado, com:
  - Estimativa automática da distância em relação a BH (editável).
  - Seletor com **10 ícones cartoon SVG** (*igreja, cânion, montanha, museu, cidade, cachoeira, águas termais, queijo, gruta/caverna e Maria Fumaça*).
  - Definição de nome, região, status inicial e destaques turísticos.
  - Opção de exclusão para lugares personalizados.

### 🗂️ Múltiplos Mapas Independentes
- **Vários Mapas no Mesmo App:** Crie e alterne entre diferentes mapas (ex.: *"Eu & Sofia"*, *"Família"*, *"Amigos"*).
- **Isolamento Completo de Dados:** Cada mapa possui seu próprio emoji, nome, descrição, estatísticas de exploração, status das cidades, anotações do diário, lugares adicionados e galeria de fotos.
- **Gerenciamento Completo:** Criação, troca rápida pelo cabeçalho, edição de nome/emoji/descrição e exclusão de mapas.

### 📖 Diário de Viagens & Progresso de Exploração
- **Status de Viagem:** Marque cada destino como **🗺️ Ainda não**, **⭐ Quero ir** (*wishlist*) ou **🏆 Visitado!**.
- **Celebração Visual:** Ao marcar um destino como visitado, o site dispara uma animação de **confetes** em tela cheia e notificações *toast*.
- **Painel de Estatísticas:** Cabeçalho com contador de cidades visitadas, quantidade de destinos na lista *"Quero ir"* e barra de progresso percentual da exploração.
- **Registro de Memórias:**
  - 📅 **Data da viagem**
  - 💖 **Avaliação de 1 a 5 corações**
  - ✍️ **Campo de memórias e anotações** com salvamento automático (*auto-save* com indicador `✓ Salvo!`).

### 📸 Galeria de Fotos & Lightbox
- **Upload Múltiplo com Compressão Automática:** Envio de uma ou várias fotos por destino com redimensionamento e compressão direto no navegador via `Canvas API` (máx. `800px`, JPEG `72%`), garantindo leveza e rapidez na sincronização.
- **Legendas e Organização:** Edição individual de legendas para cada foto e remoção rápida.
- **Visualizador Lightbox:** Modal em tela cheia para ampliar as fotos da viagem, com contador e navegação entre imagens anterior/próxima.

### 📋 Lista Lateral, Busca, Filtros e Google Maps
- **Gaveta de Lista & Distâncias:** Painel retrátil listando todas as cidades com ícones, região, badges de status, contador de fotos e distância em `km` a partir de BH.
- **Busca e Filtros Sincronizados:**
  - Busca em tempo real por **nome da cidade** ou **região** (filtra a lista e destaca automaticamente os pinos correspondentes no mapa).
  - Filtros rápidos por status: *Todos*, *Visitadas*, *Quero ir* e *Ainda não*.
  - Ordenação por: *🚗 Mais perto de BH*, *🛣️ Mais longe de BH*, *🔤 Ordem Alfabética (A-Z)* ou *🗺️ Por Região*.
- **Rotas no Google Maps:** Botão direto na lista e no painel do destino para abrir a rota rodoviária até a cidade ou atração turística no Google Maps.

### ☁️ Sincronização em Tempo Real & Modo Offline-First
- **Cache Local Instantâneo (`localStorage`):** Todos os dados são salvos localmente por mapa, permitindo uso imediato mesmo sem conexão com a internet (**Modo Local**).
- **Sincronização na Nuvem (`Firebase Firestore`):** Atualização automática e em tempo real entre dispositivos conectados, acompanhada por indicadores visuais de status (`🟢 Sincronizado`, `🟡 Salvando...` e `🟠 Modo Local`).

### 🔐 Controle de Acesso
- **Tela de Login:** Overlay inicial protegido por senha (com suporte a múltiplas senhas configuráveis), validação com feedback animado, sessão persistida no dispositivo e botão `🚪 Sair` para encerrar o acesso.

---

## 📁 Estrutura do Projeto

```text
├── index.html              # Estrutura principal da interface, mapa SVG, painéis e modais
├── css/
│   └── styles.css          # Estilos cartoon, animações, perspectiva 2.5D e pinos do mapa
└── js/
    ├── tailwind-config.js  # Paleta de cores temática (creme, terracota, ouro, serra, céu) e fontes
    ├── config.js           # Constantes globais, senhas de acesso, limites de zoom e mapas padrão
    ├── data-places.js      # Base de dados das 36 cidades/destinos turísticos iniciais de MG
    ├── icons.js            # Biblioteca de ícones vetoriais cartoon (SVG)
    ├── state.js            # Estado reativo global da aplicação e referências de DOM
    ├── storage.js          # Persistência em LocalStorage, múltiplos mapas e ponte com a nuvem
    ├── firebase-sync.js    # Integração opcional em tempo real com Firebase Firestore
    ├── map-engine.js       # Motor de zoom, pan, gestos touch, projeção 2.5D e renderização de pinos
    ├── photos.js           # Upload, compressão de imagens via Canvas e modal Lightbox
    ├── ui.js               # Login, gaveta de lista, busca/filtros, diário, modais e confetes
    └── app.js              # Inicialização geral da aplicação
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 & SVG Vetorial** — Interface semântica e cartografia ilustrada de alta definição.
- **Tailwind CSS (CDN) + CSS3 Customizado** — Estilização *cartoon* responsiva, transições 2.5D e animações.
- **JavaScript (Vanilla ES6+)** — Arquitetura modular sem dependência de frameworks pesados.
- **HTML5 Canvas API** — Compressão client-side de fotografias e animação de confetes.
- **Web Storage API (`localStorage`)** — Funcionamento *offline-first* e persistência de sessão.
- **Firebase Firestore** — Sincronização em nuvem em tempo real entre dispositivos.

---

## 🚀 Como Executar e Personalizar

1. **Executar localmente:**
   - Basta abrir o arquivo `index.html` em qualquer navegador moderno ou utilizar uma extensão como *Live Server* / hospedar gratuitamente via **GitHub Pages** (necessário protocolo `http://` ou `https://` caso queira a sincronização com o Firebase ativa via ES Modules).
2. **Personalizar cidades fixas:**
   - Edite a constante `INITIAL_PLACES` em `js/data-places.js`.
3. **Configurar senhas ou mapas iniciais:**
   - Ajuste `AUTH_PASSWORDS` e `DEFAULT_MAPS` em `js/config.js`.
