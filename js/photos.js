// =====================================================================
// GALERIA DE FOTOS (COMPRESSÃO CANVAS) E LIGHTBOX
// =====================================================================

// Galeria de fotos com compressão Canvas de alta nitidez (máx. 1080px, JPEG 0.84)
function compressImage(file) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const useObjectUrl = typeof URL !== "undefined" && typeof URL.createObjectURL === "function";
        const cleanup = (url) => { if (useObjectUrl && url) URL.revokeObjectURL(url); };

        const drawAndResolve = (objectUrl) => {
            const MAX = 1080;
            let w = img.width;
            let h = img.height;
            if (w > MAX || h > MAX) {
                if (w >= h) { h = Math.round((h * MAX) / w); w = MAX; }
                else { w = Math.round((w * MAX) / h); h = MAX; }
            }
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            canvas.getContext("2d").drawImage(img, 0, 0, w, h);
            cleanup(objectUrl);
            let dataUrl = canvas.toDataURL("image/jpeg", 0.84);
            if (dataUrl.length > 650000) {
                dataUrl = canvas.toDataURL("image/jpeg", 0.76);
            }
            resolve(dataUrl);
        };

        const readViaFileReader = () => {
            const reader = new FileReader();
            reader.onload = (ev) => {
                img.onload = () => drawAndResolve(null);
                img.onerror = reject;
                img.src = ev.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        };

        if (useObjectUrl) {
            const objectUrl = URL.createObjectURL(file);
            img.onload = () => drawAndResolve(objectUrl);
            img.onerror = () => {
                cleanup(objectUrl);
                readViaFileReader();
            };
            img.src = objectUrl;
            return;
        }

        readViaFileReader();
    });
}

function getUserVisiblePhotos(place) {
    const raw = Array.isArray(place?.photos) ? place.photos : [];
    if (!isTempSession && !currentAuthUser) return [];
    return raw.filter((p) => Boolean(p && p.url));
}

const communityPhotosCache = new Map();

function getUserPhotoStorageBytes() {
    if (typeof placesMap === "undefined") return 0;
    const uid = currentAuthUser?.uid || null;
    let totalBytes = 0;
    placesMap.forEach((p) => {
        if (!Array.isArray(p?.photos)) return;
        p.photos.forEach((ph) => {
            if (!ph || typeof ph.url !== "string") return;
            if (!uid || !ph.ownerUid || ph.ownerUid === uid) {
                totalBytes += ph.url.length;
            }
        });
    });
    return totalBytes;
}

function updatePhotoQuotaUI() {
    const labelEl = document.getElementById("photo-quota-label");
    const barEl = document.getElementById("photo-quota-bar");
    const barWrap = document.getElementById("photo-quota-bar-wrap");
    if (!labelEl) return;

    const isPrem = typeof isCurrentUserPremium !== "undefined" && Boolean(isCurrentUserPremium);
    if (isPrem) {
        labelEl.textContent = "👑 Plano Premium • Fotos ilimitadas";
        if (barWrap) barWrap.classList.add("hidden");
        return;
    }

    const limitMB = typeof FREE_PHOTO_LIMIT_MB !== "undefined" ? FREE_PHOTO_LIMIT_MB : 50;
    const limitBytes = typeof FREE_PHOTO_LIMIT_BYTES !== "undefined" ? FREE_PHOTO_LIMIT_BYTES : (50 * 1024 * 1024);
    const usedBytes = getUserPhotoStorageBytes();
    const usedMB = (usedBytes / (1024 * 1024)).toFixed(1).replace(".", ",");
    const pct = Math.min(100, Math.round((usedBytes / limitBytes) * 100));

    labelEl.textContent = `Armazenamento grátis: ${usedMB} / ${limitMB} MB (${pct}%)`;
    if (barWrap && barEl) {
        barWrap.classList.remove("hidden");
        barEl.style.width = `${pct}%`;
        barEl.classList.toggle("bg-rose-500", pct >= 90);
        barEl.classList.toggle("bg-ouro", pct >= 70 && pct < 90);
        barEl.classList.toggle("bg-serra", pct < 70);
    }
}

