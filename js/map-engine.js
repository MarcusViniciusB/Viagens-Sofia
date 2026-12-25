// =====================================================================
// MOTOR DO MAPA: DISTÂNCIA, ZOOM, PAN, TOUCH, VISÃO 2.5D E MARCADORES
// =====================================================================

function estimateDistBH(x, y) {
    const dx = (x - BH_COORDS.x) * 12.2;
    const dy = (y - BH_COORDS.y) * 9.8;
    return Math.max(5, Math.round(Math.hypot(dx, dy)));
}

function computeInitialZoom() {
    const vw = viewport.clientWidth || window.innerWidth;
    const vh = viewport.clientHeight || window.innerHeight;
    const fitX = (vw * 0.92) / MAP_WIDTH;
    const fitY = (vh * 0.90) / MAP_HEIGHT;
    return Math.max(MIN_ZOOM, Math.min(1.1, Number(Math.min(fitX, fitY).toFixed(2))));
}

function clampPan() {
    const vw = viewport.clientWidth || window.innerWidth;
    const vh = viewport.clientHeight || window.innerHeight;
    const scaledW = MAP_WIDTH * zoom;
    const scaledH = MAP_HEIGHT * zoom;
    const marginX = Math.max(120, vw * 0.28);
    const marginY = Math.max(100, vh * 0.25);
    const maxX = Math.max(0, (scaledW - vw) / 2) + marginX;
    const maxY = Math.max(0, (scaledH - vh) / 2) + marginY;
    panX = Math.max(-maxX, Math.min(maxX, panX));
    panY = Math.max(-maxY, Math.min(maxY, panY));
}

function applyTransform(smooth = false) {
    clampPan();
    panZoomLayer.style.transition = smooth ? "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
    panZoomLayer.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;

    // Escala proporcional inversa dos ícones
    const invScale = zoom >= 1
        ? Math.max(0.32, Math.min(1, 1 / Math.pow(zoom, 0.72)))
        : Math.min(1.18, 1 / Math.pow(zoom, 0.35));
    pinsLayer.style.setProperty("--pin-scale", invScale.toFixed(3));
    viewport.classList.toggle("zoom-far", zoom < 1.35);
}

function zoomAtPoint(newZoom, clientX, clientY, smooth = false) {
    const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, newZoom));
    const rect = viewport.getBoundingClientRect();
    const cx = clientX - rect.left - rect.width / 2;
    const cy = clientY - rect.top - rect.height / 2;
    const factor = clamped / zoom;
    panX = cx - (cx - panX) * factor;
    panY = cy - (cy - panY) * factor;
    zoom = clamped;
    applyTransform(smooth);
}

function focusOnPlace(place) {
    const targetZoom = Math.max(zoom, 2.2);
    zoom = Math.min(MAX_ZOOM, targetZoom);
    const offsetX = ((place.x / 100) - 0.5) * MAP_WIDTH;
    const offsetY = ((place.y / 100) - 0.5) * MAP_HEIGHT;
    panX = -offsetX * zoom;
    panY = -offsetY * zoom;
    applyTransform(true);
    openPanel(place.id);
}

// Controles de View (2.5D / 2D)
document.getElementById("btn-toggle-view").addEventListener("click", () => {
    is25D = !is25D;
    viewport.classList.toggle("view-25d", is25D);
    viewport.classList.toggle("view-2d", !is25D);
    document.getElementById("view-icon").textContent = is25D ? "🧊" : "🗺️";
    document.getElementById("view-label").textContent = is25D ? "Visão 2.5D" : "Visão 2D";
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
    zoom = computeInitialZoom();
    panX = 0;
    panY = 0;
    applyTransform(true);
});

// Zoom por Scroll do Mouse focado no cursor
viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 1.14 : 0.88;
    zoomAtPoint(zoom * delta, e.clientX, e.clientY, false);
}, { passive: false });

// Arrastar com Mouse
viewport.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || isAddMode) return;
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
    applyTransform(false);
});
window.addEventListener("mouseup", () => { isDragging = false; });

// Touch: Arrastar com 1 dedo e Pinça com 2 dedos
function getTouchDist(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
}
function getTouchMid(t1, t2) {
    return { x: (t1.clientX + t2.clientX) / 2, y: (t1.clientY + t2.clientY) / 2 };
}

viewport.addEventListener("touchstart", (e) => {
    if (isAddMode) return;
    if (e.touches.length === 2) {
        isPinching = true;
        isDragging = false;
        pinchStartDist = getTouchDist(e.touches[0], e.touches[1]);
        pinchStartZoom = zoom;
        const mid = getTouchMid(e.touches[0], e.touches[1]);
        pinchLastMidX = mid.x;
        pinchLastMidY = mid.y;
    } else if (e.touches.length === 1) {
        isPinching = false;
        isDragging = true;
        hasDragged = false;
        dragStartX = e.touches[0].clientX - panX;
        dragStartY = e.touches[0].clientY - panY;
    }
}, { passive: true });

viewport.addEventListener("touchmove", (e) => {
    if (e.touches.length === 2 && isPinching) {
        e.preventDefault();
        const dist = getTouchDist(e.touches[0], e.touches[1]);
        const mid = getTouchMid(e.touches[0], e.touches[1]);
        panX += mid.x - pinchLastMidX;
        panY += mid.y - pinchLastMidY;
        pinchLastMidX = mid.x;
        pinchLastMidY = mid.y;
        const targetZoom = pinchStartZoom * (dist / (pinchStartDist || 1));
        zoomAtPoint(targetZoom, mid.x, mid.y, false);
    } else if (e.touches.length === 1 && isDragging) {
        e.preventDefault();
        const nx = e.touches[0].clientX - dragStartX;
        const ny = e.touches[0].clientY - dragStartY;
        if (Math.hypot(nx - panX, ny - panY) > 4) hasDragged = true;
        panX = nx;
        panY = ny;
        applyTransform(false);
    }
}, { passive: false });

viewport.addEventListener("touchend", (e) => {
    if (e.touches.length < 2) isPinching = false;
    if (e.touches.length === 1) {
        isDragging = true;
        dragStartX = e.touches[0].clientX - panX;
        dragStartY = e.touches[0].clientY - panY;
    } else if (e.touches.length === 0) {
        isDragging = false;
    }
});

window.addEventListener("resize", () => applyTransform(false));

// Filtro e busca compartilhados entre pinos e lista
function matchesFilterAndSearch(place) {
    if (activeFilter !== "all" && place.status !== activeFilter) return false;
    if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return place.name.toLowerCase().includes(q) || (place.region || "").toLowerCase().includes(q);
    }
    return true;
}

// Renderização dos marcadores no mapa
function renderMarkers() {
    pinsLayer.innerHTML = "";
    placesMap.forEach((place) => {
        const pin = document.createElement("div");
        const isSelected = place.id === selectedPlaceId;
        const visible = matchesFilterAndSearch(place);
        const hasStatus = place.status === "visited" || place.status === "wishlist";

        pin.className = `city-pin ${place.priority ? "" : "secondary-city"} ${isSelected ? "selected" : ""} ${visible ? "" : "dimmed"} ${hasStatus ? "has-status" : ""}`;
        pin.style.left = `${place.x}%`;
        pin.style.top = `${place.y}%`;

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
                    <svg viewBox="-18 -30 36 38" class="w-11 h-11 drop-shadow-[0_3px_2px_rgba(45,36,30,0.3)]">${getIconSvg(place.icon)}</svg>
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

        pinsLayer.appendChild(pin);
    });
}
