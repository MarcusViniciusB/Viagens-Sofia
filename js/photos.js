// =====================================================================
// GALERIA DE FOTOS (COMPRESSÃO CANVAS) E LIGHTBOX
// =====================================================================

// Galeria de fotos com compressão Canvas (máx. 800px, JPEG 0.72)
function compressImage(file) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const useObjectUrl = typeof URL !== "undefined" && typeof URL.createObjectURL === "function";
        const cleanup = (url) => { if (useObjectUrl && url) URL.revokeObjectURL(url); };

        const drawAndResolve = (objectUrl) => {
            const MAX = 800;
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
            resolve(canvas.toDataURL("image/jpeg", 0.72));
        };

        if (useObjectUrl) {
            const objectUrl = URL.createObjectURL(file);
            img.onload = () => drawAndResolve(objectUrl);
            img.onerror = (err) => { cleanup(objectUrl); reject(err); };
            img.src = objectUrl;
            return;
        }

        const reader = new FileReader();
        reader.onload = (ev) => {
            img.onload = () => drawAndResolve(null);
            img.onerror = reject;
            img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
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
        card.className = "bg-creme border-2 border-ink rounded-xl overflow-hidden flex flex-col";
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
            const realIdx = place.photos.indexOf(photo);
            if (realIdx !== -1) {
                place.photos.splice(realIdx, 1);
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
        card.className = "bg-white border-2 border-ink/80 rounded-xl overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform";
        const author = getSafeCommunityAuthorName(photo.authorName);
        const isMine = Boolean(currentAuthUser && photo.authorUid === currentAuthUser.uid);
        const canRemove = isMine || Boolean(currentAuthUser && window.NossoMapaAdmin?.isAdminUser?.(currentAuthUser));
        const badgeLabel = isMine ? `Você (${author})` : author;
        const likesCount = typeof photo.likesCount === "number" ? photo.likesCount : (Array.isArray(photo.likedBy) ? photo.likedBy.length : 0);

        card.innerHTML = `
            <div class="relative aspect-square bg-ink/10 overflow-hidden">
                <img src="${photo.url}" alt="Foto da comunidade" loading="lazy" class="w-full h-full object-cover">
                ${canRemove ? `<button type="button" data-comm-del="${idx}" title="Remover foto da comunidade" class="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-600 text-white border border-ink text-[10px] font-black flex items-center justify-center shadow">✕</button>` : ""}
                <button type="button" data-comm-author="${idx}" title="Ver perfil de ${badgeLabel}" class="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-full ${isMine ? "bg-serra text-white" : "bg-ink/80 text-creme"} text-[9px] font-extrabold max-w-[68%] truncate hover:brightness-110">${badgeLabel}</button>
                ${likesCount > 0 ? `<span class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-full bg-white/90 text-ink border border-ink/40 text-[9px] font-black">❤️ ${likesCount}</span>` : ""}
            </div>
            ${photo.caption ? `<div class="px-2 py-1 text-[10px] font-bold text-ink/80 truncate">${photo.caption}</div>` : ""}
        `;

        card.querySelector(`[data-comm-author="${idx}"]`)?.addEventListener("click", (e) => {
            e.stopPropagation();
            if (typeof openTravelerProfile === "function" && photo.authorUid) {
                openTravelerProfile(photo.authorUid, author);
            }
        });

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
                    _sourceItem: item
                };
            });
            openLightboxWithPhotos(lbItems, idx, place.name);
        });
        fragment.appendChild(card);
    });
    grid.appendChild(fragment);
}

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
    if (!Array.isArray(place.photos)) place.photos = [];

    let addedCount = 0;
    let hitLimit = false;

    try {
        for (const file of files) {
            const dataUrl = await compressImage(file);
            if (!isPrem && (getUserPhotoStorageBytes() + dataUrl.length) > limitBytes) {
                hitLimit = true;
                break;
            }
            place.photos.push({
                id: `ph_${currentAuthUser?.uid || "local"}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
                url: dataUrl,
                caption: "",
                isPublic: false,
                ownerUid: currentAuthUser?.uid || null,
                ownerEmail: currentAuthUser?.email || null,
                createdAt: Date.now()
            });
            addedCount++;
        }
        if (addedCount > 0) {
            renderPhotos(place);
            renderCityList();
            savePlaceToCloud(place);
        }
        if (hitLimit) {
            showToast(addedCount > 0
                ? `📸 ${addedCount} foto(s) adicionada(s), mas você atingiu o limite de ${limitMB} MB do plano Grátis!`
                : `🔒 Limite de ${limitMB} MB atingido no plano Grátis! Seja 👑 Premium.`);
        } else if (addedCount > 0) {
            showToast(`📸 ${addedCount} foto(s) adicionada(s)!`);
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

function openLightboxWithPhotos(photos, index, fallbackTitle = "") {
    if (!Array.isArray(photos) || !photos.length) return;
    lightboxPhotos = photos;
    lightboxFallbackTitle = fallbackTitle;
    lightboxIndex = Math.max(0, Math.min(index, photos.length - 1));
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
    openLightboxWithPhotos(visiblePhotos, index, place.name);
}

function closeLightbox() {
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
