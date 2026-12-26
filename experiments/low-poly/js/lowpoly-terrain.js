// =====================================================================
// GERADOR DE TERRENO E MAQUETE LOW POLY 3D DE MINAS GERAIS
// Gera malha triangular iluminada, rios cristalinos, montanhas,
// árvores geométricas, construções e elementos rurais em SVG puro.
// =====================================================================

(function () {
    const SVG_NS = "http://www.w3.org/2000/svg";

    // Gerador pseudo-aleatório determinístico (mesmo visual em toda carga)
    function mulberry32(seed) {
        let a = seed >>> 0;
        return function () {
            a |= 0;
            a = (a + 0x6D2B79F5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    function createSvgEl(tag, attrs = {}) {
        const el = document.createElementNS(SVG_NS, tag);
        for (const [k, v] of Object.entries(attrs)) {
            el.setAttribute(k, String(v));
        }
        return el;
    }

    function clamp(v, min, max) {
        return Math.max(min, Math.min(max, v));
    }

    function hexToRgb(hex) {
        const clean = hex.replace("#", "");
        const num = parseInt(clean, 16);
        return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
    }

    function shadeHex(hex, factor) {
        const [r, g, b] = hexToRgb(hex);
        const nr = clamp(Math.round(r * factor), 0, 255);
        const ng = clamp(Math.round(g * factor), 0, 255);
        const nb = clamp(Math.round(b * factor), 0, 255);
        return `rgb(${nr},${ng},${nb})`;
    }

    // Altura sintética do relevo mineiro para sombreamento direcional dos triângulos
    function sampleElevation(x, y) {
        // Espinhaço (faixa centro-norte a centro-sul)
        const espinhaco = Math.exp(-Math.pow((x - 545) / 70, 2) - Math.pow((y - 380) / 170, 2)) * 22;
        // Mantiqueira / Sul
        const mantiqueira = Math.exp(-Math.pow((x - 455) / 135, 2) - Math.pow((y - 680) / 75, 2)) * 26;
        // Caparaó (leste)
        const caparao = Math.exp(-Math.pow((x - 735) / 55, 2) - Math.pow((y - 515) / 65, 2)) * 24;
        // Serra da Canastra (sudoeste)
        const canastra = Math.exp(-Math.pow((x - 285) / 70, 2) - Math.pow((y - 525) / 60, 2)) * 18;
        // Ondulação suave determinística
        const wave = Math.sin(x * 0.025) * Math.cos(y * 0.025) * 6;
        return espinhaco + mantiqueira + caparao + canastra + wave;
    }

    // Paleta regional de Minas Gerais (diferenças visuais entre regiões)
    function pickBiomeColor(cx, cy, rng) {
        // Norte de Minas & Jequitinhonha (cerrado dourado-oliva)
        if (cy < 260) {
            const palette = ["#A7C96B", "#98BF60", "#B5CE74", "#8DB55A"];
            return palette[Math.floor(rng() * palette.length)];
        }
        // Triângulo Mineiro & Alto Paranaíba (savana / lavouras claras)
        if (cx < 275 && cy >= 260 && cy < 520) {
            const palette = ["#92CA6A", "#84BF5E", "#A1D274", "#7BB556"];
            return palette[Math.floor(rng() * palette.length)];
        }
        // Serra da Canastra & Capitólio (platô verde-esmeralda suave)
        if (cx < 370 && cy >= 470 && cy < 610) {
            const palette = ["#74B862", "#65AA55", "#83C36E", "#5C9E4F"];
            return palette[Math.floor(rng() * palette.length)];
        }
        // Zona da Mata & Vale do Rio Doce (mata atlântica mais densa)
        if (cx > 585 && cy >= 330) {
            const palette = ["#54A04E", "#489244", "#62AC5A", "#3F863D"];
            return palette[Math.floor(rng() * palette.length)];
        }
        // Sul de Minas & Mantiqueira (verdes profundos de serra)
        if (cy >= 590) {
            const palette = ["#5AA553", "#4D9648", "#6AB360", "#458A42"];
            return palette[Math.floor(rng() * palette.length)];
        }
        // BH, Entorno & Cidades Históricas (verde serrano equilibrado)
        const palette = ["#6EC05F", "#60B154", "#7CCA6C", "#57A54C"];
        return palette[Math.floor(rng() * palette.length)];
    }

    // Gera a malha Low Poly de triângulos dentro de #lp-terrain-mesh
    function buildTerrainMesh(container) {
        const rng = mulberry32(20261225);
        const stepX = 46;
        const stepY = 44;
        const startX = 40;
        const startY = 44;
        const cols = 19;
        const rows = 17;

        const pts = [];
        for (let r = 0; r <= rows; r++) {
            const rowPts = [];
            for (let c = 0; c <= cols; c++) {
                const jx = (c === 0 || c === cols) ? 0 : (rng() - 0.5) * stepX * 0.56;
                const jy = (r === 0 || r === rows) ? 0 : (rng() - 0.5) * stepY * 0.56;
                const x = startX + c * stepX + jx;
                const y = startY + r * stepY + jy;
                const z = sampleElevation(x, y) + (rng() - 0.5) * 7;
                rowPts.push({ x, y, z });
            }
            pts.push(rowPts);
        }

        const lightDir = { x: -0.58, y: -0.64, z: 0.50 };
        const scale = 2;
        const canvas = document.createElement("canvas");
        canvas.width = 1000 * scale;
        canvas.height = 800 * scale;
        const ctx = canvas.getContext("2d");
        ctx.scale(scale, scale);
        ctx.lineWidth = 0.8;
        ctx.lineJoin = "round";

        function addTriangle(p1, p2, p3) {
            const cx = (p1.x + p2.x + p3.x) / 3;
            const cy = (p1.y + p2.y + p3.y) / 3;

            const ux = p2.x - p1.x;
            const uy = p2.y - p1.y;
            const uz = p2.z - p1.z;
            const vx = p3.x - p1.x;
            const vy = p3.y - p1.y;
            const vz = p3.z - p1.z;

            let nx = uy * vz - uz * vy;
            let ny = uz * vx - ux * vz;
            let nz = ux * vy - uy * vx;
            if (nz < 0) {
                nx = -nx;
                ny = -ny;
                nz = -nz;
            }
            const len = Math.hypot(nx, ny, nz) || 1;
            nx /= len;
            ny /= len;
            nz /= len;

            const dot = nx * lightDir.x + ny * lightDir.y + nz * lightDir.z;
            const shade = clamp(0.84 + dot * 0.30, 0.78, 1.15);
            const baseHex = pickBiomeColor(cx, cy, rng);
            const fill = shadeHex(baseHex, shade);

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.lineTo(p3.x, p3.y);
            ctx.closePath();
            ctx.fillStyle = fill;
            ctx.strokeStyle = fill;
            ctx.fill();
            ctx.stroke();
        }

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const tl = pts[r][c];
                const tr = pts[r][c + 1];
                const bl = pts[r + 1][c];
                const br = pts[r + 1][c + 1];

                if ((r + c) % 2 === 0) {
                    addTriangle(tl, tr, br);
                    addTriangle(tl, br, bl);
                } else {
                    addTriangle(tl, tr, bl);
                    addTriangle(tr, br, bl);
                }
            }
        }

        const dataUrl = canvas.toDataURL("image/png");
        const img = createSvgEl("image", {
            x: "0",
            y: "0",
            width: "1000",
            height: "800",
            preserveAspectRatio: "none",
            href: dataUrl
        });
        container.appendChild(img);
    }

    // Verifica se uma coordenada SVG está muito próxima de um destino para não encobrir nomes
    function isNearAnyPlace(x, y, places, minDist = 30) {
        for (let i = 0; i < places.length; i++) {
            const px = places[i].x * 10;
            const py = places[i].y * 8;
            if (Math.hypot(x - px, y - py) < minDist) return true;
        }
        return false;
    }

    // Montanha Low Poly (pirâmide facetada com luz topo-esquerda e sombra no chão)
    function createMountainGroup(x, y, scale = 1, variant = "green") {
        const g = createSvgEl("g", {
            transform: `translate(${x}, ${y}) scale(${scale})`
        });

        const palettes = {
            green: { left: "#72B66A", right: "#498249", capL: "#A5D98E", capR: "#77B36A" },
            rock:  { left: "#9A8E80", right: "#6B6157", capL: "#EDE6DA", capR: "#C8BEB0" },
            warm:  { left: "#B3A66F", right: "#84784B", capL: "#E2D59A", capR: "#B8AA6F" }
        };
        const pal = palettes[variant] || palettes.green;

        // Sombra projetada no terreno
        g.appendChild(createSvgEl("polygon", {
            points: "-16,4 18,4 24,10 -8,10",
            fill: "#242C30",
            opacity: "0.14"
        }));

        // Pico secundário atrás
        g.appendChild(createSvgEl("polygon", {
            points: "-24,4 -11,-17 -9,4",
            fill: pal.left
        }));
        g.appendChild(createSvgEl("polygon", {
            points: "-11,-17 1,4 -9,4",
            fill: pal.right
        }));

        // Pico principal
        g.appendChild(createSvgEl("polygon", {
            points: "-11,5 4,-26 5,5",
            fill: pal.left
        }));
        g.appendChild(createSvgEl("polygon", {
            points: "4,-26 19,5 5,5",
            fill: pal.right
        }));

        // Faceta de cume
        g.appendChild(createSvgEl("polygon", {
            points: "-2,-13 4,-26 4.5,-11",
            fill: pal.capL
        }));
        g.appendChild(createSvgEl("polygon", {
            points: "4,-26 10,-13 4.5,-11",
            fill: pal.capR
        }));

        return g;
    }

    // Árvore geométrica Low Poly (pinheiro cônico ou copa poligonal)
    function createTreeGroup(x, y, scale = 1, type = "pine") {
        const g = createSvgEl("g", {
            transform: `translate(${x}, ${y}) scale(${scale})`
        });

        // Sombra
        g.appendChild(createSvgEl("polygon", {
            points: "-5,2 6,2 9,5 -2,5",
            fill: "#242C30",
            opacity: "0.15"
        }));

        // Tronco
        g.appendChild(createSvgEl("polygon", {
            points: "-1.5,2 -1.5,-4 1.5,-4 1.5,2",
            fill: "#7D5236"
        }));

        if (type === "pine") {
            // Dois cones facetados
            g.appendChild(createSvgEl("polygon", { points: "-8,-3 0,-14 0,-3", fill: "#4F9B52" }));
            g.appendChild(createSvgEl("polygon", { points: "0,-14 8,-3 0,-3", fill: "#346F38" }));
            g.appendChild(createSvgEl("polygon", { points: "-6,-10 0,-22 0,-10", fill: "#6BC069" }));
            g.appendChild(createSvgEl("polygon", { points: "0,-22 6,-10 0,-10", fill: "#458847" }));
        } else if (type === "cerrado") {
            // Copa angular quente
            g.appendChild(createSvgEl("polygon", { points: "-8,-6 -3,-15 0,-15 0,-4", fill: "#8AC25F" }));
            g.appendChild(createSvgEl("polygon", { points: "0,-15 5,-14 8,-6 0,-4", fill: "#649844" }));
        } else {
            // Copa poligonal cheia
            g.appendChild(createSvgEl("polygon", { points: "-8,-6 -5,-15 0,-18 0,-4", fill: "#6AC167" }));
            g.appendChild(createSvgEl("polygon", { points: "0,-18 5,-15 8,-6 0,-4", fill: "#3F8743" }));
        }

        return g;
    }

    // Pedra facetada / arbusto
    function createRockOrBush(x, y, scale = 1, kind = "rock") {
        const g = createSvgEl("g", {
            transform: `translate(${x}, ${y}) scale(${scale})`
        });

        g.appendChild(createSvgEl("polygon", {
            points: "-6,2 7,2 9,4 -4,4",
            fill: "#242C30",
            opacity: "0.14"
        }));

        if (kind === "rock") {
            g.appendChild(createSvgEl("polygon", { points: "-7,2 -4,-6 1,-7 0,2", fill: "#A79C8E" }));
            g.appendChild(createSvgEl("polygon", { points: "1,-7 7,-3 8,2 0,2", fill: "#756C61" }));
        } else {
            g.appendChild(createSvgEl("polygon", { points: "-6,2 -4,-5 0,-7 0,2", fill: "#74C365" }));
            g.appendChild(createSvgEl("polygon", { points: "0,-7 5,-4 6,2 0,2", fill: "#4B9347" }));
        }
        return g;
    }

    // Miniatura de construção rural / igrejinha / moinho
    function createMiniatureBuilding(x, y, kind = "cottage") {
        const g = createSvgEl("g", {
            transform: `translate(${x}, ${y})`
        });

        g.appendChild(createSvgEl("polygon", {
            points: "-9,3 10,3 13,6 -6,6",
            fill: "#242C30",
            opacity: "0.15"
        }));

        if (kind === "chapel") {
            g.appendChild(createSvgEl("polygon", { points: "-7,3 -7,-6 0,-6 0,3", fill: "#FAF6EE" }));
            g.appendChild(createSvgEl("polygon", { points: "0,3 0,-6 7,-6 7,3", fill: "#DFD5C3" }));
            g.appendChild(createSvgEl("polygon", { points: "-8,-6 0,-13 0,-6", fill: "#D97448" }));
            g.appendChild(createSvgEl("polygon", { points: "0,-13 8,-6 0,-6", fill: "#A84B28" }));
            g.appendChild(createSvgEl("polygon", { points: "-2,-13 0,-19 2,-13", fill: "#FAF6EE" }));
        } else {
            g.appendChild(createSvgEl("polygon", { points: "-8,3 -8,-4 0,-4 0,3", fill: "#FAF6EE" }));
            g.appendChild(createSvgEl("polygon", { points: "0,3 0,-4 7,-4 7,3", fill: "#DFD5C3" }));
            g.appendChild(createSvgEl("polygon", { points: "-9,-4 0,-10 0,-4", fill: "#C8643B" }));
            g.appendChild(createSvgEl("polygon", { points: "0,-10 8,-4 0,-4", fill: "#9B4726" }));
        }
        return g;
    }

    // Plantação geométrica (café / roça em faixas facetadas)
    function createCropPatch(x, y, rot = -12) {
        const g = createSvgEl("g", {
            transform: `translate(${x}, ${y}) rotate(${rot})`
        });
        g.appendChild(createSvgEl("polygon", {
            points: "-20,-8 20,-8 16,8 -24,8",
            fill: "#87B85B",
            opacity: "0.75"
        }));
        for (let i = -14; i <= 12; i += 7) {
            g.appendChild(createSvgEl("polygon", {
                points: `${i},-6 ${i + 3},-6 ${i + 1},6 ${i - 2},6`,
                fill: "#4E8F43",
                opacity: "0.72"
            }));
        }
        return g;
    }

    // Cachoeira cristalina facetada
    function createWaterfallGroup(x, y, scale = 1) {
        const g = createSvgEl("g", {
            transform: `translate(${x}, ${y}) scale(${scale})`
        });
        // Paredão rochoso
        g.appendChild(createSvgEl("polygon", { points: "-10,4 -8,-12 8,-12 10,4", fill: "#6D635B" }));
        // Queda d'água em triângulos cristalinos
        g.appendChild(createSvgEl("polygon", { points: "-4,-12 0,-12 0,4 -4,4", fill: "#AEE8FF" }));
        g.appendChild(createSvgEl("polygon", { points: "0,-12 4,-12 4,4 0,4", fill: "#5BBCE6" }));
        // Poço facetado na base
        g.appendChild(createSvgEl("polygon", { points: "-9,4 0,1 9,4 0,8", fill: "#7ED4F7" }));
        return g;
    }

    // Barquinho geométrico Low Poly para represas
    function createBoatGroup(x, y, scale = 1) {
        const g = createSvgEl("g", { transform: `translate(${x}, ${y}) scale(${scale})` });
        const inner = createSvgEl("g", { class: "lp-anim-sea-bob" });
        inner.appendChild(createSvgEl("polygon", { points: "-8,0 8,0 5,4 -5,4", fill: "#C8643B" }));
        inner.appendChild(createSvgEl("polygon", { points: "0,-11 7,-1 0,-1", fill: "#FAF6EE" }));
        inner.appendChild(createSvgEl("polygon", { points: "1,-6 4,-2 1,-2", fill: "#D94A38" }));
        inner.appendChild(createSvgEl("polygon", { points: "-1,-9 -6,-1 -1,-1", fill: "#E9B44C" }));
        g.appendChild(inner);
        return g;
    }

    // Balão geométrico Low Poly
    function createBalloonGroup(x, y, variant = "warm") {
        const g = createSvgEl("g", { transform: `translate(${x}, ${y})` });
        const inner = createSvgEl("g", { class: "lp-anim-float" });
        const c1 = variant === "sky" ? "#3B9ED8" : "#D97448";
        const c2 = variant === "sky" ? "#7ED4F7" : "#E9B44C";
        inner.appendChild(createSvgEl("polygon", { points: "-3,4 3,4 2,8 -2,8", fill: "#8C5230" }));
        inner.appendChild(createSvgEl("polygon", { points: "-8,-10 0,-18 0,-2 -4,0", fill: c1 }));
        inner.appendChild(createSvgEl("polygon", { points: "0,-18 8,-10 4,0 0,-2", fill: c2 }));
        inner.appendChild(createSvgEl("polygon", { points: "-4,-10 0,-18 4,-10 0,-2", fill: "#FAF6EE" }));
        g.appendChild(inner);
        return g;
    }

    // Moinho rural Low Poly
    function createWindmillGroup(x, y) {
        const g = createSvgEl("g", { transform: `translate(${x}, ${y})` });
        g.appendChild(createSvgEl("polygon", { points: "-7,4 8,4 11,7 -4,7", fill: "#242C30", opacity: "0.14" }));
        g.appendChild(createSvgEl("polygon", { points: "-5,4 -3,-11 0,-11 0,4", fill: "#FAF6EE" }));
        g.appendChild(createSvgEl("polygon", { points: "0,4 0,-11 3,-11 5,4", fill: "#DFD5C3" }));
        g.appendChild(createSvgEl("polygon", { points: "-4,-11 0,-17 4,-11", fill: "#C8643B" }));
        const blades = createSvgEl("g", { class: "lp-anim-windmill" });
        blades.appendChild(createSvgEl("polygon", { points: "-8,-10 8,-10 0,-12", fill: "#242C30" }));
        blades.appendChild(createSvgEl("polygon", { points: "-1,-18 1,-18 0,-2", fill: "#242C30" }));
        blades.appendChild(createSvgEl("polygon", { points: "-2,-10 0,-12 2,-10 0,-8", fill: "#E9B44C" }));
        g.appendChild(blades);
        return g;
    }

    // Vaquinha e Cavalinho rurais Low Poly
    function createAnimalGroup(x, y, kind = "cow") {
        const g = createSvgEl("g", { transform: `translate(${x}, ${y})` });
        g.appendChild(createSvgEl("polygon", { points: "-5,3 6,3 8,5 -3,5", fill: "#242C30", opacity: "0.14" }));
        const body = createSvgEl("g", { class: "lp-anim-animal" });
        if (kind === "cow") {
            body.appendChild(createSvgEl("polygon", { points: "-5,1 -5,-4 4,-4 4,1", fill: "#FAF6EE" }));
            body.appendChild(createSvgEl("polygon", { points: "-3,-4 0,-4 -1,-1 -4,-1", fill: "#242C30" }));
            body.appendChild(createSvgEl("polygon", { points: "3,-5 7,-4 6,-1 3,-2", fill: "#FAF6EE" }));
        } else {
            body.appendChild(createSvgEl("polygon", { points: "-5,1 -5,-4 4,-4 4,1", fill: "#B56D3B" }));
            body.appendChild(createSvgEl("polygon", { points: "2,-4 6,-9 8,-7 4,-2", fill: "#9B582C" }));
        }
        g.appendChild(body);
        return g;
    }

    // Carrinho miniatura Low Poly nas estradas
    function createMiniCarGroup(x, y, color = "#E9B44C") {
        const g = createSvgEl("g", { transform: `translate(${x}, ${y})` });
        g.appendChild(createSvgEl("polygon", { points: "-6,2 7,2 9,4 -4,4", fill: "#242C30", opacity: "0.18" }));
        g.appendChild(createSvgEl("polygon", { points: "-7,1 -7,-3 7,-3 7,1", fill: color }));
        g.appendChild(createSvgEl("polygon", { points: "-4,-3 -2,-6 3,-6 5,-3", fill: "#AEE8FF" }));
        g.appendChild(createSvgEl("circle", { cx: "-4", cy: "1.5", r: "1.6", fill: "#242C30" }));
        g.appendChild(createSvgEl("circle", { cx: "4", cy: "1.5", r: "1.6", fill: "#242C30" }));
        return g;
    }

    // Borboleta geométrica Low Poly
    function createButterflyGroup(x, y) {
        const g = createSvgEl("g", { transform: `translate(${x}, ${y})` });
        const inner = createSvgEl("g", { class: "lp-anim-butterfly" });
        inner.appendChild(createSvgEl("polygon", { points: "0,0 -5,-4 -4,1", fill: "#E9B44C" }));
        inner.appendChild(createSvgEl("polygon", { points: "0,0 5,-4 4,1", fill: "#FBE08B" }));
        inner.appendChild(createSvgEl("polygon", { points: "0,0 -3,3 -1,4", fill: "#D97448" }));
        inner.appendChild(createSvgEl("polygon", { points: "0,0 3,3 1,4", fill: "#D97448" }));
        g.appendChild(inner);
        return g;
    }

    // Popula todos os elementos decorativos 3D respeitando as posições das cidades
    function buildDecorProps(container, places) {
        const frag = document.createDocumentFragment();

        // Curvas topográficas sutis das grandes serras
        const contours = createSvgEl("g", {
            fill: "none",
            stroke: "#2B6A4A",
            "stroke-width": "1.1",
            "stroke-dasharray": "7 6",
            opacity: "0.20"
        });
        contours.appendChild(createSvgEl("ellipse", { cx: "560", cy: "390", rx: "82", ry: "130", transform: "rotate(-12 560 390)" }));
        contours.appendChild(createSvgEl("ellipse", { cx: "445", cy: "700", rx: "125", ry: "48", transform: "rotate(-8 445 700)" }));
        contours.appendChild(createSvgEl("ellipse", { cx: "315", cy: "590", rx: "72", ry: "40", transform: "rotate(10 315 590)" }));
        frag.appendChild(contours);

        // Montanhas principais das serras mineiras
        const mountains = [
            { x: 548, y: 382, s: 1.08, v: "rock" },   // Espinhaço / Cipó
            { x: 568, y: 398, s: 0.85, v: "green" },
            { x: 590, y: 446, s: 0.92, v: "rock" },   // Caraça
            { x: 274, y: 525, s: 1.02, v: "warm" },   // Serra da Canastra
            { x: 298, y: 540, s: 0.82, v: "green" },
            { x: 744, y: 505, s: 1.15, v: "rock" },   // Caparaó / Pico da Bandeira
            { x: 762, y: 522, s: 0.84, v: "green" },
            { x: 425, y: 695, s: 0.98, v: "green" },  // Mantiqueira
            { x: 472, y: 678, s: 0.90, v: "rock" },
            { x: 642, y: 205, s: 0.88, v: "warm" },   // Grão Mogol / Norte
            { x: 710, y: 342, s: 0.92, v: "rock" }    // Ibituruna / Rio Doce
        ];

        mountains.forEach((m) => {
            if (!isNearAnyPlace(m.x, m.y, places, 24)) {
                frag.appendChild(createMountainGroup(m.x, m.y, m.s, m.v));
            }
        });

        // Plantações rurais (Sul, Triângulo, Zona da Mata)
        const crops = [
            { x: 215, y: 422, r: -14 },
            { x: 356, y: 615, r: 10 },
            { x: 658, y: 552, r: -8 },
            { x: 418, y: 536, r: 12 }
        ];
        crops.forEach((c) => {
            if (!isNearAnyPlace(c.x, c.y, places, 28)) {
                frag.appendChild(createCropPatch(c.x, c.y, c.r));
            }
        });

        // Miniaturas de construções
        const buildings = [
            { x: 512, y: 492, k: "chapel" },
            { x: 238, y: 455, k: "cottage" },
            { x: 625, y: 586, k: "cottage" },
            { x: 444, y: 614, k: "chapel" }
        ];
        buildings.forEach((b) => {
            if (!isNearAnyPlace(b.x, b.y, places, 26)) {
                frag.appendChild(createMiniatureBuilding(b.x, b.y, b.k));
            }
        });

        // Cachoeiras cristalinas e barquinhos nas represas
        const waterfalls = [
            { x: 526, y: 368, s: 0.92 },
            { x: 290, y: 522, s: 0.92 }
        ];
        waterfalls.forEach((w) => {
            if (!isNearAnyPlace(w.x, w.y, places, 18)) {
                frag.appendChild(createWaterfallGroup(w.x, w.y, w.s));
            }
        });

        frag.appendChild(createBoatGroup(348, 560, 0.95)); // Lago de Furnas
        frag.appendChild(createBoatGroup(368, 294, 0.86)); // Três Marias
        frag.appendChild(createBalloonGroup(248, 245, "warm")); // Balão quente
        frag.appendChild(createBalloonGroup(716, 212, "sky"));  // Balão azul

        // Moinho, animaizinhos rurais, carrinhos e borboletas
        if (!isNearAnyPlace(206, 405, places, 22)) frag.appendChild(createWindmillGroup(206, 405));
        if (!isNearAnyPlace(258, 396, places, 20)) frag.appendChild(createAnimalGroup(258, 396, "cow"));
        if (!isNearAnyPlace(362, 464, places, 20)) frag.appendChild(createAnimalGroup(362, 464, "cow"));
        if (!isNearAnyPlace(422, 608, places, 20)) frag.appendChild(createAnimalGroup(422, 608, "horse"));
        if (!isNearAnyPlace(638, 512, places, 20)) frag.appendChild(createAnimalGroup(638, 512, "horse"));

        frag.appendChild(createMiniCarGroup(518, 398, "#E9B44C"));
        frag.appendChild(createMiniCarGroup(445, 588, "#3B9ED8"));
        frag.appendChild(createButterflyGroup(566, 362));
        frag.appendChild(createButterflyGroup(672, 496));

        // Árvores e pedras distribuídas de forma determinística e limpa
        const rng = mulberry32(991144);
        const treeCandidates = [
            { x: 495, y: 155, t: "cerrado" }, { x: 575, y: 175, t: "cerrado" },
            { x: 695, y: 245, t: "cerrado" }, { x: 415, y: 242, t: "cerrado" },
            { x: 325, y: 318, t: "cerrado" }, { x: 268, y: 356, t: "cerrado" },
            { x: 142, y: 418, t: "cerrado" }, { x: 196, y: 468, t: "lush" },
            { x: 256, y: 504, t: "lush" },    { x: 392, y: 492, t: "lush" },
            { x: 552, y: 418, t: "pine" },    { x: 628, y: 382, t: "lush" },
            { x: 688, y: 412, t: "lush" },    { x: 752, y: 455, t: "lush" },
            { x: 678, y: 518, t: "lush" },    { x: 622, y: 536, t: "lush" },
            { x: 578, y: 562, t: "lush" },    { x: 472, y: 635, t: "pine" },
            { x: 418, y: 662, t: "pine" },    { x: 368, y: 654, t: "pine" },
            { x: 455, y: 712, t: "pine" },    { x: 525, y: 665, t: "pine" }
        ];

        treeCandidates.forEach((tc) => {
            if (!isNearAnyPlace(tc.x, tc.y, places, 24)) {
                const s = 0.78 + rng() * 0.34;
                frag.appendChild(createTreeGroup(tc.x, tc.y, s, tc.t));
            }
        });

        const rockCandidates = [
            { x: 345, y: 248, k: "rock" }, { x: 515, y: 278, k: "rock" },
            { x: 652, y: 295, k: "bush" }, { x: 292, y: 432, k: "bush" },
            { x: 438, y: 446, k: "rock" }, { x: 604, y: 498, k: "rock" },
            { x: 332, y: 598, k: "bush" }, { x: 536, y: 602, k: "rock" }
        ];

        rockCandidates.forEach((rc) => {
            if (!isNearAnyPlace(rc.x, rc.y, places, 22)) {
                frag.appendChild(createRockOrBush(rc.x, rc.y, 0.85 + rng() * 0.25, rc.k));
            }
        });

        container.appendChild(frag);
    }

    // Expõe inicializador global para o lowpoly-app.js
    window.initLowPolyTerrain = function (places) {
        const meshGroup = document.getElementById("lp-terrain-mesh");
        const decorGroup = document.getElementById("lp-decor-layer");
        if (meshGroup && meshGroup.childElementCount === 0) {
            buildTerrainMesh(meshGroup);
        }
        if (decorGroup && decorGroup.childElementCount === 0) {
            buildDecorProps(decorGroup, places || []);
        }
    };
})();
