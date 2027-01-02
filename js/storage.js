// =====================================================================
// PERSISTÊNCIA LOCAL POR MAPA, MÚLTIPLOS MAPAS E PONTE COM A NUVEM
// =====================================================================

function getUserStorageScope() {
    return currentAuthUser?.uid ? `${currentAuthUser.uid}_` : "anon_";
}

function getScopedMapsListKey() {
    return `${MAPS_LIST_STORAGE_KEY}_${getUserStorageScope()}`;
}

function getScopedActiveMapKey() {
    return `${ACTIVE_MAP_STORAGE_KEY}_${getUserStorageScope()}`;
}

function getCurrentMapCacheKey(mapId = currentMapId) {
    return MAP_CACHE_PREFIX + getUserStorageScope() + mapId;
}

function getCurrentBudgetsCacheKey(mapId = currentMapId) {
    return BUDGETS_CACHE_PREFIX + getUserStorageScope() + mapId;
}

function getCurrentMapMeta() {
    return mapsList.find(m => m.id === currentMapId) || mapsList[0] || { id: null, name: "Criar mapa", emoji: "🗺️", description: "" };
}

function updateCurrentMapHeader() {
    const meta = getCurrentMapMeta();
    const emojiEl = document.getElementById("current-map-emoji");
    const nameEl = document.getElementById("current-map-name");
    if (emojiEl) emojiEl.textContent = meta.emoji || "🗺️";
    if (nameEl) nameEl.textContent = meta.name || "Meu Mapa";
}

function loadMapsListFromLocal() {
    if (isTempSession) return;
    try {
        const raw = localStorage.getItem(getScopedMapsListKey());
        const parsed = raw ? JSON.parse(raw) : null;
        if (Array.isArray(parsed) && parsed.length > 0) {
            mapsList = parsed;
        } else {
            mapsList = [];
        }
    } catch (err) {
        mapsList = [];
    }

    if (mapsList.length === 0) {
        currentMapId = null;
    } else {
        const savedActive = localStorage.getItem(getScopedActiveMapKey());
        if (savedActive && mapsList.some(m => m.id === savedActive)) {
            currentMapId = savedActive;
        } else {
            currentMapId = mapsList[0].id;
        }
    }
    updateCurrentMapHeader();
}

function saveMapsListToLocal() {
    if (isTempSession) return;
    try {
        localStorage.setItem(getScopedMapsListKey(), JSON.stringify(mapsList));
        localStorage.setItem(getScopedActiveMapKey(), currentMapId);
    } catch (err) {
        console.warn("Não foi possível salvar lista de mapas localmente:", err);
    }
}

function resetPlacesToDefault() {
    placesMap.clear();
    const initialList = typeof getAllInitialPlaces === "function" ? getAllInitialPlaces() : INITIAL_PLACES;
    initialList.forEach(p => {
        placesMap.set(p.id, {
            ...p,
            state: p.state || "MG",
            status: "unvisited",
            date: "",
            rating: 0,
            notes: "",
            photos: [],
            isCustom: false
        });
    });
}

function initDefaultPlaces() {
    resetPlacesToDefault();
    loadFromLocalCache();
}

function loadFromLocalCache() {
    if (isTempSession || !currentMapId) return;
    try {
        const raw = localStorage.getItem(getCurrentMapCacheKey(currentMapId));
        if (!raw) return;
        const cached = JSON.parse(raw);
        if (!Array.isArray(cached)) return;
        cached.forEach(data => {
            if (!data || !data.id) return;
            const base = placesMap.get(data.id);
            if (base) {
                placesMap.set(data.id, {
                    ...base,
                    status: data.status || base.status,
                    date: data.date ?? base.date,
                    rating: typeof data.rating === "number" ? data.rating : base.rating,
                    notes: data.notes ?? base.notes,
                    photos: Array.isArray(data.photos) ? data.photos : (base.photos || []),
                    distBH: typeof data.distBH === "number" ? data.distBH : base.distBH
                });
            } else if (data.isCustom && typeof data.x === "number" && typeof data.y === "number") {
                placesMap.set(data.id, {
                    ...data,
                    state: data.state || "MG",
                    photos: Array.isArray(data.photos) ? data.photos : [],
                    distBH: typeof data.distBH === "number" ? data.distBH : estimateDistBH(data.x, data.y)
                });
            }
        });
    } catch (err) {
        console.warn("Não foi possível ler cache local:", err);
    }
}

