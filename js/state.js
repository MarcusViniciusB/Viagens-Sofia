// =====================================================================
// ESTADO GLOBAL E REFERÊNCIAS DOM PRINCIPAIS
// =====================================================================

const placesMap = new Map();
let selectedPlaceId = null;
let activeFilter = "all";
let searchQuery = "";
let currentSort = "distance-asc";
let is25D = true;
let isTempSession = false;
let currentAuthUser = null;
let isCurrentUserPremium = false;
let isAddMode = false;
let pendingCoords = null;
let selectedNewIcon = "mountain";

// Estado de Pan & Zoom
let zoom = 1;
let panX = 0;
let panY = 0;
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let hasDragged = false;

// Estado de Pinch-to-zoom (mobile)
let isPinching = false;
let pinchStartDist = 0;
let pinchStartZoom = 1;
let pinchLastMidX = 0;
let pinchLastMidY = 0;

// Estado do Lightbox de fotos
let lightboxIndex = 0;

// Estado de Múltiplos Mapas e Multi-Estado
let mapsList = [];
let currentMapId = null;
let renamingMapId = null;
let currentStateCode = (function () {
    try {
        const saved = localStorage.getItem(ACTIVE_STATE_STORAGE_KEY);
        return saved || "MG";
    } catch (e) {
        return "MG";
    }
})();

// Estado da Calculadora de Gastos de Viagem
const budgetsMap = new Map();
let editingBudgetId = null;

// Referências DOM principais do mapa
const viewport = document.getElementById("viewport");
const panZoomLayer = document.getElementById("pan-zoom-layer");
const mapStage = document.getElementById("map-stage");
const pinsLayer = document.getElementById("pins-layer");
