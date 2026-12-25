// =====================================================================
// MODO EXPLORAÇÃO: DESTAQUE DE VISITADAS + NEBLINA EM ÁREAS NÃO VISITADAS
// =====================================================================

const SVG_NS = "http://www.w3.org/2000/svg";

function updateExplorationFog() {
    const fogLayer = document.getElementById("exploration-fog-layer");
    const clearSpotsGroup = document.getElementById("exploration-clear-spots");
    if (!fogLayer || !clearSpotsGroup) return;

    const explorationActive = typeof gfxState !== "undefined" && Boolean(gfxState.explorationMode);
    const fogActive = typeof isFeatureActive === "function" ? isFeatureActive("fog") : false;

    if (!explorationActive || !fogActive) {
        fogLayer.classList.add("hidden");
        return;
    }

    clearSpotsGroup.innerHTML = "";
    const fragment = document.createDocumentFragment();

    if (typeof placesMap !== "undefined") {
        placesMap.forEach((place) => {
            if (place.status !== "visited") return;
            const circle = document.createElementNS(SVG_NS, "circle");
            circle.setAttribute("cx", (place.x * 10).toFixed(1));
            circle.setAttribute("cy", (place.y * 8).toFixed(1));
            circle.setAttribute("r", place.priority ? "92" : "76");
            circle.setAttribute("fill", "url(#fog-clear-grad)");
            fragment.appendChild(circle);
        });
    }

    clearSpotsGroup.appendChild(fragment);
    fogLayer.classList.remove("hidden");
}
