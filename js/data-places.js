// =====================================================================
// DADOS DOS 82 DESTINOS TURÍSTICOS DE MINAS GERAIS (distBH em km)
// Para editar ou adicionar cidades fixas no mapa, basta alterar esta lista.
// =====================================================================

const BH_COORDS = { x: 48.6, y: 54.0 };

// 82 destinos turísticos de Minas Gerais.
// distBH: distância rodoviária aproximada em quilômetros.
// x e y: posições percentuais no mapa ilustrado.

const INITIAL_PLACES = [
    // BH e Entorno
    { id: "belo-horizonte", name: "Belo Horizonte", region: "BH e Entorno", distBH: 0, icon: "city", priority: true, x: 48.6, y: 54.0, highlights: "Lagoa da Pampulha, Mercado Central, Praça da Liberdade, mirantes e botecos tradicionais." },
    { id: "brumadinho-inhotim", name: "Brumadinho / Inhotim", mapsQuery: "Instituto Inhotim, Brumadinho, MG, Brasil", region: "BH e Entorno", distBH: 60, icon: "museum", priority: true, x: 44.2, y: 57.5, highlights: "Arte contemporânea e jardim botânico." },
    { id: "serra-do-cipo", name: "Serra do Cipó / Santana do Riacho", mapsQuery: "Serra do Cipó, Santana do Riacho, MG, Brasil", region: "BH e Entorno", distBH: 100, icon: "waterfall", priority: true, x: 52.6, y: 46.2, highlights: "Parque Nacional, Cachoeira Grande, Véu da Noiva, cânions e trilhas." },
    { id: "sabara", name: "Sabará", region: "BH e Entorno", distBH: 25, icon: "church", x: 50.8, y: 52.8, highlights: "Igreja de Nossa Senhora do Ó, Teatro Municipal e Festival da Jabuticaba." },
    { id: "caete-piedade", name: "Caeté / Serra da Piedade", mapsQuery: "Santuário Basílica de Nossa Senhora da Piedade, Caeté, MG, Brasil", region: "BH e Entorno", distBH: 50, icon: "mountain", x: 53.5, y: 52.0, highlights: "Santuário da Piedade e vista panorâmica das montanhas." },
    { id: "cordisburgo-maquine", name: "Cordisburgo / Gruta de Maquiné", mapsQuery: "Gruta de Maquiné, Cordisburgo, MG, Brasil", region: "BH e Entorno", distBH: 120, icon: "cave", x: 44.8, y: 41.8, highlights: "Gruta de Maquiné e Museu Casa Guimarães Rosa." },
    { id: "sete-lagoas", name: "Sete Lagoas", region: "BH e Entorno", distBH: 72, icon: "cave", x: 45.4, y: 46.8, highlights: "Gruta Rei do Mato, Serra de Santa Helena e Lagoa Paulino." },
    { id: "lagoa-santa", name: "Lagoa Santa", region: "BH e Entorno", distBH: 38, icon: "cave", x: 49.7, y: 48.4, highlights: "Lagoa Central, Gruta da Lapinha e paisagens naturais." },
    { id: "para-de-minas", name: "Pará de Minas", region: "BH e Entorno", distBH: 90, icon: "city", x: 40.4, y: 53.0, highlights: "Parque do Bariri, patrimônio religioso e culinária mineira." },
    { id: "curvelo", name: "Curvelo", region: "BH e Entorno", distBH: 170, icon: "church", x: 47.2, y: 36.3, highlights: "Basílica de São Geraldo, festas tradicionais e cerrado mineiro." },

    // Cidades Históricas
    { id: "ouro-preto", name: "Ouro Preto", region: "Cidades Históricas", distBH: 98, icon: "church", priority: true, x: 53.6, y: 59.4, highlights: "Igrejas barrocas de Aleijadinho, Praça Tiradentes e ladeiras de pedra." },
    { id: "mariana", name: "Mariana", region: "Cidades Históricas", distBH: 115, icon: "church", x: 57.6, y: 59.0, highlights: "Primeira capital de Minas, Mina da Passagem e Praça Minas Gerais." },
    { id: "congonhas", name: "Congonhas", region: "Cidades Históricas", distBH: 80, icon: "monument", x: 49.2, y: 62.2, highlights: "Santuário do Bom Jesus de Matosinhos e os 12 Profetas de Aleijadinho." },
    { id: "tiradentes", name: "Tiradentes", region: "Cidades Históricas", distBH: 190, icon: "church", priority: true, x: 50.4, y: 69.0, highlights: "Gastronomia mineira, Serra de São José e charme colonial." },
    { id: "sao-joao-del-rei", name: "São João del-Rei", region: "Cidades Históricas", distBH: 185, icon: "train", priority: true, x: 46.6, y: 67.8, highlights: "Maria Fumaça, Igreja de São Francisco e tradições históricas." },
    { id: "lavras-novas", name: "Lavras Novas", region: "Cidades Históricas", distBH: 115, icon: "mountain", x: 53.0, y: 62.4, highlights: "Vilarejo romântico, mirantes, cachoeiras e lareiras." },
    { id: "santa-barbara-caraca", name: "Santa Bárbara / Caraça", mapsQuery: "Santuário do Caraça, Catas Altas, MG, Brasil", region: "Cidades Históricas", distBH: 105, icon: "church", x: 57.2, y: 52.8, highlights: "Santuário do Caraça, lobo-guará e mel artesanal." },
    { id: "bichinho", name: "Bichinho / Prados", mapsQuery: "Bichinho, Prados, MG, Brasil", region: "Cidades Históricas", distBH: 200, icon: "city", x: 54.0, y: 70.0, highlights: "Casa Torta, ateliês de artesanato, móveis e gastronomia." },
    { id: "barbacena", name: "Barbacena", region: "Cidades Históricas", distBH: 170, icon: "church", x: 58.0, y: 67.2, highlights: "Tradição das flores, igrejas e patrimônio histórico." },
    { id: "itabirito", name: "Itabirito", region: "Cidades Históricas", distBH: 57, icon: "mountain", x: 51.2, y: 57.2, highlights: "Pico do Itabirito, pastel de angu, casario histórico e cachoeiras." },
    { id: "glaura", name: "Glaura", mapsQuery: "Glaura, Ouro Preto, MG, Brasil", region: "Cidades Históricas", distBH: 75, icon: "church", x: 52.0, y: 58.6, highlights: "Distrito histórico de Ouro Preto, Matriz de Santo Antônio, cachoeiras e tranquilidade." },
    { id: "sao-bartolomeu", name: "São Bartolomeu", mapsQuery: "São Bartolomeu, Ouro Preto, MG, Brasil", region: "Cidades Históricas", distBH: 82, icon: "church", x: 52.8, y: 58.2, highlights: "Distrito histórico de Ouro Preto famoso pela goiabada cascão, doces artesanais e Matriz de São Bartolomeu." },

    // Estrada Real / Jequitinhonha
    { id: "diamantina", name: "Diamantina", region: "Estrada Real / Jequitinhonha", distBH: 295, icon: "church", priority: true, x: 54.6, y: 33.2, highlights: "Vesperata, Casa de Chica da Silva e Passadiço da Glória." },
    { id: "serro", name: "Serro", region: "Estrada Real / Jequitinhonha", distBH: 230, icon: "cheese", x: 58.6, y: 38.6, highlights: "Queijo Minas Artesanal e casario colonial." },
    { id: "milho-verde", name: "Milho Verde", region: "Estrada Real / Jequitinhonha", distBH: 260, icon: "waterfall", x: 56.2, y: 36.2, highlights: "Igreja do Rosário, Cachoeira do Moinho e pôr do sol." },
    { id: "conceicao-do-mato-dentro", name: "Conceição do Mato Dentro", region: "Estrada Real / Jequitinhonha", distBH: 165, icon: "waterfall", x: 56.4, y: 43.2, highlights: "Cachoeira do Tabuleiro, cânions e trilhas." },
    { id: "aracuai", name: "Araçuaí", region: "Estrada Real / Jequitinhonha", distBH: 600, icon: "city", x: 68.8, y: 27.3, highlights: "Artesanato do Jequitinhonha, cultura popular e patrimônio histórico." },
    { id: "turmalina", name: "Turmalina", region: "Estrada Real / Jequitinhonha", distBH: 480, icon: "city", x: 61.8, y: 30.8, highlights: "Cerâmica artesanal e tradições do Vale do Jequitinhonha." },
    { id: "almenara", name: "Almenara", region: "Estrada Real / Jequitinhonha", distBH: 745, icon: "city", x: 75.8, y: 28.8, highlights: "Rio Jequitinhonha, culinária regional e cultura popular." },

    // Capitólio e Canastra
    { id: "capitolio", name: "Capitólio", region: "Capitólio e Canastra", distBH: 285, icon: "canyon", priority: true, x: 34.8, y: 68.0, highlights: "Cânions de Furnas, passeios de lancha e Lagoa Azul." },
    { id: "sao-roque-de-minas", name: "São Roque de Minas / Serra da Canastra", mapsQuery: "São Roque de Minas, Serra da Canastra, MG, Brasil", region: "Capitólio e Canastra", distBH: 320, icon: "cheese", priority: true, x: 30.8, y: 63.8, highlights: "Serra da Canastra, Casca d'Anta e Queijo Canastra." },
    { id: "delfinopolis", name: "Delfinópolis", region: "Capitólio e Canastra", distBH: 380, icon: "waterfall", x: 26.8, y: 68.5, highlights: "Cachoeiras cristalinas e travessia de balsa." },
    { id: "passos", name: "Passos", region: "Capitólio e Canastra", distBH: 355, icon: "city", x: 25.8, y: 73.0, highlights: "Acesso à Serra da Canastra, Lago de Furnas e gastronomia." },
    { id: "sao-joao-batista-do-gloria", name: "São João Batista do Glória", region: "Capitólio e Canastra", distBH: 375, icon: "waterfall", x: 29.2, y: 71.8, highlights: "Cachoeiras, piscinas naturais e trilhas na Serra da Canastra." },

    // Centro-Oeste de Minas
    { id: "divinopolis", name: "Divinópolis", region: "Centro-Oeste de Minas", distBH: 120, icon: "city", x: 39.0, y: 58.0, highlights: "Parque da Ilha, Praça do Santuário e polo de moda." },
    { id: "oliveira", name: "Oliveira", region: "Centro-Oeste de Minas", distBH: 160, icon: "church", x: 40.6, y: 64.3, highlights: "Casario histórico, igrejas e gastronomia mineira." },
    { id: "formiga", name: "Formiga", region: "Centro-Oeste de Minas", distBH: 200, icon: "city", x: 34.8, y: 59.6, highlights: "Lago de Furnas, passeios ao ar livre e tradição cultural." },
    { id: "campo-belo", name: "Campo Belo", region: "Centro-Oeste de Minas", distBH: 225, icon: "church", x: 38.1, y: 68.4, highlights: "Praças arborizadas, igrejas e tradição do café." },

    // Sul de Minas
    { id: "carrancas", name: "Carrancas", region: "Sul de Minas", distBH: 285, icon: "waterfall", x: 45.4, y: 74.4, highlights: "Complexos de cachoeiras da Zilda, Fumaça e Esmeralda." },
    { id: "sao-thome-das-letras", name: "São Thomé das Letras", region: "Sul de Minas", distBH: 310, icon: "mirante", priority: true, x: 42.4, y: 79.2, highlights: "Casa da Pirâmide, construções em pedra e cachoeiras." },
    { id: "pocos-de-caldas", name: "Poços de Caldas", region: "Sul de Minas", distBH: 465, icon: "thermal", priority: true, x: 32.4, y: 79.8, highlights: "Águas termais, teleférico, Cristo Redentor e Thermas Antônio Carlos." },
    { id: "sao-lourenco", name: "São Lourenço", region: "Sul de Minas", distBH: 390, icon: "train", x: 46.0, y: 84.2, highlights: "Parque das Águas, Trem das Águas e passeios turísticos." },
    { id: "caxambu", name: "Caxambu", region: "Sul de Minas", distBH: 375, icon: "thermal", x: 47.0, y: 80.2, highlights: "Parque das Águas, fontes minerais e gêiser." },
    { id: "aiuruoca", name: "Aiuruoca", region: "Sul de Minas", distBH: 360, icon: "mountain", x: 50.4, y: 80.0, highlights: "Vale do Matutu, Pico do Papagaio e cachoeiras." },
    { id: "lavras", name: "Lavras", region: "Sul de Minas", distBH: 240, icon: "city", x: 39.7, y: 72.9, highlights: "Universidade histórica, parques e gastronomia mineira." },
    { id: "alfenas", name: "Alfenas", region: "Sul de Minas", distBH: 340, icon: "city", x: 33.4, y: 75.2, highlights: "Lago de Furnas, paisagens rurais e tradição cafeeira." },
    { id: "varginha", name: "Varginha", region: "Sul de Minas", distBH: 315, icon: "coffee", x: 38.5, y: 77.0, highlights: "Memorial do ET, cafés especiais e patrimônio urbano." },

    // Sul de Minas e Mantiqueira
    { id: "monte-verde", name: "Monte Verde", region: "Sul de Minas e Mantiqueira", distBH: 485, icon: "mountain", priority: true, x: 38.2, y: 87.5, highlights: "Chalés, lareiras, fondues e trilhas panorâmicas." },
    { id: "goncalves", name: "Gonçalves", region: "Sul de Minas e Mantiqueira", distBH: 460, icon: "mountain", x: 41.8, y: 86.0, highlights: "Ecoturismo, Pedra do Forno e gastronomia orgânica." },
    { id: "pouso-alegre", name: "Pouso Alegre", region: "Sul de Minas e Mantiqueira", distBH: 390, icon: "city", x: 35.7, y: 83.9, highlights: "Parque Natural Municipal, gastronomia e acesso à Mantiqueira." },
    { id: "extrema", name: "Extrema", region: "Sul de Minas e Mantiqueira", distBH: 480, icon: "mountain", x: 35.1, y: 88.9, highlights: "Pico do Lopo, cachoeiras e rotas de ecoturismo." },
    { id: "maria-da-fe", name: "Maria da Fé", region: "Sul de Minas e Mantiqueira", distBH: 440, icon: "mountain", x: 43.9, y: 89.0, highlights: "Oliveiras, azeites artesanais, artesanato e clima de montanha." },
    { id: "passa-quatro", name: "Passa Quatro", region: "Sul de Minas e Mantiqueira", distBH: 420, icon: "train", x: 49.4, y: 86.8, highlights: "Trem turístico, Floresta Nacional e trilhas." },
    { id: "itamonte", name: "Itamonte", region: "Sul de Minas e Mantiqueira", distBH: 415, icon: "mountain", x: 53.2, y: 83.7, highlights: "Parque Nacional do Itatiaia, Serra do Papagaio e trilhas de altitude." },

    // Zona da Mata
    { id: "ibitipoca", name: "Ibitipoca / Lima Duarte", mapsQuery: "Conceição do Ibitipoca, Lima Duarte, MG, Brasil", region: "Zona da Mata", distBH: 295, icon: "waterfall", priority: true, x: 55.6, y: 75.6, highlights: "Parque Estadual do Ibitipoca, Janela do Céu, grutas e vila rústica." },
    { id: "alto-caparao", name: "Alto Caparaó", region: "Zona da Mata", distBH: 310, icon: "mountain", priority: true, x: 72.2, y: 65.4, highlights: "Pico da Bandeira, cafés especiais e cachoeiras." },
    { id: "juiz-de-fora", name: "Juiz de Fora", region: "Zona da Mata", distBH: 260, icon: "city", x: 60.2, y: 76.2, highlights: "Museu Mariano Procópio, Morro do Cristo e gastronomia." },
    { id: "vicosa", name: "Viçosa", region: "Zona da Mata", distBH: 230, icon: "city", x: 64.8, y: 64.2, highlights: "Campus histórico da UFV, jardins e cafés." },
    { id: "uba", name: "Ubá", region: "Zona da Mata", distBH: 290, icon: "city", x: 64.1, y: 70.0, highlights: "Memória de Ary Barroso, comércio moveleiro e cultura regional." },
    { id: "muriae", name: "Muriaé", region: "Zona da Mata", distBH: 310, icon: "city", x: 70.4, y: 72.0, highlights: "Serra do Brigadeiro nas proximidades, praças e cultura regional." },
    { id: "cataguases", name: "Cataguases", region: "Zona da Mata", distBH: 310, icon: "museum", x: 65.7, y: 76.2, highlights: "Arquitetura modernista, arte e história do cinema brasileiro." },

    // Serra do Cipó
    { id: "lapinha-da-serra", name: "Lapinha da Serra", region: "Serra do Cipó", distBH: 135, icon: "mountain", x: 52.2, y: 42.6, highlights: "Pico da Lapinha, lagoa, cachoeiras e céu estrelado." },

    // Triângulo e Alto Paranaíba
    { id: "araxa", name: "Araxá", region: "Triângulo e Alto Paranaíba", distBH: 365, icon: "thermal", priority: true, x: 26.8, y: 55.0, highlights: "Grande Hotel Termas de Araxá, águas sulfurosas e banhos de lama." },
    { id: "uberlandia", name: "Uberlândia", region: "Triângulo e Alto Paranaíba", distBH: 540, icon: "city", priority: true, x: 16.5, y: 52.5, highlights: "Parque do Sabiá, Teatro Municipal e gastronomia." },
    { id: "uberaba", name: "Uberaba", region: "Triângulo e Alto Paranaíba", distBH: 480, icon: "museum", priority: true, x: 18.0, y: 58.8, highlights: "Museu dos Dinossauros de Peirópolis, Geoparque e memória de Chico Xavier." },
    { id: "sacramento", name: "Sacramento", region: "Triângulo e Alto Paranaíba", distBH: 430, icon: "cave", x: 22.0, y: 64.0, highlights: "Gruta dos Palhares, Represa de Jaguara e Serra da Canastra." },
    { id: "patrocinio", name: "Patrocínio", region: "Triângulo e Alto Paranaíba", distBH: 425, icon: "city", x: 23.0, y: 46.8, highlights: "Cafés especiais do Cerrado Mineiro e fazendas." },
    { id: "patos-de-minas", name: "Patos de Minas", region: "Triângulo e Alto Paranaíba", distBH: 405, icon: "city", x: 29.4, y: 40.6, highlights: "Parque do Mocambo, lagoas urbanas e cultura regional." },
    { id: "sao-gotardo", name: "São Gotardo", region: "Triângulo e Alto Paranaíba", distBH: 310, icon: "waterfall", x: 33.4, y: 48.4, highlights: "Cachoeiras, paisagens agrícolas e festas tradicionais." },

    // Noroeste de Minas
    { id: "paracatu", name: "Paracatu", region: "Noroeste de Minas", distBH: 500, icon: "church", priority: true, x: 34.4, y: 28.2, highlights: "Centro histórico, comunidades quilombolas e patrimônio cultural." },
    { id: "unai", name: "Unaí", region: "Noroeste de Minas", distBH: 600, icon: "waterfall", x: 37.5, y: 20.4, highlights: "Cachoeiras, grutas e paisagens do cerrado." },
    { id: "tres-marias", name: "Três Marias", region: "Noroeste de Minas", distBH: 270, icon: "canyon", priority: true, x: 38.0, y: 38.6, highlights: "Represa de Três Marias, Rio São Francisco, pesca e passeios de barco." },

    // Norte de Minas
    { id: "januaria-peruacu", name: "Januária / Parque Cavernas do Peruaçu", mapsQuery: "Parque Nacional Cavernas do Peruaçu, Januária, MG, Brasil", region: "Norte de Minas", distBH: 605, icon: "cave", priority: true, x: 46.5, y: 17.5, highlights: "Cavernas gigantescas, pinturas rupestres e cânions." },
    { id: "pirapora", name: "Pirapora", region: "Norte de Minas", distBH: 340, icon: "city", x: 43.1, y: 30.1, highlights: "Rio São Francisco, orla e patrimônio da navegação fluvial." },
    { id: "montes-claros", name: "Montes Claros", region: "Norte de Minas", distBH: 420, icon: "city", priority: true, x: 54.0, y: 23.4, highlights: "Mercado Municipal, parques urbanos e cultura sertaneja." },
    { id: "grao-mogol", name: "Grão Mogol", region: "Norte de Minas", distBH: 550, icon: "mountain", x: 61.2, y: 20.6, highlights: "Parque Estadual, formações rochosas e casario antigo." },
    { id: "salinas", name: "Salinas", region: "Norte de Minas", distBH: 630, icon: "city", x: 66.0, y: 20.5, highlights: "Museu da Cachaça, produção artesanal e sabores do Norte de Minas." },

    // Vale do Mucuri
    { id: "teofilo-otoni", name: "Teófilo Otoni", region: "Vale do Mucuri", distBH: 450, icon: "city", x: 76.3, y: 35.2, highlights: "Pedras preciosas, feiras e patrimônio urbano." },

    // Vale do Rio Doce
    { id: "itabira", name: "Itabira", region: "Vale do Rio Doce", distBH: 110, icon: "museum", x: 60.0, y: 47.5, highlights: "Memorial Carlos Drummond de Andrade, história da mineração e serras." },
    { id: "ipatinga", name: "Ipatinga", region: "Vale do Rio Doce", distBH: 215, icon: "city", x: 66.5, y: 50.2, highlights: "Parque Ipanema e áreas verdes do Vale do Aço." },
    { id: "governador-valadares", name: "Governador Valadares", region: "Vale do Rio Doce", distBH: 320, icon: "mountain", priority: true, x: 73.6, y: 44.0, highlights: "Pico da Ibituruna, voo livre e paisagens do Rio Doce." },
    { id: "sao-domingos-do-prata", name: "São Domingos do Prata", region: "Vale do Rio Doce", distBH: 145, icon: "waterfall", x: 63.6, y: 56.9, highlights: "Cachoeiras, trilhas e paisagens rurais das montanhas mineiras." }
];

function getAllInitialPlaces() {
    const all = INITIAL_PLACES.map(p => ({ state: "MG", ...p }));
    if (window.STATES_REGISTRY) {
        Object.keys(window.STATES_REGISTRY).forEach(code => {
            if (code === "MG") return;
            const mod = window.STATES_REGISTRY[code];
            if (Array.isArray(mod?.places)) {
                mod.places.forEach(p => {
                    all.push({ state: code, ...p });
                });
            }
        });
    }
    return all;
}
