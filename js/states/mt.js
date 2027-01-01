// =====================================================================
// MÓDULO DO ESTADO: MATO GROSSO (MT)
// SVG Diorama 2.5D + Destinos Turísticos Mato-Grossenses (distCapital em km)
// =====================================================================

(function () {
    const MT_SVG_INNER = `
        <defs>
            <linearGradient id="mgSurface" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#A8E685"/>
                <stop offset="45%" stop-color="#85CD66"/>
                <stop offset="100%" stop-color="#64B24E"/>
            </linearGradient>
            <linearGradient id="mgExtrusion" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#D4744A"/>
                <stop offset="100%" stop-color="#9E4A2B"/>
            </linearGradient>
            <linearGradient id="mgDeepBase" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#8A3E22"/>
                <stop offset="100%" stop-color="#692D17"/>
            </linearGradient>
            <path id="mt-outline-path" d="M 180,145 C 265,115 375,110 495,120 C 605,130 715,140 795,175 C 855,202 875,260 865,335 C 855,415 845,495 815,575 C 785,650 725,695 635,705 C 545,715 445,715 355,700 C 275,686 205,655 165,595 C 125,535 120,455 135,375 C 150,295 130,215 180,145 Z"/>
            <clipPath id="mt-clip">
                <use href="#mt-outline-path"/>
            </clipPath>
            <radialGradient id="fog-clear-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="black" stop-opacity="1"/>
                <stop offset="62%" stop-color="black" stop-opacity="0.88"/>
                <stop offset="100%" stop-color="black" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="mgFogGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#4B5563" stop-opacity="0.68"/>
                <stop offset="50%" stop-color="#374151" stop-opacity="0.62"/>
                <stop offset="100%" stop-color="#4B5563" stop-opacity="0.68"/>
            </linearGradient>
            <mask id="exploration-fog-mask">
                <rect x="0" y="0" width="1000" height="800" fill="white"/>
                <g id="exploration-clear-spots"></g>
            </mask>
            <pattern id="mt-terrain-grain" width="44" height="44" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="9" r="1.1" fill="#357A29" opacity="0.14"/>
                <circle cx="29" cy="14" r="0.9" fill="#FFFFFF" opacity="0.22"/>
                <circle cx="19" cy="31" r="1.2" fill="#357A29" opacity="0.12"/>
                <circle cx="38" cy="36" r="0.9" fill="#FFFFFF" opacity="0.18"/>
            </pattern>
            <radialGradient id="mtAmazoniaGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#3B8E3A" stop-opacity="0.45"/>
                <stop offset="100%" stop-color="#85CD66" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="mtPantanalGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#64B24E" stop-opacity="0"/>
            </radialGradient>
            <symbol id="sym-chapada" viewBox="-32 -20 64 30">
                <ellipse cx="1" cy="5" rx="28" ry="4.8" fill="#2D241E" opacity="0.14"/>
                <path d="M -26,4 L -18,-11 Q -16,-13 -12,-13 L 12,-13 Q 16,-13 18,-11 L 26,4 Q 0,7 -26,4 Z" fill="#B68E65" stroke="#2D241E" stroke-width="1.4" stroke-linejoin="round"/>
                <path d="M -17,-10.5 Q 0,-14.5 17,-10.5 Q 0,-8 -17,-10.5 Z" fill="#9DD46B" stroke="#2D241E" stroke-width="1.1" stroke-linejoin="round"/>
            </symbol>
            <symbol id="sym-tree-lush" viewBox="-14 -22 28 28">
                <ellipse cx="0.5" cy="3" rx="9" ry="2.6" fill="#2D241E" opacity="0.18"/>
                <rect x="-1.8" y="-5" width="3.6" height="8" rx="1" fill="#6E472D" stroke="#2D241E" stroke-width="1"/>
                <circle cx="-4.5" cy="-9.5" r="5.5" fill="#37802E" stroke="#2D241E" stroke-width="1.1"/>
                <circle cx="4.5" cy="-9.5" r="5.5" fill="#37802E" stroke="#2D241E" stroke-width="1.1"/>
                <circle cx="0" cy="-13" r="6.8" fill="#4AA13E" stroke="#2D241E" stroke-width="1.2"/>
            </symbol>
            <symbol id="sym-tree-cerrado" viewBox="-14 -20 28 26">
                <ellipse cx="0.5" cy="3" rx="8" ry="2.2" fill="#2D241E" opacity="0.15"/>
                <path d="M 0,3 Q -2,-3 1,-8 M 0,-4 L -5,-9" fill="none" stroke="#6E4E34" stroke-width="2.2" stroke-linecap="round"/>
                <ellipse cx="-4.5" cy="-10.5" rx="5.5" ry="3.5" fill="#7CA846" stroke="#2D241E" stroke-width="1.1"/>
                <ellipse cx="3.5" cy="-12" rx="6.5" ry="3.8" fill="#90BA4E" stroke="#2D241E" stroke-width="1.1"/>
            </symbol>
        </defs>

        <g id="ambient-clouds" pointer-events="none" aria-hidden="true">
            <g class="cloud-1" transform="translate(155, 110)">
                <path d="M 0,18 Q -12,18 -12,8 Q -12,-2 0,-2 Q 4,-14 18,-14 Q 32,-14 35,-2 Q 46,-2 46,8 Q 46,18 34,18 Z" fill="#FFFFFF" opacity="0.62" stroke="#2D241E" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
        </g>

        <g id="mg-3d-base">
            <use href="#mt-outline-path" transform="translate(0, 22)" fill="none" stroke="#8CE9FA" stroke-width="76" stroke-linejoin="round" opacity="0.32"/>
            <use href="#mt-outline-path" transform="translate(0, 22)" fill="none" stroke="#B7F4FF" stroke-width="40" stroke-linejoin="round" opacity="0.45"/>
            <use href="#mt-outline-path" transform="translate(10, 44)" fill="rgba(45, 36, 30, 0.10)"/>
            <use href="#mt-outline-path" transform="translate(0, 26)" fill="url(#mgDeepBase)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>
            <use href="#mt-outline-path" transform="translate(0, 14)" fill="url(#mgExtrusion)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>

            <g id="mg-surface-group">
                <use href="#mt-outline-path" fill="url(#mgSurface)" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
                <g clip-path="url(#mt-clip)">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#mt-terrain-grain)" opacity="0.9"/>
                    <ellipse cx="480" cy="220" rx="280" ry="110" fill="url(#mtAmazoniaGrad)"/>
                    <ellipse cx="360" cy="610" rx="180" ry="95" fill="url(#mtPantanalGrad)"/>

                    <!-- Rios Cuiabá, Xingu e Araguaia -->
                    <path class="map-river-main" d="M 465,455 Q 425,535 375,615 T 345,675" fill="none" stroke="#38BDF8" stroke-width="7" stroke-linecap="round" opacity="0.82"/>
                    <path class="map-river-shine" d="M 465,455 Q 425,535 375,615 T 345,675" fill="none" stroke="#E0F2FE" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
                    <path class="map-river-sec" d="M 605,345 Q 615,255 625,165" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round" opacity="0.72"/>

                    <use href="#sym-chapada" x="495" y="455" width="54" height="26"/>
                    <use href="#sym-chapada" x="705" y="495" width="50" height="24"/>
                    <use href="#sym-tree-lush" x="395" y="195" width="24" height="24"/>
                    <use href="#sym-tree-lush" x="545" y="185" width="24" height="24"/>
                    <use href="#sym-tree-cerrado" x="285" y="455" width="26" height="24"/>
                    <use href="#sym-tree-cerrado" x="635" y="415" width="26" height="24"/>
                </g>

                <g id="exploration-fog-layer" class="hidden" clip-path="url(#mt-clip)" pointer-events="none">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#mgFogGrad)" mask="url(#exploration-fog-mask)"/>
                </g>

                <g id="illustrative-route-layer" class="hidden" pointer-events="none" aria-hidden="true">
                    <path id="illustrative-route-path" d="" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-dasharray="9 8" stroke-linecap="round" opacity="0.88"/>
                    <g id="animated-car" transform="translate(465, 575)">
                        <polygon class="car-headlight" points="14,-5 42,-16 42,6" fill="#FDE68A" opacity="0"/>
                        <ellipse cx="0" cy="5.5" rx="14" ry="3.2" fill="#2D241E" opacity="0.28"/>
                        <path d="M -13,2 L -13,-3 Q -13,-6 -8,-6 L -5,-6 L -1.5,-11.5 L 6.5,-11.5 L 9.5,-6 L 12,-6 Q 15,-6 15,-1.5 L 15,2 Z" fill="#E04F3E" stroke="#2D241E" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M -3.5,-6 L -1,-9.5 L 5.5,-9.5 L 8,-6 Z" fill="#BCEBFF" stroke="#2D241E" stroke-width="1.3"/>
                        <circle cx="13.5" cy="-2" r="2" fill="#FDE68A" stroke="#2D241E" stroke-width="1"/>
                        <circle cx="-7.5" cy="4" r="3.4" fill="#2D241E"/>
                        <circle cx="-7.5" cy="4" r="1.4" fill="#FDF6EC"/>
                        <circle cx="8" cy="4" r="3.4" fill="#2D241E"/>
                        <circle cx="8" cy="4" r="1.4" fill="#FDF6EC"/>
                    </g>
                </g>

                <use href="#mt-outline-path" fill="none" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
            </g>
        </g>

        <g transform="translate(135, 680)" opacity="0.92">
            <circle cx="0" cy="0" r="34" fill="#FDF6EC" stroke="#2D241E" stroke-width="3"/>
            <polygon points="0,-24 6,-4 -6,-4" fill="#E04F3E" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="0,24 6,4 -6,4" fill="#6CC4E8" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="24,0 4,6 4,-6" fill="#F4B942" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="-24,0 -4,6 -4,-6" fill="#F4B942" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="0" cy="0" r="4.5" fill="#2D241E"/>
            <text x="0" y="-39" text-anchor="middle" font-family="Fredoka" font-size="13" font-weight="700" fill="#2D241E">N</text>
        </g>
    `;

    const MT_PLACES = [
        // Baixada Cuiabana & Chapada
        { id: "mt-cuiaba", state: "MT", name: "Cuiabá", mapsQuery: "Cuiabá, MT, Brasil", region: "Cuiabá e Chapada", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 46.5, y: 65.5, highlights: "Orla do Porto, Parque Mãe Bonifácia, Museu do Rio e culinária pantaneira." },
        { id: "mt-chapada-dos-guimaraes", state: "MT", name: "Chapada dos Guimarães", mapsQuery: "Chapada dos Guimarães, MT, Brasil", region: "Cuiabá e Chapada", distBH: 68, distCapital: 68, icon: "canyon", priority: true, x: 51.5, y: 63.5, highlights: "Véu de Noiva, Cidade de Pedra, Morro de São Jerônimo e Portão do Inferno." },
        { id: "mt-nobres", state: "MT", name: "Nobres / Bom Jardim", mapsQuery: "Vila Bom Jardim, Nobres, MT, Brasil", region: "Cuiabá e Chapada", distBH: 145, distCapital: 145, icon: "waterfall", priority: true, x: 45.5, y: 54.5, highlights: "Aquário Encantado, Rio Triste, Lagoa das Araras e flutuação em águas cristalinas." },
        { id: "mt-jaciara", state: "MT", name: "Jaciara", mapsQuery: "Jaciara, MT, Brasil", region: "Cuiabá e Chapada", distBH: 145, distCapital: 145, icon: "waterfall", x: 56.5, y: 68.5, highlights: "Cachoeira da Fumaça, Vale das Águas Quentes e rafting." },

        // Pantanal Norte
        { id: "mt-pocone", state: "MT", name: "Poconé / Transpantaneira", mapsQuery: "Transpantaneira, Poconé, MT, Brasil", region: "Pantanal Norte", distBH: 105, distCapital: 105, icon: "mirante", priority: true, x: 40.5, y: 73.5, highlights: "Portal do Pantanal, Estrada Parque Transpantaneira e safári fotográfico." },
        { id: "mt-porto-jofre", state: "MT", name: "Porto Jofre", mapsQuery: "Porto Jofre, Poconé, MT, Brasil", region: "Pantanal Norte", distBH: 250, distCapital: 250, icon: "beach", priority: true, x: 38.5, y: 81.5, highlights: "Encontro dos Rios Cuiabá e Piquiri, habitat das onças-pintadas." },
        { id: "mt-caceres", state: "MT", name: "Cáceres", mapsQuery: "Cáceres, MT, Brasil", region: "Pantanal Norte", distBH: 220, distCapital: 220, icon: "city", x: 28.5, y: 72.5, highlights: "Festival Internacional de Pesca, Dolina Água Milagrosa e Rio Paraguai." },

        // Leste & Araguaia
        { id: "mt-barra-do-garcas", state: "MT", name: "Barra do Garças / Serra do Roncador", mapsQuery: "Barra do Garças, MT, Brasil", region: "Leste e Araguaia", distBH: 515, distCapital: 515, icon: "mountain", priority: true, x: 74.5, y: 65.5, highlights: "Parque Estadual da Serra Azul, águas quentes e misticismo da Serra do Roncador." },
        { id: "mt-rondonopolis", state: "MT", name: "Rondonópolis", mapsQuery: "Rondonópolis, MT, Brasil", region: "Leste e Araguaia", distBH: 215, distCapital: 215, icon: "city", x: 58.5, y: 76.5, highlights: "Horto Florestal, Rio Vermelho e Cidade de Pedra." },

        // Médio-Norte & Amazônia
        { id: "mt-alta-floresta", state: "MT", name: "Alta Floresta / Cristalino", mapsQuery: "Alta Floresta, MT, Brasil", region: "Amazônia Mato-Grossense", distBH: 800, distCapital: 800, icon: "mountain", priority: true, x: 46.5, y: 21.5, highlights: "Reserva Particular do Cristalino, observação de aves e Rio Teles Pires." },
        { id: "mt-sinop", state: "MT", name: "Sinop", mapsQuery: "Sinop, MT, Brasil", region: "Amazônia Mato-Grossense", distBH: 500, distCapital: 500, icon: "city", x: 50.5, y: 34.5, highlights: "Parque Florestal, Praia do Cortado e Catedral Sagrado Coração." },
        { id: "mt-sorriso", state: "MT", name: "Sorriso", mapsQuery: "Sorriso, MT, Brasil", region: "Amazônia Mato-Grossense", distBH: 420, distCapital: 420, icon: "city", x: 48.5, y: 41.5, highlights: "Parque Ecológico Claudino Francio e Salto Magessi." },

        // Oeste
        { id: "mt-tangara-da-serra", state: "MT", name: "Tangará da Serra", mapsQuery: "Salto das Nuvens, Tangará da Serra, MT, Brasil", region: "Oeste", distBH: 245, distCapital: 245, icon: "waterfall", x: 30.5, y: 55.5, highlights: "Salto das Nuvens, Salto Maciel e Serra de Tapirapuã." },
        { id: "mt-vila-bela", state: "MT", name: "Vila Bela da Santíssima Trindade", mapsQuery: "Cachoeira do Jatobá, Vila Bela da Santíssima Trindade, MT, Brasil", region: "Oeste", distBH: 525, distCapital: 525, icon: "waterfall", priority: true, x: 18.5, y: 61.5, highlights: "Primeira capital de MT, Ruínas da Matriz e Cachoeira do Jatobá (252m)." }
    ];

    registerStateModule("MT", {
        name: "Mato Grosso",
        capitalName: "Cuiabá",
        capitalShort: "MT",
        capitalCoords: { x: 46.5, y: 65.5 },
        defaultRegion: "Mato Grosso",
        svgInnerHtml: MT_SVG_INNER,
        places: MT_PLACES
    });
})();