function saveToLocalCache() {
    if (isTempSession || !currentMapId) return;
    try {
        const serialized = Array.from(placesMap.values()).filter(p =>
            p.isCustom ||
            p.status !== "unvisited" ||
            Boolean(p.date) ||
            (p.rating || 0) > 0 ||
            Boolean(p.notes) ||
            (Array.isArray(p.photos) && p.photos.length > 0)
        );
        localStorage.setItem(getCurrentMapCacheKey(currentMapId), JSON.stringify(serialized));
    } catch (err) {
        console.warn("Cache local cheio ou indisponível:", err);
    }
}

// Troca de mapa ativo (atualiza UI, pinos, lista, estatísticas e inscrição no Firestore)
function switchMap(mapId) {
    if (!mapsList.some(m => m.id === mapId)) return;
    currentMapId = mapId;
    saveMapsListToLocal();
    if (typeof loadHiddenCitiesFromLocal === "function") loadHiddenCitiesFromLocal();
    closePanel();
    updateCurrentMapHeader();
    resetPlacesToDefault();
    loadFromLocalCache();
    loadBudgetsFromLocalCache();
    renderMarkers();
    renderCityList();
    updateStats();
    renderMapsModalList();
    if (typeof onMapSwitchedCalculator === "function") {
        onMapSwitchedCalculator();
    }
    if (typeof window.refreshRetrospectiveIfOpen === "function") {
        window.refreshRetrospectiveIfOpen();
    }

    if (!isTempSession && typeof window.NossoMapaAssinarMapa === "function") {
        window.NossoMapaAssinarMapa(currentMapId);
    }
}

function openMapsModal(requireFirstMap = false) {
    renderMapsModalList();
    const isOnboarding = (requireFirstMap === true) || mapsList.length === 0;
    const modal = document.getElementById("maps-modal");
    const closeBtn = document.getElementById("btn-close-maps-modal");
    const banner = document.getElementById("maps-onboarding-banner");
    const listEl = document.getElementById("maps-list-container");
    const titleEl = document.getElementById("maps-modal-title");
    const subtitleEl = document.getElementById("maps-modal-subtitle");

    const joinForm = document.getElementById("join-map-form");
    if (closeBtn) closeBtn.classList.toggle("hidden", isOnboarding);
    if (banner) banner.classList.toggle("hidden", !isOnboarding);
    if (listEl) listEl.classList.toggle("hidden", isOnboarding);
    if (joinForm) joinForm.classList.toggle("hidden", isTempSession);
    if (titleEl) titleEl.textContent = isOnboarding ? "🗺️ Crie seu primeiro mapa!" : "🗺️ Meus Mapas de Minas";
    if (subtitleEl) subtitleEl.textContent = isOnboarding
        ? "Crie um mapa personalizado para começar a explorar Minas Gerais"
        : "Cada mapa tem suas próprias cidades, diário e fotos!";

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    if (isOnboarding) {
        setTimeout(() => document.getElementById("new-map-name")?.focus(), 120);
    }
}

