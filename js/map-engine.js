// =====================================================================
// MOTOR DO MAPA: ALTA NITIDEZ VETORIAL + ALTA PERFORMANCE MOBILE
// SVG fixo 1000x800 (zero layout reflow / zero estouro de textura na GPU)
// + Pinos posicionados em coordenadas de tela (sempre nítidos e retos)
// =====================================================================

let tiltProgress = is25D ? 1 : 0; // 1 = Visão 2.5D, 0 = Visão 2D
let viewAnimFrame = null;
let tiltAnimFrame = null;
let rafRenderPending = false;
let interactionIdleTimer = null;
let cachedPinEntries = [];

function estimateDistBH(x, y) {
    const dx = (x - BH_COORDS.x) * 12.2;
    const dy = (y - BH_COORDS.y) * 9.8;
    return Math.max(5, Math.round(Math.hypot(dx, dy)));
}

function computeInitialZoom() {
    const vw = viewport.clientWidth || window.innerWidth;
    const vh = viewport.clientHeight || window.innerHeight;
    const effectiveH = MAP_HEIGHT * (is25D ? 0.85 : 1);
    const fitX = (vw * 0.92) / MAP_WIDTH;
    const fitY = (vh * 0.92) / effectiveH;
    return Math.max(MIN_ZOOM, Math.min(1.15, Number(Math.min(fitX, fitY).toFixed(2))));
}

function cancelViewAnim() {
    if (viewAnimFrame !== null) {
        cancelAnimationFrame(viewAnimFrame);
        viewAnimFrame = null;
    }
}

// Marca interação ativa temporariamente e libera em seguida para o navegador re-rasterizar o SVG em HD
function markInteracting() {
    panZoomLayer.classList.add("is-interacting");
    clearTimeout(interactionIdleTimer);
    interactionIdleTimer = setTimeout(() => {
        panZoomLayer.classList.remove("is-interacting");
    }, 120);
}

function clampPanValues(targetZoom, tx, ty) {
    const vw = viewport.clientWidth || window.innerWidth;
    const vh = viewport.clientHeight || window.innerHeight;
    const yFactor = 1 - 0.17 * tiltProgress;
    const scaledW = MAP_WIDTH * targetZoom;
    const scaledH = MAP_HEIGHT * targetZoom * yFactor;
    const marginX = Math.max(110, vw * 0.28);
    const marginY = Math.max(95, vh * 0.25);
    const maxX = Math.max(0, (scaledW - vw) / 2) + marginX;
    const maxY = Math.max(0, (scaledH - vh) / 2) + marginY;
    return {
        x: Math.max(-maxX, Math.min(maxX, tx)),
        y: Math.max(-maxY, Math.min(maxY, ty))
    };
}

function clampPan() {
    if (!Number.isFinite(zoom) || zoom <= 0) zoom = computeInitialZoom();
    zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom));
    if (!Number.isFinite(panX)) panX = 0;
    if (!Number.isFinite(panY)) panY = 0;

    const clamped = clampPanValues(zoom, panX, panY);
    panX = clamped.x;
    panY = clamped.y;
}

// Converte clique na tela (clientX, clientY) para coordenadas (x%, y%) do mapa de Minas
function screenToMapPercent(clientX, clientY) {
    const rect = viewport.getBoundingClientRect();
    const ox = clientX - rect.left - rect.width / 2 - panX;
    const oy = clientY - rect.top - rect.height / 2 - panY;

    const yFactor = 1 - 0.17 * tiltProgress;
    const rx = ox / zoom;
    const ry = oy / (zoom * yFactor);

    const angleRad = (2 * tiltProgress * Math.PI) / 180;
    const cos = Math.cos(angleRad);
    const sin = Math.sin(angleRad);
    const dx = rx * cos - ry * sin;
    const dy = rx * sin + ry * cos;

    return {
        x: 50 + (dx / MAP_WIDTH) * 100,
        y: 50 + (dy / MAP_HEIGHT) * 100
    };
}

