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
    if (isTempSession) return raw;
    if (!currentAuthUser) return [];
    const uid = currentAuthUser.uid || "";
    const email = (currentAuthUser.email || "").toLowerCase();
    return raw.filter((p) => {
        if (!p || !p.url) return false;
        if (p.ownerUid && p.ownerUid !== uid) return false;
        if (p.ownerEmail && email && p.ownerEmail.toLowerCase() !== email) return false;
        return true;
    });
}

function renderPhotos(place) {
    const grid = document.getElementById("photos-grid");
    const countLabel = document.getElementById("photos-count-label");
    const photos = getUserVisiblePhotos(place);
    countLabel.textContent = photos.length === 0 ? "Nenhuma foto ainda" : `${photos.length} foto${photos.length > 1 ? "s" : ""}`;
    grid.innerHTML = "";
    const fragment = document.createDocumentFragment();

    photos.forEach((photo, idx) => {
        const card = document.createElement("div");
        card.className = "bg-creme border-2 border-ink rounded-xl overflow-hidden flex flex-col";
        card.innerHTML = `
            <div class="relative aspect-square bg-ink/10 cursor-pointer overflow-hidden">
                <img src="${photo.url}" alt="Foto" loading="lazy" class="w-full h-full object-cover">
                <button type="button" data-del="${idx}" title="Excluir foto" class="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-600 text-white border border-ink text-[10px] font-black flex items-center justify-center shadow">✕</button>
            </div>
            <input type="text" data-cap="${idx}" value="${(photo.caption || "").replace(/"/g, "&quot;")}" placeholder="Legenda..." class="w-full px-2 py-1 text-[11px] font-bold bg-white border-t border-ink/20 focus:outline-none">
        `;
        card.querySelector("img").addEventListener("click", () => openLightbox(idx));
        card.querySelector(`[data-del="${idx}"]`).addEventListener("click", (e) => {
            e.stopPropagation();
            const realIdx = place.photos.indexOf(photo);
            if (realIdx !== -1) {
                place.photos.splice(realIdx, 1);
            }
            renderPhotos(place);
            renderCityList();
            savePlaceToCloud(place);
        });
        const capInput = card.querySelector(`[data-cap="${idx}"]`);
        capInput.addEventListener("change", () => {
            photo.caption = capInput.value.trim();
            savePlaceToCloud(place);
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

    const statusEl = document.getElementById("photo-compress-status");
    statusEl.classList.remove("hidden");
    if (!Array.isArray(place.photos)) place.photos = [];

    try {
        for (const file of files) {
            const dataUrl = await compressImage(file);
            place.photos.push({
                url: dataUrl,
                caption: "",
                ownerUid: currentAuthUser?.uid || null,
                ownerEmail: currentAuthUser?.email || null,
                createdAt: Date.now()
            });
        }
        renderPhotos(place);
        renderCityList();
        savePlaceToCloud(place);
        showToast(`📸 ${files.length} foto(s) adicionada(s)!`);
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
}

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
