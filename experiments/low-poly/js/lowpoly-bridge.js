// =====================================================================
// PONTE LOW POLY 3D <-> MOTOR COMPARTILHADO DO PROJETO
// Inicializa a maquete Low Poly 3D sobre o estado/Firebase compartilhado
// =====================================================================

(function () {
    function bootLowPolyBridge() {
        const places = typeof INITIAL_PLACES !== "undefined" ? INITIAL_PLACES : [];
        if (typeof window.initLowPolyTerrain === "function") {
            window.initLowPolyTerrain(places);
        }

        // Garante que o zoom com a roda do mouse funcione mesmo com o cursor sobre um pino/cluster
        const viewportEl = document.getElementById("viewport");
        const pinsLayerEl = document.getElementById("pins-layer");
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

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootLowPolyBridge);
    } else {
        bootLowPolyBridge();
    }
})();
