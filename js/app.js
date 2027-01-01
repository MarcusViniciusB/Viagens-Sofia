// =====================================================================
// INICIALIZAÇÃO IMEDIATA DA APLICAÇÃO (DADOS CARREGADOS APÓS AUTENTICAÇÃO)
// =====================================================================

initAuthGate();
initIconPicker();
initCalculator();
if (typeof initGraphicsSettings === "function") initGraphicsSettings();
zoom = computeInitialZoom();
applyTransform(false);
