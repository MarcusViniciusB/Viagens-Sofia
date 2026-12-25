// =====================================================================
// INICIALIZAÇÃO IMEDIATA E SÍNCRONA DA APLICAÇÃO
// =====================================================================

initAuthGate();
loadMapsListFromLocal();
initDefaultPlaces();
initIconPicker();
zoom = computeInitialZoom();
applyTransform(false);
renderMarkers();
renderCityList();
updateStats();