function closeMapsModal(force = false) {
    if (!force && mapsList.length === 0 && (currentAuthUser || isTempSession)) {
        return;
    }
    const modal = document.getElementById("maps-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

let pendingJoinRequests = [];

function renderPendingJoinRequests() {
    const badge = document.getElementById("maps-requests-badge");
    const section = document.getElementById("maps-requests-section");
    const countEl = document.getElementById("maps-requests-count");
    const container = document.getElementById("maps-requests-container");
    const count = pendingJoinRequests.length;

    if (badge) {
        badge.textContent = String(count);
        badge.classList.toggle("hidden", count === 0);
    }
    if (!section || !container) return;
    if (count === 0) {
        section.classList.add("hidden");
        container.innerHTML = "";
        return;
    }

    section.classList.remove("hidden");
    if (countEl) countEl.textContent = String(count);
    container.innerHTML = "";

    pendingJoinRequests.forEach((req) => {
        const item = document.createElement("div");
        item.className = "bg-white border-2 border-ink rounded-xl p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2";
        item.innerHTML = `
            <div class="min-w-0">
                <p class="text-xs font-extrabold text-ink truncate">👤 ${req.username}</p>
                <p class="text-[11px] font-bold text-ink/65 truncate">quer entrar em <span class="text-ink">${req.mapName}</span></p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" data-accept="1" class="cartoon-btn-sm bg-serra text-white px-2.5 py-1 rounded-lg text-[11px] font-extrabold">✅ Aceitar</button>
                <button type="button" data-reject="1" class="cartoon-btn-sm bg-rose-50 text-rose-700 px-2.5 py-1 rounded-lg text-[11px] font-extrabold">❌ Negar</button>
            </div>
        `;
        item.querySelector("[data-accept]").addEventListener("click", async () => {
            try {
                await window.NossoMapaConvites?.acceptJoinRequest(req.mapId, req.uid, req);
                showToast(`✅ ${req.username} agora pode editar "${req.mapName}"!`);
            } catch (err) {
                console.error("Erro ao aceitar solicitação:", err);
                showToast("Não foi possível aceitar a solicitação.");
            }
        });
        item.querySelector("[data-reject]").addEventListener("click", async () => {
            try {
                await window.NossoMapaConvites?.rejectJoinRequest(req.mapId, req.uid);
                showToast(`Solicitação de ${req.username} recusada.`);
            } catch (err) {
                console.error("Erro ao negar solicitação:", err);
                showToast("Não foi possível negar a solicitação.");
            }
        });
        container.appendChild(item);
    });
}

function generateLocalInviteCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let out = "";
    for (let i = 0; i < 6; i++) {
        out += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return out;
}

function renderMapsModalList() {
    const container = document.getElementById("maps-list-container");
    if (!container) return;
    container.innerHTML = "";

    mapsList.forEach(meta => {
        const isActive = meta.id === currentMapId;
        const inviteCode = meta.inviteCode || meta.id;
        const isOwner = isTempSession || !meta.ownerUid || meta.ownerUid === currentAuthUser?.uid;
        const card = document.createElement("div");
        card.className = `flex items-center justify-between gap-2 p-3 rounded-2xl border-2 border-ink transition-all ${isActive ? "bg-ouro/30 shadow-[0_3px_0_#2D241E]" : "bg-white hover:bg-creme"}`;
        card.innerHTML = `
            <button type="button" data-select="${meta.id}" class="flex-1 flex items-center gap-3 text-left min-w-0">
                <div class="w-11 h-11 rounded-xl bg-white border-2 border-ink flex items-center justify-center text-2xl shrink-0">${meta.emoji || "🗺️"}</div>
                <div class="min-w-0">
                    <div class="font-cartoon font-bold text-sm text-ink truncate flex items-center gap-1.5 flex-wrap">
                        <span>${meta.name}</span>
                        ${isActive ? `<span class="px-1.5 py-0.5 rounded-full bg-serra text-white text-[9px] font-extrabold border border-ink">ATIVO</span>` : ""}
                    </div>
                    <p class="text-[11px] font-bold text-ink/60 truncate">${meta.description || "Mapa personalizado de Minas Gerais"}</p>
                    ${!isTempSession ? `<div class="mt-1 flex items-center gap-1.5"><span class="px-2 py-0.5 rounded-md bg-creme border border-ink/30 text-[10px] font-extrabold tracking-widest text-ink">🔑 ${inviteCode}</span></div>` : ""}
                </div>
            </button>
            <div class="flex items-center gap-1.5 shrink-0">
                ${!isTempSession ? `<button type="button" data-copy="${inviteCode}" title="Copiar chave de convite" class="cartoon-btn-sm bg-creme w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center">📋</button>` : ""}
                <button type="button" data-edit="${meta.id}" title="Renomear/Editar" class="cartoon-btn-sm bg-creme w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center">✏️</button>
                ${mapsList.length > 1 && isOwner ? `<button type="button" data-delete="${meta.id}" title="Excluir mapa" class="cartoon-btn-sm bg-rose-50 text-rose-700 w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center">🗑️</button>` : ""}
            </div>
        `;
        card.querySelector(`[data-select="${meta.id}"]`).addEventListener("click", () => {
            switchMap(meta.id);
            closeMapsModal();
            showToast(`🗺️ Mapa "${meta.name}" aberto!`);
        });
        const copyBtn = card.querySelector(`[data-copy="${inviteCode}"]`);
        if (copyBtn) {
            copyBtn.addEventListener("click", async (e) => {
                e.stopPropagation();
                try {
                    await navigator.clipboard.writeText(inviteCode);
                    showToast(`📋 Chave ${inviteCode} copiada!`);
                } catch (_) {
                    showToast(`🔑 Chave do mapa: ${inviteCode}`);
                }
            });
        }
        card.querySelector(`[data-edit="${meta.id}"]`).addEventListener("click", (e) => {
            e.stopPropagation();
            openRenameMapModal(meta.id);
        });
        const delBtn = card.querySelector(`[data-delete="${meta.id}"]`);
        if (delBtn) {
            delBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (mapsList.length <= 1) return;
                const removedName = meta.name;
                mapsList = mapsList.filter(m => m.id !== meta.id);
                try {
                    if (!isTempSession) localStorage.removeItem(getCurrentMapCacheKey(meta.id));
                    if (!isTempSession) localStorage.removeItem(getCurrentBudgetsCacheKey(meta.id));
                } catch (_) {}
                if (!isTempSession && typeof window.NossoMapaExcluirMapaNuvem === "function") {
                    window.NossoMapaExcluirMapaNuvem(meta.id);
                }
                if (currentMapId === meta.id) {
                    currentMapId = mapsList[0].id;
                    switchMap(currentMapId);
                } else {
                    saveMapsListToLocal();
                    renderMapsModalList();
                }
                showToast(`🗑️ Mapa "${removedName}" removido.`);
            });
        }
        container.appendChild(card);
    });
}