function ensurePhotoId(photo) {
    if (!photo.id) {
        const uid = currentAuthUser?.uid || "local";
        photo.id = `ph_${uid}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    }
    return photo.id;
}

function renderPhotos(place) {
    if (typeof syncBatchPhotoUI === "function") syncBatchPhotoUI();
    const grid = document.getElementById("photos-grid");
    const countLabel = document.getElementById("photos-count-label");
    const photos = getUserVisiblePhotos(place);
    countLabel.textContent = photos.length === 0 ? "Nenhuma foto ainda" : `${photos.length} foto${photos.length > 1 ? "s" : ""}`;
    updatePhotoQuotaUI();
    grid.innerHTML = "";
    const fragment = document.createDocumentFragment();

    photos.forEach((photo, idx) => {
        const isPublic = Boolean(photo.isPublic);
        const card = document.createElement("div");
        card.className = "bg-creme border-2 border-ink rounded-xl overflow-hidden flex flex-col w-[152px] sm:w-[162px] shrink-0 snap-start";
        card.innerHTML = `
            <div class="relative aspect-square bg-ink/10 cursor-pointer overflow-hidden">
                <img src="${photo.url}" alt="Foto" loading="lazy" class="w-full h-full object-cover">
                <button type="button" data-pub="${idx}" title="${isPublic ? "Foto pública (clique para tornar privada)" : "Foto privada (clique para publicar na comunidade)"}" class="absolute top-1 left-1 px-1.5 py-0.5 rounded-full border border-ink text-[10px] font-black flex items-center gap-0.5 shadow ${isPublic ? "bg-serra text-white" : "bg-white/95 text-ink"}">
                    <span>${isPublic ? "🌍" : "🔒"}</span>
                    <span>${isPublic ? "Pública" : "Privada"}</span>
                </button>
                <button type="button" data-del="${idx}" title="Excluir foto" class="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-600 text-white border border-ink text-[10px] font-black flex items-center justify-center shadow">✕</button>
            </div>
            <input type="text" data-cap="${idx}" value="${(photo.caption || "").replace(/"/g, "&quot;")}" placeholder="Legenda..." class="w-full px-2 py-1 text-[11px] font-bold bg-white border-t border-ink/20 focus:outline-none">
            <input type="date" data-date="${idx}" value="${(photo.date || place.date || "").replace(/"/g, "&quot;")}" title="Data desta foto / viagem" class="w-full px-2 py-1 text-[10px] font-bold bg-creme/70 border-t border-ink/15 focus:outline-none">
        `;
        card.querySelector("img").addEventListener("click", () => openLightbox(idx));
        card.querySelector(`[data-pub="${idx}"]`).addEventListener("click", async (e) => {
            e.stopPropagation();
            if (isTempSession || !currentAuthUser || !window.NossoMapaCommunity) {
                showToast("Faça login para publicar fotos na comunidade.");
                return;
            }
            const photoId = ensurePhotoId(photo);
            const nextPublic = !Boolean(photo.isPublic);
            try {
                if (nextPublic) {
                    await window.NossoMapaCommunity.publishPhoto({
                        photoId,
                        placeId: place.id,
                        state: place.state || "MG",
                        url: photo.url,
                        caption: photo.caption || ""
                    });
                    photo.isPublic = true;
                    showToast("🌍 Foto publicada na comunidade!");
                } else {
                    await window.NossoMapaCommunity.unpublishPhoto(photoId);
                    photo.isPublic = false;
                    showToast("🔒 Foto voltou para o privado.");
                }
                communityPhotosCache.delete(place.id);
                renderPhotos(place);
                savePlaceToCloud(place);
                loadCommunityPhotos(place, true);
            } catch (err) {
                console.warn("Erro ao alterar visibilidade da foto:", err);
                showToast("Não foi possível atualizar a foto na nuvem.");
            }
        });
        card.querySelector(`[data-del="${idx}"]`).addEventListener("click", async (e) => {
            e.stopPropagation();
            if (photo.isPublic && photo.id && window.NossoMapaCommunity && currentAuthUser) {
                try {
                    await window.NossoMapaCommunity.unpublishPhoto(photo.id);
                    communityPhotosCache.delete(place.id);
                } catch (_) {}
            }
            if (Array.isArray(place.photos)) {
                const realIdx = place.photos.indexOf(photo);
                if (realIdx !== -1) {
                    place.photos.splice(realIdx, 1);
                } else {
                    place.photos = place.photos.filter((item) => {
                        if (photo.id && item?.id) return item.id !== photo.id;
                        return item?.url !== photo.url;
                    });
                }
            }
            renderPhotos(place);
            renderCityList();
            savePlaceToCloud(place);
            loadCommunityPhotos(place, true);
        });
        const capInput = card.querySelector(`[data-cap="${idx}"]`);
        capInput.addEventListener("change", () => {
            photo.caption = capInput.value.trim();
            savePlaceToCloud(place);
            if (photo.isPublic && photo.id && window.NossoMapaCommunity && currentAuthUser) {
                window.NossoMapaCommunity.updatePublicPhotoCaption(photo.id, photo.caption);
                communityPhotosCache.delete(place.id);
                loadCommunityPhotos(place, true);
            }
        });
        const dateInput = card.querySelector(`[data-date="${idx}"]`);
        if (dateInput) {
            dateInput.addEventListener("change", () => {
                photo.date = dateInput.value || "";
                savePlaceToCloud(place);
                if (typeof window.refreshRetrospectiveIfOpen === "function") {
                    window.refreshRetrospectiveIfOpen();
                }
            });
        }
        fragment.appendChild(card);
    });
    grid.appendChild(fragment);
}

async function loadCommunityPhotos(place, forceRefresh = false) {
    const grid = document.getElementById("community-photos-grid");
    const statusEl = document.getElementById("community-photos-status");
    if (!grid || !statusEl || !place) return;

    if (isTempSession || !currentAuthUser || !window.NossoMapaCommunity?.fetchPublicPhotos) {
        grid.innerHTML = "";
        statusEl.textContent = "Entre na sua conta para ver fotos públicas de outros viajantes.";
        return;
    }

    if (!forceRefresh && communityPhotosCache.has(place.id)) {
        renderCommunityPhotosGrid(place, communityPhotosCache.get(place.id));
        return;
    }

    statusEl.textContent = "Carregando fotos da comunidade...";
    grid.innerHTML = "";
    try {
        const list = await window.NossoMapaCommunity.fetchPublicPhotos(place.id);
        communityPhotosCache.set(place.id, list);
        if (selectedPlaceId === place.id) {
            renderCommunityPhotosGrid(place, list);
        }
    } catch (err) {
        console.warn("Erro ao carregar fotos públicas:", err);
        if (selectedPlaceId === place.id) {
            statusEl.textContent = "Não foi possível carregar fotos da comunidade.";
        }
    }
}

function getSafeCommunityAuthorName(rawName) {
    const clean = (rawName || "").trim();
    if (!clean || clean.includes("@")) return "Viajante";
    return clean;
}

function renderCommunityPhotosGrid(place, list) {
    const grid = document.getElementById("community-photos-grid");
    const statusEl = document.getElementById("community-photos-status");
    if (!grid || !statusEl) return;

    grid.innerHTML = "";
    if (!Array.isArray(list) || list.length === 0) {
        statusEl.textContent = "Nenhuma foto pública ainda. Seja o primeiro!";
        return;
    }

    statusEl.textContent = `${list.length} foto${list.length > 1 ? "s" : ""} pública${list.length > 1 ? "s" : ""}`;
    const fragment = document.createDocumentFragment();
    list.forEach((photo, idx) => {
        const card = document.createElement("div");
        card.className = "bg-white border-2 border-ink/80 rounded-xl overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform w-[146px] sm:w-[156px] shrink-0 snap-start";
        const author = getSafeCommunityAuthorName(photo.authorName);
        const isMine = Boolean(currentAuthUser && photo.authorUid === currentAuthUser.uid);
        const canRemove = isMine || Boolean(currentAuthUser && window.NossoMapaAdmin?.isAdminUser?.(currentAuthUser));
        const badgeLabel = isMine ? `Você (${author})` : author;
        const likesCount = typeof photo.likesCount === "number" ? photo.likesCount : (Array.isArray(photo.likedBy) ? photo.likedBy.length : 0);

        card.innerHTML = `
            <div class="relative aspect-square bg-ink/10 overflow-hidden">
                <img src="${photo.url}" alt="Foto da comunidade" loading="lazy" class="w-full h-full object-cover">
                ${canRemove ? `<button type="button" data-comm-del="${idx}" title="Remover foto da comunidade" class="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-600 text-white border border-ink text-[10px] font-black flex items-center justify-center shadow">✕</button>` : ""}
                <span class="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-full ${isMine ? "bg-serra text-white" : "bg-ink/80 text-creme"} text-[9px] font-extrabold max-w-[68%] truncate">${badgeLabel}</span>
                ${likesCount > 0 ? `<span class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-full bg-white/90 text-ink border border-ink/40 text-[9px] font-black">❤️ ${likesCount}</span>` : ""}
            </div>
            ${photo.caption ? `<div class="px-2 py-1 text-[10px] font-bold text-ink/80 truncate">${photo.caption}</div>` : ""}
        `;

        if (canRemove) {
            card.querySelector(`[data-comm-del="${idx}"]`)?.addEventListener("click", async (e) => {
                e.stopPropagation();
                const docId = photo.id || photo.photoId;
                if (!docId || !window.NossoMapaCommunity?.unpublishPhoto) return;
                try {
                    await window.NossoMapaCommunity.unpublishPhoto(docId);
                    communityPhotosCache.delete(place.id);
                    if (Array.isArray(place.photos)) {
                        const localMatch = place.photos.find((p) => p.id === docId);
                        if (localMatch) {
                            localMatch.isPublic = false;
                            renderPhotos(place);
                            savePlaceToCloud(place);
                        }
                    }
                    showToast("🔒 Foto removida da comunidade!");
                    loadCommunityPhotos(place, true);
                } catch (err) {
                    console.warn("Erro ao remover foto da comunidade:", err);
                    showToast("Não foi possível remover a foto da comunidade.");
                }
            });
        }

        card.addEventListener("click", () => {
            const lbItems = list.map(item => {
                const safeAuthor = getSafeCommunityAuthorName(item.authorName);
                const itemLikes = Array.isArray(item.likedBy) ? item.likedBy : [];
                return {
                    url: item.url,
                    caption: `${item.caption ? item.caption + " • " : ""}Por ${safeAuthor}`,
                    communityPhotoId: item.id || item.photoId,
                    placeId: place.id,
                    likedBy: itemLikes,
                    likesCount: typeof item.likesCount === "number" ? item.likesCount : itemLikes.length,
                    commentsCount: typeof item.commentsCount === "number" ? item.commentsCount : 0,
                    _sourceItem: item
                };
            });
            openLightboxWithPhotos(lbItems, idx, place.name);
        });
        fragment.appendChild(card);
    });
    grid.appendChild(fragment);
}

let pendingBatchPhotos = [];
let pendingBatchPlaceId = null;

function syncBatchPhotoUI() {
    const btnSave = document.getElementById("btn-save-batch-photos");
    const pendingWrap = document.getElementById("photo-pending-wrap");
    const pendingLabel = document.getElementById("photo-pending-label");
    const pendingThumbs = document.getElementById("photo-pending-thumbs");
    const dateHint = document.getElementById("photo-date-required-hint");
    const dateInput = document.getElementById("diary-date");

    if (pendingBatchPlaceId && selectedPlaceId && pendingBatchPlaceId !== selectedPlaceId) {
        pendingBatchPhotos = [];
        pendingBatchPlaceId = selectedPlaceId;
    }

    const hasPhotos = pendingBatchPhotos.length > 0;
    const hasDate = Boolean(dateInput && dateInput.value);
    const canSave = hasPhotos && hasDate;

    if (pendingWrap) pendingWrap.classList.toggle("hidden", !hasPhotos);
    if (pendingLabel) {
        pendingLabel.textContent = `${pendingBatchPhotos.length} foto${pendingBatchPhotos.length > 1 ? "s" : ""} pronta${pendingBatchPhotos.length > 1 ? "s" : ""} para salvar`;
    }
    if (dateHint) {
        dateHint.classList.toggle("hidden", !hasPhotos || hasDate);
    }
    if (pendingThumbs) {
        pendingThumbs.innerHTML = "";
        pendingBatchPhotos.forEach((url, i) => {
            const thumb = document.createElement("div");
            thumb.className = "relative w-11 h-11 rounded-lg overflow-hidden border border-ink shrink-0 bg-white";
            thumb.innerHTML = `
                <img src="${url}" alt="Prévia" class="w-full h-full object-cover">
                <button type="button" data-remove-pending="${i}" title="Remover da seleção" class="absolute top-0 right-0 w-4 h-4 bg-rose-600 text-white text-[9px] font-black leading-none flex items-center justify-center">✕</button>
            `;
            thumb.querySelector(`[data-remove-pending="${i}"]`).addEventListener("click", () => {
                pendingBatchPhotos.splice(i, 1);
                syncBatchPhotoUI();
            });
            pendingThumbs.appendChild(thumb);
        });
    }
    if (btnSave) {
        btnSave.disabled = !canSave;
        btnSave.classList.toggle("opacity-50", !canSave);
        btnSave.classList.toggle("cursor-not-allowed", !canSave);
        btnSave.title = !hasPhotos
            ? "Selecione ao menos uma foto primeiro"
            : !hasDate
                ? "Informe a data da viagem para liberar o salvamento"
                : "Salvar fotos selecionadas com esta data";
    }
}

document.getElementById("diary-date")?.addEventListener("input", syncBatchPhotoUI);
document.getElementById("diary-date")?.addEventListener("change", syncBatchPhotoUI);

document.getElementById("btn-clear-batch-photos")?.addEventListener("click", () => {
    pendingBatchPhotos = [];
    syncBatchPhotoUI();
});

document.getElementById("btn-save-batch-photos")?.addEventListener("click", () => {
    if (!selectedPlaceId) return;
    const place = placesMap.get(selectedPlaceId);
    if (!place) return;
    const dateInput = document.getElementById("diary-date");
    const batchDate = dateInput ? dateInput.value.trim() : "";

    if (!batchDate) {
        showToast("📅 Informe a data da viagem antes de salvar as fotos.");
        dateInput?.focus();
        syncBatchPhotoUI();
        return;
    }
    if (!pendingBatchPhotos.length) {
        showToast("📸 Selecione ao menos uma foto para salvar.");
        syncBatchPhotoUI();
        return;
    }

    if (!Array.isArray(place.photos)) place.photos = [];
    const savedCount = pendingBatchPhotos.length;
    pendingBatchPhotos.forEach((dataUrl) => {
        place.photos.push({
            id: `ph_${currentAuthUser?.uid || "local"}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            url: dataUrl,
            caption: "",
            date: batchDate,
            isPublic: false,
            ownerUid: currentAuthUser?.uid || null,
            ownerEmail: currentAuthUser?.email || null,
            createdAt: Date.now()
        });
    });

    place.date = batchDate;
    pendingBatchPhotos = [];
    syncBatchPhotoUI();
    renderPhotos(place);
    renderCityList();
    savePlaceToCloud(place);
    if (typeof window.refreshRetrospectiveIfOpen === "function") {
        window.refreshRetrospectiveIfOpen();
    }
    showToast(`📸 ${savedCount} foto${savedCount > 1 ? "s" : ""} salva${savedCount > 1 ? "s" : ""} com sucesso!`);
});

