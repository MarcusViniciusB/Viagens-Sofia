// =====================================================================
// DADOS DAS 36 CIDADES TURÍSTICAS DE MINAS GERAIS (distBH em km)
// Para editar ou adicionar cidades fixas no mapa, basta alterar esta lista.
// =====================================================================

const BH_COORDS = { x: 48.6, y: 54.0 };

const INITIAL_PLACES = [
    // BH e Entorno
    { id: "belo-horizonte", name: "Belo Horizonte", region: "BH e Entorno", distBH: 0, icon: "city", priority: true, x: 48.6, y: 54.0, highlights: "Lagoa da Pampulha, Mercado Central, Praça da Liberdade, mirantes e botecos tradicionais." },
    { id: "brumadinho-inhotim", name: "Brumadinho / Inhotim", mapsQuery: "Instituto Inhotim, Brumadinho, MG, Brasil", region: "BH e Entorno", distBH: 60, icon: "museum", priority: true, x: 44.2, y: 57.5, highlights: "Maior museu a céu aberto da América Latina, arte contemporânea e jardim botânico." },
    { id: "serra-do-cipo", name: "Serra do Cipó / Santana do Riacho", mapsQuery: "Serra do Cipó, Santana do Riacho, MG, Brasil", region: "BH e Entorno", distBH: 100, icon: "waterfall", priority: true, x: 52.6, y: 46.2, highlights: "Parque Nacional, Cachoeira Grande, Véu da Noiva, cânions e trilhas." },
    { id: "sabara", name: "Sabará", region: "BH e Entorno", distBH: 25, icon: "church", x: 50.8, y: 52.8, highlights: "Igreja de Nossa Senhora do Ó, Teatro Municipal e Festival da Jabuticaba." },
    { id: "caete-piedade", name: "Caeté / Serra da Piedade", mapsQuery: "Santuário Basílica de Nossa Senhora da Piedade, Caeté, MG, Brasil", region: "BH e Entorno", distBH: 50, icon: "mountain", x: 53.5, y: 52.0, highlights: "Santuário Basílica de Nossa Senhora da Piedade e vista 360° das montanhas." },
    { id: "cordisburgo-maquine", name: "Cordisburgo / Gruta de Maquiné", mapsQuery: "Gruta de Maquiné, Cordisburgo, MG, Brasil", region: "BH e Entorno", distBH: 120, icon: "cave", x: 44.8, y: 41.8, highlights: "Gruta de Maquiné, Museu Casa Guimarães Rosa e sertão mineiro." },
    { id: "sete-lagoas", name: "Sete Lagoas", region: "BH e Entorno", distBH: 72, icon: "cave", x: 45.4, y: 46.8, highlights: "Gruta Rei do Mato, Serra de Santa Helena e Lagoa Paulino." },

    // Cidades Históricas
    { id: "ouro-preto", name: "Ouro Preto", region: "Cidades Históricas", distBH: 98, icon: "church", priority: true, x: 53.6, y: 59.4, highlights: "Igrejas barrocas de Aleijadinho, Praça Tiradentes e ladeiras de pedra." },
    { id: "mariana", name: "Mariana", region: "Cidades Históricas", distBH: 115, icon: "church", x: 57.6, y: 59.0, highlights: "Primeira capital de Minas, Mina da Passagem e Praça Minas Gerais." },
    { id: "congonhas", name: "Congonhas", region: "Cidades Históricas", distBH: 80, icon: "church", x: 49.2, y: 62.2, highlights: "Santuário do Bom Jesus de Matosinhos e os 12 Profetas de Aleijadinho." },
    { id: "tiradentes", name: "Tiradentes", region: "Cidades Históricas", distBH: 190, icon: "church", priority: true, x: 50.4, y: 69.0, highlights: "Alta gastronomia mineira, Serra de São José e charme colonial." },
    { id: "sao-joao-del-rei", name: "São João del-Rei", region: "Cidades Históricas", distBH: 185, icon: "train", priority: true, x: 46.6, y: 67.8, highlights: "Passeio de Maria Fumaça, Igreja de São Francisco e sinos que falam." },
    { id: "lavras-novas", name: "Lavras Novas", region: "Cidades Históricas", distBH: 115, icon: "mountain", x: 53.0, y: 62.4, highlights: "Vilarejo romântico nas montanhas, mirantes, cachoeiras e lareiras." },
    { id: "santa-barbara-caraca", name: "Santa Bárbara / Caraça", mapsQuery: "Santuário do Caraça, Catas Altas, MG, Brasil", region: "Cidades Históricas", distBH: 105, icon: "church", x: 57.2, y: 52.8, highlights: "Santuário do Caraça, observação do lobo-guará e mel artesanal." },

    // Estrada Real / Jequitinhonha
    { id: "diamantina", name: "Diamantina", region: "Estrada Real / Jequitinhonha", distBH: 295, icon: "church", priority: true, x: 54.6, y: 33.2, highlights: "Vesperata, Casa de Chica da Silva e Passadiço da Glória." },
    { id: "serro", name: "Serro", region: "Estrada Real / Jequitinhonha", distBH: 230, icon: "cheese", x: 58.6, y: 38.6, highlights: "Terra do Queijo Minas Artesanal do Serro e casario colonial." },
    { id: "milho-verde", name: "Milho Verde", region: "Estrada Real / Jequitinhonha", distBH: 260, icon: "waterfall", x: 56.2, y: 36.2, highlights: "Igreja do Rosário, Cachoeira do Moinho e pôr do sol inesquecível." },
    { id: "conceicao-do-mato-dentro", name: "Conceição do Mato Dentro", region: "Estrada Real / Jequitinhonha", distBH: 165, icon: "waterfall", x: 56.4, y: 43.2, highlights: "Cachoeira do Tabuleiro (a maior de Minas!) e cânions." },

    // Capitólio e Canastra
    { id: "capitolio", name: "Capitólio", region: "Capitólio e Canastra", distBH: 285, icon: "canyon", priority: true, x: 34.8, y: 68.0, highlights: "Cânions de Furnas, passeio de lancha pelo 'Mar de Minas' e Lagoa Azul." },
    { id: "sao-roque-de-minas", name: "São Roque de Minas / Serra da Canastra", mapsQuery: "São Roque de Minas, Serra da Canastra, MG, Brasil", region: "Capitólio e Canastra", distBH: 320, icon: "cheese", priority: true, x: 30.8, y: 63.8, highlights: "Parque Nacional da Serra da Canastra, Casca d'Anta e Queijo Canastra." },
    { id: "delfinopolis", name: "Delfinópolis", region: "Capitólio e Canastra", distBH: 380, icon: "waterfall", x: 26.8, y: 68.5, highlights: "Mais de 150 cachoeiras cristalinas e travessia de balsa na Serra da Canastra." },

    // Sul de Minas e Mantiqueira
    { id: "carrancas", name: "Carrancas", region: "Sul de Minas", distBH: 285, icon: "waterfall", x: 45.4, y: 74.4, highlights: "Complexos de cachoeiras da Zilda, Fumaça e Esmeralda." },
    { id: "monte-verde", name: "Monte Verde", region: "Sul de Minas e Mantiqueira", distBH: 485, icon: "mountain", priority: true, x: 38.2, y: 87.5, highlights: "Clima frio romântico, chalés com lareira, fondues e trilhas panorâmicas." },
    { id: "goncalves", name: "Gonçalves", region: "Sul de Minas e Mantiqueira", distBH: 460, icon: "mountain", x: 41.8, y: 86.0, highlights: "Ecoturismo na Mantiqueira, Pedra do Forno e gastronomia orgânica." },
    { id: "sao-thome-das-letras", name: "São Thomé das Letras", region: "Sul de Minas", distBH: 310, icon: "mountain", priority: true, x: 42.4, y: 79.2, highlights: "Pôr do sol na Casa da Pirâmide, construções em pedra e cachoeiras." },
    { id: "pocos-de-caldas", name: "Poços de Caldas", region: "Sul de Minas", distBH: 465, icon: "thermal", priority: true, x: 32.4, y: 79.8, highlights: "Águas termais, Teleférico, Cristo Redentor e Thermas Antônio Carlos." },
    { id: "sao-lourenco", name: "São Lourenço", region: "Sul de Minas", distBH: 390, icon: "train", x: 46.0, y: 84.2, highlights: "Parque das Águas, Trem das Águas (Maria Fumaça) e passeio de balão." },
    { id: "caxambu", name: "Caxambu", region: "Sul de Minas", distBH: 375, icon: "thermal", x: 47.0, y: 80.2, highlights: "Maior complexo hidromineral do mundo, Parque das Águas e gêiser." },
    { id: "aiuruoca", name: "Aiuruoca", region: "Sul de Minas", distBH: 360, icon: "mountain", x: 50.4, y: 80.0, highlights: "Vale do Matutu, Pico do Papagaio e cachoeiras preservadas." },

    // Zona da Mata
    { id: "ibitipoca", name: "Ibitipoca / Lima Duarte", mapsQuery: "Conceição do Ibitipoca, Lima Duarte, MG, Brasil", region: "Zona da Mata", distBH: 295, icon: "waterfall", priority: true, x: 55.6, y: 75.6, highlights: "Parque Estadual do Ibitipoca, Janela do Céu, grutas e vila rústica." },
    { id: "alto-caparao", name: "Alto Caparaó", region: "Zona da Mata", distBH: 310, icon: "mountain", priority: true, x: 72.2, y: 65.4, highlights: "Pico da Bandeira, cafés especiais premiados e cachoeiras geladas." },
    { id: "juiz-de-fora", name: "Juiz de Fora", region: "Zona da Mata", distBH: 260, icon: "city", x: 60.2, y: 76.2, highlights: "Museu Mariano Procópio, Morro do Cristo e polo cultural e gastronômico." },

    // Serra do Cipó
    { id: "lapinha-da-serra", name: "Lapinha da Serra", region: "Serra do Cipó", distBH: 135, icon: "mountain", x: 52.2, y: 42.6, highlights: "Pico da Lapinha, lagoa cênica, cachoeiras e céu estrelado." },

    // Triângulo e Alto Paranaíba
    { id: "araxa", name: "Araxá", region: "Triângulo e Alto Paranaíba", distBH: 365, icon: "thermal", priority: true, x: 26.8, y: 55.0, highlights: "Grande Hotel Termas de Araxá, águas sulfurosas e banhos de lama." },
    { id: "uberlandia", name: "Uberlândia", region: "Triângulo e Alto Paranaíba", distBH: 540, icon: "city", priority: true, x: 16.5, y: 52.5, highlights: "Parque do Sabiá, Teatro Municipal, gastronomia e vida cultural." },

    // Norte de Minas
    { id: "januaria-peruacu", name: "Januária / Parque Cavernas do Peruaçu", mapsQuery: "Parque Nacional Cavernas do Peruaçu, Januária, MG, Brasil", region: "Norte de Minas", distBH: 605, icon: "cave", priority: true, x: 46.5, y: 17.5, highlights: "Cavernas gigantescas, pinturas rupestres milenares e cânions do Peruaçu." }
];
