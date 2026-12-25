// =====================================================================
// INTERFACE: LOGIN, LISTA, PAINEL DE DIÁRIO, ADICIONAR LUGAR E FEEDBACK
// =====================================================================

// Lógica de Login com duas senhas
function initAuthGate() {
    const overlay = document.getElementById("login-overlay");
    const card = document.getElementById("login-card");
    const form = document.getElementById("login-form");
    const input = document.getElementById("login-password");
    const errEl = document.getElementById("login-error");

    const isAuthed = localStorage.getItem(AUTH_STORAGE_KEY) === "true";
    if (isAuthed) {
        overlay.classList.add("hidden");
    } else {
        overlay.classList.remove("hidden");
        setTimeout(() => input.focus(), 120);
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const typed = input.value.trim();
        if (AUTH_PASSWORDS.includes(typed)) {
            localStorage.setItem(AUTH_STORAGE_KEY, "true");
            errEl.classList.add("hidden");
            overlay.classList.add("hidden");
            input.value = "";
            showToast("🔓 Bem-vindos de volta ao Nosso Mapa de Minas!");
        } else {
            errEl.classList.remove("hidden");
            card.classList.remove("animate-shake");
            void card.offsetWidth;
            card.classList.add("animate-shake");
            input.select();
        }
    });

    document.getElementById("btn-logout").addEventListener("click", () => {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        closePanel();
        closeListDrawer();
        closeMapsModal();
        overlay.classList.remove("hidden");
        input.value = "";
        errEl.classList.add("hidden");
        setTimeout(() => input.focus(), 120);
    });
}

// Monta URL oficial de rotas do Google Maps com a cidade como destino
const CUSTOM_MAPS_QUERIES = {
    "brumadinho-inhotim": "Instituto Inhotim, Brumadinho, MG, Brasil",
    "serra-do-cipo": "Serra do Cipó, Santana do Riacho, MG, Brasil",
    "caete-piedade": "Santuário Basílica de Nossa Senhora da Piedade, Caeté, MG, Brasil",
    "cordisburgo-maquine": "Gruta de Maquiné, Cordisburgo, MG, Brasil",
    "santa-barbara-caraca": "Santuário do Caraça, Catas Altas, MG, Brasil",
    "sao-roque-de-minas": "São Roque de Minas, Serra da Canastra, MG, Brasil",
    "ibitipoca": "Conceição do Ibitipoca, Lima Duarte, MG, Brasil",
    "januaria-peruacu": "Parque Nacional Cavernas do Peruaçu, Januária, MG, Brasil"
};