document.getElementById("photo-upload-input").addEventListener("change", async (e) => {
    if (!selectedPlaceId) return;
    if (!isTempSession && !currentAuthUser) {
        showToast("Faça login para adicionar fotos.");
        e.target.value = "";
        return;
    }
    const place = placesMap.get(selectedPlaceId);
    if (!place) return;
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const isPrem = typeof isCurrentUserPremium !== "undefined" && Boolean(isCurrentUserPremium);
    const limitMB = typeof FREE_PHOTO_LIMIT_MB !== "undefined" ? FREE_PHOTO_LIMIT_MB : 50;
    const limitBytes = typeof FREE_PHOTO_LIMIT_BYTES !== "undefined" ? FREE_PHOTO_LIMIT_BYTES : (50 * 1024 * 1024);

    if (!isPrem && getUserPhotoStorageBytes() >= limitBytes) {
        showToast(`🔒 Limite de ${limitMB} MB atingido no plano Grátis! Seja 👑 Premium para fotos ilimitadas.`);
        e.target.value = "";
        return;
    }

    const statusEl = document.getElementById("photo-compress-status");
    statusEl.classList.remove("hidden");
    if (pendingBatchPlaceId !== selectedPlaceId) {
        pendingBatchPhotos = [];
        pendingBatchPlaceId = selectedPlaceId;
    }

    let addedCount = 0;
    let hitLimit = false;
    const pendingBytes = () => pendingBatchPhotos.reduce((acc, u) => acc + u.length, 0);

    try {
        for (const file of files) {
            const dataUrl = await compressImage(file);
            if (!isPrem && (getUserPhotoStorageBytes() + pendingBytes() + dataUrl.length) > limitBytes) {
                hitLimit = true;
                break;
            }
            pendingBatchPhotos.push(dataUrl);
            addedCount++;
        }
        syncBatchPhotoUI();
        if (hitLimit) {
            showToast(addedCount > 0
                ? `📸 ${addedCount} foto(s) selecionada(s), mas você atingiu o limite de ${limitMB} MB do plano Grátis!`
                : `🔒 Limite de ${limitMB} MB atingido no plano Grátis! Seja 👑 Premium.`);
        } else if (addedCount > 0) {
            const hasDate = Boolean(document.getElementById("diary-date")?.value);
            showToast(hasDate
                ? `📎 ${addedCount} foto(s) pronta(s)! Clique em "Salvar fotos".`
                : `📎 ${addedCount} foto(s) selecionada(s)! Informe a data da viagem para salvar.`);
        }
    } catch (err) {
        console.error("Erro ao comprimir foto:", err);
        showToast("Não foi possível carregar uma das imagens.");
    } finally {
        statusEl.classList.add("hidden");
        e.target.value = "";
    }
});

