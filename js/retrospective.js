// =====================================================================
// RETROSPECTIVA DE VIAGENS (FORMATO 9:16 PARA REDES SOCIAIS)
// =====================================================================

(function initRetrospectiveModule() {
    const MONTH_NAMES = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    const THEMES = {
        classic: {
            name: "Clássico",
            bgTop: "#FDF6EC",
            bgBottom: "#F6E7D1",
            border: "#2D241E",
            ink: "#2D241E",
            muted: "#6E5A4F",
            accent: "#C8643B",
            accentText: "#FFFFFF",
            secondary: "#6BBF59",
            gold: "#F4B942",
            cardBg: "#FFFFFF",
            pillBg: "#FDF6EC",
            previewClass: "retro-theme-classic"
        },
        night: {
            name: "Noite Estrelada",
            bgTop: "#14213D",
            bgBottom: "#1D3557",
            border: "#F4B942",
            ink: "#FDF6EC",
            muted: "#B8C7DC",
            accent: "#F4B942",
            accentText: "#14213D",
            secondary: "#6BBF59",
            gold: "#F4B942",
            cardBg: "#1F304D",
            pillBg: "#263B5E",
            previewClass: "retro-theme-night"
        },
        sunset: {
            name: "Pôr do Sol",
            bgTop: "#FFF0E5",
            bgBottom: "#FCD5CE",
            border: "#2D241E",
            ink: "#2D241E",
            muted: "#7A5248",
            accent: "#E05A47",
            accentText: "#FFFFFF",
            secondary: "#F4B942",
            gold: "#F4B942",
            cardBg: "#FFFFFF",
            pillBg: "#FFF5F0",
            previewClass: "retro-theme-sunset"
        }
    };

    const retroState = {
        stateFilter: "ALL", // "ALL" (Todo o Brasil) | código do estado (ex: "MG")
        mode: "year", // "year" | "month"
        year: String(new Date().getFullYear()),
        month: String(new Date().getMonth() + 1).padStart(2, "0"),
        theme: "classic",
        layout: "grid",
        roundTrip: true,
        selectedPhotos: [],
        allPoolPhotos: []
    };

    const getEl = (id) => document.getElementById(id);

    function shuffleArray(list) {
        const arr = [...list];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function parseDateYearMonth(dateStr) {
        if (typeof dateStr !== "string") return null;
        const match = dateStr.trim().match(/^(\d{4})-(\d{2})(?:-\d{2})?/);
        if (!match) return null;
        return { year: match[1], month: match[2] };
    }

    function parsePlaceYearMonth(place) {
        if (!place) return null;
        return parseDateYearMonth(place.date);
    }

    function getPlacePhotosList(place) {
        return typeof getUserVisiblePhotos === "function"
            ? getUserVisiblePhotos(place)
            : (Array.isArray(place?.photos) ? place.photos : []);
    }

    function getPhotoEffectiveDate(photo, place) {
        if (photo && typeof photo === "object" && typeof photo.date === "string" && photo.date.trim()) {
            return photo.date.trim();
        }
        return typeof place?.date === "string" ? place.date.trim() : "";
    }

    function getVisitedPlaces() {
        return Array.from(placesMap.values()).filter(p => {
            if (p.status !== "visited") return false;
            if (retroState.stateFilter && retroState.stateFilter !== "ALL") {
                return (p.state || "MG") === retroState.stateFilter;
            }
            return true;
        });
    }

    function populateStateSelector() {
        const stateSelect = getEl("retro-state-filter");
        if (!stateSelect) return;

        const codes = typeof getAvailableStateCodes === "function" ? getAvailableStateCodes() : ["MG"];
        stateSelect.innerHTML = `<option value="ALL">🇧🇷 Todo o Brasil</option>`;

        codes
            .slice()
            .sort((a, b) => a.localeCompare(b, "pt-BR"))
            .forEach(code => {
                const cfg = typeof getStateConfig === "function" ? getStateConfig(code) : null;
                const opt = document.createElement("option");
                opt.value = code;
                opt.textContent = cfg?.name ? `${code} — ${cfg.name}` : code;
                stateSelect.appendChild(opt);
            });

        if (retroState.stateFilter !== "ALL" && !codes.includes(retroState.stateFilter)) {
            retroState.stateFilter = "ALL";
        }
        stateSelect.value = retroState.stateFilter;
    }

    function getAvailableYears() {
        const years = new Set([String(new Date().getFullYear())]);
        getVisitedPlaces().forEach(p => {
            const parsedPlace = parsePlaceYearMonth(p);
            if (parsedPlace) years.add(parsedPlace.year);
            getPlacePhotosList(p).forEach(ph => {
                const parsedPh = parseDateYearMonth(getPhotoEffectiveDate(ph, p));
                if (parsedPh) years.add(parsedPh.year);
            });
        });
        return Array.from(years).sort((a, b) => Number(b) - Number(a));
    }

    function populatePeriodSelectors() {
        const yearSelect = getEl("retro-year");
        const monthSelect = getEl("retro-month");
        if (!yearSelect || !monthSelect) return;

        const years = getAvailableYears();
        const allDates = [];
        getVisitedPlaces().forEach(p => {
            const parsedPlace = parsePlaceYearMonth(p);
            if (parsedPlace) allDates.push(parsedPlace);
            getPlacePhotosList(p).forEach(ph => {
                const parsedPh = parseDateYearMonth(getPhotoEffectiveDate(ph, p));
                if (parsedPh) allDates.push(parsedPh);
            });
        });
        allDates.sort((a, b) => `${b.year}-${b.month}`.localeCompare(`${a.year}-${a.month}`));

        if (!years.includes(retroState.year) && retroState.year !== "all") {
            retroState.year = allDates[0]?.year || years[0];
        }

        yearSelect.innerHTML = "";
        years.forEach(y => {
            const opt = document.createElement("option");
            opt.value = y;
            opt.textContent = y;
            yearSelect.appendChild(opt);
        });
        const allOpt = document.createElement("option");
        allOpt.value = "all";
        allOpt.textContent = "Todos os anos (incl. sem data)";
        yearSelect.appendChild(allOpt);
        yearSelect.value = retroState.year;

        monthSelect.innerHTML = "";
        MONTH_NAMES.forEach((name, idx) => {
            const val = String(idx + 1).padStart(2, "0");
            const opt = document.createElement("option");
            opt.value = val;
            opt.textContent = name;
            monthSelect.appendChild(opt);
        });
        monthSelect.value = retroState.month;

        updatePeriodVisibility();
    }

    function updatePeriodVisibility() {
        const monthWrap = getEl("retro-month-wrap");
        const btnYear = getEl("retro-mode-year");
        const btnMonth = getEl("retro-mode-month");
        const yearSelect = getEl("retro-year");

        const isMonth = retroState.mode === "month";
        if (monthWrap) monthWrap.classList.toggle("hidden", !isMonth);

        if (isMonth && retroState.year === "all") {
            const years = getAvailableYears();
            retroState.year = years[0] || String(new Date().getFullYear());
            if (yearSelect) yearSelect.value = retroState.year;
        }

        if (btnYear && btnMonth) {
            btnYear.classList.toggle("bg-terracota", !isMonth);
            btnYear.classList.toggle("text-white", !isMonth);
            btnYear.classList.toggle("bg-white", isMonth);
            btnYear.classList.toggle("text-ink", isMonth);

            btnMonth.classList.toggle("bg-terracota", isMonth);
            btnMonth.classList.toggle("text-white", isMonth);
            btnMonth.classList.toggle("bg-white", !isMonth);
            btnMonth.classList.toggle("text-ink", !isMonth);
        }
    }

    function matchesSelectedPeriod(dateStr) {
        if (retroState.mode === "month") {
            const parsed = parseDateYearMonth(dateStr);
            return Boolean(parsed && parsed.year === retroState.year && parsed.month === retroState.month);
        }
        if (retroState.year !== "all") {
            const parsed = parseDateYearMonth(dateStr);
            return Boolean(parsed && parsed.year === retroState.year);
        }
        return true;
    }

    function getFilteredData() {
        const visited = getVisitedPlaces();
        const undatedCount = visited.filter(p => {
            if (parsePlaceYearMonth(p)) return false;
            return !getPlacePhotosList(p).some(ph => parseDateYearMonth(getPhotoEffectiveDate(ph, p)));
        }).length;

        const filtered = [];
        const poolPhotos = [];
        const multiplier = retroState.roundTrip ? 2 : 1;
        let totalKm = 0;

        visited.forEach(place => {
            const photos = getPlacePhotosList(place);
            const matchingPhotos = [];
            const matchingDates = new Set();

            photos.forEach(ph => {
                const url = typeof ph === "string" ? ph : ph?.url;
                if (!url) return;
                const effDate = getPhotoEffectiveDate(ph, place);
                if (matchesSelectedPeriod(effDate)) {
                    matchingPhotos.push({
                        url,
                        caption: typeof ph === "object" ? (ph.caption || "") : "",
                        date: effDate,
                        cityName: place.name
                    });
                    if (effDate) matchingDates.add(effDate);
                }
            });

            const placeMatches = matchesSelectedPeriod(place.date);
            if (placeMatches || matchingPhotos.length > 0) {
                filtered.push(place);
                poolPhotos.push(...matchingPhotos);
                const dist = typeof place.distCapital === "number"
                    ? place.distCapital
                    : (typeof place.distBH === "number" ? place.distBH : 0);
                const tripCount = typeof countTripsFromDates === "function"
                    ? countTripsFromDates(matchingDates)
                    : Math.max(1, matchingDates.size);
                totalKm += dist * multiplier * tripCount;
            }
        });

        filtered.sort((a, b) => (a.date || "").localeCompare(b.date || "") || a.name.localeCompare(b.name, "pt-BR"));

        return {
            places: filtered,
            totalKm,
            undatedCount,
            poolPhotos
        };
    }

    function getPeriodTitle() {
        const isAllBrazil = !retroState.stateFilter || retroState.stateFilter === "ALL";
        const cfg = !isAllBrazil && typeof getStateConfig === "function" ? getStateConfig(retroState.stateFilter) : null;
        const placeTitle = isAllBrazil ? "BRASIL" : (cfg?.name || retroState.stateFilter).toUpperCase();
        const placeSlug = isAllBrazil ? "brasil" : retroState.stateFilter.toLowerCase();

        if (retroState.mode === "month") {
            const monthIdx = Math.max(0, Math.min(11, Number(retroState.month) - 1));
            return {
                eyebrow: isAllBrazil ? "RETROSPECTIVA BRASIL" : `RETROSPECTIVA • ${placeTitle}`,
                title: `${MONTH_NAMES[monthIdx].toUpperCase()} • ${retroState.year}`,
                fileSlug: `${placeSlug}-${retroState.year}-${retroState.month}`
            };
        }
        if (retroState.year === "all") {
            return {
                eyebrow: "NOSSAS MEMÓRIAS",
                title: `${placeTitle} • TODAS AS VIAGENS`,
                fileSlug: `${placeSlug}-todas-as-viagens`
            };
        }
        return {
            eyebrow: "RETROSPECTIVA DE VIAGENS",
            title: `${placeTitle} ${retroState.year}`,
            fileSlug: `${placeSlug}-${retroState.year}`
        };
    }

    function pickRandomPhotos(poolPhotos) {
        retroState.allPoolPhotos = poolPhotos;
        retroState.selectedPhotos = shuffleArray(poolPhotos).slice(0, 4);
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function renderPreviewCard(data, reshuffle = false) {
        if (reshuffle) {
            pickRandomPhotos(data.poolPhotos);
        }

        const theme = THEMES[retroState.theme] || THEMES.classic;
        const period = getPeriodTitle();
        const meta = typeof getCurrentMapMeta === "function" ? getCurrentMapMeta() : { emoji: "🗺️", name: "Mappins" };
        const card = getEl("retro-story-card");
        if (!card) return;

        card.style.background = `linear-gradient(165deg, ${theme.bgTop} 0%, ${theme.bgBottom} 100%)`;
        card.style.borderColor = theme.border;
        card.style.color = theme.ink;

        const undatedHint = getEl("retro-undated-hint");
        if (undatedHint) {
            if (data.undatedCount > 0 && retroState.year !== "all") {
                undatedHint.textContent = `💡 ${data.undatedCount} cidade(s) visitada(s) está(ão) sem data preenchida no diário.`;
                undatedHint.classList.remove("hidden");
            } else {
                undatedHint.classList.add("hidden");
            }
        }

        const shuffleBtn = getEl("btn-retro-shuffle");
        if (shuffleBtn) {
            shuffleBtn.disabled = data.poolPhotos.length <= 1;
            shuffleBtn.classList.toggle("opacity-50", data.poolPhotos.length <= 1);
        }

        const photos = retroState.selectedPhotos;
        let photosHtml = "";

        if (photos.length === 0) {
            photosHtml = `
                <div class="w-full h-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center p-4"
                     style="border-color: ${theme.border}55; background: ${theme.cardBg}88;">
                    <span class="text-3xl mb-1.5">📸</span>
                    <p class="text-xs font-extrabold leading-snug" style="color: ${theme.ink}">
                        ${data.places.length === 0
                            ? "Nenhuma viagem registrada neste período."
                            : "Nenhuma foto adicionada nas cidades deste período."}
                    </p>
                    <p class="text-[10px] font-bold mt-1" style="color: ${theme.muted}">
                        ${data.places.length === 0
                            ? "Marque cidades como visitadas e preencha a data no diário!"
                            : "Abra o pino da cidade e adicione fotos na galeria."}
                    </p>
                </div>
            `;
        } else {
            const gridClass = photos.length === 1
                ? "grid-cols-1 grid-rows-1"
                : photos.length === 2
                    ? "grid-cols-1 grid-rows-2"
                    : "grid-cols-2 grid-rows-2";

            photosHtml = `<div class="grid ${gridClass} gap-2 w-full h-full">` +
                photos.map((ph, idx) => {
                    const spanClass = photos.length === 3 && idx === 0 ? "col-span-2" : "";
                    return `
                        <div class="relative rounded-xl overflow-hidden border-2 shadow-sm ${spanClass}"
                             style="border-color: ${theme.border}; background: ${theme.cardBg};">
                            <img src="${ph.url}" alt="${escapeHtml(ph.cityName)}" class="w-full h-full object-cover">
                            <div class="absolute inset-x-0 bottom-0 px-2 py-1 flex items-center gap-1"
                                 style="background: linear-gradient(to top, rgba(20,20,20,0.85), rgba(20,20,20,0.25), transparent);">
                                <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-extrabold truncate max-w-full"
                                      style="background: ${theme.cardBg}; color: ${theme.ink}; border: 1.5px solid ${theme.border};">
                                    📍 ${escapeHtml(ph.cityName)}
                                </span>
                            </div>
                        </div>
                    `;
                }).join("") +
                `</div>`;
        }

        const maxCities = 10;
        const shownCities = data.places.slice(0, maxCities);
        const extraCities = data.places.length - shownCities.length;

        const citiesHtml = data.places.length === 0
            ? `<span class="text-[11px] font-bold" style="color: ${theme.muted}">Nenhuma cidade no período</span>`
            : shownCities.map(p => `
                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold border"
                      style="background: ${theme.pillBg}; color: ${theme.ink}; border-color: ${theme.border}55;">
                    ${escapeHtml(p.name)}
                </span>
            `).join("") + (extraCities > 0
                ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold"
                         style="background: ${theme.accent}; color: ${theme.accentText};">+${extraCities}</span>`
                : "");

        const kmFormatted = Math.round(data.totalKm).toLocaleString("pt-BR");

        card.innerHTML = `
            <div class="flex flex-col h-full justify-between p-4 gap-2.5 select-none">
                <!-- Cabeçalho Story -->
                <div class="text-center space-y-1 shrink-0">
                    <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border-2 text-[10px] font-extrabold"
                         style="background: ${theme.cardBg}; border-color: ${theme.border}; color: ${theme.ink};">
                        <span>${escapeHtml(meta.emoji || "🗺️")}</span>
                        <span>${escapeHtml(meta.name || "Mappins")}</span>
                    </div>
                    <div class="text-[10px] font-extrabold tracking-widest uppercase pt-0.5" style="color: ${theme.accent};">
                        ${escapeHtml(period.eyebrow)}
                    </div>
                    <h3 class="font-cartoon text-2xl font-bold leading-none tracking-tight" style="color: ${theme.ink};">
                        ${escapeHtml(period.title)}
                    </h3>
                </div>

                <!-- Estatísticas Principais -->
                <div class="grid grid-cols-3 gap-2 shrink-0">
                    <div class="rounded-xl border-2 px-2 py-1.5 text-center"
                         style="background: ${theme.cardBg}; border-color: ${theme.border};">
                        <div class="text-[9px] font-extrabold uppercase tracking-wide" style="color: ${theme.muted};">KM Rodados</div>
                        <div class="font-cartoon text-base font-bold leading-tight mt-0.5" style="color: ${theme.accent};">${kmFormatted}</div>
                        <div class="text-[9px] font-bold" style="color: ${theme.muted};">${retroState.roundTrip ? "ida e volta" : "só ida"}</div>
                    </div>
                    <div class="rounded-xl border-2 px-2 py-1.5 text-center"
                         style="background: ${theme.cardBg}; border-color: ${theme.border};">
                        <div class="text-[9px] font-extrabold uppercase tracking-wide" style="color: ${theme.muted};">Cidades</div>
                        <div class="font-cartoon text-base font-bold leading-tight mt-0.5" style="color: ${theme.secondary};">${data.places.length}</div>
                        <div class="text-[9px] font-bold" style="color: ${theme.muted};">${data.places.length === 1 ? "visitada" : "visitadas"}</div>
                    </div>
                    <div class="rounded-xl border-2 px-2 py-1.5 text-center"
                         style="background: ${theme.cardBg}; border-color: ${theme.border};">
                        <div class="text-[9px] font-extrabold uppercase tracking-wide" style="color: ${theme.muted};">Fotos</div>
                        <div class="font-cartoon text-base font-bold leading-tight mt-0.5" style="color: ${theme.gold};">${data.poolPhotos.length}</div>
                        <div class="text-[9px] font-bold" style="color: ${theme.muted};">memórias</div>
                    </div>
                </div>

                <!-- Colagem de Fotos Aleatórias com Nome da Cidade -->
                <div class="flex-1 min-h-0">
                    ${photos.length > 0 && retroState.layout !== "grid" ? renderCustomPhotosHtml(photos, theme) : photosHtml}
                </div>

                <!-- Cidades Visitadas -->
                <div class="rounded-xl border-2 p-2 shrink-0"
                     style="background: ${theme.cardBg}; border-color: ${theme.border};">
                    <div class="text-[9px] font-extrabold uppercase tracking-wider mb-1 text-center" style="color: ${theme.muted};">
                        📍 Cidades Visitadas
                    </div>
                    <div class="flex flex-wrap items-center justify-center gap-1">
                        ${citiesHtml}
                    </div>
                </div>

                <!-- Rodapé -->
                <div class="text-center text-[10px] font-extrabold tracking-wide shrink-0" style="color: ${theme.muted};">
                    Mappins • 9:16 Story
                </div>
            </div>
        `;
    }

    function refreshRetrospective(reshuffle = true) {
        const data = getFilteredData();
        renderPreviewCard(data, reshuffle);
    }

    // =====================================================================
    // EXPORTAÇÃO EM ALTA RESOLUÇÃO (1080x1920 PNG - ESCALA 9:16)
    // =====================================================================

    function loadImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = src;
        });
    }

    function drawRoundedRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
    }

    function drawImageCover(ctx, img, x, y, w, h) {
        const imgRatio = img.width / img.height;
        const boxRatio = w / h;
        let sx = 0, sy = 0, sw = img.width, sh = img.height;
        if (imgRatio > boxRatio) {
            sw = img.height * boxRatio;
            sx = (img.width - sw) / 2;
        } else {
            sh = img.width / boxRatio;
            sy = (img.height - sh) / 2;
        }
        ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    }

    async function renderStoryToBlob() {
        const W = 1080;
        const H = 1920;
        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");

        const theme = THEMES[retroState.theme] || THEMES.classic;
        const data = getFilteredData();
        const period = getPeriodTitle();
        const meta = typeof getCurrentMapMeta === "function" ? getCurrentMapMeta() : { emoji: "🗺️", name: "Mappins" };

        // Fundo degradê 9:16
        const grad = ctx.createLinearGradient(0, 0, W * 0.3, H);
        grad.addColorStop(0, theme.bgTop);
        grad.addColorStop(1, theme.bgBottom);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Moldura externa sutil
        ctx.strokeStyle = theme.border;
        ctx.lineWidth = 10;
        drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 48);
        ctx.stroke();

        // Badge do mapa
        const badgeText = `${meta.emoji || "🗺️"} ${meta.name || "Mappins"}`;
        ctx.font = "800 30px Nunito, sans-serif";
        const badgeW = Math.min(720, ctx.measureText(badgeText).width + 64);
        ctx.fillStyle = theme.cardBg;
        drawRoundedRect(ctx, (W - badgeW) / 2, 76, badgeW, 56, 28);
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = theme.border;
        ctx.stroke();

        ctx.fillStyle = theme.ink;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(badgeText, W / 2, 105);

        // Eyebrow & Título
        ctx.fillStyle = theme.accent;
        ctx.font = "800 26px Nunito, sans-serif";
        ctx.fillText(period.eyebrow, W / 2, 174);

        ctx.fillStyle = theme.ink;
        ctx.font = "700 68px Fredoka, sans-serif";
        ctx.fillText(period.title, W / 2, 238, W - 120);

        // 3 Cards de Estatísticas
        const statsY = 300;
        const statsH = 175;
        const gap = 22;
        const cardW = (W - 120 - gap * 2) / 3;
        const kmFormatted = Math.round(data.totalKm).toLocaleString("pt-BR");

        const stats = [
            { label: "KM RODADOS", value: kmFormatted, sub: retroState.roundTrip ? "ida e volta" : "só ida", color: theme.accent },
            { label: "CIDADES", value: String(data.places.length), sub: data.places.length === 1 ? "visitada" : "visitadas", color: theme.secondary },
            { label: "FOTOS", value: String(data.poolPhotos.length), sub: "memórias", color: theme.gold }
        ];

        stats.forEach((st, i) => {
            const x = 60 + i * (cardW + gap);
            ctx.fillStyle = theme.cardBg;
            drawRoundedRect(ctx, x, statsY, cardW, statsH, 28);
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.strokeStyle = theme.border;
            ctx.stroke();

            ctx.textAlign = "center";
            ctx.fillStyle = theme.muted;
            ctx.font = "800 22px Nunito, sans-serif";
            ctx.fillText(st.label, x + cardW / 2, statsY + 38);

            ctx.fillStyle = st.color;
            ctx.font = "700 54px Fredoka, sans-serif";
            ctx.fillText(st.value, x + cardW / 2, statsY + 96, cardW - 24);

            ctx.fillStyle = theme.muted;
            ctx.font = "700 22px Nunito, sans-serif";
            ctx.fillText(st.sub, x + cardW / 2, statsY + 144);
        });

        // Área de Fotos Aleatórias (com nome da cidade)
        const photoBoxX = 60;
        const photoBoxY = 505;
        const photoBoxW = W - 120;
        const photoBoxH = 980;
        const photos = retroState.selectedPhotos;

        if (photos.length === 0) {
            ctx.fillStyle = theme.cardBg;
            drawRoundedRect(ctx, photoBoxX, photoBoxY, photoBoxW, photoBoxH, 36);
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.setLineDash([14, 10]);
            ctx.strokeStyle = theme.border;
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.fillStyle = theme.ink;
            ctx.font = "700 42px Fredoka, sans-serif";
            ctx.fillText("📸 Sem fotos neste período", W / 2, photoBoxY + photoBoxH / 2 - 20);
            ctx.fillStyle = theme.muted;
            ctx.font = "700 28px Nunito, sans-serif";
            ctx.fillText("Adicione fotos nas cidades visitadas para montar sua colagem!", W / 2, photoBoxY + photoBoxH / 2 + 40, photoBoxW - 80);
        } else {
            const pGap = 22;
            const slots = [];
            if (photos.length === 1) {
                slots.push({ x: photoBoxX, y: photoBoxY, w: photoBoxW, h: photoBoxH });
            } else if (photos.length === 2) {
                const sh = (photoBoxH - pGap) / 2;
                slots.push({ x: photoBoxX, y: photoBoxY, w: photoBoxW, h: sh });
                slots.push({ x: photoBoxX, y: photoBoxY + sh + pGap, w: photoBoxW, h: sh });
            } else if (photos.length === 3) {
                const sh = (photoBoxH - pGap) / 2;
                const sw = (photoBoxW - pGap) / 2;
                slots.push({ x: photoBoxX, y: photoBoxY, w: photoBoxW, h: sh });
                slots.push({ x: photoBoxX, y: photoBoxY + sh + pGap, w: sw, h: sh });
                slots.push({ x: photoBoxX + sw + pGap, y: photoBoxY + sh + pGap, w: sw, h: sh });
            } else {
                const sw = (photoBoxW - pGap) / 2;
                const sh = (photoBoxH - pGap) / 2;
                slots.push({ x: photoBoxX, y: photoBoxY, w: sw, h: sh });
                slots.push({ x: photoBoxX + sw + pGap, y: photoBoxY, w: sw, h: sh });
                slots.push({ x: photoBoxX, y: photoBoxY + sh + pGap, w: sw, h: sh });
                slots.push({ x: photoBoxX + sw + pGap, y: photoBoxY + sh + pGap, w: sw, h: sh });
            }

            if (retroState.layout !== "grid") { await drawCustomPhotosCanvas(ctx, photos, photoBoxX, photoBoxY, photoBoxW, photoBoxH, theme); } else for (let i = 0; i < photos.length; i++) {
                const ph = photos[i];
                const slot = slots[i];
                ctx.save();
                drawRoundedRect(ctx, slot.x, slot.y, slot.w, slot.h, 30);
                ctx.clip();

                try {
                    const img = await loadImage(ph.url);
                    drawImageCover(ctx, img, slot.x, slot.y, slot.w, slot.h);
                } catch {
                    ctx.fillStyle = theme.cardBg;
                    ctx.fillRect(slot.x, slot.y, slot.w, slot.h);
                }

                // Gradiente inferior para legibilidade da cidade
                const ov = ctx.createLinearGradient(0, slot.y + slot.h - 130, 0, slot.y + slot.h);
                ov.addColorStop(0, "rgba(0,0,0,0)");
                ov.addColorStop(1, "rgba(0,0,0,0.68)");
                ctx.fillStyle = ov;
                ctx.fillRect(slot.x, slot.y + slot.h - 130, slot.w, 130);
                ctx.restore();

                // Borda da foto
                ctx.lineWidth = 5;
                ctx.strokeStyle = theme.border;
                drawRoundedRect(ctx, slot.x, slot.y, slot.w, slot.h, 30);
                ctx.stroke();

                // Etiqueta com nome da cidade
                const cityLabel = `📍 ${ph.cityName}`;
                ctx.font = "800 26px Nunito, sans-serif";
                const maxPillW = slot.w - 36;
                const pillW = Math.min(maxPillW, ctx.measureText(cityLabel).width + 36);
                const pillH = 48;
                const pillX = slot.x + 18;
                const pillY = slot.y + slot.h - pillH - 18;

                ctx.fillStyle = theme.cardBg;
                drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 16);
                ctx.fill();
                ctx.lineWidth = 3;
                ctx.strokeStyle = theme.border;
                ctx.stroke();

                ctx.fillStyle = theme.ink;
                ctx.textAlign = "left";
                ctx.textBaseline = "middle";
                ctx.fillText(cityLabel, pillX + 18, pillY + pillH / 2 + 1, pillW - 36);
            }
        }

        // Box de Cidades Visitadas
        const citiesY = 1515;
        const citiesH = 295;
        ctx.fillStyle = theme.cardBg;
        drawRoundedRect(ctx, 60, citiesY, W - 120, citiesH, 32);
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = theme.border;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = theme.muted;
        ctx.font = "800 24px Nunito, sans-serif";
        ctx.fillText("📍 CIDADES VISITADAS", W / 2, citiesY + 42);

        if (data.places.length === 0) {
            ctx.fillStyle = theme.muted;
            ctx.font = "700 28px Nunito, sans-serif";
            ctx.fillText("Nenhuma cidade visitada no período", W / 2, citiesY + 150);
        } else {
            ctx.font = "800 24px Nunito, sans-serif";
            const maxVisible = 12;
            const cityNames = data.places.slice(0, maxVisible).map(p => p.name);
            if (data.places.length > maxVisible) {
                cityNames.push(`+${data.places.length - maxVisible} cidades`);
            }

            // Quebra em linhas centralizadas
            const pillH = 44;
            const pillGapX = 12;
            const pillGapY = 12;
            const maxRowW = W - 180;
            const rows = [];
            let currentRow = [];
            let currentRowW = 0;

            cityNames.forEach((name, idx) => {
                const pw = Math.min(maxRowW, ctx.measureText(name).width + 36);
                const extra = idx === cityNames.length - 1 && data.places.length > maxVisible;
                if (currentRow.length > 0 && currentRowW + pillGapX + pw > maxRowW) {
                    rows.push({ items: currentRow, width: currentRowW });
                    currentRow = [{ name, pw, extra }];
                    currentRowW = pw;
                } else {
                    currentRow.push({ name, pw, extra });
                    currentRowW += (currentRow.length > 1 ? pillGapX : 0) + pw;
                }
            });
            if (currentRow.length > 0) rows.push({ items: currentRow, width: currentRowW });

            const visibleRows = rows.slice(0, 3);
            let rowY = citiesY + 84;
            visibleRows.forEach(row => {
                let rx = (W - row.width) / 2;
                row.items.forEach(item => {
                    ctx.fillStyle = item.extra ? theme.accent : theme.pillBg;
                    drawRoundedRect(ctx, rx, rowY, item.pw, pillH, 22);
                    ctx.fill();
                    ctx.lineWidth = 2.5;
                    ctx.strokeStyle = theme.border;
                    ctx.stroke();

                    ctx.fillStyle = item.extra ? theme.accentText : theme.ink;
                    ctx.textAlign = "center";
                    ctx.fillText(item.name, rx + item.pw / 2, rowY + pillH / 2 + 1, item.pw - 20);
                    rx += item.pw + pillGapX;
                });
                rowY += pillH + pillGapY;
            });
        }

        // Rodapé
        ctx.textAlign = "center";
        ctx.fillStyle = theme.muted;
        ctx.font = "800 24px Nunito, sans-serif";
        ctx.fillText("Mappins • Retrospectiva 9:16", W / 2, 1852);

        return new Promise((resolve) => {
            canvas.toBlob((blob) => resolve({ blob, fileSlug: period.fileSlug }), "image/png");
        });
    }

    async function downloadRetrospectiveImage() {
        const btn = getEl("btn-retro-download");
        if (btn) btn.disabled = true;
        try {
            const { blob, fileSlug } = await renderStoryToBlob();
            if (!blob) throw new Error("Falha ao gerar imagem");
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `retrospectiva-${fileSlug}.png`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 4000);
            if (typeof showToast === "function") {
                showToast("📥 Story 9:16 baixado! Pronto para postar.");
            }
        } catch (err) {
            console.error("Erro ao exportar retrospectiva:", err);
            if (typeof showToast === "function") {
                showToast("Não foi possível gerar a imagem.");
            }
        } finally {
            if (btn) btn.disabled = false;
        }
    }

    async function shareRetrospectiveImage() {
        const btn = getEl("btn-retro-share");
        if (btn) btn.disabled = true;
        try {
            const { blob, fileSlug } = await renderStoryToBlob();
            if (!blob) throw new Error("Falha ao gerar imagem");
            const file = new File([blob], `retrospectiva-${fileSlug}.png`, { type: "image/png" });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    files: [file],
                    title: "Minha Retrospectiva de Viagens",
                    text: "Confira minha retrospectiva de viagens pelo Mappins!"
                });
            } else {
                await downloadRetrospectiveImage();
            }
        } catch (err) {
            if (err && err.name !== "AbortError") {
                console.warn("Compartilhamento indisponível, baixando imagem:", err);
                await downloadRetrospectiveImage();
            }
        } finally {
            if (btn) btn.disabled = false;
        }
    }

    function openRetrospectiveModal() {
        const modal = getEl("retrospective-modal");
        if (!modal) return;
        populateStateSelector();
        populatePeriodSelectors();
        refreshRetrospective(true);
        modal.classList.remove("hidden");
        modal.classList.add("flex");
    }

    function closeRetrospectiveModal() {
        const modal = getEl("retrospective-modal");
        if (!modal) return;
        modal.classList.add("hidden");
        modal.classList.remove("flex");
    }

    // Event Listeners
    const openBtn = getEl("btn-open-retrospective");
    const closeBtn = getEl("btn-close-retrospective");
    const modal = getEl("retrospective-modal");

    if (openBtn) openBtn.addEventListener("click", openRetrospectiveModal);
    if (closeBtn) closeBtn.addEventListener("click", closeRetrospectiveModal);
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target.id === "retrospective-modal") closeRetrospectiveModal();
        });
    }

    getEl("retro-state-filter")?.addEventListener("change", (e) => {
        retroState.stateFilter = e.target.value || "ALL";
        populatePeriodSelectors();
        refreshRetrospective(true);
    });

    getEl("retro-mode-year")?.addEventListener("click", () => {
        retroState.mode = "year";
        updatePeriodVisibility();
        refreshRetrospective(true);
    });

    getEl("retro-mode-month")?.addEventListener("click", () => {
        retroState.mode = "month";
        updatePeriodVisibility();
        refreshRetrospective(true);
    });

    getEl("retro-year")?.addEventListener("change", (e) => {
        retroState.year = e.target.value;
        refreshRetrospective(true);
    });

    getEl("retro-month")?.addEventListener("change", (e) => {
        retroState.month = e.target.value;
        refreshRetrospective(true);
    });

    getEl("retro-roundtrip")?.addEventListener("change", (e) => {
        retroState.roundTrip = e.target.checked;
        refreshRetrospective(false);
    });

    document.querySelectorAll("[data-retro-theme]").forEach(btn => {
        btn.addEventListener("click", () => {
            retroState.theme = btn.dataset.retroTheme || "classic";
            document.querySelectorAll("[data-retro-theme]").forEach(b => {
                const active = b.dataset.retroTheme === retroState.theme;
                b.classList.toggle("ring-2", active);
                b.classList.toggle("ring-ink", active);
                b.classList.toggle("bg-ouro/30", active);
                b.classList.toggle("bg-white", !active);
            });
            refreshRetrospective(false);
        });
    });

    function renderCustomPhotosHtml(photos, theme) {
        const gridClass = photos.length === 1
            ? "grid-cols-1 grid-rows-1"
            : photos.length === 2
                ? "grid-cols-1 grid-rows-2"
                : "grid-cols-2 grid-rows-2";

        if (retroState.layout === "polaroid") {
            const tilts = photos.length === 1
                ? [-2.5]
                : photos.length === 2
                    ? [-4, 3.5]
                    : photos.length === 3
                        ? [-3.5, 4, -4.5]
                        : [-5, 4.5, 3.5, -4.5];

            return `<div class="grid ${gridClass} gap-3 w-full h-full p-2">` +
                photos.map((ph, idx) => {
                    const spanClass = photos.length === 3 && idx === 0 ? "col-span-2" : "";
                    const tilt = tilts[idx] || 0;
                    return `
                        <div class="relative ${spanClass} flex items-center justify-center min-h-0">
                            <div class="retro-polaroid-frame relative w-full h-full rounded-[4px] border-[1.5px] border-[#2D241E] shadow-[0_5px_12px_rgba(0,0,0,0.22)] p-[6px] pb-[22px]"
                                 style="background-color: #FFFFFF; transform: rotate(${tilt}deg);">
                                <span class="absolute -top-3 left-1/2 -translate-x-1/2 text-base leading-none drop-shadow z-10 pointer-events-none">📌</span>
                                <div class="w-full h-full overflow-hidden bg-ink/10 rounded-[2px]">
                                    <img src="${ph.url}" alt="${escapeHtml(ph.cityName)}" class="w-full h-full object-cover">
                                </div>
                                <div class="absolute inset-x-1.5 bottom-0.5 h-[19px] flex items-center justify-center">
                                    <span class="text-[9px] font-extrabold text-[#2D241E] truncate">📍 ${escapeHtml(ph.cityName)}</span>
                                </div>
                            </div>
                        </div>
                    `;
                }).join("") +
                `</div>`;
        }

        const sprocketCount = 10;
        const sprockets = Array.from({ length: sprocketCount }, () =>
            `<span class="w-2 h-2.5 rounded-[2px] bg-[#FDF6EC]/85 block"></span>`
        ).join("");

        return `
            <div class="w-full h-full rounded-xl bg-[#1E1B18] border-2 p-1.5 flex items-stretch gap-1.5 shadow-inner"
                 style="border-color: ${theme.border};">
                <div class="flex flex-col justify-between py-1 shrink-0">${sprockets}</div>
                <div class="flex-1 min-w-0 grid ${gridClass} gap-1.5">
                    ${photos.map((ph, idx) => {
                        const spanClass = photos.length === 3 && idx === 0 ? "col-span-2" : "";
                        return `
                            <div class="relative rounded-[4px] overflow-hidden border border-[#4A4038] bg-black ${spanClass}">
                                <img src="${ph.url}" alt="${escapeHtml(ph.cityName)}" class="w-full h-full object-cover">
                                <div class="absolute inset-x-0 bottom-0 px-1.5 py-1 flex items-center"
                                     style="background: linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2), transparent);">
                                    <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-extrabold truncate max-w-full bg-[#FDF6EC] text-[#2D241E]">
                                        📍 ${escapeHtml(ph.cityName)}
                                    </span>
                                </div>
                            </div>
                        `;
                    }).join("")}
                </div>
                <div class="flex flex-col justify-between py-1 shrink-0">${sprockets}</div>
            </div>
        `;
    }

    async function drawCustomPhotosCanvas(ctx, photos, photoBoxX, photoBoxY, photoBoxW, photoBoxH, theme) {
        function buildSlots(x, y, w, h, gap) {
            if (photos.length === 1) return [{ x, y, w, h }];
            if (photos.length === 2) {
                const sh = (h - gap) / 2;
                return [{ x, y, w, h: sh }, { x, y: y + sh + gap, w, h: sh }];
            }
            if (photos.length === 3) {
                const sh = (h - gap) / 2;
                const sw = (w - gap) / 2;
                return [{ x, y, w, h: sh }, { x, y: y + sh + gap, w: sw, h: sh }, { x: x + sw + gap, y: y + sh + gap, w: sw, h: sh }];
            }
            const sw = (w - gap) / 2;
            const sh = (h - gap) / 2;
            return [
                { x, y, w: sw, h: sh },
                { x: x + sw + gap, y, w: sw, h: sh },
                { x, y: y + sh + gap, w: sw, h: sh },
                { x: x + sw + gap, y: y + sh + gap, w: sw, h: sh }
            ];
        }

        if (retroState.layout === "polaroid") {
            const tilts = photos.length === 1 ? [-2.5] : photos.length === 2 ? [-4, 3.5] : photos.length === 3 ? [-3.5, 4, -4.5] : [-5, 4.5, 3.5, -4.5];
            const padArea = 28;
            const slots = buildSlots(photoBoxX + padArea, photoBoxY + padArea, photoBoxW - padArea * 2, photoBoxH - padArea * 2, 34);

            for (let i = 0; i < photos.length; i++) {
                const ph = photos[i];
                const slot = slots[i];
                const tiltRad = ((tilts[i] || 0) * Math.PI) / 180;
                const fw = slot.w;
                const fh = slot.h;
                const fx = -fw / 2;
                const fy = -fh / 2;
                const framePad = 18;
                const bottomPad = 68;

                ctx.save();
                ctx.translate(slot.x + fw / 2, slot.y + fh / 2);
                ctx.rotate(tiltRad);

                ctx.shadowColor = "rgba(0,0,0,0.24)";
                ctx.shadowBlur = 22;
                ctx.shadowOffsetY = 10;
                ctx.fillStyle = "#FFFFFF";
                drawRoundedRect(ctx, fx, fy, fw, fh, 10);
                ctx.fill();

                ctx.shadowColor = "transparent";
                ctx.shadowBlur = 0;
                ctx.shadowOffsetY = 0;
                ctx.lineWidth = 3.5;
                ctx.strokeStyle = "#2D241E";
                drawRoundedRect(ctx, fx, fy, fw, fh, 10);
                ctx.stroke();

                const imgX = fx + framePad;
                const imgY = fy + framePad;
                const imgW = fw - framePad * 2;
                const imgH = fh - framePad - bottomPad;

                ctx.save();
                drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 4);
                ctx.clip();
                try {
                    const img = await loadImage(ph.url);
                    drawImageCover(ctx, img, imgX, imgY, imgW, imgH);
                } catch {
                    ctx.fillStyle = "#EEE";
                    ctx.fillRect(imgX, imgY, imgW, imgH);
                }
                ctx.restore();

                ctx.fillStyle = "#2D241E";
                ctx.font = "800 25px Nunito, sans-serif";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(`📍 ${ph.cityName}`, 0, fy + fh - bottomPad / 2, fw - 36);

                ctx.font = "44px sans-serif";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText("📌", 0, fy + 4);

                ctx.restore();
            }
            return;
        }

        // Layout: Filme Retrô
        ctx.fillStyle = "#1E1B18";
        drawRoundedRect(ctx, photoBoxX, photoBoxY, photoBoxW, photoBoxH, 28);
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = theme.border;
        ctx.stroke();

        const sprocketCount = 12;
        const spW = 20;
        const spH = 34;
        const spStartY = photoBoxY + 34;
        const spSpan = photoBoxH - 68 - spH;
        ctx.fillStyle = "rgba(253, 246, 236, 0.85)";
        for (let s = 0; s < sprocketCount; s++) {
            const sy = spStartY + (spSpan * s) / (sprocketCount - 1);
            drawRoundedRect(ctx, photoBoxX + 18, sy, spW, spH, 5);
            ctx.fill();
            drawRoundedRect(ctx, photoBoxX + photoBoxW - 18 - spW, sy, spW, spH, 5);
            ctx.fill();
        }

        const slots = buildSlots(photoBoxX + 56, photoBoxY + 24, photoBoxW - 112, photoBoxH - 48, 18);
        for (let i = 0; i < photos.length; i++) {
            const ph = photos[i];
            const slot = slots[i];
            ctx.save();
            drawRoundedRect(ctx, slot.x, slot.y, slot.w, slot.h, 12);
            ctx.clip();

            try {
                const img = await loadImage(ph.url);
                drawImageCover(ctx, img, slot.x, slot.y, slot.w, slot.h);
            } catch {
                ctx.fillStyle = "#111";
                ctx.fillRect(slot.x, slot.y, slot.w, slot.h);
            }

            const ov = ctx.createLinearGradient(0, slot.y + slot.h - 120, 0, slot.y + slot.h);
            ov.addColorStop(0, "rgba(0,0,0,0)");
            ov.addColorStop(1, "rgba(0,0,0,0.72)");
            ctx.fillStyle = ov;
            ctx.fillRect(slot.x, slot.y + slot.h - 120, slot.w, 120);
            ctx.restore();

            ctx.lineWidth = 3;
            ctx.strokeStyle = "#4A4038";
            drawRoundedRect(ctx, slot.x, slot.y, slot.w, slot.h, 12);
            ctx.stroke();

            const cityLabel = `📍 ${ph.cityName}`;
            ctx.font = "800 24px Nunito, sans-serif";
            const maxPillW = slot.w - 32;
            const pillW = Math.min(maxPillW, ctx.measureText(cityLabel).width + 32);
            const pillH = 44;
            const pillX = slot.x + 16;
            const pillY = slot.y + slot.h - pillH - 16;

            ctx.fillStyle = "#FDF6EC";
            drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 10);
            ctx.fill();

            ctx.fillStyle = "#2D241E";
            ctx.textAlign = "left";
            ctx.textBaseline = "middle";
            ctx.fillText(cityLabel, pillX + 16, pillY + pillH / 2 + 1, pillW - 32);
        }
    }

    document.querySelectorAll("[data-retro-layout]").forEach(btn => {
        btn.addEventListener("click", () => {
            retroState.layout = btn.dataset.retroLayout || "grid";
            document.querySelectorAll("[data-retro-layout]").forEach(b => {
                const active = b.dataset.retroLayout === retroState.layout;
                b.classList.toggle("ring-2", active);
                b.classList.toggle("ring-ink", active);
                b.classList.toggle("bg-ouro/30", active);
                b.classList.toggle("bg-white", !active);
            });
            refreshRetrospective(false);
        });
    });

    getEl("btn-retro-shuffle")?.addEventListener("click", () => {
        refreshRetrospective(true);
        if (typeof showToast === "function") {
            showToast("🎲 Novas fotos sorteadas!");
        }
    });

    getEl("btn-retro-download")?.addEventListener("click", downloadRetrospectiveImage);
    getEl("btn-retro-share")?.addEventListener("click", shareRetrospectiveImage);

    // Expõe função global se precisar atualizar ao trocar de mapa
    window.refreshRetrospectiveIfOpen = () => {
        const m = getEl("retrospective-modal");
        if (m && !m.classList.contains("hidden")) {
            populatePeriodSelectors();
            refreshRetrospective(true);
        }
    };
})();