function openRenameMapModal(mapId) {
    const meta = mapsList.find(m => m.id === mapId);
    if (!meta) return;
    renamingMapId = mapId;
    document.getElementById("rename-map-emoji").value = meta.emoji || "🗺️";
    document.getElementById("rename-map-name").value = meta.name || "";
    document.getElementById("rename-map-desc").value = meta.description || "";
    const modal = document.getElementById("rename-map-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeRenameMapModal() {
    renamingMapId = null;
    const modal = document.getElementById("rename-map-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

document.getElementById("btn-open-maps-modal").addEventListener("click", () => openMapsModal(false));
document.getElementById("btn-close-maps-modal").addEventListener("click", () => closeMapsModal());
document.getElementById("btn-close-rename-modal").addEventListener("click", closeRenameMapModal);
document.getElementById("btn-cancel-rename").addEventListener("click", closeRenameMapModal);

document.getElementById("create-map-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const emoji = document.getElementById("new-map-emoji").value.trim() || "🗺️";
    const name = document.getElementById("new-map-name").value.trim();
    if (!name) return;
    const description = document.getElementById("new-map-desc").value.trim();

    let id = generateLocalInviteCode();
    if (!isTempSession && typeof window.NossoMapaGerarCodigoUnico === "function") {
        id = await window.NossoMapaGerarCodigoUnico();
    }

    const uid = currentAuthUser?.uid || null;
    const username = currentAuthUser?.displayName || currentAuthUser?.email?.split("@")[0] || "Visitante";
    const newMeta = {
        id,
        inviteCode: id,
        name,
        emoji,
        description,
        ownerUid: uid,
        ownerUsername: username,
        memberUids: uid ? [uid] : [],
        createdAt: Date.now()
    };
    mapsList.push(newMeta);
    saveMapsListToLocal();
    if (!isTempSession && typeof window.NossoMapaSalvarMapaMetaNuvem === "function") {
        window.NossoMapaSalvarMapaMetaNuvem(newMeta);
    }
    document.getElementById("create-map-form").reset();
    document.getElementById("new-map-emoji").value = "🚗";
    switchMap(id);
    closeMapsModal(true);
    showToast(isTempSession ? `🎉 Mapa "${name}" criado!` : `🎉 Mapa "${name}" criado! Chave: ${id}`);
});

const joinMapForm = document.getElementById("join-map-form");
if (joinMapForm) {
    joinMapForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const input = document.getElementById("join-map-code");
        const feedback = document.getElementById("join-map-feedback");
        const btn = document.getElementById("btn-join-map-submit");
        const code = (input?.value || "").trim().toUpperCase();
        if (feedback) feedback.classList.add("hidden");

        try {
            if (btn) {
                btn.disabled = true;
                btn.textContent = "Enviando...";
            }
            const res = await window.NossoMapaConvites?.requestJoinMap(code);
            if (input) input.value = "";
            if (feedback) {
                feedback.textContent = `📩 Solicitação enviada para "${res.mapName}"! Aguarde o dono aceitar.`;
                feedback.className = "text-[11px] font-extrabold rounded-xl px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-300";
                feedback.classList.remove("hidden");
            }
            showToast(`📩 Solicitação enviada para "${res.mapName}"!`);
        } catch (err) {
            let msg = "Não foi possível enviar a solicitação.";
            if (err?.code === "app/invalid-map-code") msg = "Digite uma chave válida de 6 letras/números (ex: M83HA5).";
            else if (err?.code === "app/map-not-found") msg = "Nenhum mapa encontrado com essa chave.";
            else if (err?.code === "app/already-map-member") msg = "Você já faz parte desse mapa!";
            else if (err?.code === "app/auth-required") msg = "Faça login para entrar em um mapa.";
            if (feedback) {
                feedback.textContent = msg;
                feedback.className = "text-[11px] font-extrabold rounded-xl px-3 py-1.5 bg-rose-50 text-rose-700 border border-rose-300";
                feedback.classList.remove("hidden");
            }
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.textContent = "Solicitar Entrada";
            }
        }
    });
}