let lightboxPhotos = [];
let lightboxFallbackTitle = "";
const photoCommentsCache = new Map();

function escapeCommentHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function setLightboxCommentsOpen(isOpen) {
    const panel = document.getElementById("lightbox-comments-panel");
    const imgEl = document.getElementById("lightbox-img");
    const commentsBtn = document.getElementById("btn-lightbox-comments");
    if (!panel) return;
    panel.classList.toggle("hidden", !isOpen);
    if (imgEl) {
        imgEl.classList.toggle("max-h-[46vh]", isOpen);
        imgEl.classList.toggle("sm:max-h-[52vh]", isOpen);
        imgEl.classList.toggle("max-h-[72vh]", !isOpen);
    }
    if (commentsBtn) {
        commentsBtn.classList.toggle("bg-ouro", isOpen);
        commentsBtn.classList.toggle("bg-white", !isOpen);
    }
    if (isOpen && lightboxPhotos.length) {
        const current = lightboxPhotos[lightboxIndex];
        if (current?.communityPhotoId) {
            loadLightboxComments(current);
        }
    }
}

function renderLightboxCommentsList(photoItem, comments) {
    const listEl = document.getElementById("lightbox-comments-list");
    if (!listEl) return;
    if (!Array.isArray(comments) || comments.length === 0) {
        listEl.innerHTML = `<p class="text-[11px] font-bold text-ink/55 text-center py-3">Nenhum comentário ainda. Seja o primeiro!</p>`;
        return;
    }
    const uid = currentAuthUser?.uid || null;
    const isAdmin = Boolean(currentAuthUser && window.NossoMapaAdmin?.isAdminUser?.(currentAuthUser));
    listEl.innerHTML = "";
    const frag = document.createDocumentFragment();
    comments.forEach((c) => {
        const canDelete = Boolean(isAdmin || (uid && c.authorUid === uid));
        const safeAuthor = getSafeCommunityAuthorName(c.authorName);
        const row = document.createElement("div");
        row.className = "bg-white border border-ink/20 rounded-xl px-2.5 py-1.5 flex items-start justify-between gap-2";
        row.innerHTML = `
            <div class="min-w-0 flex-1">
                <span class="text-[11px] font-extrabold text-terracota">${escapeCommentHtml(safeAuthor)}:</span>
                <span class="text-xs font-bold text-ink break-words">${escapeCommentHtml(c.text)}</span>
            </div>
            ${canDelete ? `<button type="button" data-del-comment="${c.id}" title="Excluir comentário" class="text-[10px] font-black text-rose-600 hover:text-rose-800 shrink-0 px-1">✕</button>` : ""}
        `;
        if (canDelete) {
            row.querySelector(`[data-del-comment="${c.id}"]`)?.addEventListener("click", async () => {
                if (!window.NossoMapaCommunity?.deletePhotoComment) return;
                try {
                    const res = await window.NossoMapaCommunity.deletePhotoComment(photoItem.communityPhotoId, c.id);
                    const nextList = (photoCommentsCache.get(photoItem.communityPhotoId) || []).filter((item) => item.id !== c.id);
                    photoCommentsCache.set(photoItem.communityPhotoId, nextList);
                    photoItem.commentsCount = res.commentsCount;
                    if (photoItem._sourceItem) photoItem._sourceItem.commentsCount = res.commentsCount;
                    updateLightbox();
                    renderLightboxCommentsList(photoItem, nextList);
                    window.NossoMapaFeed?.refreshCardCounts?.(photoItem.communityPhotoId, { commentsCount: res.commentsCount });
                } catch (err) {
                    console.warn("Erro ao excluir comentário:", err);
                    showToast("Não foi possível excluir o comentário.");
                }
            });
        }
        frag.appendChild(row);
    });
    listEl.appendChild(frag);
    listEl.scrollTop = listEl.scrollHeight;
}

