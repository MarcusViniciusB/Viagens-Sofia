// =====================================================================
// INICIALIZAÇÃO IMEDIATA DA APLICAÇÃO (DADOS CARREGADOS APÓS AUTENTICAÇÃO)
// =====================================================================

if (typeof renderActiveStateSvg === "function") renderActiveStateSvg(currentStateCode);
if (typeof updateStateContextLabels === "function") updateStateContextLabels(currentStateCode);
if (typeof initBrazilSelector === "function") initBrazilSelector();
initAuthGate();
initIconPicker();
initCalculator();
zoom = computeInitialZoom();
applyTransform(false);
if (typeof initGraphicsSettings === "function") initGraphicsSettings();
