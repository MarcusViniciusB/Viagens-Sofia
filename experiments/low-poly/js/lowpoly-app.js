// =====================================================================
// APLICAÇÃO EXPERIMENTAL LOW POLY 3D — NOSSO MAPA DE MINAS
// Totalmente isolada e somente leitura sobre INITIAL_PLACES / BH_COORDS.
// Não lê nem grava localStorage ou Firebase do projeto principal.
// =====================================================================

(function () {
    const MAP_WIDTH = 1000;
    const MAP_HEIGHT = 800;
    const MIN_ZOOM = 0.55;
    const MAX_ZOOM = 6.0;
    const CLUSTER_MAX_ZOOM = 1.48;
    const CLUSTER_RADIUS_PX = 42;

    const places = (typeof INITIAL_PLACES !== "undefined" && Array.isArray(INITIAL_PLACES))
        ? INITIAL_PLACES.slice()
        : [];

    // Referências de DOM
    const viewport = document.getElementById("viewport");
    const panZoomLayer = document.getElementById("pan-zoom-layer");
    const mapStage = document.getElementById("map-stage");
    const pinsLayer = document.getElementById("pins-layer");

    const searchInput = document.getElementById("search-input");
    const regionSelect = document.getElementById("region-select");
    const countBadge = document.getElementById("places-count-badge");

    const btnZoomIn = document.getElementById("btn-zoom-in");
    const btnZoomOut = document.getElementById("btn-zoom-out");
    const btnReset = document.getElementById("btn-reset-view");
    const btnToggle25D = document.getElementById("btn-toggle-25d");
    const btnToggleDecor = document.getElementById("btn-toggle-decor");

    const detailPanel = document.getElementById("detail-panel");
    const detailTitle = document.getElementById("detail-title");
    const detailMeta = document.getElementById("detail-meta");
    const detailHighlights = document.getElementById("detail-highlights");
    const detailClose = document.getElementById("detail-close");
    const detailFocusBtn = document.getElementById("detail-focus-btn");
    const detailMapsLink = document.getElementById("detail-maps-link");
    const btnToggleNight = document.getElementById("btn-toggle-night");
    const nightIcon = document.getElementById("night-icon");
    const nightSkyGroup = document.getElementById("lp-night-sky");

    const btnOpenList = document.getElementById("btn-open-list");
    const btnCloseList = document.getElementById("btn-close-list");
    const drawerBackdrop = document.getElementById("lp-drawer-backdrop");
    const listDrawer = document.getElementById("lp-list-drawer");
    const drawerSearch = document.getElementById("drawer-search");
    const drawerSort = document.getElementById("drawer-sort");
    const drawerCityList = document.getElementById("drawer-city-list");

    const btnOpenCalc = document.getElementById("btn-open-calc");
    const btnCloseCalc = document.getElementById("btn-close-calc");
    const calcBackdrop = document.getElementById("lp-calc-backdrop");
    const calcDest = document.getElementById("calc-dest");
    const calcKm = document.getElementById("calc-km");
    const calcKml = document.getElementById("calc-kml");
    const calcPrice = document.getElementById("calc-price");
    const calcRoundtrip = document.getElementById("calc-roundtrip");
    const calcResKm = document.getElementById("calc-res-km");
    const calcResTime = document.getElementById("calc-res-time");
    const calcResLiters = document.getElementById("calc-res-liters");
    const calcResCost = document.getElementById("calc-res-cost");

    let isNight = false;

    // Estado da câmera e filtros (apenas em memória)
    let is25D = true;
    let tiltProgress = 1;
    let decorEnabled = true;
    let zoom = 1;
    let panX = 0;
    let panY = 0;
    let selectedPlaceId = null;
    let searchTerm = "";
    let selectedRegion = "all";

    let viewAnimFrame = null;
    let tiltAnimFrame = null;
    let rafRenderPending = false;
    let interactionIdleTimer = null;
    let lastClusterZoomBucket = null;

    function markInteracting() {
        panZoomLayer.classList.add("is-interacting");
        clearTimeout(interactionIdleTimer);
        interactionIdleTimer = setTimeout(() => {
            panZoomLayer.classList.remove("is-interacting");
        }, 90);
    }

    let pinEntries = [];
    let clusterEntries = [];

    // Estado de interação (mouse/touch)
    const activePointers = new Map();
    let isDragging = false;
    let hasDragged = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let panStartX = 0;
    let panStartY = 0;
    let pinchStartDist = 0;
    let pinchStartZoom = 1;

    function computeInitialZoom() {
        const vw = viewport.clientWidth || window.innerWidth;
        const vh = viewport.clientHeight || window.innerHeight;
        const effectiveH = MAP_HEIGHT * (is25D ? 0.85 : 1);
        const fitX = (vw * 0.90) / MAP_WIDTH;
        const fitY = (vh * 0.88) / effectiveH;
        return Math.max(MIN_ZOOM, Math.min(1.18, Number(Math.min(fitX, fitY).toFixed(2))));
    }

    function clampPan() {
        zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom));
        const vw = viewport.clientWidth || window.innerWidth;
        const vh = viewport.clientHeight || window.innerHeight;
        const yFactor = 1 - 0.17 * tiltProgress;
        const scaledW = MAP_WIDTH * zoom;
        const scaledH = MAP_HEIGHT * zoom * yFactor;
        const marginX = Math.max(100, vw * 0.25);
        const marginY = Math.max(90, vh * 0.24);
        const maxX = Math.max(0, (scaledW - vw) / 2) + marginX;
        const maxY = Math.max(0, (scaledH - vh) / 2) + marginY;
        panX = Math.max(-maxX, Math.min(maxX, panX));
        panY = Math.max(-maxY, Math.min(maxY, panY));
    }

    function projectMapToScreen(xPct, yPct, halfW, halfH, scaleX, scaleY, cos, sin) {
        const dx = (xPct * 0.01 - 0.5) * MAP_WIDTH;
        const dy = (yPct * 0.01 - 0.5) * MAP_HEIGHT;
        const rx = dx * cos - dy * sin;
        const ry = dx * sin + dy * cos;
        return {
            sx: Math.round((halfW + rx * scaleX) * 2) * 0.5,
            sy: Math.round((halfH + ry * scaleY) * 2) * 0.5
        };
    }

    function getFilteredPlaces() {
        const term = searchTerm.trim().toLowerCase();
        return places.filter((p) => {
            if (selectedRegion !== "all" && p.region !== selectedRegion) return false;
            if (term && !p.name.toLowerCase().includes(term) && !p.region.toLowerCase().includes(term)) {
                return false;
            }
            return true;
        });
    }

    function clearClusters() {
        for (let i = 0; i < clusterEntries.length; i++) {
            clusterEntries[i].el.remove();
        }
        clusterEntries = [];
    }

    function buildPinElements() {
        pinsLayer.innerHTML = "";
        pinEntries = [];
        clearClusters();

        const filtered = getFilteredPlaces();
        if (countBadge) {
            countBadge.textContent = `${filtered.length} de ${places.length} destinos`;
        }

        const frag = document.createDocumentFragment();
        filtered.forEach((place) => {
            const isBH = place.id === "belo-horizonte" || place.distBH === 0;
            const isMajor = isBH || Boolean(place.priority);

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `lp-pin ${isBH ? "is-bh" : isMajor ? "is-major" : "is-minor"}`;
            if (place.id === selectedPlaceId) btn.classList.add("is-selected");
            btn.setAttribute("aria-label", `${place.name} (${place.region})`);

            const iconMarkup = getLowPolyIconSvg(place.icon, isBH);
            btn.innerHTML = `
                <span class="lp-pin-body">
                    <svg class="lp-pin-svg" viewBox="-18 -24 36 42" aria-hidden="true">
                        ${iconMarkup}
                    </svg>
                </span>
                <span class="lp-pin-label">${place.name}</span>
            `;

            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (hasDragged) return;
                selectPlace(place.id);
            });

            frag.appendChild(btn);
            pinEntries.push({
                place,
                el: btn,
                isBH,
                isMajor,
                sx: 0,
                sy: 0
            });
        });

        pinsLayer.appendChild(frag);
        lastClusterZoomBucket = null;
        scheduleRender();
    }

    function createClusterElement(cluster) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lp-cluster";
        btn.innerHTML = `
            <span class="lp-cluster-badge">
                <svg width="13" height="13" viewBox="-10 -10 20 20" aria-hidden="true">
                    <polygon points="0,-9 8,-3 5,8 -5,8 -8,-3" fill="#2B6A4A"/>
                    <polygon points="0,-9 8,-3 0,0" fill="#539E58"/>
                </svg>
                <span>${cluster.members.length}</span>
            </span>
        `;
        btn.title = `${cluster.members.length} destinos próximos — clique para aproximar`;
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (hasDragged) return;
            const targetZoom = Math.min(MAX_ZOOM, Math.max(1.75, zoom * 1.65));
            focusCoordinates(cluster.avgX, cluster.avgY, targetZoom);
        });
        return btn;
    }

    function updateClustersAndVisibility() {
        const useClustering = zoom < CLUSTER_MAX_ZOOM && !searchTerm.trim() && selectedRegion === "all";
        const bucket = useClustering ? Math.round(zoom * 10) : "none";

        if (bucket === lastClusterZoomBucket) {
            for (let i = 0; i < clusterEntries.length; i++) {
                const c = clusterEntries[i];
                const pos = projectMapToScreen(
                    c.avgX, c.avgY,
                    (viewport.clientWidth || window.innerWidth) * 0.5 + panX,
                    (viewport.clientHeight || window.innerHeight) * 0.5 + panY,
                    zoom,
                    zoom * (1 - 0.17 * tiltProgress),
                    Math.cos((-2 * tiltProgress * Math.PI) / 180),
                    Math.sin((-2 * tiltProgress * Math.PI) / 180)
                );
                c.el.style.transform = `translate3d(${pos.sx}px, ${pos.sy}px, 0)`;
            }
            return;
        }

        lastClusterZoomBucket = bucket;
        clearClusters();

        if (!useClustering) {
            for (let i = 0; i < pinEntries.length; i++) {
                pinEntries[i].el.style.display = "flex";
            }
            return;
        }

        // Mantém BH, destaques prioritários e o pino selecionado sempre visíveis
        const clusterCandidates = [];
        for (let i = 0; i < pinEntries.length; i++) {
            const entry = pinEntries[i];
            if (entry.isMajor || entry.place.id === selectedPlaceId) {
                entry.el.style.display = "flex";
            } else {
                clusterCandidates.push(entry);
            }
        }

        const visitedIdx = new Set();
        const frag = document.createDocumentFragment();

        for (let i = 0; i < clusterCandidates.length; i++) {
            if (visitedIdx.has(i)) continue;
            const base = clusterCandidates[i];
            const group = [base];
            visitedIdx.add(i);

            for (let j = i + 1; j < clusterCandidates.length; j++) {
                if (visitedIdx.has(j)) continue;
                const other = clusterCandidates[j];
                if (Math.hypot(base.sx - other.sx, base.sy - other.sy) <= CLUSTER_RADIUS_PX) {
                    group.push(other);
                    visitedIdx.add(j);
                }
            }

            if (group.length >= 2) {
                let sumX = 0;
                let sumY = 0;
                for (let k = 0; k < group.length; k++) {
                    group[k].el.style.display = "none";
                    sumX += group[k].place.x;
                    sumY += group[k].place.y;
                }
                const avgX = sumX / group.length;
                const avgY = sumY / group.length;
                const cluster = { members: group, avgX, avgY, el: null };
                cluster.el = createClusterElement(cluster);
                const pos = projectMapToScreen(
                    avgX, avgY,
                    (viewport.clientWidth || window.innerWidth) * 0.5 + panX,
                    (viewport.clientHeight || window.innerHeight) * 0.5 + panY,
                    zoom,
                    zoom * (1 - 0.17 * tiltProgress),
                    Math.cos((-2 * tiltProgress * Math.PI) / 180),
                    Math.sin((-2 * tiltProgress * Math.PI) / 180)
                );
                cluster.el.style.transform = `translate3d(${pos.sx}px, ${pos.sy}px, 0)`;
                frag.appendChild(cluster.el);
                clusterEntries.push(cluster);
            } else {
                base.el.style.display = "flex";
            }
        }

        pinsLayer.appendChild(frag);
    }

    function renderFrame() {
        rafRenderPending = false;
        markInteracting();
        clampPan();

        const yFactor = 1 - 0.17 * tiltProgress;
        const angleDeg = -2 * tiltProgress;
        panZoomLayer.style.transform = `translate(${panX.toFixed(2)}px, ${panY.toFixed(2)}px) scale(${zoom.toFixed(4)})`;
        mapStage.style.transform = `scaleY(${yFactor.toFixed(4)}) rotate(${angleDeg.toFixed(3)}deg)`;

        viewport.classList.toggle("zoom-far", zoom < 1.05);

        const vw = viewport.clientWidth || window.innerWidth;
        const vh = viewport.clientHeight || window.innerHeight;
        const halfW = vw * 0.5 + panX;
        const halfH = vh * 0.5 + panY;
        const scaleX = zoom;
        const scaleY = zoom * yFactor;
        const angleRad = (angleDeg * Math.PI) / 180;
        const cos = Math.cos(angleRad);
        const sin = Math.sin(angleRad);

        const pinScale = zoom >= 1 ? Math.min(1.42, 1 + (zoom - 1) * 0.12) : Math.max(0.82, Math.pow(zoom, 0.42));
        const scaleStr = pinScale === 1 ? "" : ` scale(${pinScale.toFixed(3)})`;

        for (let i = 0; i < pinEntries.length; i++) {
            const entry = pinEntries[i];
            const pos = projectMapToScreen(entry.place.x, entry.place.y, halfW, halfH, scaleX, scaleY, cos, sin);
            entry.sx = pos.sx;
            entry.sy = pos.sy;
            entry.el.style.transform = `translate3d(${pos.sx}px, ${pos.sy}px, 0) translate(-50%, -82%)${scaleStr}`;
        }

        updateClustersAndVisibility();
    }

    function scheduleRender() {
        if (rafRenderPending) return;
        rafRenderPending = true;
        requestAnimationFrame(renderFrame);
    }

    function animateViewTo(targetZoom, targetPanX, targetPanY, duration = 340) {
        if (viewAnimFrame !== null) {
            cancelAnimationFrame(viewAnimFrame);
            viewAnimFrame = null;
        }
        const startZoom = zoom;
        const startX = panX;
        const startY = panY;
        const startTime = performance.now();

        function step(now) {
            const t = Math.min(1, (now - startTime) / duration);
            const ease = 1 - Math.pow(1 - t, 3);
            zoom = startZoom + (targetZoom - startZoom) * ease;
            panX = startX + (targetPanX - startX) * ease;
            panY = startY + (targetPanY - startY) * ease;
            renderFrame();
            if (t < 1) {
                viewAnimFrame = requestAnimationFrame(step);
            } else {
                viewAnimFrame = null;
            }
        }
        viewAnimFrame = requestAnimationFrame(step);
    }

    function focusCoordinates(xPct, yPct, targetZoom = Math.max(zoom, 1.65)) {
        const dx = (xPct * 0.01 - 0.5) * MAP_WIDTH;
        const dy = (yPct * 0.01 - 0.5) * MAP_HEIGHT;
        const yFactor = 1 - 0.17 * tiltProgress;
        const angleRad = (-2 * tiltProgress * Math.PI) / 180;
        const rx = dx * Math.cos(angleRad) - dy * Math.sin(angleRad);
        const ry = dx * Math.sin(angleRad) + dy * Math.cos(angleRad);
        animateViewTo(targetZoom, -rx * targetZoom, -ry * targetZoom * yFactor, 360);
    }

    let routeAnimFrame = null;
    let routePoints = null;

    function stopLowPolyRoute() {
        if (routeAnimFrame !== null) {
            cancelAnimationFrame(routeAnimFrame);
            routeAnimFrame = null;
        }
    }

    function positionLowPolyCar(t) {
        const carEl = document.getElementById("lp-animated-car");
        if (!carEl || !routePoints) return;
        const { p0, p1, p2 } = routePoints;
        const u = 1 - t;
        const x = u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x;
        const y = u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y;
        const dx = 2 * u * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
        const dy = 2 * u * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
        let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        let flipX = 1;
        if (dx < 0) {
            flipX = -1;
            angle += 180;
        }
        carEl.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${flipX}, 1)`);
    }

    function updateLowPolyRoute(place) {
        const layer = document.getElementById("lp-illustrative-route-layer");
        const glowEl = document.getElementById("lp-route-glow");
        const pathEl = document.getElementById("lp-route-path");
        if (!layer || !pathEl) return;

        const bh = typeof BH_COORDS !== "undefined" ? BH_COORDS : { x: 48.6, y: 54.0 };
        if (!place || place.distBH === 0 || (Math.abs(place.x - bh.x) < 0.2 && Math.abs(place.y - bh.y) < 0.2)) {
            stopLowPolyRoute();
            layer.style.display = "none";
            routePoints = null;
            return;
        }

        const p0 = { x: bh.x * 10, y: bh.y * 8 };
        const p2 = { x: place.x * 10, y: place.y * 8 };
        const mx = (p0.x + p2.x) * 0.5;
        const my = (p0.y + p2.y) * 0.5;
        const vx = p2.x - p0.x;
        const vy = p2.y - p0.y;
        const dist = Math.hypot(vx, vy) || 1;
        const arc = Math.min(65, Math.max(18, dist * 0.22));
        const nx = -vy / dist;
        const ny = vx / dist;
        const dir = ny <= 0 ? 1 : -1;
        const p1 = {
            x: Math.max(40, Math.min(960, mx + nx * arc * dir)),
            y: Math.max(40, Math.min(760, my + ny * arc * dir))
        };

        routePoints = { p0, p1, p2, dist };
        const dAttr = `M ${p0.x.toFixed(1)},${p0.y.toFixed(1)} Q ${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
        pathEl.setAttribute("d", dAttr);
        if (glowEl) glowEl.setAttribute("d", dAttr);
        layer.style.display = "";

        stopLowPolyRoute();
        const duration = Math.max(2400, Math.min(5400, dist * 13));
        const start = performance.now();
        function animate(now) {
            if (!routePoints) return;
            const t = ((now - start) % duration) / duration;
            const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            positionLowPolyCar(eased);
            routeAnimFrame = requestAnimationFrame(animate);
        }
        positionLowPolyCar(0);
        routeAnimFrame = requestAnimationFrame(animate);
    }

    function selectPlace(placeId) {
        selectedPlaceId = placeId;
        const place = places.find((p) => p.id === placeId);

        for (let i = 0; i < pinEntries.length; i++) {
            pinEntries[i].el.classList.toggle("is-selected", pinEntries[i].place.id === placeId);
        }

        if (!place) {
            detailPanel.classList.add("is-hidden");
            updateLowPolyRoute(null);
            return;
        }

        detailTitle.textContent = place.name;
        const distLabel = place.distBH === 0 ? "Marco Zero (Capital)" : `${place.distBH} km de BH`;
        detailMeta.textContent = `${place.region} · ${distLabel}`;
        detailHighlights.textContent = place.highlights || "Destino turístico de Minas Gerais.";

        const query = encodeURIComponent(place.mapsQuery || `${place.name}, Minas Gerais, Brasil`);
        detailMapsLink.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
        detailPanel.classList.remove("is-hidden");
        updateLowPolyRoute(place);

        lastClusterZoomBucket = null;
        scheduleRender();
    }

    function toggle25D() {
        is25D = !is25D;
        btnToggle25D.classList.toggle("is-active", is25D);
        btnToggle25D.textContent = is25D ? "2.5D" : "2D";

        if (tiltAnimFrame !== null) cancelAnimationFrame(tiltAnimFrame);
        const startTilt = tiltProgress;
        const targetTilt = is25D ? 1 : 0;
        const startTime = performance.now();

        function step(now) {
            const t = Math.min(1, (now - startTime) / 300);
            const ease = 1 - Math.pow(1 - t, 3);
            tiltProgress = startTilt + (targetTilt - startTilt) * ease;
            lastClusterZoomBucket = null;
            renderFrame();
            if (t < 1) {
                tiltAnimFrame = requestAnimationFrame(step);
            } else {
                tiltAnimFrame = null;
            }
        }
        tiltAnimFrame = requestAnimationFrame(step);
    }

    function toggleDecor() {
        decorEnabled = !decorEnabled;
        document.body.classList.toggle("no-decor", !decorEnabled);
        btnToggleDecor.classList.toggle("is-active", decorEnabled);
        btnToggleDecor.textContent = decorEnabled ? "Decor: On" : "Decor: Off";
    }

    function populateRegionFilter() {
        const regions = Array.from(new Set(places.map((p) => p.region))).sort();
        regions.forEach((r) => {
            const opt = document.createElement("option");
            opt.value = r;
            opt.textContent = r;
            regionSelect.appendChild(opt);
        });
    }

    function toggleNightMode() {
        isNight = !isNight;
        document.body.classList.toggle("lp-night", isNight);
        if (btnToggleNight) btnToggleNight.classList.toggle("is-active", isNight);
        if (nightIcon) nightIcon.textContent = isNight ? "🌙" : "☀️";
        if (nightSkyGroup) nightSkyGroup.style.display = isNight ? "" : "none";
    }

    function openListDrawer() {
        renderDrawerList();
        drawerBackdrop.classList.add("is-open");
        listDrawer.classList.add("is-open");
    }

    function closeListDrawer() {
        drawerBackdrop.classList.remove("is-open");
        listDrawer.classList.remove("is-open");
    }

    function renderDrawerList() {
        const term = (drawerSearch.value || "").trim().toLowerCase();
        const sortBy = drawerSort.value || "dist";
        const items = places
            .filter((p) => !term || p.name.toLowerCase().includes(term) || p.region.toLowerCase().includes(term))
            .sort((a, b) => sortBy === "name" ? a.name.localeCompare(b.name, "pt-BR") : a.distBH - b.distBH);

        const frag = document.createDocumentFragment();
        items.forEach((p) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "lp-city-row";
            const distText = p.distBH === 0 ? "Capital" : `${p.distBH} km`;
            btn.innerHTML = `
                <div>
                    <div class="lp-city-name">${p.name}</div>
                    <div class="lp-city-region">${p.region}</div>
                </div>
                <span class="lp-city-dist">${distText}</span>
            `;
            btn.addEventListener("click", () => {
                closeListDrawer();
                selectPlace(p.id);
                focusCoordinates(p.x, p.y, Math.max(zoom, 1.9));
            });
            frag.appendChild(btn);
        });
        drawerCityList.innerHTML = "";
        drawerCityList.appendChild(frag);
    }

    function populateCalculator() {
        const sorted = places.filter((p) => p.distBH > 0).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
        sorted.forEach((p) => {
            const opt = document.createElement("option");
            opt.value = p.id;
            opt.textContent = `${p.name} (${p.distBH} km)`;
            if (p.id === "ouro-preto") opt.selected = true;
            calcDest.appendChild(opt);
        });
        const initial = places.find((p) => p.id === calcDest.value);
        if (initial) calcKm.value = initial.distBH;
        updateCalculator();
    }

    function updateCalculator() {
        const baseKm = Math.max(0, parseFloat(calcKm.value) || 0);
        const kml = Math.max(1, parseFloat(calcKml.value) || 12);
        const price = Math.max(0, parseFloat(calcPrice.value) || 0);
        const mult = calcRoundtrip.checked ? 2 : 1;

        const totalKm = Math.round(baseKm * mult);
        const totalHours = totalKm / 78;
        const hrs = Math.floor(totalHours);
        const mins = Math.round((totalHours - hrs) * 60);
        const liters = totalKm / kml;
        const cost = liters * price;

        calcResKm.textContent = `${totalKm} km`;
        calcResTime.textContent = hrs > 0 ? `~${hrs}h ${mins}min` : `~${mins}min`;
        calcResLiters.textContent = `${liters.toFixed(1).replace(".", ",")} L`;
        calcResCost.textContent = `R$ ${cost.toFixed(2).replace(".", ",")}`;
    }

    function openCalcModal() {
        if (selectedPlaceId) {
            const sel = places.find((p) => p.id === selectedPlaceId && p.distBH > 0);
            if (sel) {
                calcDest.value = sel.id;
                calcKm.value = sel.distBH;
            }
        }
        updateCalculator();
        calcBackdrop.classList.add("is-open");
    }

    function closeCalcModal() {
        calcBackdrop.classList.remove("is-open");
    }
    function bindEvents() {
        // Pointer pan & pinch-zoom
        viewport.addEventListener("pointerdown", (e) => {
            if (e.button !== 0 && e.pointerType === "mouse") return;
            activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
            viewport.setPointerCapture(e.pointerId);

            if (activePointers.size === 1) {
                isDragging = true;
                hasDragged = false;
                dragStartX = e.clientX;
                dragStartY = e.clientY;
                panStartX = panX;
                panStartY = panY;
                viewport.classList.add("is-dragging");
            } else if (activePointers.size === 2) {
                isDragging = false;
                const pts = Array.from(activePointers.values());
                pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
                pinchStartZoom = zoom;
            }
        });

        viewport.addEventListener("pointermove", (e) => {
            if (!activePointers.has(e.pointerId)) return;
            activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

            if (activePointers.size === 2) {
                const pts = Array.from(activePointers.values());
                const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
                if (pinchStartDist > 0) {
                    zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, pinchStartZoom * (dist / pinchStartDist)));
                    scheduleRender();
                }
                return;
            }

            if (isDragging) {
                const dx = e.clientX - dragStartX;
                const dy = e.clientY - dragStartY;
                if (Math.hypot(dx, dy) > 4) hasDragged = true;
                panX = panStartX + dx;
                panY = panStartY + dy;
                scheduleRender();
            }
        });

        function handlePointerUp(e) {
            activePointers.delete(e.pointerId);
            if (activePointers.size < 2) pinchStartDist = 0;
            if (activePointers.size === 0) {
                isDragging = false;
                viewport.classList.remove("is-dragging");
                setTimeout(() => { hasDragged = false; }, 30);
            }
        }

        viewport.addEventListener("pointerup", handlePointerUp);
        viewport.addEventListener("pointercancel", handlePointerUp);

        // Zoom com roda do mouse centrado no cursor
        window.addEventListener("wheel", (e) => {
            if (e.target && e.target.closest && e.target.closest(".hud-panel")) return;
            e.preventDefault();
            const factor = e.deltaY < 0 ? 1.14 : 0.88;
            const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom * factor));
            if (nextZoom === zoom) return;

            const rect = viewport.getBoundingClientRect();
            const cx = e.clientX - rect.left - rect.width * 0.5;
            const cy = e.clientY - rect.top - rect.height * 0.5;
            const ratio = nextZoom / zoom;
            panX = cx - (cx - panX) * ratio;
            panY = cy - (cy - panY) * ratio;
            zoom = nextZoom;
            scheduleRender();
        }, { passive: false });

        // Controles de interface
        btnZoomIn.addEventListener("click", () => {
            animateViewTo(Math.min(MAX_ZOOM, zoom * 1.32), panX * 1.32, panY * 1.32, 220);
        });

        btnZoomOut.addEventListener("click", () => {
            animateViewTo(Math.max(MIN_ZOOM, zoom / 1.32), panX / 1.32, panY / 1.32, 220);
        });

        btnReset.addEventListener("click", () => {
            animateViewTo(computeInitialZoom(), 0, 0, 360);
        });

        btnToggle25D.addEventListener("click", toggle25D);
        btnToggleDecor.addEventListener("click", toggleDecor);
        btnToggleNight.addEventListener("click", toggleNightMode);
        btnOpenList.addEventListener("click", openListDrawer);
        btnCloseList.addEventListener("click", closeListDrawer);
        drawerBackdrop.addEventListener("click", closeListDrawer);
        drawerSearch.addEventListener("input", renderDrawerList);
        drawerSort.addEventListener("change", renderDrawerList);

        btnOpenCalc.addEventListener("click", openCalcModal);
        btnCloseCalc.addEventListener("click", closeCalcModal);
        calcBackdrop.addEventListener("click", (e) => {
            if (e.target === calcBackdrop) closeCalcModal();
        });
        calcDest.addEventListener("change", () => {
            const p = places.find((item) => item.id === calcDest.value);
            if (p) calcKm.value = p.distBH;
            updateCalculator();
        });
        [calcKm, calcKml, calcPrice, calcRoundtrip].forEach((el) => {
            el.addEventListener("input", updateCalculator);
            el.addEventListener("change", updateCalculator);
        });

        searchInput.addEventListener("input", (e) => {
            searchTerm = e.target.value;
            buildPinElements();
        });

        searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                const matches = getFilteredPlaces();
                if (matches.length > 0) {
                    selectPlace(matches[0].id);
                    focusCoordinates(matches[0].x, matches[0].y, Math.max(zoom, 1.85));
                }
            }
        });

        regionSelect.addEventListener("change", (e) => {
            selectedRegion = e.target.value;
            buildPinElements();
        });

        detailClose.addEventListener("click", () => selectPlace(null));
        detailFocusBtn.addEventListener("click", () => {
            const p = places.find((item) => item.id === selectedPlaceId);
            if (p) focusCoordinates(p.x, p.y, Math.max(zoom, 1.9));
        });

        viewport.addEventListener("click", () => {
            if (!hasDragged && selectedPlaceId) {
                selectPlace(null);
            }
        });

        window.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeListDrawer();
                closeCalcModal();
                if (selectedPlaceId) selectPlace(null);
            }
        });

        window.addEventListener("resize", scheduleRender);
    }

    function init() {
        if (typeof window.initLowPolyTerrain === "function") {
            window.initLowPolyTerrain(places);
        }
        populateRegionFilter();
        populateCalculator();
        zoom = computeInitialZoom();
        buildPinElements();
        bindEvents();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
