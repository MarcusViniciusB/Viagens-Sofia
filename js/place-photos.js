// =====================================================================
// FOTOS DO DESTINO (GOOGLE PLACES API OPCIONAL + WIKIMEDIA COMMONS)
// =====================================================================

const PLACE_PHOTOS_CACHE_PREFIX = "nosso_mapa_place_photos_v1_";
const PLACE_PHOTOS_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const destinationPhotosMemoryCache = new Map();

const EXCLUDED_COMMONS_TITLE_RE = /bandeira|bras[aã]o|mapa|locator|coat[_ ]of[_ ]arms|flag|logo|shield|escudo|topograf|diagram|chart|assinatura|signature/i;

function getGoogleMapsPlaceUrl(place) {
    const query = place.mapsQuery || `${place.name}, Minas Gerais, Brasil`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function readCachedDestinationPhotos(placeId, expectedMode) {
    if (destinationPhotosMemoryCache.has(placeId)) {
        const mem = destinationPhotosMemoryCache.get(placeId);
        if (mem.mode === expectedMode) return mem;
    }
    try {
        const raw = localStorage.getItem(PLACE_PHOTOS_CACHE_PREFIX + placeId);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.mode !== expectedMode) return null;
        if (Date.now() - (parsed.savedAt || 0) > PLACE_PHOTOS_CACHE_TTL_MS) return null;
        destinationPhotosMemoryCache.set(placeId, parsed);
        return parsed;
    } catch {
        return null;
    }
}

function writeCachedDestinationPhotos(placeId, data) {
    const payload = { ...data, savedAt: Date.now() };
    destinationPhotosMemoryCache.set(placeId, payload);
    try {
        localStorage.setItem(PLACE_PHOTOS_CACHE_PREFIX + placeId, JSON.stringify(payload));
    } catch {
        // Ignora caso localStorage esteja cheio
    }
}

async function fetchGooglePlacesPhotos(place, apiKey) {
    const textQuery = place.mapsQuery || `${place.name}, Minas Gerais, Brasil`;
    const response = await fetch("https://places.googleapis.com/v1/places:searchText", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask": "places.displayName,places.photos"
        },
        body: JSON.stringify({
            textQuery,
            languageCode: "pt-BR",
            maxResultCount: 1
        })
    });

    if (!response.ok) {
        throw new Error(`Google Places API HTTP ${response.status}`);
    }

    const data = await response.json();
    const firstPlace = data?.places?.[0];
    const rawPhotos = Array.isArray(firstPlace?.photos) ? firstPlace.photos.slice(0, 8) : [];

    return rawPhotos.map((photo, idx) => {
        const author = photo.authorAttributions?.[0]?.displayName;
        return {
            url: `https://places.googleapis.com/v1/${photo.name}/media?maxWidthPx=600&key=${encodeURIComponent(apiKey)}`,
            fullUrl: `https://places.googleapis.com/v1/${photo.name}/media?maxWidthPx=1200&key=${encodeURIComponent(apiKey)}`,
            caption: author ? `${place.name} • Foto: ${author} (Google Maps)` : `${place.name} • Google Maps (${idx + 1})`
        };
    });
}

function buildCommonsQueries(place) {
    const queries = [];
    if (place.mapsQuery) {
        const cleaned = place.mapsQuery
            .replace(/,\s*MG\b/gi, "")
            .replace(/,\s*Brasil\b/gi, "")
            .replace(/,/g, " ")
            .replace(/\s+/g, " ")
            .trim();
        if (cleaned) queries.push(`${cleaned} Minas Gerais`);
    }

    if (place.name.includes("/")) {
        const parts = place.name.split("/").map(p => p.trim()).filter(Boolean);
        if (parts[1]) queries.push(`${parts[1]} Minas Gerais`);
        if (parts[0]) queries.push(`${parts[0]} Minas Gerais`);
    } else {
        queries.push(`${place.name} Minas Gerais`);
    }

    return [...new Set(queries)];
}

function formatCommonsCaption(fileTitle, fallbackName) {
    const clean = (fileTitle || "")
        .replace(/^File:/i, "")
        .replace(/\.[a-z0-9]+$/i, "")
        .replace(/_/g, " ")
        .trim();
    return clean ? `${clean} (Wikimedia Commons)` : fallbackName;
}

