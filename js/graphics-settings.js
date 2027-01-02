// =====================================================================
// CONFIGURAÇÕES GRÁFICAS, DESEMPENHO, MODO NOTURNO E MODO EXPLORAÇÃO
// =====================================================================

const GFX_STORAGE_KEY = "nosso_mapa_de_minas_gfx_v1";

const GFX_PRESETS = {
    economic: {
        clouds: false,
        water: false,
        vehicle: false,
        birds: false,
        balloons: false,
        animals: false,
        buildings: false,
        shadows: false,
        fog: false,
        markers: false
    },
    balanced: {
        clouds: true,
        water: true,
        vehicle: true,
        birds: false,
        balloons: true,
        animals: false,
        buildings: true,
        shadows: false,
        fog: true,
        markers: true
    },
    full: {
        clouds: true,
        water: true,
        vehicle: true,
        birds: true,
        balloons: true,
        animals: true,
        buildings: true,
        shadows: true,
        fog: true,
        markers: true
    }
};

const GFX_FEATURE_KEYS = ["clouds", "water", "vehicle", "birds", "balloons", "animals", "buildings", "shadows", "fog", "markers"];
let isMapInViewport = true;

function detectLowEndDevice() {
    try {
        const cores = navigator.hardwareConcurrency || 4;
        const mem = navigator.deviceMemory || 4;
        const saveData = Boolean(navigator.connection && navigator.connection.saveData);
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || "");
        if (saveData || cores <= 2 || mem <= 2) return true;
        if (isMobile && (cores <= 4 || mem <= 4)) return true;
        return false;
    } catch (_) {
        return false;
    }
}

const reducedMotionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

let gfxState = {
    enabled: true,
    preset: "full",
    nightMode: false,
    explorationMode: false,
    features: { ...GFX_PRESETS.full }
};

function loadGraphicsSettings() {
    try {
        const raw = localStorage.getItem(GFX_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (typeof parsed === "object" && parsed !== null) {
                gfxState.enabled = typeof parsed.enabled === "boolean" ? parsed.enabled : true;
                gfxState.preset = GFX_PRESETS[parsed.preset] || parsed.preset === "custom" ? parsed.preset : "full";
                gfxState.nightMode = Boolean(parsed.nightMode);
                gfxState.explorationMode = Boolean(parsed.explorationMode);
                GFX_FEATURE_KEYS.forEach((key) => {
                    if (typeof parsed.features?.[key] === "boolean") {
                        gfxState.features[key] = parsed.features[key];
                    }
                });
                return;
            }
        }
    } catch (_) {}

    // Primeira visita: inicia no modo econômico em dispositivos de baixo desempenho
    const isLowEnd = detectLowEndDevice();
    const initialPreset = isLowEnd ? "economic" : "full";
    gfxState = {
        enabled: true,
        preset: initialPreset,
        nightMode: false,
        explorationMode: false,
        features: { ...GFX_PRESETS[initialPreset] }
    };
}

function saveGraphicsSettings() {
    try {
        localStorage.setItem(GFX_STORAGE_KEY, JSON.stringify(gfxState));
    } catch (_) {}
}

function isReducedMotionActive() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
}

function isFeatureActive(key) {
    return Boolean(gfxState.enabled && gfxState.features[key]);
}

function isMotionAllowed() {
    return Boolean(gfxState.enabled && !isReducedMotionActive() && !document.hidden && isMapInViewport);
}

function detectMatchingPreset() {
    for (const [name, config] of Object.entries(GFX_PRESETS)) {
        if (GFX_FEATURE_KEYS.every((k) => gfxState.features[k] === config[k])) {
            return name;
        }
    }
    return "custom";
}

function applyGraphicsSettings() {
    const body = document.body;
    if (!body) return;

    const reducedMotion = isReducedMotionActive();
    const paused = Boolean(document.hidden || !isMapInViewport || body.classList.contains("feed-active"));
    const enabled = Boolean(gfxState.enabled);

    body.classList.toggle("fx-enabled", enabled);
    body.classList.toggle("fx-reduced-motion", reducedMotion);
    body.classList.toggle("fx-paused", paused);
    body.classList.toggle("night-mode", Boolean(gfxState.nightMode));
    body.classList.toggle("exploration-mode", Boolean(gfxState.explorationMode));
    body.classList.toggle("gfx-preset-economic", gfxState.preset === "economic");
    body.classList.toggle("gfx-preset-balanced", gfxState.preset === "balanced");
    body.classList.toggle("gfx-preset-full", gfxState.preset === "full");

    GFX_FEATURE_KEYS.forEach((key) => {
        body.classList.toggle(`fx-${key}`, Boolean(enabled && gfxState.features[key]));
    });

    syncGraphicsUI();

    if (typeof updateVehicleRoute === "function") updateVehicleRoute();
    if (typeof updateExplorationFog === "function") updateExplorationFog();
    if (typeof updatePinStates === "function") updatePinStates(); else if (typeof renderMarkers === "function") renderMarkers();
}

