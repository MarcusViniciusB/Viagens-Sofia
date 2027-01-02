// =====================================================================
// DECORADOR DE BIOMAS POR CLIMA + VIDA ANIMADA PARA TODOS OS ESTADOS
// =====================================================================

(function () {
    const SVG_NS = "http://www.w3.org/2000/svg";

    const SHARED_SYMBOLS_HTML = `
        <symbol id="sym-tree-round" viewBox="0 0 24 26">
            <ellipse cx="12" cy="23.5" rx="6.5" ry="2" fill="#2D241E" opacity="0.18"/>
            <rect x="10.2" y="15" width="3.6" height="8.5" rx="1.4" fill="#8B5A2B" stroke="#2D241E" stroke-width="1.3"/>
            <circle cx="12" cy="11.5" r="7.2" fill="#5CB85C" stroke="#2D241E" stroke-width="1.5"/>
            <circle cx="9.2" cy="9.2" r="2.8" fill="#8EE07A" opacity="0.72"/>
        </symbol>
        <symbol id="sym-tree-palm" viewBox="0 0 24 28">
            <ellipse cx="12" cy="25.5" rx="5.5" ry="1.8" fill="#2D241E" opacity="0.16"/>
            <path d="M 11.5,25 Q 13,17 11.5,10" fill="none" stroke="#8B5A2B" stroke-width="3" stroke-linecap="round"/>
            <path d="M 11.5,10 Q 4,6 3,12 Q 8,11 11.5,10 Z" fill="#4CAF50" stroke="#2D241E" stroke-width="1.2" stroke-linejoin="round"/>
            <path d="M 11.5,10 Q 19,6 20,12 Q 15,11 11.5,10 Z" fill="#5CB85C" stroke="#2D241E" stroke-width="1.2" stroke-linejoin="round"/>
            <path d="M 11.5,10 Q 7,3 11.5,2 Q 16,3 11.5,10 Z" fill="#7AD66C" stroke="#2D241E" stroke-width="1.2" stroke-linejoin="round"/>
        </symbol>
        <symbol id="sym-tree-cerrado" viewBox="0 0 26 24">
            <ellipse cx="13" cy="21.5" rx="6.5" ry="1.8" fill="#2D241E" opacity="0.16"/>
            <path d="M 13,21 L 13,14 M 13,16 Q 9,13 8,11 M 13,15 Q 17,12 18,10" fill="none" stroke="#7A4F2B" stroke-width="2.4" stroke-linecap="round"/>
            <ellipse cx="8" cy="9.5" rx="4.8" ry="3.4" fill="#82B74B" stroke="#2D241E" stroke-width="1.3"/>
            <ellipse cx="17.5" cy="9" rx="4.5" ry="3.2" fill="#94C75C" stroke="#2D241E" stroke-width="1.3"/>
            <ellipse cx="13" cy="7" rx="5.2" ry="3.5" fill="#74A83F" stroke="#2D241E" stroke-width="1.3"/>
        </symbol>
        <symbol id="sym-tree-araucaria" viewBox="0 0 26 28">
            <ellipse cx="13" cy="25.5" rx="5.8" ry="1.8" fill="#2D241E" opacity="0.18"/>
            <rect x="11.4" y="11" width="3.2" height="14" rx="1.2" fill="#7A4F2B" stroke="#2D241E" stroke-width="1.3"/>
            <ellipse cx="13" cy="8.5" rx="9.5" ry="3.2" fill="#3D8B63" stroke="#2D241E" stroke-width="1.4"/>
            <ellipse cx="13" cy="11.8" rx="6.5" ry="2.2" fill="#4CA476" stroke="#2D241E" stroke-width="1.2"/>
        </symbol>
        <symbol id="sym-bush" viewBox="0 0 20 14">
            <ellipse cx="10" cy="11.5" rx="7" ry="2" fill="#2D241E" opacity="0.14"/>
            <circle cx="6.5" cy="8.5" r="4" fill="#6BBF59" stroke="#2D241E" stroke-width="1.3"/>
            <circle cx="13.5" cy="8.5" r="3.8" fill="#5CB85C" stroke="#2D241E" stroke-width="1.3"/>
            <circle cx="10" cy="6.8" r="4.4" fill="#7ED46B" stroke="#2D241E" stroke-width="1.3"/>
        </symbol>
        <symbol id="sym-grass" viewBox="0 0 18 14">
            <path d="M 4,12 Q 3,6 1,4 M 9,12 Q 9,5 9,2 M 14,12 Q 15,6 17,4" fill="none" stroke="#4D9E45" stroke-width="1.8" stroke-linecap="round"/>
        </symbol>
        <symbol id="sym-flowers" viewBox="0 0 20 14">
            <circle cx="5" cy="9" r="2.2" fill="#F4B942" stroke="#2D241E" stroke-width="0.9"/>
            <circle cx="11" cy="6.5" r="2.4" fill="#FB7185" stroke="#2D241E" stroke-width="0.9"/>
            <circle cx="15.5" cy="9.5" r="2" fill="#A78BFA" stroke="#2D241E" stroke-width="0.9"/>
        </symbol>
        <symbol id="sym-crop-field" viewBox="0 0 44 24">
            <rect x="2" y="3" width="40" height="18" rx="6" fill="#A3D977" stroke="#2D241E" stroke-width="1.3"/>
            <path d="M 6,8 L 38,8 M 6,12 L 38,12 M 6,16 L 38,16" stroke="#689F38" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round"/>
        </symbol>
        <symbol id="sym-cow" viewBox="0 0 24 18">
            <ellipse cx="12" cy="15.5" rx="7" ry="1.8" fill="#2D241E" opacity="0.16"/>
            <rect x="5" y="6" width="13" height="7" rx="3" fill="#FFFFFF" stroke="#2D241E" stroke-width="1.3"/>
            <circle cx="10" cy="9" r="2" fill="#2D241E"/>
            <circle cx="15" cy="10" r="1.5" fill="#2D241E"/>
            <circle cx="18.5" cy="7.5" r="2.8" fill="#FFFFFF" stroke="#2D241E" stroke-width="1.2"/>
            <line x1="7" y1="13" x2="7" y2="15.5" stroke="#2D241E" stroke-width="1.3"/>
            <line x1="16" y1="13" x2="16" y2="15.5" stroke="#2D241E" stroke-width="1.3"/>
        </symbol>
        <symbol id="sym-horse" viewBox="0 0 24 18">
            <ellipse cx="12" cy="15.5" rx="7" ry="1.8" fill="#2D241E" opacity="0.16"/>
            <rect x="5" y="6.5" width="12.5" height="6.2" rx="2.8" fill="#B4653A" stroke="#2D241E" stroke-width="1.3"/>
            <path d="M 16,7 L 19.5,3.5 L 21,5.5 L 18,9 Z" fill="#B4653A" stroke="#2D241E" stroke-width="1.2" stroke-linejoin="round"/>
            <line x1="7" y1="12.5" x2="7" y2="15.5" stroke="#2D241E" stroke-width="1.3"/>
            <line x1="15.5" y1="12.5" x2="15.5" y2="15.5" stroke="#2D241E" stroke-width="1.3"/>
        </symbol>
        <symbol id="sym-windmill" viewBox="0 0 24 28">
            <ellipse cx="12" cy="25.5" rx="6.5" ry="1.8" fill="#2D241E" opacity="0.16"/>
            <polygon points="8.5,25 10.2,11 13.8,11 15.5,25" fill="#FDF6EC" stroke="#2D241E" stroke-width="1.4" stroke-linejoin="round"/>
            <circle cx="12" cy="10.5" r="2.2" fill="#E04F3E" stroke="#2D241E" stroke-width="1.2"/>
            <g class="windmill-blades" transform="translate(12, 10.5)">
                <line x1="-8" y1="0" x2="8" y2="0" stroke="#2D241E" stroke-width="1.8" stroke-linecap="round"/>
                <line x1="0" y1="-8" x2="0" y2="8" stroke="#2D241E" stroke-width="1.8" stroke-linecap="round"/>
            </g>
        </symbol>
        <symbol id="sym-balloon-warm" viewBox="0 0 26 32">
            <ellipse cx="13" cy="11" rx="9" ry="10" fill="#F4B942" stroke="#2D241E" stroke-width="1.5"/>
            <path d="M 13,1 Q 17,11 13,21 M 13,1 Q 9,11 13,21" fill="none" stroke="#E04F3E" stroke-width="1.8"/>
            <rect x="10.5" y="24" width="5" height="4" rx="1" fill="#8B5A2B" stroke="#2D241E" stroke-width="1.2"/>
            <line x1="10.5" y1="20.5" x2="11" y2="24" stroke="#2D241E" stroke-width="1"/>
            <line x1="15.5" y1="20.5" x2="15" y2="24" stroke="#2D241E" stroke-width="1"/>
        </symbol>
        <symbol id="sym-balloon-sky" viewBox="0 0 26 32">
            <ellipse cx="13" cy="11" rx="8.5" ry="9.5" fill="#6CC4E8" stroke="#2D241E" stroke-width="1.5"/>
            <path d="M 13,1.5 Q 16.5,11 13,20.5 M 13,1.5 Q 9.5,11 13,20.5" fill="none" stroke="#FDF6EC" stroke-width="1.6"/>
            <rect x="10.5" y="23.5" width="5" height="4" rx="1" fill="#8B5A2B" stroke="#2D241E" stroke-width="1.2"/>
            <line x1="10.5" y1="20" x2="11" y2="23.5" stroke="#2D241E" stroke-width="1"/>
            <line x1="15.5" y1="20" x2="15" y2="23.5" stroke="#2D241E" stroke-width="1"/>
        </symbol>
        <symbol id="sym-mini-car" viewBox="0 0 22 15">
            <ellipse cx="11" cy="13" rx="8" ry="1.8" fill="#2D241E" opacity="0.22"/>
            <path d="M 3,11 L 3,7.5 Q 3,5.5 6,5.5 L 8,5.5 L 9.8,2.5 L 15,2.5 L 16.8,5.5 L 18.5,5.5 Q 20,5.5 20,8 L 20,11 Z" fill="#E04F3E" stroke="#2D241E" stroke-width="1.3" stroke-linejoin="round"/>
            <circle cx="7" cy="11.5" r="2" fill="#2D241E"/>
            <circle cx="16" cy="11.5" r="2" fill="#2D241E"/>
        </symbol>
        <symbol id="sym-mini-pickup" viewBox="0 0 24 15">
            <ellipse cx="12" cy="13" rx="8.5" ry="1.8" fill="#2D241E" opacity="0.22"/>
            <path d="M 2,11 L 2,6.5 L 10,6.5 L 11.5,3 L 17.5,3 L 19.5,6.5 L 21.5,6.5 L 21.5,11 Z" fill="#3B82F6" stroke="#2D241E" stroke-width="1.3" stroke-linejoin="round"/>
            <circle cx="7" cy="11.5" r="2" fill="#2D241E"/>
            <circle cx="17" cy="11.5" r="2" fill="#2D241E"/>
        </symbol>
        <symbol id="sym-butterfly" viewBox="0 0 14 14">
            <g class="butterfly-wings">
                <ellipse cx="4.2" cy="5.5" rx="3" ry="2.2" fill="#F4B942" stroke="#2D241E" stroke-width="0.9"/>
                <ellipse cx="9.8" cy="5.5" rx="3" ry="2.2" fill="#F4B942" stroke="#2D241E" stroke-width="0.9"/>
                <ellipse cx="5" cy="8.8" rx="2" ry="1.6" fill="#FBCFE8" stroke="#2D241E" stroke-width="0.8"/>
                <ellipse cx="9" cy="8.8" rx="2" ry="1.6" fill="#FBCFE8" stroke="#2D241E" stroke-width="0.8"/>
            </g>
        </symbol>
    `;

    function seededRand(seed) {
        let s = seed % 2147483647;
        if (s <= 0) s += 2147483646;
        return function () {
            s = (s * 16807) % 2147483647;
            return (s - 1) / 2147483646;
        };
    }

    function parsePathPolygon(d) {
        if (!d) return [];
        const nums = d.match(/-?\d+(\.\d+)?/g);
        if (!nums) return [];
        const poly = [];
        for (let i = 0; i + 1 < nums.length; i += 2) {
            poly.push([parseFloat(nums[i]), parseFloat(nums[i + 1])]);
        }
        return poly;
    }

    function pointInPolygon(x, y, poly) {
        let inside = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
            const xi = poly[i][0], yi = poly[i][1];
            const xj = poly[j][0], yj = poly[j][1];
            const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
            if (intersect) inside = !inside;
        }
        return inside;
    }

    function isSafeInterior(x, y, poly, margin) {
        if (!pointInPolygon(x, y, poly)) return false;
        if (!margin) return true;
        return (
            pointInPolygon(x - margin, y, poly) &&
            pointInPolygon(x + margin, y, poly) &&
            pointInPolygon(x, y - margin, poly) &&
            pointInPolygon(x, y + margin, poly)
        );
    }

    // Classifica o bioma/clima predominante de acordo com estado e coordenadas (x, y em 1000x800)
    function getClimateBiome(stateCode, x, y) {
        const code = (stateCode || "MG").toUpperCase();
        switch (code) {
            case "MG":
                if (y < 290 || (x > 610 && y < 380)) return "biome-semiarid";
                if (x < 430 && y < 500) return "biome-cerrado";
                if (y > 530 && x < 540) return "biome-subtropical";
                return "biome-atlantic";
            case "DF":
            case "GO":
                return "biome-cerrado";
            case "MT":
                if (y < 360) return "biome-amazon";
                if (x < 430 && y > 500) return "biome-pantanal";
                return "biome-cerrado";
            case "MS":
                if (x < 430 && y < 540) return "biome-pantanal";
                return "biome-cerrado";
            case "ES":
            case "RJ":
                return "biome-atlantic";
            case "SP":
                if (x > 580 || y > 540) return "biome-atlantic";
                return "biome-cerrado";
            case "PR":
                if (x > 690) return "biome-atlantic";
                return "biome-subtropical";
            case "SC":
                if (x > 670) return "biome-atlantic";
                return "biome-subtropical";
            case "RS":
                if (x > 500 && y < 440) return "biome-subtropical";
                return "biome-pampa";
            default:
                return "biome-atlantic";
        }
    }

    function getTreePoolForBiome(biome) {
        switch (biome) {
            case "biome-semiarid":
                return ["#sym-tree-cerrado", "#sym-bush", "#sym-grass"];
            case "biome-cerrado":
                return ["#sym-tree-cerrado", "#sym-tree-palm", "#sym-bush", "#sym-grass"];
            case "biome-amazon":
                return ["#sym-tree-round", "#sym-tree-palm", "#sym-bush", "#sym-flowers"];
            case "biome-pantanal":
                return ["#sym-tree-palm", "#sym-tree-round", "#sym-grass", "#sym-flowers"];
            case "biome-subtropical":
                return ["#sym-tree-araucaria", "#sym-tree-round", "#sym-bush", "#sym-flowers"];
            case "biome-pampa":
                return ["#sym-grass", "#sym-bush", "#sym-flowers", "#sym-tree-round"];
            case "biome-atlantic":
            default:
                return ["#sym-tree-round", "#sym-tree-palm", "#sym-bush", "#sym-flowers"];
        }
    }

    function createSvgEl(tag, attrs) {
        const el = document.createElementNS(SVG_NS, tag);
        if (attrs) {
            for (const [k, v] of Object.entries(attrs)) {
                el.setAttribute(k, String(v));
            }
        }
        return el;
    }

    function ensureSharedSymbols(svgEl) {
        if (svgEl.querySelector("#sym-tree-round")) return;
        let defs = svgEl.querySelector("defs");
        if (!defs) {
            defs = createSvgEl("defs");
            svgEl.insertBefore(defs, svgEl.firstChild);
        }
        const temp = document.createElementNS(SVG_NS, "svg");
        temp.innerHTML = SHARED_SYMBOLS_HTML;
        while (temp.firstChild) {
            defs.appendChild(temp.firstChild);
        }
    }

    function applyClimateTintToMg(svgEl) {
        const vegLayer = svgEl.querySelector("#terrain-vegetation-rich");
        if (!vegLayer) return;
        vegLayer.querySelectorAll("use").forEach((u) => {
            const x = parseFloat(u.getAttribute("x") || "500") + parseFloat(u.getAttribute("width") || "0") / 2;
            const y = parseFloat(u.getAttribute("y") || "400") + parseFloat(u.getAttribute("height") || "0") / 2;
            const biome = getClimateBiome("MG", x, y);
            u.classList.add(biome);
        });
    }

    function decorateStateLife(svgEl, stateCode) {
        if (!svgEl) return;
        const code = (stateCode || "MG").toUpperCase();

        if (code === "MG") {
            applyClimateTintToMg(svgEl);
            return;
        }

        const lower = code.toLowerCase();
        const outline = svgEl.querySelector(`#${lower}-outline-path`);
        if (!outline) return;

        const poly = parsePathPolygon(outline.getAttribute("d"));
        if (poly.length < 3) return;

        ensureSharedSymbols(svgEl);

        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const [px, py] of poly) {
            if (px < minX) minX = px;
            if (px > maxX) maxX = px;
            if (py < minY) minY = py;
            if (py > maxY) maxY = py;
        }

        const rand = seededRand(code.charCodeAt(0) * 997 + code.charCodeAt(1) * 131);
        const samplePoints = (count, margin) => {
            const pts = [];
            let tries = 0;
            while (pts.length < count && tries < count * 45) {
                tries++;
                const x = minX + rand() * (maxX - minX);
                const y = minY + rand() * (maxY - minY);
                if (!isSafeInterior(x, y, poly, margin)) continue;
                if (pts.some((p) => Math.hypot(p[0] - x, p[1] - y) < 34)) continue;
                pts.push([Math.round(x), Math.round(y)]);
            }
            return pts;
        };

        // Alvo dentro do clip-path do estado para tudo ficar perfeitamente recortado
        const fogLayer = svgEl.querySelector("#exploration-fog-layer");
        const mountTarget = (fogLayer && fogLayer.parentNode) || svgEl.querySelector(`g[clip-path="url(#${lower}-clip)"]`) || svgEl;

        const insertBeforeFog = (el) => {
            if (fogLayer && fogLayer.parentNode === mountTarget) {
                mountTarget.insertBefore(el, fogLayer);
            } else {
                mountTarget.appendChild(el);
            }
        };

        // 1. Vegetação adaptada ao clima regional do estado
        if (!svgEl.querySelector("#terrain-vegetation-rich")) {
            const vegGroup = createSvgEl("g", { id: "terrain-vegetation-rich", "pointer-events": "none" });
            const vegPts = samplePoints(28, 16);
            vegPts.forEach(([x, y], idx) => {
                const biome = getClimateBiome(code, x, y);
                const pool = getTreePoolForBiome(biome);
                const sym = idx % 9 === 0 ? "#sym-crop-field" : pool[idx % pool.length];
                const isCrop = sym === "#sym-crop-field";
                const isSmall = sym === "#sym-grass" || sym === "#sym-flowers" || sym === "#sym-bush";
                const w = isCrop ? 36 : isSmall ? 16 : 22;
                const h = isCrop ? 20 : isSmall ? 12 : 24;
                const useEl = createSvgEl("use", {
                    href: sym,
                    x: x - w / 2,
                    y: y - h / 2,
                    width: w,
                    height: h,
                    class: `${biome} ${idx % 4 === 0 ? "veg-sway" : ""}`.trim()
                });
                vegGroup.appendChild(useEl);
            });
            insertBeforeFog(vegGroup);
        }

        // 2. Animais pastando
        if (!svgEl.querySelector("#anim-animals-layer")) {
            const animalsGroup = createSvgEl("g", { id: "anim-animals-layer", "pointer-events": "none" });
            const animalPts = samplePoints(3, 22);
            animalPts.forEach(([x, y], idx) => {
                const sym = idx % 2 === 0 ? "#sym-cow" : "#sym-horse";
                const useEl = createSvgEl("use", {
                    href: sym,
                    x: x - 10,
                    y: y - 8,
                    width: 20,
                    height: 15,
                    class: idx % 2 === 0 ? "animal-bob" : "animal-bob-alt"
                });
                animalsGroup.appendChild(useEl);
            });
            insertBeforeFog(animalsGroup);
        }

        // 3. Moinho / Construções animadas
        if (!svgEl.querySelector("#anim-buildings-layer")) {
            const bldgGroup = createSvgEl("g", { id: "anim-buildings-layer", "pointer-events": "none" });
            const bldgPts = samplePoints(2, 24);
            bldgPts.forEach(([x, y]) => {
                const useEl = createSvgEl("use", {
                    href: "#sym-windmill",
                    x: x - 11,
                    y: y - 14,
                    width: 22,
                    height: 26,
                    class: "anim-full-only"
                });
                bldgGroup.appendChild(useEl);
            });
            insertBeforeFog(bldgGroup);
        }

        // 4. Veículos circulando pelas regiões internas
        if (!svgEl.querySelector("#anim-vehicles-layer")) {
            const vehGroup = createSvgEl("g", { id: "anim-vehicles-layer", "pointer-events": "none" });
            const vehPts = samplePoints(2, 28);
            vehPts.forEach(([x, y], idx) => {
                const gOuter = createSvgEl("g", { transform: `translate(${x}, ${y})` });
                const gInner = createSvgEl("g", { class: idx === 0 ? "state-roam-h" : "state-roam-h-alt" });
                const sym = idx === 0 ? "#sym-mini-car" : "#sym-mini-pickup";
                gInner.appendChild(createSvgEl("use", { href: sym, x: -10, y: -7, width: 20, height: 14 }));
                gOuter.appendChild(gInner);
                vehGroup.appendChild(gOuter);
            });
            insertBeforeFog(vehGroup);
        }

        // 5. Balões flutuando sobre o estado
        if (!svgEl.querySelector("#anim-balloons-layer")) {
            const balGroup = createSvgEl("g", { id: "anim-balloons-layer", "pointer-events": "none" });
            const balPts = samplePoints(2, 26);
            balPts.forEach(([x, y], idx) => {
                const gOuter = createSvgEl("g", { transform: `translate(${x}, ${y})` });
                const gInner = createSvgEl("g", { class: idx === 0 ? "state-balloon-float" : "state-balloon-float-alt" });
                gInner.appendChild(createSvgEl("use", {
                    href: idx === 0 ? "#sym-balloon-warm" : "#sym-balloon-sky",
                    x: -11,
                    y: -16,
                    width: 22,
                    height: 28
                }));
                gOuter.appendChild(gInner);
                balGroup.appendChild(gOuter);
            });
            insertBeforeFog(balGroup);
        }

        // 6. Borboletas (dia) e Vagalumes (noite)
        if (!svgEl.querySelector("#anim-butterflies-layer")) {
            const bfGroup = createSvgEl("g", { id: "anim-butterflies-layer", class: "day-only-anim", "pointer-events": "none" });
            const bfPts = samplePoints(3, 18);
            bfPts.forEach(([x, y], idx) => {
                const g = createSvgEl("g", { class: `butterfly-${(idx % 3) + 1}`, transform: `translate(${x}, ${y})` });
                g.appendChild(createSvgEl("use", { href: "#sym-butterfly", x: -6, y: -6, width: 12, height: 12 }));
                bfGroup.appendChild(g);
            });
            insertBeforeFog(bfGroup);
        }

        if (!svgEl.querySelector("#anim-fireflies-layer")) {
            const ffGroup = createSvgEl("g", { id: "anim-fireflies-layer", "pointer-events": "none" });
            const ffPts = samplePoints(6, 16);
            ffPts.forEach(([x, y], idx) => {
                ffGroup.appendChild(createSvgEl("circle", {
                    class: `firefly ff-${(idx % 6) + 1}`,
                    cx: x,
                    cy: y,
                    r: "2.2",
                    fill: "#FDE047"
                }));
            });
            insertBeforeFog(ffGroup);
        }

        // 7. Pássaros ambientes (para estados que ainda não tinham, como DF, GO, MS, MT)
        if (!svgEl.querySelector("#ambient-birds")) {
            const birdsGroup = createSvgEl("g", { id: "ambient-birds", "pointer-events": "none", "aria-hidden": "true" });
            const birdPts = samplePoints(2, 24);
            birdPts.forEach(([x, y], idx) => {
                const g = createSvgEl("g", {
                    class: `ambient-bird bird-${idx + 1}`,
                    stroke: "#2D241E",
                    "stroke-width": "1.7",
                    fill: "none",
                    "stroke-linecap": "round"
                });
                g.appendChild(createSvgEl("path", {
                    d: `M ${x},${y} Q ${x + 5},${y - 6} ${x + 10},${y} Q ${x + 15},${y - 6} ${x + 20},${y}`
                }));
                birdsGroup.appendChild(g);
            });
            svgEl.appendChild(birdsGroup);
        }
    }

    window.decorateStateLife = decorateStateLife;
})();
