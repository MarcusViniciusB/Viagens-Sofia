// =====================================================================
// INICIALIZAÇÃO IMEDIATA E SÍNCRONA DA APLICAÇÃO
// =====================================================================

initAuthGate();
loadMapsListFromLocal();
initDefaultPlaces();
loadBudgetsFromLocalCache();
initIconPicker();
initCalculator();
if (typeof initGraphicsSettings === "function") initGraphicsSettings();
zoom = computeInitialZoom();
applyTransform(false);
renderMarkers();
renderCityList();
updateStats();
