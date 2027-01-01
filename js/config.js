// =====================================================================
// CONFIGURAÇÕES GERAIS E CONSTANTES DO MAPA
// Autenticação gerenciada pelo Firebase Authentication (js/firebase-sync.js)
// =====================================================================

// Versão da aplicação (XX.YY.ZZ: significativas.funcionalidades.correções)
const APP_VERSION = "1.3.0";

// Dimensões e limites de Zoom do mapa
const MAP_WIDTH = 1000;
const MAP_HEIGHT = 800;
const MIN_ZOOM = 0.6;
const MAX_ZOOM = 6.0;

// Chaves de Cache Local e Múltiplos Mapas
const MAPS_LIST_STORAGE_KEY = "nosso_mapa_de_minas_lista_v1";
const ACTIVE_MAP_STORAGE_KEY = "nosso_mapa_de_minas_ativo_v1";
const MAP_CACHE_PREFIX = "nosso_mapa_de_minas_dados_v1_";
const BUDGETS_CACHE_PREFIX = "nosso_mapa_de_minas_orcamentos_v1_";

// Chave opcional da Google Places API (New) para exibir fotos oficiais do Google Maps.
// Se ficar vazia, o app busca fotos reais automaticamente via Wikimedia Commons (gratuito).
const GOOGLE_MAPS_API_KEY = "";

const DEFAULT_MAPS = [
    { id: "eu-e-sofia", name: "Eu & Sofia", emoji: "❤️", description: "Nossas viagens românticas por Minas", isDefault: true },
    { id: "familia", name: "Família", emoji: "🏡", description: "Passeios em família pelas terras mineiras", isDefault: true }
];