function setVisualEffectsEnabled(enabled) {
    gfxState.enabled = Boolean(enabled);
    saveGraphicsSettings();
    applyGraphicsSettings();
}

function applyGraphicsPreset(presetName) {
    if (!GFX_PRESETS[presetName]) return;
    gfxState.preset = presetName;
    gfxState.features = { ...GFX_PRESETS[presetName] };
    if (presetName !== "economic" && !gfxState.enabled) {
        gfxState.enabled = true;
    }
    saveGraphicsSettings();
    applyGraphicsSettings();
}

function setGraphicsFeature(key, value) {
    if (!GFX_FEATURE_KEYS.includes(key)) return;
    gfxState.features[key] = Boolean(value);
    if (value && !gfxState.enabled) {
        gfxState.enabled = true;
    }
    gfxState.preset = detectMatchingPreset();
    saveGraphicsSettings();
    applyGraphicsSettings();
}

function setNightMode(active) {
    gfxState.nightMode = Boolean(active);
    saveGraphicsSettings();
    applyGraphicsSettings();
}

function setExplorationMode(active) {
    gfxState.explorationMode = Boolean(active);
    saveGraphicsSettings();
    applyGraphicsSettings();
}

function syncGraphicsUI() {
    // Botão principal "Efeitos visuais" no mapa
    const btnFx = document.getElementById("btn-visual-effects");
    const fxStatusDot = document.getElementById("fx-status-dot");
    if (btnFx) {
        btnFx.classList.toggle("bg-ouro", gfxState.enabled);
        btnFx.classList.toggle("bg-white", !gfxState.enabled);
        btnFx.setAttribute("aria-pressed", String(gfxState.enabled));
    }
    if (fxStatusDot) {
        fxStatusDot.className = `w-2 h-2 rounded-full ${gfxState.enabled ? "bg-serra" : "bg-ink/30"}`;
    }

    // Botão Modo Noturno
    const btnNight = document.getElementById("btn-night-mode");
    if (btnNight) {
        btnNight.classList.toggle("bg-ink", gfxState.nightMode);
        btnNight.classList.toggle("text-ouro", gfxState.nightMode);
        btnNight.classList.toggle("bg-creme", !gfxState.nightMode);
        btnNight.classList.toggle("text-ink", !gfxState.nightMode);
        const iconEl = btnNight.querySelector("[data-night-icon]");
        if (iconEl) iconEl.textContent = gfxState.nightMode ? "🌙" : "☀️";
    }

    // Botão Modo Exploração
    const btnExplore = document.getElementById("btn-exploration-mode");
    if (btnExplore) {
        btnExplore.classList.toggle("bg-serra", gfxState.explorationMode);
        btnExplore.classList.toggle("text-white", gfxState.explorationMode);
        btnExplore.classList.toggle("bg-creme", !gfxState.explorationMode);
        btnExplore.classList.toggle("text-ink", !gfxState.explorationMode);
    }

    // Botões de Preset dentro do modal
    document.querySelectorAll("[data-gfx-preset]").forEach((btn) => {
        const isActive = btn.dataset.gfxPreset === gfxState.preset;
        btn.classList.toggle("bg-ouro", isActive);
        btn.classList.toggle("ring-2", isActive);
        btn.classList.toggle("ring-ink", isActive);
        btn.classList.toggle("bg-white", !isActive);
    });

    // Switches individuais
    GFX_FEATURE_KEYS.forEach((key) => {
        const input = document.getElementById(`gfx-toggle-${key}`);
        if (input) input.checked = Boolean(gfxState.features[key]);
    });

    const masterToggle = document.getElementById("gfx-toggle-master");
    if (masterToggle) masterToggle.checked = Boolean(gfxState.enabled);

    const nightToggle = document.getElementById("gfx-toggle-night");
    if (nightToggle) nightToggle.checked = Boolean(gfxState.nightMode);

    const exploreToggle = document.getElementById("gfx-toggle-exploration");
    if (exploreToggle) exploreToggle.checked = Boolean(gfxState.explorationMode);

    const reducedNotice = document.getElementById("gfx-reduced-motion-notice");
    if (reducedNotice) {
        reducedNotice.classList.toggle("hidden", !isReducedMotionActive());
    }
}