document.getElementById("rename-map-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!renamingMapId) return;
    const meta = mapsList.find(m => m.id === renamingMapId);
    if (!meta) return;
    const name = document.getElementById("rename-map-name").value.trim();
    if (!name) return;
    meta.emoji = document.getElementById("rename-map-emoji").value.trim() || "🗺️";
    meta.name = name;
    meta.description = document.getElementById("rename-map-desc").value.trim();
    meta.updatedAt = Date.now();
    saveMapsListToLocal();
    updateCurrentMapHeader();
    renderMapsModalList();
    if (!isTempSession && typeof window.NossoMapaSalvarMapaMetaNuvem === "function") {
        window.NossoMapaSalvarMapaMetaNuvem(meta);
    }
    closeRenameMapModal();
    showToast(`✏️ Mapa atualizado para "${name}"!`);
});

// =====================================================================
// PONTE DESACOPLADA COM A NUVEM (FIREBASE OPCIONAL)
// =====================================================================
function savePlaceToCloud(place) {
    if (isTempSession) return;
    saveToLocalCache();
    showSaveIndicator();
    const payload = {
        id: place.id,
        state: place.state || "MG",
        name: place.name,
        region: place.region || "Minas Gerais",
        highlights: place.highlights || "",
        icon: place.icon || "mountain",
        x: place.x,
        y: place.y,
        distBH: typeof place.distBH === "number" ? place.distBH : estimateDistBH(place.x, place.y),
        status: place.status || "unvisited",
        date: place.date || "",
        rating: place.rating || 0,
        notes: place.notes || "",
        photos: Array.isArray(place.photos) ? place.photos : [],
        isCustom: Boolean(place.isCustom),
        updatedAt: Date.now()
    };
    if (typeof window.NossoMapaSalvarNuvem === "function") {
        window.NossoMapaSalvarNuvem(currentMapId, place.id, payload);
    }
}

function deletePlaceFromCloud(placeId) {
    if (isTempSession) return;
    saveToLocalCache();
    if (typeof window.NossoMapaExcluirNuvem === "function") {
        window.NossoMapaExcluirNuvem(currentMapId, placeId);
    }
}

// Persistência local e na nuvem dos orçamentos de viagem (isolados por mapa)
function loadBudgetsFromLocalCache() {
    if (isTempSession) { budgetsMap.clear(); return; }
    budgetsMap.clear();
    try {
        const raw = localStorage.getItem(getCurrentBudgetsCacheKey(currentMapId));
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return;
        parsed.forEach(item => {
            if (item && item.id) {
                budgetsMap.set(item.id, item);
            }
        });
    } catch (err) {
        console.warn("Não foi possível ler orçamentos do cache local:", err);
    }
}

function saveBudgetsToLocalCache() {
    if (isTempSession) return;
    try {
        const serialized = Array.from(budgetsMap.values());
        localStorage.setItem(getCurrentBudgetsCacheKey(currentMapId), JSON.stringify(serialized));
    } catch (err) {
        console.warn("Não foi possível salvar orçamentos localmente:", err);
    }
}

function saveBudgetToCloud(budget) {
    if (isTempSession) return;
    saveBudgetsToLocalCache();
    if (typeof window.NossoMapaSalvarOrcamentoNuvem === "function") {
        window.NossoMapaSalvarOrcamentoNuvem(currentMapId, budget.id, budget);
    }
}

function deleteBudgetFromCloud(budgetId) {
    if (isTempSession) return;
    saveBudgetsToLocalCache();
    if (typeof window.NossoMapaExcluirOrcamentoNuvem === "function") {
        window.NossoMapaExcluirOrcamentoNuvem(currentMapId, budgetId);
    }
}

