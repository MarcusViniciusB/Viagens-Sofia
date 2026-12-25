// =====================================================================
// CALCULADORA DE GASTOS DE VIAGEM E ORÇAMENTOS POR MAPA
// =====================================================================

(() => {
    let calcTripType = "roundtrip";
    let calcInitialized = false;

    const brlFormatter = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    function formatBRL(value) {
        return brlFormatter.format(Number.isFinite(value) ? value : 0);
    }

    function escapeHtml(str) {
        return String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function toNonNegativeFloat(raw, fallback = 0) {
        const normalized = String(raw ?? "").replace(",", ".");
        const parsed = parseFloat(normalized);
        if (!Number.isFinite(parsed) || parsed < 0) return fallback;
        return parsed;
    }

    function toPositiveInt(raw, min = 0, fallback = 0) {
        const parsed = parseInt(raw, 10);
        if (!Number.isFinite(parsed) || parsed < min) return fallback;
        return parsed;
    }

    function isOriginBH(originText) {
        const norm = String(originText || "").trim().toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        return norm === "" || norm === "belo horizonte" || norm === "bh";
    }

    function getEl(id) {
        return document.getElementById(id);
    }

    function updateCalcMapBadge() {
        const badge = getEl("calc-map-badge");
        if (!badge || typeof getCurrentMapMeta !== "function") return;
        const meta = getCurrentMapMeta();
        badge.textContent = `${meta.emoji || "🗺️"} ${meta.name || "Meu Mapa"}`;
    }

    function setTripType(type) {
        calcTripType = type === "oneway" ? "oneway" : "roundtrip";
        document.querySelectorAll(".calc-trip-btn").forEach(btn => {
            const active = btn.dataset.tripType === calcTripType;
            btn.classList.toggle("bg-ouro", active);
            btn.classList.toggle("text-ink", active);
            btn.classList.toggle("bg-white", !active);
            btn.classList.toggle("text-ink/75", !active);
        });
        recalculateAndRender();
    }

    function switchCalcTab(tab) {
        const formView = getEl("calc-view-form");
        const savedView = getEl("calc-view-saved");
        const tabForm = getEl("calc-tab-form");
        const tabSaved = getEl("calc-tab-saved");
        if (!formView || !savedView) return;

        const isForm = tab === "form";
        formView.classList.toggle("hidden", !isForm);
        savedView.classList.toggle("hidden", isForm);

        tabForm.classList.toggle("bg-ouro", isForm);
        tabForm.classList.toggle("text-ink", isForm);
        tabForm.classList.toggle("bg-white", !isForm);
        tabForm.classList.toggle("text-ink/75", !isForm);

        tabSaved.classList.toggle("bg-ouro", !isForm);
        tabSaved.classList.toggle("text-ink", !isForm);
        tabSaved.classList.toggle("bg-white", isForm);
        tabSaved.classList.toggle("text-ink/75", isForm);

        if (!isForm) {
            renderSavedBudgets();
        }
    }

    function populateCalculatorDestinations(preserveSelection = true) {
        const select = getEl("calc-destination");
        if (!select) return;
        const previousVal = preserveSelection ? select.value : "";

        const places = Array.from(placesMap.values())
            .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

        select.innerHTML = "";
        places.forEach(place => {
            const opt = document.createElement("option");
            opt.value = place.id;
            const dist = typeof place.distBH === "number" ? place.distBH : 0;
            opt.textContent = `${place.name} (${dist} km de BH)`;
            select.appendChild(opt);
        });

        const customOpt = document.createElement("option");
        customOpt.value = "__custom__";
        customOpt.textContent = "✏️ Outro destino (distância manual)";
        select.appendChild(customOpt);

        if (previousVal && Array.from(select.options).some(o => o.value === previousVal)) {
            select.value = previousVal;
        } else if (places.length > 0) {
            const defaultPlace = places.find(p => p.id === "ouro-preto") || places[0];
            select.value = defaultPlace.id;
        }
    }

    function applyDestinationDistance(forceBH = false) {
        const select = getEl("calc-destination");
        const originInput = getEl("calc-origin");
        const distInput = getEl("calc-distance");
        if (!select || !distInput) return;

        const place = placesMap.get(select.value);
        if (!place) return;

        if (forceBH && originInput) {
            originInput.value = "Belo Horizonte";
        }
        if (forceBH || isOriginBH(originInput?.value)) {
            distInput.value = typeof place.distBH === "number" ? place.distBH : 0;
        }
    }

    function readFormInputs() {
        const destId = getEl("calc-destination")?.value || "";
        const place = placesMap.get(destId);
        const destinationName = place ? place.name : "Destino personalizado";

        const rawTitle = (getEl("calc-budget-title")?.value || "").trim();
        const originCity = (getEl("calc-origin")?.value || "").trim() || "Belo Horizonte";
        const distanceKm = toNonNegativeFloat(getEl("calc-distance")?.value, 0);

        const rawConsumption = toNonNegativeFloat(getEl("calc-consumption")?.value, 0);
        const consumptionKmL = rawConsumption > 0 ? rawConsumption : 0;

        const fuelPrice = toNonNegativeFloat(getEl("calc-fuel-price")?.value, 0);
        const travelers = toPositiveInt(getEl("calc-travelers")?.value, 1, 1);
        const days = toPositiveInt(getEl("calc-days")?.value, 1, 1);
        const nights = toPositiveInt(getEl("calc-nights")?.value, 0, 0);
        const dailyRate = toNonNegativeFloat(getEl("calc-daily-rate")?.value, 0);
        const foodPerPersonDay = toNonNegativeFloat(getEl("calc-food-day")?.value, 0);
        const tolls = toNonNegativeFloat(getEl("calc-tolls")?.value, 0);
        const parking = toNonNegativeFloat(getEl("calc-parking")?.value, 0);
        const tickets = toNonNegativeFloat(getEl("calc-tickets")?.value, 0);
        const extras = toNonNegativeFloat(getEl("calc-extras")?.value, 0);
        const contingencyPct = Math.min(100, toNonNegativeFloat(getEl("calc-contingency")?.value, 0));

        return {
            title: rawTitle,
            placeId: place ? place.id : "",
            destinationName,
            originCity,
            distanceKm,
            tripType: calcTripType,
            consumptionKmL,
            fuelPrice,
            travelers,
            days,
            nights,
            dailyRate,
            foodPerPersonDay,
            tolls,
            parking,
            tickets,
            extras,
            contingencyPct
        };
    }

    function calculateTripCosts(data) {
        const multiplier = data.tripType === "oneway" ? 1 : 2;
        const totalKm = data.distanceKm * multiplier;
        const fuelLiters = data.consumptionKmL > 0 ? totalKm / data.consumptionKmL : 0;
        const fuelCost = fuelLiters * data.fuelPrice;
        const lodgingCost = data.nights * data.dailyRate;
        const foodCost = data.days * data.travelers * data.foodPerPersonDay;
        const extrasTotal = data.tolls + data.parking + data.tickets + data.extras;
        const subtotal = fuelCost + lodgingCost + foodCost + extrasTotal;
        const contingencyCost = subtotal * (data.contingencyPct / 100);
        const totalCost = subtotal + contingencyCost;
        const costPerPerson = data.travelers > 0 ? totalCost / data.travelers : 0;
        const costPerDay = data.days > 0 ? totalCost / data.days : 0;

        return {
            totalKm,
            fuelLiters,
            fuelCost,
            lodgingCost,
            foodCost,
            extrasTotal,
            contingencyCost,
            totalCost,
            costPerPerson,
            costPerDay
        };
    }

    function renderExpenseChart(costs) {
        const svg = getEl("calc-chart-svg");
        const legend = getEl("calc-chart-legend");
        const centerEl = getEl("calc-chart-center");
        if (!svg || !legend || !centerEl) return;

        const categories = [
            { label: "Combustível", value: costs.fuelCost, color: "#C8643B" },
            { label: "Hospedagem", value: costs.lodgingCost, color: "#F4B942" },
            { label: "Alimentação", value: costs.foodCost, color: "#6BBF59" },
            { label: "Extras & Passeios", value: costs.extrasTotal, color: "#5BBCE3" },
            { label: "Imprevistos", value: costs.contingencyCost, color: "#9E4A2B" }
        ];

        const total = costs.totalCost;
        centerEl.textContent = formatBRL(total);

        const radius = 42;
        const circumference = 2 * Math.PI * radius;

        if (total <= 0) {
            svg.innerHTML = `<circle cx="60" cy="60" r="${radius}" fill="none" stroke="#E5DEC9" stroke-width="20"></circle>`;
        } else {
            let offset = 0;
            const segments = [];
            categories.forEach(cat => {
                if (cat.value <= 0) return;
                const fraction = cat.value / total;
                const dash = fraction * circumference;
                segments.push(
                    `<circle cx="60" cy="60" r="${radius}" fill="none" stroke="${cat.color}" stroke-width="20" stroke-dasharray="${dash.toFixed(2)} ${circumference.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"></circle>`
                );
                offset += dash;
            });
            segments.push(
                `<circle cx="60" cy="60" r="52" fill="none" stroke="#2D241E" stroke-width="2"></circle>`,
                `<circle cx="60" cy="60" r="32" fill="none" stroke="#2D241E" stroke-width="2"></circle>`
            );
            svg.innerHTML = segments.join("");
        }

        legend.innerHTML = categories.map(cat => {
            const pct = total > 0 ? Math.round((cat.value / total) * 100) : 0;
            return `
                <div class="flex items-center justify-between gap-2 text-xs">
                    <div class="flex items-center gap-1.5 min-w-0">
                        <span class="w-3 h-3 rounded-full border border-ink shrink-0" style="background-color: ${cat.color}"></span>
                        <span class="font-bold text-ink truncate">${cat.label}</span>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                        <span class="text-[10px] font-extrabold text-ink/60">${pct}%</span>
                        <span class="font-extrabold text-ink">${formatBRL(cat.value)}</span>
                    </div>
                </div>
            `;
        }).join("");
    }

    function recalculateAndRender() {
        const data = readFormInputs();
        const costs = calculateTripCosts(data);

        const totalKmFormatted = `${Math.round(costs.totalKm).toLocaleString("pt-BR")} km`;
        getEl("res-total-cost").textContent = formatBRL(costs.totalCost);
        getEl("res-total-km").textContent = `🚗 ${totalKmFormatted}`;
        getEl("res-per-person").textContent = formatBRL(costs.costPerPerson);
        getEl("res-per-day").textContent = formatBRL(costs.costPerDay);

        getEl("res-fuel-cost").textContent = formatBRL(costs.fuelCost);
        getEl("res-fuel-liters").textContent = data.consumptionKmL > 0
            ? `${costs.fuelLiters.toFixed(1).replace(".", ",")} L estimados`
            : "Informe consumo > 0";

        getEl("res-lodging-cost").textContent = formatBRL(costs.lodgingCost);
        getEl("res-lodging-sub").textContent = `${data.nights} ${data.nights === 1 ? "noite" : "noites"}`;

        getEl("res-food-cost").textContent = formatBRL(costs.foodCost);
        getEl("res-food-sub").textContent = `${data.days} ${data.days === 1 ? "dia" : "dias"} • ${data.travelers} ${data.travelers === 1 ? "pessoa" : "pessoas"}`;

        getEl("res-extras-cost").textContent = formatBRL(costs.extrasTotal);
        getEl("res-contingency-pct").textContent = `${data.contingencyPct}%`;
        getEl("res-contingency-cost").textContent = formatBRL(costs.contingencyCost);

        renderExpenseChart(costs);
    }

    function resetBudgetEditingState() {
        editingBudgetId = null;
        const banner = getEl("calc-editing-banner");
        const saveLabel = getEl("btn-save-budget-label");
        if (banner) {
            banner.classList.add("hidden");
            banner.classList.remove("flex");
        }
        if (saveLabel) {
            saveLabel.textContent = "Salvar Orçamento";
        }
    }

    function resetCalculatorForm(placeId = null) {
        resetBudgetEditingState();
        populateCalculatorDestinations(false);

        const select = getEl("calc-destination");
        if (placeId && placesMap.has(placeId) && select) {
            select.value = placeId;
        }

        if (getEl("calc-budget-title")) getEl("calc-budget-title").value = "";
        if (getEl("calc-origin")) getEl("calc-origin").value = "Belo Horizonte";
        applyDestinationDistance(true);

        if (getEl("calc-consumption")) getEl("calc-consumption").value = "12";
        if (getEl("calc-fuel-price")) getEl("calc-fuel-price").value = "6.00";
        if (getEl("calc-travelers")) getEl("calc-travelers").value = "2";
        if (getEl("calc-days")) getEl("calc-days").value = "2";
        if (getEl("calc-nights")) getEl("calc-nights").value = "1";
        if (getEl("calc-daily-rate")) getEl("calc-daily-rate").value = "250";
        if (getEl("calc-food-day")) getEl("calc-food-day").value = "100";
        if (getEl("calc-tolls")) getEl("calc-tolls").value = "0";
        if (getEl("calc-parking")) getEl("calc-parking").value = "0";
        if (getEl("calc-tickets")) getEl("calc-tickets").value = "0";
        if (getEl("calc-extras")) getEl("calc-extras").value = "0";
        if (getEl("calc-contingency")) getEl("calc-contingency").value = "10";

        setTripType("roundtrip");
    }

    function loadBudgetIntoForm(budget) {
        if (!budget) return;
        editingBudgetId = budget.id;
        populateCalculatorDestinations(false);

        const select = getEl("calc-destination");
        if (select) {
            if (budget.placeId && placesMap.has(budget.placeId)) {
                select.value = budget.placeId;
            } else {
                select.value = "__custom__";
            }
        }

        getEl("calc-budget-title").value = budget.title || "";
        getEl("calc-origin").value = budget.originCity || "Belo Horizonte";
        getEl("calc-distance").value = budget.distanceKm ?? 0;
        getEl("calc-consumption").value = budget.consumptionKmL ?? 12;
        getEl("calc-fuel-price").value = budget.fuelPrice ?? 6.0;
        getEl("calc-travelers").value = budget.travelers ?? 2;
        getEl("calc-days").value = budget.days ?? 2;
        getEl("calc-nights").value = budget.nights ?? 1;
        getEl("calc-daily-rate").value = budget.dailyRate ?? 250;
        getEl("calc-food-day").value = budget.foodPerPersonDay ?? 100;
        getEl("calc-tolls").value = budget.tolls ?? 0;
        getEl("calc-parking").value = budget.parking ?? 0;
        getEl("calc-tickets").value = budget.tickets ?? 0;
        getEl("calc-extras").value = budget.extras ?? 0;
        getEl("calc-contingency").value = budget.contingencyPct ?? 10;

        const banner = getEl("calc-editing-banner");
        const editingName = getEl("calc-editing-name");
        const saveLabel = getEl("btn-save-budget-label");
        if (banner && editingName) {
            editingName.textContent = budget.title || budget.destinationName || "Orçamento";
            banner.classList.remove("hidden");
            banner.classList.add("flex");
        }
        if (saveLabel) {
            saveLabel.textContent = "Atualizar Orçamento";
        }

        setTripType(budget.tripType || "roundtrip");
        switchCalcTab("form");
    }

    function handleSaveBudget() {
        const data = readFormInputs();
        const costs = calculateTripCosts(data);
        const now = Date.now();
        const existing = editingBudgetId ? budgetsMap.get(editingBudgetId) : null;

        const id = existing ? existing.id : `orc-${now.toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        const title = data.title || `Viagem para ${data.destinationName}`;

        const budget = {
            ...data,
            id,
            title,
            totalCost: costs.totalCost,
            costPerPerson: costs.costPerPerson,
            totalKm: costs.totalKm,
            createdAt: existing?.createdAt || now,
            updatedAt: now
        };

        budgetsMap.set(id, budget);
        saveBudgetToCloud(budget);
        renderSavedBudgets();

        if (existing) {
            showToast(`✏️ Orçamento "${title}" atualizado!`);
        } else {
            showToast(`💾 Orçamento "${title}" salvo!`);
        }
        resetBudgetEditingState();
        switchCalcTab("saved");
    }

    function renderSavedBudgets() {
        const container = getEl("saved-budgets-list");
        const countEl = getEl("calc-saved-count");
        const list = Array.from(budgetsMap.values())
            .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

        if (countEl) {
            countEl.textContent = String(list.length);
        }
        if (!container) return;

        if (list.length === 0) {
            container.innerHTML = `
                <div class="md:col-span-2 text-center py-10 px-4 bg-white/80 border-2 border-dashed border-ink/30 rounded-2xl">
                    <div class="text-3xl mb-2">🧮</div>
                    <p class="font-cartoon text-base font-bold text-ink">Nenhum orçamento salvo neste mapa ainda</p>
                    <p class="text-xs font-bold text-ink/60 mt-1">Calcule uma viagem na aba anterior e clique em "Salvar Orçamento".</p>
                </div>
            `;
            return;
        }

        container.innerHTML = "";
        list.forEach(budget => {
            const card = document.createElement("div");
            card.className = "bg-white border-2 border-ink rounded-2xl p-3.5 shadow-[0_3px_0_#2D241E] flex flex-col justify-between gap-3";
            const tripLabel = budget.tripType === "oneway" ? "➡️ Somente ida" : "🔁 Ida e volta";
            const totalKm = Math.round(budget.totalKm ?? ((budget.distanceKm || 0) * (budget.tripType === "oneway" ? 1 : 2)));

            card.innerHTML = `
                <div class="space-y-1.5">
                    <div class="flex items-start justify-between gap-2">
                        <h4 class="font-cartoon font-bold text-base text-ink leading-tight">${escapeHtml(budget.title || budget.destinationName)}</h4>
                        <span class="px-2 py-0.5 rounded-full bg-ouro/35 border border-ink text-[10px] font-extrabold text-ink shrink-0">${tripLabel}</span>
                    </div>
                    <p class="text-xs font-bold text-ink/70">
                        📍 ${escapeHtml(budget.originCity || "Belo Horizonte")} → ${escapeHtml(budget.destinationName)} (${totalKm.toLocaleString("pt-BR")} km)
                    </p>
                    <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-ink/70">
                        <span class="px-2 py-0.5 rounded-lg bg-creme border border-ink/25">👥 ${budget.travelers || 1} viaj.</span>
                        <span class="px-2 py-0.5 rounded-lg bg-creme border border-ink/25">📅 ${budget.days || 1}d / ${budget.nights ?? 0}n</span>
                    </div>
                </div>

                <div class="bg-creme border-2 border-ink/20 rounded-xl p-2.5 flex items-center justify-between gap-2">
                    <div>
                        <span class="block text-[10px] font-extrabold uppercase text-ink/60">Total Estimado</span>
                        <span class="font-cartoon text-lg font-bold text-ink">${formatBRL(budget.totalCost || 0)}</span>
                    </div>
                    <div class="text-right">
                        <span class="block text-[10px] font-extrabold uppercase text-ink/60">Por Pessoa</span>
                        <span class="font-cartoon text-sm font-bold text-terracotaDark">${formatBRL(budget.costPerPerson || 0)}</span>
                    </div>
                </div>

                <div class="flex items-center gap-1.5">
                    <button type="button" data-action="edit" class="cartoon-btn-sm flex-1 bg-ouro text-ink py-1.5 px-2 rounded-xl text-xs font-extrabold">✏️ Editar</button>
                    <button type="button" data-action="duplicate" class="cartoon-btn-sm flex-1 bg-ceu text-ink py-1.5 px-2 rounded-xl text-xs font-extrabold">📋 Duplicar</button>
                    <button type="button" data-action="delete" title="Excluir orçamento" class="cartoon-btn-sm bg-rose-50 text-rose-700 py-1.5 px-2.5 rounded-xl text-xs font-extrabold">🗑️</button>
                </div>
            `;

            card.querySelector('[data-action="edit"]').addEventListener("click", () => {
                loadBudgetIntoForm(budget);
            });

            card.querySelector('[data-action="duplicate"]').addEventListener("click", () => {
                const now = Date.now();
                const copyId = `orc-${now.toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
                const copy = {
                    ...budget,
                    id: copyId,
                    title: `${budget.title || budget.destinationName} (cópia)`,
                    createdAt: now,
                    updatedAt: now
                };
                budgetsMap.set(copyId, copy);
                saveBudgetToCloud(copy);
                renderSavedBudgets();
                showToast(`📋 Orçamento duplicado!`);
            });

            card.querySelector('[data-action="delete"]').addEventListener("click", () => {
                budgetsMap.delete(budget.id);
                if (editingBudgetId === budget.id) {
                    resetBudgetEditingState();
                }
                deleteBudgetFromCloud(budget.id);
                renderSavedBudgets();
                showToast(`🗑️ Orçamento removido.`);
            });

            container.appendChild(card);
        });
    }

    function openCalculatorModal(placeId = null) {
        updateCalcMapBadge();
        populateCalculatorDestinations(true);
        if (placeId && placesMap.has(placeId)) {
            resetCalculatorForm(placeId);
        } else {
            recalculateAndRender();
        }
        renderSavedBudgets();
        switchCalcTab("form");

        const modal = getEl("calculator-modal");
        if (modal) {
            modal.classList.remove("hidden");
            modal.classList.add("flex");
        }
    }

    function closeCalculatorModal() {
        const modal = getEl("calculator-modal");
        if (modal) {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }
    }

    function onMapSwitchedCalculator() {
        updateCalcMapBadge();
        resetBudgetEditingState();
        populateCalculatorDestinations(true);
        renderSavedBudgets();
        recalculateAndRender();
    }

    function initCalculator() {
        if (calcInitialized) return;
        calcInitialized = true;

        populateCalculatorDestinations(false);
        applyDestinationDistance(true);
        renderSavedBudgets();
        recalculateAndRender();

        getEl("btn-open-calculator")?.addEventListener("click", () => {
            openCalculatorModal(selectedPlaceId || null);
        });

        getEl("btn-panel-calculate")?.addEventListener("click", () => {
            if (selectedPlaceId) {
                openCalculatorModal(selectedPlaceId);
            } else {
                openCalculatorModal();
            }
        });

        getEl("btn-close-calculator")?.addEventListener("click", closeCalculatorModal);

        getEl("calculator-modal")?.addEventListener("click", (e) => {
            if (e.target.id === "calculator-modal") {
                closeCalculatorModal();
            }
        });

        getEl("calc-tab-form")?.addEventListener("click", () => switchCalcTab("form"));
        getEl("calc-tab-saved")?.addEventListener("click", () => switchCalcTab("saved"));
        getEl("btn-new-budget-from-saved")?.addEventListener("click", () => {
            resetCalculatorForm(selectedPlaceId || null);
            switchCalcTab("form");
        });

        getEl("calc-destination")?.addEventListener("change", () => {
            applyDestinationDistance(false);
            recalculateAndRender();
        });

        getEl("btn-reset-dist-bh")?.addEventListener("click", () => {
            applyDestinationDistance(true);
            recalculateAndRender();
        });

        document.querySelectorAll(".calc-trip-btn").forEach(btn => {
            btn.addEventListener("click", () => setTripType(btn.dataset.tripType));
        });

        const form = getEl("calc-form");
        if (form) {
            form.addEventListener("input", recalculateAndRender);
            form.addEventListener("change", recalculateAndRender);
        }

        getEl("btn-save-budget")?.addEventListener("click", handleSaveBudget);
        getEl("btn-reset-calc")?.addEventListener("click", () => resetCalculatorForm(null));
        getEl("btn-cancel-edit-budget")?.addEventListener("click", resetBudgetEditingState);
    }

    // Expõe funções globais usadas pelos demais módulos (app.js, ui.js, storage.js)
    window.initCalculator = initCalculator;
    window.openCalculatorModal = openCalculatorModal;
    window.closeCalculatorModal = closeCalculatorModal;
    window.populateCalculatorDestinations = populateCalculatorDestinations;
    window.renderSavedBudgets = renderSavedBudgets;
    window.resetBudgetEditingState = resetBudgetEditingState;
    window.onMapSwitchedCalculator = onMapSwitchedCalculator;
})();