async function searchWikimediaCommons(query, limit = 10) {
    const params = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrsearch: query,
        gsrnamespace: "6",
        gsrlimit: String(limit),
        prop: "imageinfo",
        iiprop: "url|mime",
        iiurlwidth: "640",
        format: "json",
        origin: "*"
    });

    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`);
    if (!response.ok) {
        throw new Error(`Wikimedia Commons HTTP ${response.status}`);
    }
    const data = await response.json();
    const pages = Object.values(data?.query?.pages || {});
    pages.sort((a, b) => (a.index || 999) - (b.index || 999));

    const results = [];
    for (const page of pages) {
        const info = page.imageinfo?.[0];
        if (!info) continue;
        if (info.mime !== "image/jpeg" && info.mime !== "image/webp") continue;
        if (EXCLUDED_COMMONS_TITLE_RE.test(page.title || "")) continue;
        if (!info.thumburl && !info.url) continue;

        results.push({
            url: info.thumburl || info.url,
            fullUrl: info.url || info.thumburl,
            caption: formatCommonsCaption(page.title, query)
        });
    }
    return results;
}

async function fetchWikimediaPhotos(place) {
    const queries = buildCommonsQueries(place);
    const collected = [];
    const seenUrls = new Set();

    for (const q of queries) {
        const items = await searchWikimediaCommons(q, 10);
        for (const item of items) {
            if (seenUrls.has(item.url)) continue;
            seenUrls.add(item.url);
            collected.push(item);
            if (collected.length >= 8) break;
        }
        if (collected.length >= 5) break;
    }
    return collected;
}

function renderPlacePhotosSkeleton(stripEl) {
    stripEl.innerHTML = Array.from({ length: 3 }).map(() => `
        <div class="w-36 h-24 rounded-xl bg-ink/10 border-2 border-ink/15 shrink-0 animate-pulse"></div>
    `).join("");
}

function renderPlacePhotosStrip(place, photos, sourceLabel) {
    const stripEl = document.getElementById("place-photos-strip");
    const sourceEl = document.getElementById("place-photos-source");
    if (!stripEl || !sourceEl) return;

    if (sourceLabel) {
        sourceEl.textContent = sourceLabel;
        sourceEl.classList.remove("hidden");
    } else {
        sourceEl.classList.add("hidden");
    }

    if (!photos.length) {
        stripEl.innerHTML = `
            <div class="w-full py-3 px-3 rounded-xl bg-creme border border-ink/15 text-center">
                <p class="text-[11px] font-bold text-ink/65">Nenhuma foto encontrada automaticamente.</p>
                <a href="${getGoogleMapsPlaceUrl(place)}" target="_blank" rel="noopener noreferrer" class="inline-block mt-1 text-[11px] font-extrabold text-terracota hover:underline">
                    Abrir fotos no Google Maps ↗
                </a>
            </div>
        `;
        return;
    }

    stripEl.innerHTML = "";
    const fragment = document.createDocumentFragment();
    photos.forEach((photo, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "group relative w-36 h-24 rounded-xl overflow-hidden border-2 border-ink bg-creme shrink-0 snap-start focus:outline-none focus:ring-2 focus:ring-ouro";
        btn.title = photo.caption || place.name;
        btn.innerHTML = `
            <img src="${photo.url}" alt="${(photo.caption || place.name).replace(/"/g, "&quot;")}" loading="lazy" class="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105">
            <span class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-ink/70 text-white text-[9px] font-extrabold opacity-0 group-hover:opacity-100 transition-opacity">🔍</span>
        `;
        btn.addEventListener("click", () => {
            if (typeof openLightboxWithPhotos === "function") {
                openLightboxWithPhotos(photos, idx, place.name);
            }
        });
        fragment.appendChild(btn);
    });
    stripEl.appendChild(fragment);
}

async function loadPlaceDestinationPhotos(place) {
    const stripEl = document.getElementById("place-photos-strip");
    const sourceEl = document.getElementById("place-photos-source");
    const mapsBtn = document.getElementById("btn-place-photos-maps");
    if (!stripEl || !place) return;

    if (mapsBtn) {
        mapsBtn.href = getGoogleMapsPlaceUrl(place);
    }

    const hasGoogleKey = typeof GOOGLE_MAPS_API_KEY === "string" && GOOGLE_MAPS_API_KEY.trim().length > 0;
    const expectedMode = hasGoogleKey ? "google" : "wikimedia";

    const cached = readCachedDestinationPhotos(place.id, expectedMode);
    if (cached && Array.isArray(cached.photos)) {
        renderPlacePhotosStrip(place, cached.photos, cached.sourceLabel);
        return;
    }

    if (sourceEl) sourceEl.classList.add("hidden");
    renderPlacePhotosSkeleton(stripEl);

    try {
        let photos = [];
        let sourceLabel = "Wikimedia";

        if (hasGoogleKey) {
            try {
                photos = await fetchGooglePlacesPhotos(place, GOOGLE_MAPS_API_KEY.trim());
                sourceLabel = "Google Maps";
            } catch (googleErr) {
                console.warn("Falha na Google Places API, usando Wikimedia Commons:", googleErr);
                photos = await fetchWikimediaPhotos(place);
                sourceLabel = "Wikimedia";
            }
        } else {
            photos = await fetchWikimediaPhotos(place);
            sourceLabel = "Wikimedia";
        }

        writeCachedDestinationPhotos(place.id, {
            mode: expectedMode,
            sourceLabel,
            photos
        });

        if (selectedPlaceId !== place.id) return;
        renderPlacePhotosStrip(place, photos, sourceLabel);
    } catch (err) {
        console.error("Erro ao buscar fotos do destino:", err);
        if (selectedPlaceId !== place.id) return;
        renderPlacePhotosStrip(place, [], "");
    }
}