async function loadLightboxComments(photoItem, forceRefresh = false) {
    const listEl = document.getElementById("lightbox-comments-list");
    if (!listEl || !photoItem?.communityPhotoId) return;
    if (isTempSession || !currentAuthUser || !window.NossoMapaCommunity?.fetchPhotoComments) {
        listEl.innerHTML = `<p class="text-[11px] font-bold text-ink/60 text-center py-3">Entre na sua conta para ver e enviar comentários.</p>`;
        return;
    }
    const photoId = photoItem.communityPhotoId;
    if (!forceRefresh && photoCommentsCache.has(photoId)) {
        renderLightboxCommentsList(photoItem, photoCommentsCache.get(photoId));
        return;
    }
    listEl.innerHTML = `<p class="text-[11px] font-bold text-ink/55 text-center py-3">Carregando comentários...</p>`;
    try {
        const comments = await window.NossoMapaCommunity.fetchPhotoComments(photoId);
        photoCommentsCache.set(photoId, comments);
        if (lightboxPhotos[lightboxIndex]?.communityPhotoId === photoId) {
            renderLightboxCommentsList(photoItem, comments);
        }
    } catch (err) {
        console.warn("Erro ao carregar comentários:", err);
        listEl.innerHTML = `<p class="text-[11px] font-bold text-rose-700 text-center py-3">Não foi possível carregar os comentários.</p>`;
    }
}