window.NossoMapa = {
    setSyncBadge,
    aplicarSolicitacoesNuvem(lista) {
        pendingJoinRequests = Array.isArray(lista) ? lista : [];
        renderPendingJoinRequests();
    },
    getCurrentMapId: () => currentMapId,
    getMapsList: () => mapsList,
    aplicarListaMapasNuvem(listaNuvem) {
        if (isTempSession) return;
        if (!Array.isArray(listaNuvem) || listaNuvem.length === 0) {
            if (mapsList.length === 0 && currentAuthUser) {
                openMapsModal(true);
            }
            return;
        }
        const hadNoMaps = mapsList.length === 0;
        mapsList = listaNuvem;
        if (!mapsList.some(m => m.id === currentMapId)) {
            currentMapId = mapsList[0].id;
            switchMap(currentMapId);
        } else {
            saveMapsListToLocal();
            updateCurrentMapHeader();
            renderMapsModalList();
        }
        if (hadNoMaps) {
            closeMapsModal(true);
        }
    },
    aplicarDadosNuvem(mapId, mudancas) {
        if (isTempSession) return;
        if (mapId !== currentMapId || !Array.isArray(mudancas) || mudancas.length === 0) return;
        mudancas.forEach(({ type, id, data }) => {
            if (type === "removed") {
                const existing = placesMap.get(id);
                if (existing && existing.isCustom) {
                    placesMap.delete(id);
                    if (selectedPlaceId === id) closePanel();
                }
            } else if (data) {
                const base = placesMap.get(id);
                if (base) {
                    placesMap.set(id, {
                        ...base,
                        status: data.status || base.status,
                        date: data.date ?? base.date,
                        rating: typeof data.rating === "number" ? data.rating : base.rating,
                        notes: data.notes ?? base.notes,
                        photos: Array.isArray(data.photos) ? data.photos : (base.photos || []),
                        distBH: typeof data.distBH === "number" ? data.distBH : base.distBH
                    });
                } else if (data.isCustom && typeof data.x === "number" && typeof data.y === "number") {
                    placesMap.set(id, {
                        ...data,
                        id,
                        state: data.state || "MG",
                        photos: Array.isArray(data.photos) ? data.photos : [],
                        distBH: typeof data.distBH === "number" ? data.distBH : estimateDistBH(data.x, data.y)
                    });
                }
            }
        });
        saveToLocalCache();
        renderMarkers();
        renderCityList();
        updateStats();
        if (selectedPlaceId && placesMap.has(selectedPlaceId)) {
            syncPanelWithPlace(placesMap.get(selectedPlaceId));
        }
        if (typeof populateCalculatorDestinations === "function") {
            populateCalculatorDestinations();
        }
    },
    aplicarOrcamentosNuvem(mapId, mudancas) {
        if (isTempSession) return;
        if (mapId !== currentMapId || !Array.isArray(mudancas) || mudancas.length === 0) return;
        mudancas.forEach(({ type, id, data }) => {
            if (type === "removed") {
                budgetsMap.delete(id);
                if (editingBudgetId === id && typeof resetBudgetEditingState === "function") {
                    resetBudgetEditingState();
                }
            } else if (data) {
                budgetsMap.set(id, { ...data, id });
            }
        });
        saveBudgetsToLocalCache();
        if (typeof renderSavedBudgets === "function") {
            renderSavedBudgets();
        }
    }
};


function enterTempMode() {
    isTempSession = true;
    closePanel();
    mapsList = [];
    currentMapId = null;
    updateCurrentMapHeader();
    resetPlacesToDefault();
    budgetsMap.clear();
    renderMarkers();
    renderCityList();
    updateStats();
    renderMapsModalList();
    if (typeof onMapSwitchedCalculator === "function") {
        onMapSwitchedCalculator();
    }
    if (typeof window.refreshRetrospectiveIfOpen === "function") {
        window.refreshRetrospectiveIfOpen();
    }
    setSyncBadge("temp");
    openMapsModal(true);
}

function exitTempMode() {
    isTempSession = false;
    closePanel();
    loadMapsListFromLocal();
    initDefaultPlaces();
    loadBudgetsFromLocalCache();
    renderMarkers();
    renderCityList();
    updateStats();
    renderMapsModalList();
    if (typeof onMapSwitchedCalculator === "function") {
        onMapSwitchedCalculator();
    }
    if (typeof window.refreshRetrospectiveIfOpen === "function") {
        window.refreshRetrospectiveIfOpen();
    }
    setSyncBadge("local", true);
    if (typeof window.NossoMapaSincronizarTudo === "function") {
        window.NossoMapaSincronizarTudo();
    }
}