// Posiciona todos os pinos diretamente em coordenadas de tela (super leve e 100% nítido)
function updatePinPositions() {
    if (!cachedPinEntries.length) return;

    const vw = viewport.clientWidth || window.innerWidth;
    const vh = viewport.clientHeight || window.innerHeight;
    const halfW = vw * 0.5 + panX;
    const halfH = vh * 0.5 + panY;

    const yFactor = 1 - 0.17 * tiltProgress;
    const scaleX = zoom;
    const scaleY = zoom * yFactor;
    const angleRad = (-2 * tiltProgress * Math.PI) / 180;
    const cos = Math.cos(angleRad);
    const sin = Math.sin(angleRad);

    const pinScale = zoom >= 1 ? 1 : Math.max(0.8, Math.pow(zoom, 0.45));
    const scaleStr = pinScale === 1 ? "" : ` scale(${pinScale.toFixed(3)})`;

    for (let i = 0; i < cachedPinEntries.length; i++) {
        const entry = cachedPinEntries[i];
        const dx = (entry.place.x * 0.01 - 0.5) * MAP_WIDTH;
        const dy = (entry.place.y * 0.01 - 0.5) * MAP_HEIGHT;
        const rx = dx * cos - dy * sin;
        const ry = dx * sin + dy * cos;

        const sx = Math.round((halfW + rx * scaleX) * 2) * 0.5;
        const sy = Math.round((halfH + ry * scaleY) * 2) * 0.5;

        entry.el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -100%)${scaleStr}`;
    }
}

function applyTransform(smooth = false) {
    if (smooth) {
        animateViewTo(zoom, panX, panY);
        return;
    }
    clampPan();

    const yFactor = 1 - 0.17 * tiltProgress;
    const scaleY = zoom * yFactor;
    const angleDeg = -2 * tiltProgress;

    // Transform 2D puro no SVG fixo 1000x800: sem estourar limite de textura 4096px no celular
    panZoomLayer.style.transform = `translate(${panX.toFixed(2)}px, ${panY.toFixed(2)}px) scale(${zoom.toFixed(4)}, ${scaleY.toFixed(4)}) rotate(${angleDeg.toFixed(3)}deg)`;

    const strokeScale = zoom > 1 ? Math.pow(zoom, -0.38) : 1;
    mapStage.style.setProperty("--stroke-scale", strokeScale.toFixed(3));
    viewport.classList.toggle("zoom-far", zoom < 1.35);

    updatePinPositions();
}

// Agrupa múltiplos eventos de toque/mouse no mesmo quadro de 60/120fps
function scheduleTransform() {
    if (rafRenderPending) return;
    rafRenderPending = true;
    requestAnimationFrame(() => {
        rafRenderPending = false;
        applyTransform(false);
    });
}

function animateViewTo(targetZoom, targetPanX, targetPanY, duration = 300) {
    cancelViewAnim();
    const clampedZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, targetZoom));
    const clampedPan = clampPanValues(clampedZoom, targetPanX, targetPanY);

    const startZoom = zoom;
    const startX = panX;
    const startY = panY;
    const startTime = performance.now();

    markInteracting();

    function step(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        zoom = startZoom + (clampedZoom - startZoom) * ease;
        panX = startX + (clampedPan.x - startX) * ease;
        panY = startY + (clampedPan.y - startY) * ease;
        applyTransform(false);

        if (t < 1) {
            markInteracting();
            viewAnimFrame = requestAnimationFrame(step);
        } else {
            viewAnimFrame = null;
        }
    }

    viewAnimFrame = requestAnimationFrame(step);
}

function animateTiltTo(targetTilt, duration = 340) {
    if (tiltAnimFrame !== null) {
        cancelAnimationFrame(tiltAnimFrame);
        tiltAnimFrame = null;
    }
    const startTilt = tiltProgress;
    const startTime = performance.now();
    markInteracting();

    function step(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        tiltProgress = startTilt + (targetTilt - startTilt) * ease;
        applyTransform(false);

        if (t < 1) {
            markInteracting();
            tiltAnimFrame = requestAnimationFrame(step);
        } else {
            tiltProgress = targetTilt;
            tiltAnimFrame = null;
            applyTransform(false);
        }
    }

    tiltAnimFrame = requestAnimationFrame(step);
}

function zoomAtPoint(newZoom, clientX, clientY, smooth = false) {
    if (!Number.isFinite(newZoom) || newZoom <= 0) return;
    const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, newZoom));
    const rect = viewport.getBoundingClientRect();
    const cx = clientX - rect.left - rect.width / 2;
    const cy = clientY - rect.top - rect.height / 2;
    const factor = clamped / zoom;
    const nextPanX = cx - (cx - panX) * factor;
    const nextPanY = cy - (cy - panY) * factor;

    if (smooth) {
        animateViewTo(clamped, nextPanX, nextPanY);
    } else {
        cancelViewAnim();
        zoom = clamped;
        panX = nextPanX;
        panY = nextPanY;
        markInteracting();
        scheduleTransform();
    }
}

function focusOnPlace(place) {
    const targetZoom = Math.min(MAX_ZOOM, Math.max(zoom, 2.2));
    const dx = (place.x * 0.01 - 0.5) * MAP_WIDTH;
    const dy = (place.y * 0.01 - 0.5) * MAP_HEIGHT;

    const yFactor = 1 - 0.17 * tiltProgress;
    const angleRad = (-2 * tiltProgress * Math.PI) / 180;
    const rx = dx * Math.cos(angleRad) - dy * Math.sin(angleRad);
    const ry = dx * Math.sin(angleRad) + dy * Math.cos(angleRad);

    const targetX = -rx * targetZoom;
    const targetY = -ry * targetZoom * yFactor;

    animateViewTo(targetZoom, targetX, targetY, 340);
    openPanel(place.id);
}

// Controles de View (2.5D / 2D)
document.getElementById("btn-toggle-view").addEventListener("click", () => {
    is25D = !is25D;
    viewport.classList.toggle("view-25d", is25D);
    viewport.classList.toggle("view-2d", !is25D);
    document.getElementById("view-icon").textContent = is25D ? "🧊" : "🗺️";
    document.getElementById("view-label").textContent = is25D ? "Visão 2.5D" : "Visão 2D";
    animateTiltTo(is25D ? 1 : 0);
});

// Botões flutuantes de Zoom
document.getElementById("btn-zoom-in").addEventListener("click", () => {
    const rect = viewport.getBoundingClientRect();
    zoomAtPoint(zoom * 1.3, rect.left + rect.width / 2, rect.top + rect.height / 2, true);
});
document.getElementById("btn-zoom-out").addEventListener("click", () => {
    const rect = viewport.getBoundingClientRect();
    zoomAtPoint(zoom / 1.3, rect.left + rect.width / 2, rect.top + rect.height / 2, true);
});
document.getElementById("btn-zoom-reset").addEventListener("click", () => {
    animateViewTo(computeInitialZoom(), 0, 0, 320);
});

// Zoom por Scroll do Mouse focado no cursor
viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    cancelViewAnim();
    const delta = e.deltaY < 0 ? 1.14 : 0.88;
    zoomAtPoint(zoom * delta, e.clientX, e.clientY, false);
}, { passive: false });

// Arrastar com Mouse
viewport.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || isAddMode) return;
    cancelViewAnim();
    isDragging = true;
    hasDragged = false;
    dragStartX = e.clientX - panX;
    dragStartY = e.clientY - panY;
});
window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const nx = e.clientX - dragStartX;
    const ny = e.clientY - dragStartY;
    if (Math.hypot(nx - panX, ny - panY) > 3) hasDragged = true;
    panX = nx;
    panY = ny;
    markInteracting();
    scheduleTransform();
});
window.addEventListener("mouseup", () => { isDragging = false; });

// Touch: Arrastar com 1 dedo e Pinça robusta com 2 dedos (sem salto nem sumiço do mapa)
function getTouchDist(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
}
function getTouchMid(t1, t2) {
    return { x: (t1.clientX + t2.clientX) * 0.5, y: (t1.clientY + t2.clientY) * 0.5 };
}

function beginPinchGesture(t1, t2) {
    const dist = getTouchDist(t1, t2);
    const mid = getTouchMid(t1, t2);
    isPinching = true;
    isDragging = false;
    hasDragged = true;
    pinchStartDist = Math.max(12, dist);
    pinchStartZoom = zoom;
    pinchLastMidX = mid.x;
    pinchLastMidY = mid.y;
}

viewport.addEventListener("touchstart", (e) => {
    if (isAddMode) return;
    cancelViewAnim();
    if (e.touches.length === 2) {
        beginPinchGesture(e.touches[0], e.touches[1]);
    } else if (e.touches.length === 1) {
        isPinching = false;
        isDragging = true;
        hasDragged = false;
        dragStartX = e.touches[0].clientX - panX;
        dragStartY = e.touches[0].clientY - panY;
    }
}, { passive: true });

viewport.addEventListener("touchmove", (e) => {
    if (isAddMode) return;

    if (e.touches.length === 2) {
        e.preventDefault();
        if (!isPinching || pinchStartDist <= 0) {
            beginPinchGesture(e.touches[0], e.touches[1]);
            return;
        }
        const dist = getTouchDist(e.touches[0], e.touches[1]);
        if (!Number.isFinite(dist) || dist < 8) return;

        const mid = getTouchMid(e.touches[0], e.touches[1]);
        panX += mid.x - pinchLastMidX;
        panY += mid.y - pinchLastMidY;
        pinchLastMidX = mid.x;
        pinchLastMidY = mid.y;

        const targetZoom = pinchStartZoom * (dist / pinchStartDist);
        zoomAtPoint(targetZoom, mid.x, mid.y, false);
    } else if (e.touches.length === 1 && isDragging && !isPinching) {
        e.preventDefault();
        const nx = e.touches[0].clientX - dragStartX;
        const ny = e.touches[0].clientY - dragStartY;
        if (Math.hypot(nx - panX, ny - panY) > 4) hasDragged = true;
        panX = nx;
        panY = ny;
        markInteracting();
        scheduleTransform();
    }
}, { passive: false });

function handleTouchEndOrCancel(e) {
    if (e.touches.length < 2) {
        isPinching = false;
    }
    if (e.touches.length === 1) {
        isDragging = true;
        dragStartX = e.touches[0].clientX - panX;
        dragStartY = e.touches[0].clientY - panY;
    } else if (e.touches.length === 0) {
        isDragging = false;
    }
}

viewport.addEventListener("touchend", handleTouchEndOrCancel);
viewport.addEventListener("touchcancel", () => {
    isPinching = false;
    isDragging = false;
});

window.addEventListener("resize", () => scheduleTransform());

// Filtro e busca compartilhados entre pinos e lista
function matchesFilterAndSearch(place) {
    if (activeFilter !== "all" && place.status !== activeFilter) return false;
    if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return place.name.toLowerCase().includes(q) || (place.region || "").toLowerCase().includes(q);
    }
    return true;
}

// Renderização dos marcadores em coordenadas de tela (sem CSS filter drop-shadow pesado nos 36 SVGs)
function renderMarkers() {
    pinsLayer.innerHTML = "";
    cachedPinEntries = [];
    const fragment = document.createDocumentFragment();

    placesMap.forEach((place) => {
        const pin = document.createElement("div");
        const isSelected = place.id === selectedPlaceId;
        const visible = matchesFilterAndSearch(place);
        const hasStatus = place.status === "visited" || place.status === "wishlist";

        pin.className = `city-pin ${place.priority ? "" : "secondary-city"} ${isSelected ? "selected" : ""} ${visible ? "" : "dimmed"} ${hasStatus ? "has-status" : ""}`;

        const statusBadge = place.status === "visited"
            ? `<span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-serra border border-ink text-[9px] flex items-center justify-center shadow">✓</span>`
            : place.status === "wishlist"
            ? `<span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-ouro border border-ink text-[9px] flex items-center justify-center shadow">★</span>`
            : "";

        const distLabel = place.distBH === 0 ? "Ponto de partida" : `${place.distBH} km de BH`;

        pin.innerHTML = `
            <div class="city-pin-body">
                <div class="city-tooltip">
                    <div class="text-xs font-bold leading-tight">${place.name}</div>
                    <div class="text-[10px] font-bold text-ouro">🚗 ${distLabel}</div>
                </div>
                <div class="city-pin-visual relative w-11 h-11 flex items-center justify-center">
                    <svg viewBox="-18 -30 36 39" class="w-11 h-11">
                        <ellipse cx="0" cy="5" rx="11.5" ry="2.8" fill="rgba(45,36,30,0.22)"/>
                        ${getIconSvg(place.icon)}
                    </svg>
                    ${statusBadge}
                </div>
                <span class="city-pin-label">${place.name}</span>
            </div>
        `;

        pin.addEventListener("click", (e) => {
            e.stopPropagation();
            if (hasDragged || isAddMode) return;
            openPanel(place.id);
        });

        fragment.appendChild(pin);
        cachedPinEntries.push({ el: pin, place });
    });

    pinsLayer.appendChild(fragment);
    updatePinPositions();
}
