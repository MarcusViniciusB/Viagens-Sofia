// =====================================================================
// PONTE LOW POLY 3D <-> MOTOR COMPARTILHADO DO PROJETO
// Inicializa a maquete Low Poly 3D e calibra as coordenadas apenas
// em tempo de renderização (sem alterar o banco ou o modo Cartoon).
// =====================================================================

(function () {
    // Ajuste visual exclusivo para alinhar as cidades ao relevo isométrico de minas-lowpoly.png
    function lowPolyMapPct(xPct, yPct) {
        let nx = xPct + (xPct < 45 ? (45 - xPct) * 0.11 : 0);
        let ny = yPct + (yPct < 30 ? 2.0 : 0) - (yPct > 60 ? (yPct - 60) * 0.20 : 0);
        if (xPct >= 22 && xPct <= 37 && yPct >= 67 && yPct <= 82) {
            nx += 2.6;
            ny -= 2.5;
        }
        if (xPct < 35 && yPct < 48) {
            ny += 2.4;
        }
        if (yPct > 84) {
            nx += 2.0;
            ny -= 1.6;
        }
        return { x: nx, y: ny };
    };
    }

    // Inverso aproximado para quando o usuário clicar no mapa em "+ Adicionar Lugar"
    function lowPolyUnmapPct(nx, ny) {
        const xPct = nx < 45 ? (nx - 45 * 0.08) / 0.92 : nx;
        let yPct = ny;
        if (ny < 31.8) {
            yPct = ny - 1.8;
        } else if (ny > 65) {
            yPct = (ny - 65 * 0.14) / 0.86;
        }
        return { x: xPct, y: yPct };
    }

    function installLowPolyProjection() {
        if (typeof window.projectMapToScreen === "function" && !window.__lpProjectionInstalled) {
            window.__lpProjectionInstalled = true;
            const origProject = window.projectMapToScreen;
            window.projectMapToScreen = function (xPct, yPct, halfW, halfH, scaleX, scaleY, cos, sin) {
                const adj = lowPolyMapPct(xPct, yPct);
                return origProject(adj.x, adj.y, halfW, halfH, scaleX, scaleY, cos, sin);
            };
        }

        if (typeof window.screenToMapPercent === "function" && !window.__lpScreenToMapInstalled) {
            window.__lpScreenToMapInstalled = true;
            const origScreenToMap = window.screenToMapPercent;
            window.screenToMapPercent = function (clientX, clientY) {
                const pt = origScreenToMap(clientX, clientY);
                return lowPolyUnmapPct(pt.x, pt.y);
            };
        }

        if (typeof window.buildIllustrativeRoute === "function" && !window.__lpRouteInstalled) {
            window.__lpRouteInstalled = true;
            const origBuildRoute = window.buildIllustrativeRoute;
            window.buildIllustrativeRoute = function (place) {
                const adj = lowPolyMapPct(place.x, place.y);
                return origBuildRoute(Object.assign({}, place, { x: adj.x, y: adj.y }));
            };
        }
    }

    function bootLowPolyBridge() {
        installLowPolyProjection();

        const places = typeof INITIAL_PLACES !== "undefined" ? INITIAL_PLACES : [];
        if (typeof window.initLowPolyTerrain === "function") {
            window.initLowPolyTerrain(places);
        }

        if (typeof window.updatePinPositions === "function") {
            window.updatePinPositions();
        }
        if (typeof window.updateVehicleRoute === "function") {
            window.updateVehicleRoute();
        }

        const viewportEl = document.getElementById("viewport");
        const pinsLayerEl = document.getElementById("pins-layer");

        // Garante que o zoom com a roda do mouse funcione mesmo com o cursor sobre um pino/cluster
        if (viewportEl && pinsLayerEl) {
            window.addEventListener("wheel", (e) => {
                if (e.target && pinsLayerEl.contains(e.target)) {
                    const cloned = new WheelEvent("wheel", {
                        deltaX: e.deltaX,
                        deltaY: e.deltaY,
                        deltaZ: e.deltaZ,
                        deltaMode: e.deltaMode,
                        clientX: e.clientX,
                        clientY: e.clientY,
                        ctrlKey: e.ctrlKey,
                        shiftKey: e.shiftKey,
                        altKey: e.altKey,
                        metaKey: e.metaKey,
                        bubbles: false,
                        cancelable: true
                    });
                    e.preventDefault();
                    viewportEl.dispatchEvent(cloned);
                }
            }, { passive: false });
        }

        // Aumenta suavemente os ícones das cidades conforme o usuário dá zoom
        const panZoomEl = document.getElementById("pan-zoom-layer");
        if (panZoomEl && pinsLayerEl) {
            const syncPinZoomScale = () => {
                const currentZoom = (typeof zoom === "number" && Number.isFinite(zoom)) ? zoom : 1;
                const scale = currentZoom <= 1 ? 1 : Math.min(1.85, 1 + (currentZoom - 1) * 0.24);
                pinsLayerEl.style.setProperty("--lp-pin-zoom-scale", scale.toFixed(3));
            };
            const zoomObs = new MutationObserver(syncPinZoomScale);
            zoomObs.observe(panZoomEl, { attributes: true, attributeFilter: ["style"] });
            syncPinZoomScale();
        }

        // Usa cidade pequena.png nas cidades secundárias (não prioritárias)
        if (pinsLayerEl) {
            const swapSecondaryCities = () => {
                const imgs = pinsLayerEl.querySelectorAll('.city-pin.secondary-city image[href="assets/cidade%20maior.png"]');
                imgs.forEach((img) => {
                    img.setAttribute("href", "assets/cidade%20pequena.png");
                });
            };
            const obs = new MutationObserver(swapSecondaryCities);
            obs.observe(pinsLayerEl, { childList: true });
            swapSecondaryCities();
        }
    }

    installLowPolyProjection();
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootLowPolyBridge);
    } else {
        bootLowPolyBridge();
    }
})();
