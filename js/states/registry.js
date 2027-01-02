// =====================================================================
// REGISTRO DE ESTADOS DO BRASIL (MULTI-ESTADO)
// =====================================================================

window.STATES_REGISTRY = window.STATES_REGISTRY || {};

function registerStateModule(code, config) {
    if (!code || !config) return;
    window.STATES_REGISTRY[code] = {
        code,
        ...config
    };
}

function getStateConfig(code = currentStateCode) {
    return window.STATES_REGISTRY[code] || window.STATES_REGISTRY.MG || null;
}

function getAvailableStateCodes() {
    return Object.keys(window.STATES_REGISTRY);
}

function getPlacesForState(code = currentStateCode) {
    if (typeof placesMap === "undefined") return [];
    const target = code || "MG";
    return Array.from(placesMap.values()).filter(p => (p.state || "MG") === target);
}

function isStateCompleted(code) {
    const list = getPlacesForState(code);
    return list.length > 0 && list.every(p => p.status === "visited");
}

function renderActiveStateSvg(code = currentStateCode) {
    const config = getStateConfig(code);
    const stage = document.getElementById("map-stage");
    if (!config || !stage) return;

    const svgEl = document.getElementById("minas-svg");
    if (svgEl && typeof config.svgInnerHtml === "string") {
        svgEl.innerHTML = config.svgInnerHtml;
        svgEl.setAttribute("data-state", config.code);
        if (typeof window.decorateStateLife === "function") {
            window.decorateStateLife(svgEl, config.code);
        }
    }
}

function updateStateContextLabels(code = currentStateCode) {
    const config = getStateConfig(code);
    if (!config) return;

    const stateBadge = document.getElementById("active-state-label");
    if (stateBadge) {
        stateBadge.textContent = config.name;
    }

    const drawerTitle = document.getElementById("drawer-title");
    if (drawerTitle) {
        drawerTitle.textContent = `Destinos de ${config.code}`;
    }

    const drawerSubtitle = document.getElementById("drawer-subtitle");
    if (drawerSubtitle) {
        drawerSubtitle.textContent = `Distâncias a partir de ${config.capitalShort}`;
    }

    const addDistLabel = document.getElementById("add-dist-label");
    if (addDistLabel) {
        addDistLabel.textContent = `Distância de ${config.capitalShort} (km)`;
    }
}

function switchActiveState(code, options = {}) {
    const config = getStateConfig(code);
    if (!config) return false;

    const changed = currentStateCode !== code;
    currentStateCode = code;

    try {
        localStorage.setItem(ACTIVE_STATE_STORAGE_KEY, code);
    } catch (e) {
        // Ignora erro de storage
    }

    if (typeof closePanel === "function" && changed) {
        closePanel();
    }

    renderActiveStateSvg(code);
    updateStateContextLabels(code);

    if (typeof lastVisitedFogSignature !== "undefined") {
        lastVisitedFogSignature = null;
    }
    if (typeof updateExplorationFog === "function") {
        updateExplorationFog();
    }
    if (typeof updateVehicleRoute === "function") {
        updateVehicleRoute();
    }
    if (typeof updateStats === "function") {
        updateStats();
    }
    if (typeof renderCityList === "function") {
        renderCityList();
    }
    if (typeof renderMarkers === "function") {
        renderMarkers();
    }
    if (typeof resetZoom === "function" && !options.preserveZoom) {
        resetZoom();
    }
    if (typeof updateBrazilSelectorUI === "function") {
        updateBrazilSelectorUI();
    }

    if (changed && !options.silent) {
        showToast(`🗺️ Visualizando ${config.name} (${config.code})`);
    }
    return true;
}