function getGoogleMapsRouteUrl(place) {
    const destination = CUSTOM_MAPS_QUERIES[place.id]
        || `${place.name.replace(/\s*\/\s*/g, ", ")}, Minas Gerais, Brasil`;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=driving`;
}

// Lista lateral de cidades e distâncias
function renderCityList() {
    const container = document.getElementById("city-list-container");
    if (!container) return;

    let list = Array.from(placesMap.values()).filter(matchesFilterAndSearch);
    list.sort((a, b) => {
        if (currentSort === "distance-asc") return (a.distBH ?? 0) - (b.distBH ?? 0);
        if (currentSort === "distance-desc") return (b.distBH ?? 0) - (a.distBH ?? 0);
        if (currentSort === "region") return (a.region || "").localeCompare(b.region || "") || a.name.localeCompare(b.name);
        return a.name.localeCompare(b.name);
    });

    if (list.length === 0) {
        container.innerHTML = `<div class="text-center py-8 text-sm font-bold text-ink/50">Nenhuma cidade encontrada.</div>`;
        return;
    }

    container.innerHTML = "";
    list.forEach(place => {
        const photoCount = Array.isArray(place.photos) ? place.photos.length : 0;
        const mapsUrl = getGoogleMapsRouteUrl(place);
        const statusChip = place.status === "visited"
            ? `<span class="px-2 py-0.5 rounded-full bg-serra/20 border border-serraDark text-[10px] font-extrabold text-serraDark">🏆 Visitado</span>`
            : place.status === "wishlist"
            ? `<span class="px-2 py-0.5 rounded-full bg-ouro/35 border border-ink/40 text-[10px] font-extrabold text-ink">⭐ Quero ir</span>`
            : "";

        const item = document.createElement("div");
        item.role = "button";
        item.tabIndex = 0;
        item.className = "w-full text-left bg-white hover:bg-creme border-2 border-ink rounded-2xl p-2.5 shadow-[0_2.5px_0_#2D241E] transition-transform active:translate-y-0.5 flex items-center gap-2.5 cursor-pointer";
        item.innerHTML = `
            <div class="w-10 h-10 rounded-xl bg-creme border border-ink flex items-center justify-center shrink-0">
                <svg viewBox="-18 -30 36 38" class="w-8 h-8">${getIconSvg(place.icon)}</svg>
            </div>
            <div class="flex-1 min-w-0">
                <div class="font-cartoon font-bold text-sm text-ink truncate">${place.name}</div>
                <div class="text-[11px] font-bold text-ink/60 truncate">${place.region}</div>
                <div class="flex flex-wrap items-center gap-1.5 mt-1">
                    <span class="px-2 py-0.5 rounded-full bg-ouro/30 border border-ink/30 text-[10px] font-extrabold text-ink">🚗 ${place.distBH} km</span>
                    ${statusChip}
                    ${photoCount > 0 ? `<span class="px-2 py-0.5 rounded-full bg-ceu border border-ink/30 text-[10px] font-extrabold text-ink">📷 ${photoCount}</span>` : ""}
                </div>
            </div>
            <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" data-maps-link title="Traçar rota no Google Maps" class="cartoon-btn-sm bg-ceu hover:bg-ouro/50 px-2 py-1.5 rounded-xl text-[11px] font-extrabold text-ink shrink-0 flex items-center gap-1">
                <span>🧭</span>
                <span>Maps</span>
            </a>
        `;
        item.querySelector("[data-maps-link]").addEventListener("click", (e) => {
            e.stopPropagation();
        });
        item.addEventListener("click", () => {
            closeListDrawer();
            focusOnPlace(place);
        });
        container.appendChild(item);
    });
}

// Estatísticas da barra superior
function updateStats() {
    const all = Array.from(placesMap.values());
    const total = all.length;
    const visited = all.filter(p => p.status === "visited").length;
    const wishlist = all.filter(p => p.status === "wishlist").length;
    const pct = total > 0 ? Math.round((visited / total) * 100) : 0;

    document.getElementById("progress-text").textContent = `${visited} / ${total} visitadas`;
    document.getElementById("wishlist-count").textContent = `⭐ ${wishlist} quero ir`;
    document.getElementById("progress-percent").textContent = `${pct}%`;
    document.getElementById("progress-bar").style.width = `${pct}%`;
}

// Painel direito: Detalhes da cidade e diário
function openPanel(id) {
    const place = placesMap.get(id);
    if (!place) return;
    selectedPlaceId = id;
    syncPanelWithPlace(place);
    document.getElementById("city-panel").classList.remove("translate-x-[120%]");
    renderMarkers();
}

function closePanel() {
    selectedPlaceId = null;
    document.getElementById("city-panel").classList.add("translate-x-[120%]");
    renderMarkers();
}

function syncPanelWithPlace(place) {
    document.getElementById("panel-icon").innerHTML = `<svg viewBox="-18 -30 36 38" class="w-10 h-10">${getIconSvg(place.icon)}</svg>`;
    document.getElementById("panel-region").textContent = place.region || "Minas Gerais";
    document.getElementById("panel-name").textContent = place.name;
    document.getElementById("panel-distance").textContent = place.distBH === 0 ? "📍 Ponto de partida (BH)" : `🚗 ${place.distBH} km de BH`;
    document.getElementById("btn-google-maps").href = getGoogleMapsRouteUrl(place);
    document.getElementById("panel-highlights").textContent = place.highlights || "";
    document.getElementById("diary-date").value = place.date || "";
    document.getElementById("diary-notes").value = place.notes || "";
    document.getElementById("delete-custom-wrapper").classList.toggle("hidden", !place.isCustom);

    document.querySelectorAll(".status-btn").forEach(btn => {
        const active = btn.dataset.status === place.status;
        btn.classList.toggle("bg-ouro", active && place.status === "wishlist");
        btn.classList.toggle("bg-serra", active && place.status === "visited");
        btn.classList.toggle("text-white", active && place.status === "visited");
        btn.classList.toggle("bg-white", !active);
        btn.classList.toggle("scale-[1.03]", active);
    });

    renderRating(place.rating || 0);
    renderPhotos(place);
}

function renderRating(currentRating) {
    const container = document.getElementById("rating-container");
    container.innerHTML = "";
    for (let i = 1; i <= 5; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "text-2xl transition-transform hover:scale-125 focus:outline-none";
        btn.textContent = i <= currentRating ? "💖" : "🤍";
        btn.addEventListener("click", () => {
            if (!selectedPlaceId) return;
            const place = placesMap.get(selectedPlaceId);
            if (!place) return;
            place.rating = place.rating === i ? 0 : i;
            renderRating(place.rating);
            savePlaceToCloud(place);
        });
        container.appendChild(btn);
    }
}

// Indicador de status de sincronização
function setSyncBadge(state) {
    const headerBadge = document.getElementById("header-sync-badge");
    const syncDot = document.getElementById("sync-dot");
    const syncText = document.getElementById("sync-text");

    if (state === "synced") {
        if (headerBadge) headerBadge.innerHTML = `<span>🟢</span><span>Sincronizado</span>`;
        if (syncDot) syncDot.className = "w-2.5 h-2.5 rounded-full bg-serra";
        if (syncText) syncText.textContent = "Sincronizado";
    } else if (state === "saving") {
        if (headerBadge) headerBadge.innerHTML = `<span>🟡</span><span>Salvando...</span>`;
        if (syncDot) syncDot.className = "w-2.5 h-2.5 rounded-full bg-amber-400";
        if (syncText) syncText.textContent = "Salvando...";
    } else {
        if (headerBadge) headerBadge.innerHTML = `<span>🟠</span><span>Modo Local</span>`;
        if (syncDot) syncDot.className = "w-2.5 h-2.5 rounded-full bg-amber-500";
        if (syncText) syncText.textContent = "Modo Local";
    }
}

// Abertura e fechamento do drawer esquerdo
function openListDrawer() {
    document.getElementById("list-drawer").classList.remove("-translate-x-[120%]");
    renderCityList();
}
function closeListDrawer() {
    document.getElementById("list-drawer").classList.add("-translate-x-[120%]");
}

document.getElementById("btn-open-list").addEventListener("click", () => {
    const drawer = document.getElementById("list-drawer");
    if (drawer.classList.contains("-translate-x-[120%]")) openListDrawer();
    else closeListDrawer();
});
document.getElementById("btn-close-list").addEventListener("click", closeListDrawer);
document.getElementById("btn-close-panel").addEventListener("click", closePanel);

// Busca, ordenação e filtros
document.getElementById("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMarkers();
    renderCityList();
});

document.getElementById("sort-select").addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderCityList();
});

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll(".filter-btn").forEach(b => {
            b.classList.remove("bg-ouro", "text-ink", "border", "border-ink");
            b.classList.add("text-ink/70");
        });
        btn.classList.remove("text-ink/70");
        btn.classList.add("bg-ouro", "text-ink", "border", "border-ink");
        renderMarkers();
        renderCityList();
    });
});

// Eventos do diário da cidade
document.querySelectorAll(".status-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        if (!selectedPlaceId) return;
        const place = placesMap.get(selectedPlaceId);
        if (!place) return;
        const wasVisited = place.status === "visited";
        place.status = btn.dataset.status;

        syncPanelWithPlace(place);
        renderMarkers();
        renderCityList();
        updateStats();
        savePlaceToCloud(place);

        if (place.status === "visited" && !wasVisited) {
            launchConfetti();
            showToast(`🎉 Viva! ${place.name} marcado como visitado!`);
        }
    });
});

document.getElementById("diary-date").addEventListener("change", (e) => {
    if (!selectedPlaceId) return;
    const place = placesMap.get(selectedPlaceId);
    if (!place) return;
    place.date = e.target.value;
    savePlaceToCloud(place);
});

let notesDebounce = null;
document.getElementById("diary-notes").addEventListener("input", (e) => {
    if (!selectedPlaceId) return;
    const place = placesMap.get(selectedPlaceId);
    if (!place) return;
    place.notes = e.target.value;
    clearTimeout(notesDebounce);
    notesDebounce = setTimeout(() => savePlaceToCloud(place), 450);
});

document.getElementById("btn-delete-custom").addEventListener("click", () => {
    if (!selectedPlaceId) return;
    const place = placesMap.get(selectedPlaceId);
    if (!place || !place.isCustom) return;
    const name = place.name;
    placesMap.delete(place.id);
    deletePlaceFromCloud(place.id);
    closePanel();
    renderMarkers();
    renderCityList();
    updateStats();
    showToast(`🗑️ ${name} removido do mapa.`);
});

// Adicionar novo lugar personalizado no mapa
function setAddMode(active) {
    isAddMode = active;
    viewport.classList.toggle("adding-mode", active);
    document.getElementById("add-mode-banner").classList.toggle("hidden", !active);
    if (active) closePanel();
}

document.getElementById("btn-add-mode").addEventListener("click", () => setAddMode(!isAddMode));
document.getElementById("btn-cancel-add").addEventListener("click", () => setAddMode(false));

mapStage.addEventListener("click", (e) => {
    if (!isAddMode) return;
    const rect = mapStage.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    let dx = e.clientX - centerX;
    let dy = e.clientY - centerY;

    // Desfaz a inclinação 2.5D (scaleY(0.83) rotate(-2deg)) para obter a coordenada exata no mapa
    if (is25D) {
        const unscaledY = dy / 0.83;
        const rad = (2 * Math.PI) / 180;
        const ux = dx * Math.cos(rad) - unscaledY * Math.sin(rad);
        const uy = dx * Math.sin(rad) + unscaledY * Math.cos(rad);
        dx = ux;
        dy = uy;
    }

    const x = 50 + (dx / (MAP_WIDTH * zoom)) * 100;
    const y = 50 + (dy / (MAP_HEIGHT * zoom)) * 100;

    pendingCoords = {
        x: Number(Math.max(8, Math.min(86, x)).toFixed(2)),
        y: Number(Math.max(10, Math.min(91, y)).toFixed(2))
    };

    setAddMode(false);
    openAddModal();
});

function openAddModal() {
    const modal = document.getElementById("add-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    if (pendingCoords) {
        document.getElementById("new-place-distance").value = estimateDistBH(pendingCoords.x, pendingCoords.y);
    }
    document.getElementById("new-place-name").focus();
}

function closeAddModal() {
    const modal = document.getElementById("add-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.getElementById("add-place-form").reset();
}

document.getElementById("btn-close-add-modal").addEventListener("click", closeAddModal);
document.getElementById("btn-cancel-modal").addEventListener("click", closeAddModal);

function initIconPicker() {
    const picker = document.getElementById("icon-picker");
    picker.innerHTML = "";
    ICON_KEYS.forEach(key => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `icon-opt p-2 rounded-xl border-2 border-ink flex items-center justify-center transition-all ${key === selectedNewIcon ? "bg-ouro scale-105" : "bg-white hover:bg-creme"}`;
        btn.innerHTML = `<svg viewBox="-18 -30 36 38" class="w-7 h-7">${getIconSvg(key)}</svg>`;
        btn.addEventListener("click", () => {
            selectedNewIcon = key;
            document.querySelectorAll(".icon-opt").forEach(b => {
                b.classList.remove("bg-ouro", "scale-105");
                b.classList.add("bg-white");
            });
            btn.classList.remove("bg-white");
            btn.classList.add("bg-ouro", "scale-105");
        });
        picker.appendChild(btn);
    });
}

document.getElementById("add-place-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!pendingCoords) return;

    const name = document.getElementById("new-place-name").value.trim();
    if (!name) return;

    const region = document.getElementById("new-place-region").value.trim() || "Minas Gerais";
    const parsedDist = parseInt(document.getElementById("new-place-distance").value, 10);
    const distBH = Number.isFinite(parsedDist) && parsedDist >= 0
        ? parsedDist
        : estimateDistBH(pendingCoords.x, pendingCoords.y);
    const status = document.getElementById("new-place-status").value;
    const highlights = document.getElementById("new-place-highlights").value.trim() || "Lugar especial adicionado pelo casal!";

    const newPlace = {
        id: "custom-" + Date.now(),
        name,
        region,
        distBH,
        highlights,
        icon: selectedNewIcon,
        x: pendingCoords.x,
        y: pendingCoords.y,
        status,
        date: "",
        rating: 0,
        notes: "",
        photos: [],
        isCustom: true
    };

    placesMap.set(newPlace.id, newPlace);
    savePlaceToCloud(newPlace);
    closeAddModal();
    renderMarkers();
    renderCityList();
    updateStats();
    openPanel(newPlace.id);

    if (status === "visited") launchConfetti();
    showToast(`📍 ${name} (${distBH} km de BH) adicionado!`);
});

// Feedback visual (Toast, Salvo e Confetes)
let saveIndTimer = null;
function showSaveIndicator() {
    const el = document.getElementById("save-indicator");
    if (!el) return;
    el.classList.remove("opacity-0");
    clearTimeout(saveIndTimer);
    saveIndTimer = setTimeout(() => el.classList.add("opacity-0"), 1800);
}

let toastTimer = null;
function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 2600);
}

function launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#F4B942", "#6BBF59", "#C8643B", "#F43F5E", "#6CC4E8"];
    const pieces = Array.from({ length: 75 }, () => ({
        x: canvas.width / 2 + (Math.random() - 0.5) * 260,
        y: canvas.height / 2 + (Math.random() - 0.5) * 120,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 11 - 4,
        size: Math.random() * 8 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 14
    }));

    let frame = 0;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.32;
            p.rot += p.vrot;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rot * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
            ctx.restore();
        });
        frame++;
        if (frame < 95) requestAnimationFrame(animate);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    animate();
}