function openGraphicsModal() {
    const modal = document.getElementById("gfx-settings-modal");
    if (!modal) return;
    syncGraphicsUI();
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeGraphicsModal() {
    const modal = document.getElementById("gfx-settings-modal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

function initGraphicsSettings() {
    loadGraphicsSettings();
    applyGraphicsSettings();

    const btnFx = document.getElementById("btn-visual-effects");
    if (btnFx) {
        btnFx.addEventListener("click", () => {
            setVisualEffectsEnabled(!gfxState.enabled);
            if (typeof showToast === "function") {
                showToast(gfxState.enabled ? "✨ Efeitos visuais ativados!" : "⚡ Efeitos visuais desativados.");
            }
        });
    }

    const btnSettings = document.getElementById("btn-gfx-settings");
    if (btnSettings) btnSettings.addEventListener("click", openGraphicsModal);

    const btnClose = document.getElementById("btn-close-gfx-modal");
    if (btnClose) btnClose.addEventListener("click", closeGraphicsModal);

    const modal = document.getElementById("gfx-settings-modal");
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeGraphicsModal();
        });
    }

    const btnNight = document.getElementById("btn-night-mode");
    if (btnNight) {
        btnNight.addEventListener("click", () => {
            setNightMode(!gfxState.nightMode);
            if (typeof showToast === "function") {
                showToast(gfxState.nightMode ? "🌙 Modo noturno ativado!" : "☀️ Modo diurno ativado!");
            }
        });
    }

    const btnExplore = document.getElementById("btn-exploration-mode");
    if (btnExplore) {
        btnExplore.addEventListener("click", () => {
            setExplorationMode(!gfxState.explorationMode);
            if (typeof showToast === "function") {
                showToast(gfxState.explorationMode ? "🧭 Modo exploração ativado!" : "🗺️ Modo exploração desativado.");
            }
        });
    }

    document.querySelectorAll("[data-gfx-preset]").forEach((btn) => {
        btn.addEventListener("click", () => applyGraphicsPreset(btn.dataset.gfxPreset));
    });

    const masterToggle = document.getElementById("gfx-toggle-master");
    if (masterToggle) {
        masterToggle.addEventListener("change", (e) => setVisualEffectsEnabled(e.target.checked));
    }

    const nightToggle = document.getElementById("gfx-toggle-night");
    if (nightToggle) {
        nightToggle.addEventListener("change", (e) => setNightMode(e.target.checked));
    }

    const exploreToggle = document.getElementById("gfx-toggle-exploration");
    if (exploreToggle) {
        exploreToggle.addEventListener("change", (e) => setExplorationMode(e.target.checked));
    }

    GFX_FEATURE_KEYS.forEach((key) => {
        const input = document.getElementById(`gfx-toggle-${key}`);
        if (input) {
            input.addEventListener("change", (e) => setGraphicsFeature(key, e.target.checked));
        }
    });

    if (reducedMotionQuery) {
        const onReducedChange = () => applyGraphicsSettings();
        if (reducedMotionQuery.addEventListener) {
            reducedMotionQuery.addEventListener("change", onReducedChange);
        } else if (reducedMotionQuery.addListener) {
            reducedMotionQuery.addListener(onReducedChange);
        }
    }

    document.addEventListener("visibilitychange", () => {
        applyGraphicsSettings();
    });

    const mapViewportEl = document.getElementById("map-viewport") || document.getElementById("minas-svg");
    if (mapViewportEl && typeof IntersectionObserver === "function") {
        const observer = new IntersectionObserver((entries) => {
            const visible = entries.some((entry) => entry.isIntersecting);
            if (visible !== isMapInViewport) {
                isMapInViewport = visible;
                applyGraphicsSettings();
            }
        }, { threshold: 0.02 });
        observer.observe(mapViewportEl);
    }
}