function openLightboxWithPhotos(photos, index, fallbackTitle = "", options = {}) {
    if (!Array.isArray(photos) || !photos.length) return;
    lightboxPhotos = photos;
    lightboxFallbackTitle = fallbackTitle;
    lightboxIndex = Math.max(0, Math.min(index, photos.length - 1));
    setLightboxCommentsOpen(Boolean(options.openComments && photos[lightboxIndex]?.communityPhotoId));
    updateLightbox();
    const modal = document.getElementById("lightbox-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function openLightbox(index) {
    if (!selectedPlaceId) return;
    const place = placesMap.get(selectedPlaceId);
    const visiblePhotos = getUserVisiblePhotos(place);
    if (!place || !visiblePhotos.length) return;
    const items = visiblePhotos.map((ph) => ({
        url: ph.url,
        caption: ph.caption || "",
        placeId: place.id,
        communityPhotoId: ph.isPublic && ph.id ? ph.id : null,
        likedBy: Array.isArray(ph.likedBy) ? ph.likedBy : [],
        likesCount: typeof ph.likesCount === "number" ? ph.likesCount : (Array.isArray(ph.likedBy) ? ph.likedBy.length : 0),
        commentsCount: typeof ph.commentsCount === "number" ? ph.commentsCount : 0,
        isOwnPhoto: true,
        _sourcePhoto: ph
    }));
    openLightboxWithPhotos(items, index, place.name);
}

function closeLightbox() {
    setLightboxCommentsOpen(false);
    const modal = document.getElementById("lightbox-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

function updateLightbox() {
    if (!lightboxPhotos.length) return;
    const p = lightboxPhotos[lightboxIndex];
    document.getElementById("lightbox-img").src = p.fullUrl || p.url;
    document.getElementById("lightbox-counter").textContent = `${lightboxIndex + 1} / ${lightboxPhotos.length}`;
    document.getElementById("lightbox-caption").textContent = p.caption || lightboxFallbackTitle;

    const showNav = lightboxPhotos.length > 1;
    const prevBtn = document.getElementById("btn-lightbox-prev");
    const nextBtn = document.getElementById("btn-lightbox-next");
    if (prevBtn) {
        prevBtn.classList.toggle("hidden", !showNav);
        prevBtn.classList.toggle("flex", showNav);
    }
    if (nextBtn) {
        nextBtn.classList.toggle("hidden", !showNav);
        nextBtn.classList.toggle("flex", showNav);
    }

    const likeBtn = document.getElementById("btn-lightbox-like");
    if (likeBtn) {
        if (p.communityPhotoId) {
            const likedBy = Array.isArray(p.likedBy) ? p.likedBy : [];
            const isLiked = Boolean(currentAuthUser && likedBy.includes(currentAuthUser.uid));
            const count = typeof p.likesCount === "number" ? p.likesCount : likedBy.length;
            likeBtn.classList.remove("hidden");
            likeBtn.classList.add("inline-flex");
            likeBtn.classList.toggle("bg-rose-100", isLiked);
            likeBtn.classList.toggle("text-rose-700", isLiked);
            likeBtn.classList.toggle("bg-white", !isLiked);
            likeBtn.classList.toggle("text-ink", !isLiked);
            likeBtn.innerHTML = `<span>${isLiked ? "❤️" : "🤍"}</span><span>${count}</span>`;
        } else {
            likeBtn.classList.add("hidden");
            likeBtn.classList.remove("inline-flex");
        }
    }

    const commentsBtn = document.getElementById("btn-lightbox-comments");
    const commentsPanel = document.getElementById("lightbox-comments-panel");
    if (commentsBtn) {
        if (p.communityPhotoId) {
            const cCount = typeof p.commentsCount === "number" ? p.commentsCount : 0;
            commentsBtn.classList.remove("hidden");
            commentsBtn.classList.add("inline-flex");
            commentsBtn.innerHTML = `<span>💬</span><span>${cCount}</span>`;
            if (commentsPanel && !commentsPanel.classList.contains("hidden")) {
                loadLightboxComments(p);
            }
        } else {
            commentsBtn.classList.add("hidden");
            commentsBtn.classList.remove("inline-flex");
            setLightboxCommentsOpen(false);
        }
    }

    const visBtn = document.getElementById("btn-lightbox-visibility");
    if (visBtn) {
        if (p.isOwnPhoto && p._sourcePhoto && p.placeId) {
            const isPublic = Boolean(p._sourcePhoto.isPublic);
            visBtn.classList.remove("hidden");
            visBtn.classList.add("inline-flex");
            visBtn.classList.toggle("bg-serra", isPublic);
            visBtn.classList.toggle("text-white", isPublic);
            visBtn.classList.toggle("bg-white", !isPublic);
            visBtn.classList.toggle("text-ink", !isPublic);
            visBtn.title = isPublic ? "Foto pública (clique para tornar privada)" : "Foto privada (clique para publicar na comunidade)";
            visBtn.innerHTML = `<span>${isPublic ? "🌍" : "🔒"}</span><span>${isPublic ? "Pública" : "Privada"}</span>`;
        } else {
            visBtn.classList.add("hidden");
            visBtn.classList.remove("inline-flex");
        }
    }

    const delBtn = document.getElementById("btn-lightbox-delete");
    if (delBtn) {
        if (p.isOwnPhoto && p._sourcePhoto && p.placeId) {
            delBtn.classList.remove("hidden");
            delBtn.classList.add("inline-flex");
        } else {
            delBtn.classList.add("hidden");
            delBtn.classList.remove("inline-flex");
        }
    }
}

document.getElementById("btn-lightbox-like")?.addEventListener("click", async () => {
    if (!lightboxPhotos.length) return;
    const p = lightboxPhotos[lightboxIndex];
    if (!p?.communityPhotoId) return;
    if (isTempSession || !currentAuthUser || !window.NossoMapaCommunity?.togglePhotoLike) {
        showToast("Faça login para curtir fotos da comunidade.");
        return;
    }
    const likeBtn = document.getElementById("btn-lightbox-like");
    if (likeBtn) likeBtn.disabled = true;
    try {
        const res = await window.NossoMapaCommunity.togglePhotoLike(p.communityPhotoId);
        p.likedBy = res.likedBy;
        p.likesCount = res.likesCount;
        if (p._sourceItem) {
            p._sourceItem.likedBy = res.likedBy;
            p._sourceItem.likesCount = res.likesCount;
        }
        updateLightbox();
        window.NossoMapaFeed?.refreshCardCounts?.(p.communityPhotoId, { likedBy: res.likedBy, likesCount: res.likesCount });
        if (p.placeId && communityPhotosCache.has(p.placeId)) {
            const place = placesMap.get(p.placeId);
            if (place && selectedPlaceId === p.placeId) {
                renderCommunityPhotosGrid(place, communityPhotosCache.get(p.placeId));
            }
        }
    } catch (err) {
        console.warn("Erro ao curtir foto:", err);
        showToast("Não foi possível registrar a curtida.");
    } finally {
        if (likeBtn) likeBtn.disabled = false;
    }
});

document.getElementById("btn-lightbox-visibility")?.addEventListener("click", async () => {
    if (!lightboxPhotos.length) return;
    const p = lightboxPhotos[lightboxIndex];
    if (!p?.isOwnPhoto || !p._sourcePhoto || !p.placeId) return;
    if (isTempSession || !currentAuthUser || !window.NossoMapaCommunity) {
        showToast("Faça login para publicar fotos na comunidade.");
        return;
    }
    const place = placesMap.get(p.placeId);
    if (!place) return;
    const visBtn = document.getElementById("btn-lightbox-visibility");
    if (visBtn) visBtn.disabled = true;

    const photo = p._sourcePhoto;
    const photoId = ensurePhotoId(photo);
    const nextPublic = !Boolean(photo.isPublic);

    try {
        if (nextPublic) {
            await window.NossoMapaCommunity.publishPhoto({
                photoId,
                placeId: place.id,
                state: place.state || "MG",
                url: photo.url,
                caption: photo.caption || ""
            });
            photo.isPublic = true;
            p.communityPhotoId = photoId;
            showToast("🌍 Foto publicada na comunidade!");
        } else {
            await window.NossoMapaCommunity.unpublishPhoto(photoId);
            photo.isPublic = false;
            p.communityPhotoId = null;
            showToast("🔒 Foto voltou para o privado.");
        }
        communityPhotosCache.delete(place.id);
        savePlaceToCloud(place);
        updateLightbox();
        if (selectedPlaceId === place.id) {
            renderPhotos(place);
            loadCommunityPhotos(place, true);
        }
        if (typeof window.refreshMyProfileIfOpen === "function") {
            window.refreshMyProfileIfOpen();
        }
    } catch (err) {
        console.warn("Erro ao alterar visibilidade da foto:", err);
        showToast("Não foi possível atualizar a foto na nuvem.");
    } finally {
        if (visBtn) visBtn.disabled = false;
    }
});

function openDeletePhotoConfirm() {
    const modal = document.getElementById("confirm-delete-photo-modal");
    if (!modal) return;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeDeletePhotoConfirm() {
    const modal = document.getElementById("confirm-delete-photo-modal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

document.getElementById("btn-lightbox-delete")?.addEventListener("click", () => {
    if (!lightboxPhotos.length) return;
    const p = lightboxPhotos[lightboxIndex];
    if (!p?.isOwnPhoto || !p._sourcePhoto || !p.placeId) return;
    openDeletePhotoConfirm();
});

document.getElementById("btn-cancel-delete-photo")?.addEventListener("click", closeDeletePhotoConfirm);
document.getElementById("confirm-delete-photo-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "confirm-delete-photo-modal") closeDeletePhotoConfirm();
});

document.getElementById("btn-confirm-delete-photo")?.addEventListener("click", async () => {
    if (!lightboxPhotos.length) {
        closeDeletePhotoConfirm();
        return;
    }
    const p = lightboxPhotos[lightboxIndex];
    if (!p?.isOwnPhoto || !p._sourcePhoto || !p.placeId) {
        closeDeletePhotoConfirm();
        return;
    }
    const place = placesMap.get(p.placeId);
    if (!place) {
        closeDeletePhotoConfirm();
        return;
    }

    const confirmBtn = document.getElementById("btn-confirm-delete-photo");
    if (confirmBtn) confirmBtn.disabled = true;

    try {
        const photo = p._sourcePhoto;
        if (photo.isPublic && photo.id && window.NossoMapaCommunity && currentAuthUser) {
            try {
                await window.NossoMapaCommunity.unpublishPhoto(photo.id);
                communityPhotosCache.delete(place.id);
            } catch (_) {}
        }

        if (Array.isArray(place.photos)) {
            const realIdx = place.photos.indexOf(photo);
            if (realIdx !== -1) {
                place.photos.splice(realIdx, 1);
            } else {
                place.photos = place.photos.filter((item) => {
                    if (photo.id && item?.id) return item.id !== photo.id;
                    return item?.url !== photo.url;
                });
            }
        }

        savePlaceToCloud(place);
        renderCityList();
        if (selectedPlaceId === place.id) {
            renderPhotos(place);
            loadCommunityPhotos(place, true);
        }
        if (typeof window.refreshMyProfileIfOpen === "function") {
            window.refreshMyProfileIfOpen();
        }
        if (typeof window.refreshRetrospectiveIfOpen === "function") {
            window.refreshRetrospectiveIfOpen();
        }

        lightboxPhotos.splice(lightboxIndex, 1);
        closeDeletePhotoConfirm();

        if (lightboxPhotos.length === 0) {
            closeLightbox();
        } else {
            lightboxIndex = Math.min(lightboxIndex, lightboxPhotos.length - 1);
            updateLightbox();
        }

        if (typeof showToast === "function") {
            showToast("🗑️ Foto excluída.");
        }
    } finally {
        if (confirmBtn) confirmBtn.disabled = false;
    }
});

document.getElementById("btn-lightbox-comments")?.addEventListener("click", () => {
    const panel = document.getElementById("lightbox-comments-panel");
    const isCurrentlyOpen = panel && !panel.classList.contains("hidden");
    setLightboxCommentsOpen(!isCurrentlyOpen);
});

document.getElementById("btn-close-lightbox-comments")?.addEventListener("click", () => {
    setLightboxCommentsOpen(false);
});

document.getElementById("lightbox-comment-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!lightboxPhotos.length) return;
    const p = lightboxPhotos[lightboxIndex];
    if (!p?.communityPhotoId) return;
    if (isTempSession || !currentAuthUser || !window.NossoMapaCommunity?.addPhotoComment) {
        showToast("Faça login para comentar nas fotos.");
        return;
    }
    const input = document.getElementById("lightbox-comment-input");
    const sendBtn = document.getElementById("btn-send-lightbox-comment");
    const text = (input?.value || "").trim();
    if (!text) return;

    if (sendBtn) sendBtn.disabled = true;
    try {
        const res = await window.NossoMapaCommunity.addPhotoComment(p.communityPhotoId, text);
        if (input) input.value = "";
        const prevList = photoCommentsCache.get(p.communityPhotoId) || [];
        const nextList = [...prevList, res.comment];
        photoCommentsCache.set(p.communityPhotoId, nextList);
        p.commentsCount = res.commentsCount;
        if (p._sourceItem) p._sourceItem.commentsCount = res.commentsCount;
        updateLightbox();
        renderLightboxCommentsList(p, nextList);
        window.NossoMapaFeed?.refreshCardCounts?.(p.communityPhotoId, { commentsCount: res.commentsCount });
    } catch (err) {
        console.warn("Erro ao enviar comentário:", err);
        showToast("Não foi possível enviar o comentário.");
    } finally {
        if (sendBtn) sendBtn.disabled = false;
    }
});

document.getElementById("btn-lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("btn-lightbox-prev").addEventListener("click", () => {
    if (!lightboxPhotos.length) return;
    lightboxIndex = (lightboxIndex - 1 + lightboxPhotos.length) % lightboxPhotos.length;
    updateLightbox();
});
document.getElementById("btn-lightbox-next").addEventListener("click", () => {
    if (!lightboxPhotos.length) return;
    lightboxIndex = (lightboxIndex + 1) % lightboxPhotos.length;
    updateLightbox();
});
document.getElementById("lightbox-modal").addEventListener("click", (e) => {
    if (e.target.id === "lightbox-modal") closeLightbox();
});
