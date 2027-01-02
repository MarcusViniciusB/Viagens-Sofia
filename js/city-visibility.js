// =====================================================================
// GERENCIADOR DE CIDADES POR CHECKBOX (CATÁLOGO IBGE SOB DEMANDA)
// =====================================================================

(function () {
    const HIDDEN_CITIES_PREFIX = "mappins_hidden_cities_v1_";
    const ibgeCatalogCache = new Map(); // stateCode -> Array
    let hiddenCityIds = new Set();
    let cityManagerFilter = "all"; // "active" | "curated" | "all"
    let cityManagerQuery = "";
    let cityManagerLimit = 60;

    function getHiddenStorageKey() {
        const scope = typeof getUserStorageScope === "function" ? getUserStorageScope() : "anon_";
        const mapKey = typeof currentMapId !== "undefined" && currentMapId ? currentMapId : "default";
        return `${HIDDEN_CITIES_PREFIX}${scope}${mapKey}`;
    }

    function loadHiddenCitiesFromLocal() {
        hiddenCityIds = new Set();
        try {
            const raw = localStorage.getItem(getHiddenStorageKey());
            if (!raw) return;
            const arr = JSON.parse(raw);
            if (Array.isArray(arr)) {
                arr.forEach((id) => { if (id) hiddenCityIds.add(id); });
            }
        } catch (_) {}
    }

    function saveHiddenCitiesToLocal() {
        try {
            localStorage.setItem(getHiddenStorageKey(), JSON.stringify(Array.from(hiddenCityIds)));
        } catch (_) {}
    }

    function isCityHiddenOnMap(placeId) {
        return hiddenCityIds.has(placeId);
    }

    async function loadIbgeCatalogForState(stateCode = "MG") {
        if (ibgeCatalogCache.has(stateCode)) {
            return ibgeCatalogCache.get(stateCode);
        }
        const supported = ["MG", "SP", "RJ", "ES", "PR", "SC", "RS", "GO", "DF", "MT", "MS"];
        if (!supported.includes(stateCode)) return [];
        const v = typeof APP_VERSION !== "undefined" ? APP_VERSION : "1";
        const url = `data/ibge-${stateCode.toLowerCase()}.json?v=${v}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Falha ao carregar catálogo do IBGE");
        const list = await res.json();
        ibgeCatalogCache.set(stateCode, Array.isArray(list) ? list : []);
        return ibgeCatalogCache.get(stateCode);
    }

    function normText(s) {
        return (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    }

    function isPlaceProtected(place) {
        if (!place) return false;
        return place.status !== "unvisited"
            || Boolean(place.date)
            || (place.rating || 0) > 0
            || Boolean(place.notes)
            || (Array.isArray(place.photos) && place.photos.length > 0);
    }

    function findCuratedPlaceByIbgeItem(item, stateCode) {
        if (typeof placesMap === "undefined") return null;
        const targetNorm = normText(item.name);
        for (const p of placesMap.values()) {
            if ((p.state || "MG") !== stateCode) continue;
            if (p.id === item.id) return p;
            const pBaseNorm = normText(p.name.split("/")[0]);
            if (pBaseNorm === targetNorm) return p;
        }
        return null;
    }

    function isItemVisibleOnMap(item, stateCode) {
        const existing = findCuratedPlaceByIbgeItem(item, stateCode);
        if (!existing) return false;
        return !hiddenCityIds.has(existing.id);
    }

    function toggleCityVisibility(item, stateCode, shouldShow) {
        const existing = findCuratedPlaceByIbgeItem(item, stateCode);

        if (shouldShow) {
            if (existing) {
                hiddenCityIds.delete(existing.id);
                saveHiddenCitiesToLocal();
            } else {
                const newPlace = {
                    id: item.id,
                    state: stateCode,
                    name: item.name,
                    region: `Municípios de ${stateCode}`,
                    distBH: item.distBH || 0,
                    distCapital: item.distBH || 0,
                    highlights: `Município de ${item.name} (${stateCode}).`,
                    icon: "city",
                    x: item.x,
                    y: item.y,
                    status: "unvisited",
                    date: "",
                    rating: 0,
                    notes: "",
                    photos: [],
                    isCustom: true,
                    isIbgeExtra: true
                };
                placesMap.set(newPlace.id, newPlace);
                if (typeof savePlaceToCloud === "function") savePlaceToCloud(newPlace);
            }
        } else {
            if (!existing) return true;
            if (isPlaceProtected(existing)) {
                showToast("⚠️ Esta cidade já tem diário, status ou fotos e não pode ser ocultada.");
                return false;
            }
            if (existing.isIbgeExtra) {
                placesMap.delete(existing.id);
                if (typeof deleteCustomPlaceFromCloud === "function") {
                    deleteCustomPlaceFromCloud(existing.id);
                }
            } else {
                hiddenCityIds.add(existing.id);
                saveHiddenCitiesToLocal();
            }
        }

        if (typeof renderMarkers === "function") renderMarkers();
        if (typeof renderCityList === "function") renderCityList();
        if (typeof updateStats === "function") updateStats();
        return true;
    }

    async function renderCityManagerList() {
        const container = document.getElementById("city-manager-list");
        const countEl = document.getElementById("city-manager-count");
        const activeCode = typeof currentStateCode !== "undefined" ? currentStateCode : "MG";
        if (!container) return;

        let catalog = [];
        try {
            catalog = await loadIbgeCatalogForState(activeCode);
        } catch (err) {
            container.innerHTML = `<p class="text-center py-6 text-xs font-bold text-rose-700">Não foi possível carregar os municípios de ${activeCode}.</p>`;
            return;
        }

        if (!catalog.length) {
            container.innerHTML = `<p class="text-center py-6 text-xs font-bold text-ink/60">Catálogo completo do IBGE disponível em breve para ${activeCode} (Piloto ativo em MG).</p>`;
            if (countEl) countEl.textContent = "Em breve para este estado";
            return;
        }

        const q = normText(cityManagerQuery);
        let filtered = catalog.filter((item) => {
            if (q && !normText(item.name).includes(q)) return false;
            const existing = findCuratedPlaceByIbgeItem(item, activeCode);
            const isVisible = existing && !hiddenCityIds.has(existing.id);
            const isCurated = existing && !existing.isIbgeExtra;
            if (cityManagerFilter === "active") return isVisible;
            if (cityManagerFilter === "curated") return isCurated;
            return true;
        });

        const totalActive = catalog.filter((it) => isItemVisibleOnMap(it, activeCode)).length;
        if (countEl) {
            countEl.textContent = `${totalActive} no mapa • ${catalog.length} municípios em ${activeCode}`;
        }

        const slice = filtered.slice(0, cityManagerLimit);
        container.innerHTML = "";
        if (!slice.length) {
            container.innerHTML = `<p class="text-center py-6 text-xs font-bold text-ink/60">Nenhum município encontrado.</p>`;
            return;
        }

        const stateCfg = typeof getStateConfig === "function" ? getStateConfig(activeCode) : null;
        const capShort = stateCfg?.capitalShort || activeCode;

        const frag = document.createDocumentFragment();
        slice.forEach((item) => {
            const existing = findCuratedPlaceByIbgeItem(item, activeCode);
            const isChecked = Boolean(existing && !hiddenCityIds.has(existing.id));
            const isCurated = Boolean(existing && !existing.isIbgeExtra);

            const row = document.createElement("label");
            row.className = "flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl border-2 border-ink/20 bg-white hover:bg-creme cursor-pointer transition-colors";
            row.innerHTML = `
                <div class="flex items-center gap-2.5 min-w-0">
                    <input type="checkbox" ${isChecked ? "checked" : ""} class="w-4 h-4 accent-[#4C9A3D] rounded cursor-pointer shrink-0">
                    <div class="min-w-0">
                        <div class="text-xs font-extrabold text-ink truncate">${item.name}</div>
                        <div class="text-[10px] font-bold text-ink/60">${item.distBH === 0 ? "Capital" : `${item.distBH} km de ${capShort}`}</div>
                    </div>
                </div>
                ${isCurated ? `<span class="px-2 py-0.5 rounded-full bg-ouro/35 border border-ink/25 text-[9px] font-extrabold text-ink shrink-0">Turística</span>` : ""}
            `;
            const cb = row.querySelector("input");
            cb.addEventListener("change", () => {
                const ok = toggleCityVisibility(item, activeCode, cb.checked);
                if (!ok) {
                    cb.checked = !cb.checked;
                } else if (countEl) {
                    const updatedActive = catalog.filter((it) => isItemVisibleOnMap(it, activeCode)).length;
                    countEl.textContent = `${updatedActive} no mapa • ${catalog.length} municípios em ${activeCode}`;
                }
            });
            frag.appendChild(row);
        });

        if (filtered.length > slice.length) {
            const moreBtn = document.createElement("button");
            moreBtn.type = "button";
            moreBtn.className = "w-full py-2 rounded-xl border-2 border-ink bg-creme text-xs font-extrabold text-ink hover:bg-ouro/40";
            moreBtn.textContent = `Carregar mais (${filtered.length - slice.length} restantes)`;
            moreBtn.addEventListener("click", () => {
                cityManagerLimit += 80;
                renderCityManagerList();
            });
            frag.appendChild(moreBtn);
        }

        container.appendChild(frag);
    }

    function openCityManagerModal() {
        const modal = document.getElementById("city-manager-modal");
        if (!modal) return;
        cityManagerLimit = 60;
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        if (typeof setMobileNavActive === "function") setMobileNavActive("adicionar");
        renderCityManagerList();
    }

    function closeCityManagerModal() {
        const modal = document.getElementById("city-manager-modal");
        if (!modal) return;
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        if (typeof setMobileNavActive === "function") setMobileNavActive("mapa");
    }

    function initCityManager() {
        loadHiddenCitiesFromLocal();

        document.getElementById("btn-open-city-manager")?.addEventListener("click", openCityManagerModal);
        document.getElementById("btn-close-city-manager")?.addEventListener("click", closeCityManagerModal);
        document.getElementById("city-manager-modal")?.addEventListener("click", (e) => {
            if (e.target.id === "city-manager-modal") closeCityManagerModal();
        });

        const searchEl = document.getElementById("city-manager-search");
        searchEl?.addEventListener("input", () => {
            cityManagerQuery = searchEl.value;
            cityManagerLimit = 60;
            renderCityManagerList();
        });

        document.querySelectorAll("[data-cm-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                cityManagerFilter = btn.getAttribute("data-cm-filter") || "active";
                cityManagerLimit = 60;
                document.querySelectorAll("[data-cm-filter]").forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle("bg-ouro", active);
                    b.classList.toggle("bg-white", !active);
                });
                renderCityManagerList();
            });
        });

        document.getElementById("btn-cm-restore-default")?.addEventListener("click", () => {
            hiddenCityIds.clear();
            saveHiddenCitiesToLocal();
            if (typeof renderMarkers === "function") renderMarkers();
            if (typeof renderCityList === "function") renderCityList();
            if (typeof updateStats === "function") updateStats();
            renderCityManagerList();
            showToast("🏙️ Cidades turísticas padrão restauradas!");
        });
    }

    window.isCityHiddenOnMap = isCityHiddenOnMap;
    window.loadHiddenCitiesFromLocal = loadHiddenCitiesFromLocal;
    window.openCityManagerModal = openCityManagerModal;

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initCityManager);
    } else {
        initCityManager();
    }
})();
