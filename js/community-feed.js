// =====================================================================
// FEED DA COMUNIDADE (CARROSSEL COM PEEK) E PERFIL DO VIAJANTE
// =====================================================================

(function () {
    let feedRawList = [];
    let feedSortMode = "recent"; // "recent" | "top"
    let feedStateFilter = "ALL";
    let feedLoadedOnce = false;

    function getSafeAuthor(rawName) {
        const clean = (rawName || "").trim();
        if (!clean || clean.includes("@")) return "Viajante";
        return clean;
    }

    function resolvePlaceInfo(placeId, stateCode) {
        if (typeof placesMap !== "undefined" && placesMap.has(placeId)) {
            const p = placesMap.get(placeId);
            return { name: p.name, state: p.state || stateCode || "MG", place: p };
        }
        const reg = window.STATES_REGISTRY?.[stateCode];
        if (reg && Array.isArray(reg.places)) {
            const found = reg.places.find((p) => p.id === placeId);
            if (found) return { name: found.name, state: stateCode, place: found };
        }
        for (const [code, cfg] of Object.entries(window.STATES_REGISTRY || {})) {
            const found = cfg?.places?.find((p) => p.id === placeId);
            if (found) return { name: found.name, state: code, place: found };
        }
        return { name: placeId || "Destino", state: stateCode || "BR", place: null };
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function getFilteredSortedFeed() {
        let list = Array.isArray(feedRawList) ? [...feedRawList] : [];
        if (feedStateFilter !== "ALL") {
            list = list.filter((item) => (item.state || "MG") === feedStateFilter);
        }
        if (feedSortMode === "top") {
            list.sort((a, b) => {
                const diff = (b.likesCount || 0) - (a.likesCount || 0);
                return diff !== 0 ? diff : (b.createdMs || 0) - (a.createdMs || 0);
            });
        } else {
            list.sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0));
        }
        return list;
    }

    function populateStateFilterOptions() {
        const select = document.getElementById("feed-state-filter");
        if (!select) return;
        const prev = feedStateFilter;
        const statesSet = new Set();
        feedRawList.forEach((item) => {
            if (item.state) statesSet.add(item.state);
        });
        const sortedStates = Array.from(statesSet).sort();
        select.innerHTML = `<option value="ALL">🇧🇷 Todos os estados</option>` +
            sortedStates.map((uf) => {
                const cfg = window.STATES_REGISTRY?.[uf];
                const label = cfg?.name ? `${uf} — ${cfg.name}` : uf;
                return `<option value="${escapeHtml(uf)}">${escapeHtml(label)}</option>`;
            }).join("");
        select.value = sortedStates.includes(prev) ? prev : "ALL";
        feedStateFilter = select.value;
    }

    function updateSortButtonsUI() {
        document.querySelectorAll("[data-feed-sort]").forEach((btn) => {
            const active = btn.getAttribute("data-feed-sort") === feedSortMode;
            btn.classList.toggle("bg-ouro", active);
            btn.classList.toggle("bg-white", !active);
        });
    }

    function buildLightboxItems(list) {
        return list.map((item) => {
            const info = resolvePlaceInfo(item.placeId, item.state);
            const safeAuthor = getSafeAuthor(item.authorName);
            const itemLikes = Array.isArray(item.likedBy) ? item.likedBy : [];
            return {
                url: item.url,
                caption: `${info.name} (${info.state}) • ${item.caption ? item.caption + " • " : ""}Por ${safeAuthor}`,
                communityPhotoId: item.id || item.photoId,
                placeId: item.placeId,
                likedBy: itemLikes,
                likesCount: typeof item.likesCount === "number" ? item.likesCount : itemLikes.length,
                commentsCount: typeof item.commentsCount === "number" ? item.commentsCount : 0,
                _sourceItem: item
            };
        });
    }

    function renderFeedCarousel() {
        const carousel = document.getElementById("feed-carousel");
        const wrap = document.getElementById("feed-carousel-wrap");
        const statusEl = document.getElementById("feed-status");
        if (!carousel || !statusEl || !wrap) return;

        const list = getFilteredSortedFeed();
        carousel.innerHTML = "";

        if (list.length === 0) {
            wrap.classList.add("hidden");
            statusEl.classList.remove("hidden");
            statusEl.textContent = feedRawList.length === 0
                ? "Ainda não há fotos públicas na comunidade. Publique uma foto de qualquer cidade!"
                : "Nenhuma foto encontrada para este estado.";
            return;
        }

        statusEl.classList.add("hidden");
        wrap.classList.remove("hidden");

        const uid = currentAuthUser?.uid || null;
        const fragment = document.createDocumentFragment();

        list.forEach((item, idx) => {
            const info = resolvePlaceInfo(item.placeId, item.state);
            const safeAuthor = getSafeAuthor(item.authorName);
            const isMine = Boolean(uid && item.authorUid === uid);
            const likedBy = Array.isArray(item.likedBy) ? item.likedBy : [];
            const isLiked = Boolean(uid && likedBy.includes(uid));
            const likesCount = typeof item.likesCount === "number" ? item.likesCount : likedBy.length;
            const commentsCount = typeof item.commentsCount === "number" ? item.commentsCount : 0;
            const docId = item.id || item.photoId || "";

            const card = document.createElement("article");
            card.className = "feed-card cartoon-card bg-white overflow-hidden flex flex-col";
            card.setAttribute("data-feed-photo-id", docId);
            card.innerHTML = `
                <div class="relative h-[38vh] min-h-[210px] max-h-[320px] bg-ink/10 cursor-pointer overflow-hidden group">
                    <img src="${item.url}" alt="${escapeHtml(info.name)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]">
                    <button type="button" data-feed-place="${idx}" class="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-creme/95 border-2 border-ink shadow-[0_2px_0_#2D241E] text-[11px] font-extrabold text-ink hover:bg-ouro flex items-center gap-1 max-w-[78%] truncate" title="Ver cidade no mapa">
                        <span>📍</span>
                        <span class="truncate">${escapeHtml(info.name)} • ${escapeHtml(info.state)}</span>
                    </button>
                </div>
                <div class="p-3 flex flex-col gap-2 flex-1 justify-between">
                    ${item.caption ? `<p class="text-xs sm:text-sm font-bold text-ink line-clamp-2">${escapeHtml(item.caption)}</p>` : `<p class="text-xs font-bold text-ink/45 italic">Sem legenda</p>`}
                    <div class="flex items-center justify-between gap-2 pt-1 border-t border-ink/10">
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border-2 border-ink/20 bg-creme text-xs font-extrabold text-ink truncate max-w-[52%]">
                            <span>${isMine ? "✨" : "🧳"}</span>
                            <span class="truncate">${isMine ? `Você (${escapeHtml(safeAuthor)})` : escapeHtml(safeAuthor)}</span>
                        </span>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <button type="button" data-feed-comments="${idx}" title="Comentários" class="cartoon-btn-sm inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold bg-white text-ink">
                                <span>💬</span>
                                <span>${commentsCount}</span>
                            </button>
                            <button type="button" data-feed-like="${idx}" class="cartoon-btn-sm inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold ${isLiked ? "bg-rose-100 text-rose-700" : "bg-white text-ink"}">
                                <span>${isLiked ? "❤️" : "🤍"}</span>
                                <span>${likesCount}</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;

            // Abrir Lightbox ao clicar na imagem
            card.querySelector("img").addEventListener("click", () => {
                if (typeof openLightboxWithPhotos === "function") {
                    openLightboxWithPhotos(buildLightboxItems(list), idx, "Feed da Comunidade");
                }
            });

            // Abrir Lightbox já com comentários abertos
            card.querySelector(`[data-feed-comments="${idx}"]`)?.addEventListener("click", (e) => {
                e.stopPropagation();
                if (typeof openLightboxWithPhotos === "function") {
                    openLightboxWithPhotos(buildLightboxItems(list), idx, "Feed da Comunidade", { openComments: true });
                }
            });

            // Ir para a cidade no mapa
            card.querySelector(`[data-feed-place="${idx}"]`)?.addEventListener("click", (e) => {
                e.stopPropagation();
                closeFeedModal();
                if (info.state && typeof switchActiveState === "function" && currentStateCode !== info.state) {
                    switchActiveState(info.state);
                }
                if (typeof openPanel === "function" && typeof placesMap !== "undefined" && placesMap.has(item.placeId)) {
                    openPanel(item.placeId);
                } else if (typeof showToast === "function") {
                    showToast(`📍 ${info.name} (${info.state})`);
                }
            });

            // Curtir foto direto no Feed
            const likeBtn = card.querySelector(`[data-feed-like="${idx}"]`);
            likeBtn?.addEventListener("click", async (e) => {
                e.stopPropagation();
                const docId = item.id || item.photoId;
                if (!docId || !window.NossoMapaCommunity?.togglePhotoLike) return;
                likeBtn.disabled = true;
                try {
                    const res = await window.NossoMapaCommunity.togglePhotoLike(docId);
                    item.likedBy = res.likedBy;
                    item.likesCount = res.likesCount;
                    likeBtn.classList.toggle("bg-rose-100", res.liked);
                    likeBtn.classList.toggle("text-rose-700", res.liked);
                    likeBtn.classList.toggle("bg-white", !res.liked);
                    likeBtn.classList.toggle("text-ink", !res.liked);
                    likeBtn.innerHTML = `<span>${res.liked ? "❤️" : "🤍"}</span><span>${res.likesCount}</span>`;
                    if (typeof communityPhotosCache !== "undefined" && item.placeId) {
                        communityPhotosCache.delete(item.placeId);
                    }
                } catch (err) {
                    console.warn("Erro ao curtir no feed:", err);
                    if (typeof showToast === "function") showToast("Não foi possível curtir a foto.");
                } finally {
                    likeBtn.disabled = false;
                }
            });

            fragment.appendChild(card);
        });

        carousel.appendChild(fragment);
        carousel.scrollTop = 0;
    }

    async function loadCommunityFeed(forceRefresh = false) {
        const statusEl = document.getElementById("feed-status");
        const wrap = document.getElementById("feed-carousel-wrap");
        if (!statusEl || !wrap) return;

        if (typeof isTempSession !== "undefined" && isTempSession || !currentAuthUser || !window.NossoMapaCommunity?.fetchCommunityFeed) {
            wrap.classList.add("hidden");
            statusEl.classList.remove("hidden");
            statusEl.textContent = "Entre na sua conta para explorar e curtir o Feed da Comunidade.";
            return;
        }

        if (feedLoadedOnce && !forceRefresh) {
            populateStateFilterOptions();
            renderFeedCarousel();
            return;
        }

        wrap.classList.add("hidden");
        statusEl.classList.remove("hidden");
        statusEl.textContent = "Carregando fotos da comunidade...";

        try {
            feedRawList = await window.NossoMapaCommunity.fetchCommunityFeed(60);
            feedLoadedOnce = true;
            populateStateFilterOptions();
            renderFeedCarousel();
        } catch (err) {
            console.warn("Erro ao carregar feed da comunidade:", err);
            statusEl.textContent = "Não foi possível carregar o Feed da Comunidade.";
        }
    }

    function openFeedModal(forceRefresh = false) {
        const modal = document.getElementById("feed-modal");
        if (!modal) return;
        const mapArea = document.getElementById("map-main-area");
        if (mapArea) mapArea.classList.add("hidden");
        document.body.classList.add("feed-active");
        if (typeof applyGraphicsSettings === "function") applyGraphicsSettings();

        const desktopBtn = document.getElementById("btn-open-feed");
        if (desktopBtn) desktopBtn.classList.add("ring-2", "ring-ink");

        modal.classList.remove("hidden");
        modal.classList.add("flex");
        if (typeof setMobileNavActive === "function") setMobileNavActive("feed");
        updateSortButtonsUI();
        loadCommunityFeed(forceRefresh);
    }

    function closeFeedModal() {
        const modal = document.getElementById("feed-modal");
        if (modal) {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }
        const mapArea = document.getElementById("map-main-area");
        if (mapArea) mapArea.classList.remove("hidden");
        document.body.classList.remove("feed-active");
        if (typeof applyGraphicsSettings === "function") applyGraphicsSettings();

        const desktopBtn = document.getElementById("btn-open-feed");
        if (desktopBtn) desktopBtn.classList.remove("ring-2", "ring-ink");

        if (typeof setMobileNavActive === "function") setMobileNavActive("mapa");
    }

    async function openTravelerProfile(authorUid, authorName) {
        const modal = document.getElementById("traveler-profile-modal");
        const nameEl = document.getElementById("traveler-name");
        const metaEl = document.getElementById("traveler-meta");
        const avatarEl = document.getElementById("traveler-avatar");
        const statPhotosEl = document.getElementById("traveler-stat-photos");
        const statLikesEl = document.getElementById("traveler-stat-likes");
        const statPlacesEl = document.getElementById("traveler-stat-places");
        const gridEl = document.getElementById("traveler-photos-grid");
        if (!modal || !gridEl) return;

        const safeName = getSafeAuthor(authorName);
        if (nameEl) nameEl.textContent = safeName;
        if (avatarEl) avatarEl.textContent = safeName.charAt(0).toUpperCase() || "🧳";
        if (metaEl) metaEl.textContent = "Carregando fotos públicas...";
        if (statPhotosEl) statPhotosEl.textContent = "—";
        if (statLikesEl) statLikesEl.textContent = "—";
        if (statPlacesEl) statPlacesEl.textContent = "—";
        gridEl.innerHTML = `<div class="col-span-full py-8 text-center text-xs font-bold text-ink/60">Buscando registros de viagem...</div>`;

        modal.classList.remove("hidden");
        modal.classList.add("flex");

        if (!authorUid || !window.NossoMapaCommunity?.fetchPublicPhotosByAuthor) {
            gridEl.innerHTML = `<div class="col-span-full py-8 text-center text-xs font-bold text-ink/60">Perfil indisponível no modo visitante.</div>`;
            return;
        }

        try {
            const photos = await window.NossoMapaCommunity.fetchPublicPhotosByAuthor(authorUid, 40);
            const totalLikes = photos.reduce((acc, p) => acc + (p.likesCount || 0), 0);
            const uniquePlaces = new Set(photos.map((p) => p.placeId).filter(Boolean));
            const uniqueStates = new Set(photos.map((p) => p.state).filter(Boolean));

            if (statPhotosEl) statPhotosEl.textContent = String(photos.length);
            if (statLikesEl) statLikesEl.textContent = String(totalLikes);
            if (statPlacesEl) statPlacesEl.textContent = String(uniquePlaces.size);
            if (metaEl) {
                metaEl.textContent = uniqueStates.size > 0
                    ? `Compartilhou em ${uniqueStates.size} estado${uniqueStates.size > 1 ? "s" : ""} (${Array.from(uniqueStates).join(", ")})`
                    : "Explorador Mappins";
            }

            gridEl.innerHTML = "";
            if (photos.length === 0) {
                gridEl.innerHTML = `<div class="col-span-full py-8 text-center text-xs font-bold text-ink/60">Nenhuma foto pública encontrada.</div>`;
                return;
            }

            const frag = document.createDocumentFragment();
            photos.forEach((item, idx) => {
                const info = resolvePlaceInfo(item.placeId, item.state);
                const card = document.createElement("div");
                card.className = "bg-white border-2 border-ink/80 rounded-xl overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform";
                card.innerHTML = `
                    <div class="relative aspect-square bg-ink/10 overflow-hidden">
                        <img src="${item.url}" alt="${escapeHtml(info.name)}" loading="lazy" class="w-full h-full object-cover">
                        <span class="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-full bg-ink/80 text-creme text-[9px] font-extrabold max-w-[70%] truncate">${escapeHtml(info.name)}</span>
                        ${(item.likesCount || 0) > 0 ? `<span class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-full bg-white/90 text-ink border border-ink/40 text-[9px] font-black">❤️ ${item.likesCount}</span>` : ""}
                    </div>
                `;
                card.addEventListener("click", () => {
                    if (typeof openLightboxWithPhotos === "function") {
                        openLightboxWithPhotos(buildLightboxItems(photos), idx, `Fotos de ${safeName}`);
                    }
                });
                frag.appendChild(card);
            });
            gridEl.appendChild(frag);
        } catch (err) {
            console.warn("Erro ao carregar perfil do viajante:", err);
            gridEl.innerHTML = `<div class="col-span-full py-8 text-center text-xs font-bold text-rose-700">Não foi possível carregar o perfil.</div>`;
        }
    }

    function closeTravelerProfile() {
        const modal = document.getElementById("traveler-profile-modal");
        if (!modal) return;
        modal.classList.add("hidden");
        modal.classList.remove("flex");
    }

    function initCommunityFeed() {
        document.getElementById("btn-open-feed")?.addEventListener("click", () => {
            const modal = document.getElementById("feed-modal");
            if (modal && !modal.classList.contains("hidden")) {
                closeFeedModal();
            } else {
                openFeedModal(false);
            }
        });
        document.getElementById("btn-close-feed")?.addEventListener("click", closeFeedModal);
        document.getElementById("btn-refresh-feed")?.addEventListener("click", () => loadCommunityFeed(true));

        document.getElementById("feed-modal")?.addEventListener("click", (e) => {
            if (e.target.id === "feed-modal") closeFeedModal();
        });

        document.querySelectorAll("[data-feed-sort]").forEach((btn) => {
            btn.addEventListener("click", () => {
                feedSortMode = btn.getAttribute("data-feed-sort") || "recent";
                updateSortButtonsUI();
                renderFeedCarousel();
            });
        });

        document.getElementById("feed-state-filter")?.addEventListener("change", (e) => {
            feedStateFilter = e.target.value || "ALL";
            renderFeedCarousel();
        });

        document.getElementById("btn-close-traveler-profile")?.addEventListener("click", closeTravelerProfile);
        document.getElementById("traveler-profile-modal")?.addEventListener("click", (e) => {
            if (e.target.id === "traveler-profile-modal") closeTravelerProfile();
        });
    }

    function refreshCardCounts(photoId, updates = {}) {
        if (!photoId) return;
        const card = document.querySelector(`[data-feed-photo-id="${CSS.escape(photoId)}"]`);
        const uid = currentAuthUser?.uid || null;
        if (typeof updates.commentsCount === "number") {
            const cBtn = card?.querySelector("[data-feed-comments]");
            if (cBtn) cBtn.innerHTML = `<span>💬</span><span>${updates.commentsCount}</span>`;
        }
        if (typeof updates.likesCount === "number") {
            const lBtn = card?.querySelector("[data-feed-like]");
            const isLiked = Boolean(uid && Array.isArray(updates.likedBy) && updates.likedBy.includes(uid));
            if (lBtn) {
                lBtn.classList.toggle("bg-rose-100", isLiked);
                lBtn.classList.toggle("text-rose-700", isLiked);
                lBtn.classList.toggle("bg-white", !isLiked);
                lBtn.classList.toggle("text-ink", !isLiked);
                lBtn.innerHTML = `<span>${isLiked ? "❤️" : "🤍"}</span><span>${updates.likesCount}</span>`;
            }
        }
    }

    window.openFeedModal = openFeedModal;
    window.closeFeedModal = closeFeedModal;
    window.NossoMapaFeed = { refreshCardCounts };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initCommunityFeed);
    } else {
        initCommunityFeed();
    }
})();
