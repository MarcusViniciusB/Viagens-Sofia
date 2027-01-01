// =====================================================================
// MÓDULO DO ESTADO: MATO GROSSO DO SUL (MS)
// SVG Diorama 2.5D + Destinos Sul-Mato-Grossenses (distCapital em km)
// =====================================================================

(function () {
    const MS_SVG_INNER = `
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
            <path id="ms-outline-path" d="M 225,145 C 315,125 435,115 555,125 C 655,134 745,165 805,220 C 855,265 865,335 835,405 C 805,475 745,540 675,595 C 605,650 535,705 465,715 C 405,723 355,695 315,645 C 275,595 235,545 195,485 C 155,425 125,355 145,275 C 160,215 185,155 225,145 Z"/>
            <clipPath id="ms-clip">
                <use href="#ms-outline-path"/>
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
            <pattern id="ms-terrain-grain" width="44" height="44" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="9" r="1.1" fill="#357A29" opacity="0.14"/>
                <circle cx="29" cy="14" r="0.9" fill="#FFFFFF" opacity="0.22"/>
                <circle cx="19" cy="31" r="1.2" fill="#357A29" opacity="0.12"/>
                <circle cx="38" cy="36" r="0.9" fill="#FFFFFF" opacity="0.18"/>
            </pattern>
            <radialGradient id="msPantanalGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.42"/>
                <stop offset="100%" stop-color="#85CD66" stop-opacity="0"/>
            </radialGradient>
            <symbol id="sym-mtn-green" viewBox="-26 -24 52 34">
                <ellipse cx="1" cy="5" rx="22" ry="5" fill="#2D241E" opacity="0.14"/>
                <path d="M -21,4 Q -11,-17 0,-19 Q 11,-17 21,4 Q 0,8 -21,4 Z" fill="#4C9A3D" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
            </symbol>
            <symbol id="sym-tree-cerrado" viewBox="-14 -20 28 26">
                <ellipse cx="0.5" cy="3" rx="8" ry="2.2" fill="#2D241E" opacity="0.15"/>
                <path d="M 0,3 Q -2,-3 1,-8 M 0,-4 L -5,-9" fill="none" stroke="#6E4E34" stroke-width="2.2" stroke-linecap="round"/>
                <ellipse cx="-4.5" cy="-10.5" rx="5.5" ry="3.5" fill="#7CA846" stroke="#2D241E" stroke-width="1.1"/>
                <ellipse cx="3.5" cy="-12" rx="6.5" ry="3.8" fill="#90BA4E" stroke="#2D241E" stroke-width="1.1"/>
            </symbol>
            <symbol id="sym-tree-palm" viewBox="-12 -24 24 30">
                <ellipse cx="0" cy="3" rx="5" ry="1.8" fill="#2D241E" opacity="0.14"/>
                <path d="M 0,3 Q 2,-6 0,-15" fill="none" stroke="#8A6141" stroke-width="2" stroke-linecap="round"/>
                <path d="M 0,-15 Q -7,-18 -9,-12 M 0,-15 Q 7,-18 9,-12 M 0,-15 Q -5,-22 -2,-23 M 0,-15 Q 5,-22 3,-23" fill="none" stroke="#539E3F" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="0" cy="-15" r="2.2" fill="#7CC65E"/>
            </symbol>
        </defs>

        <g id="ambient-clouds" pointer-events="none" aria-hidden="true">
            <g class="cloud-1" transform="translate(175, 115)">
                <path d="M 0,18 Q -12,18 -12,8 Q -12,-2 0,-2 Q 4,-14 18,-14 Q 32,-14 35,-2 Q 46,-2 46,8 Q 46,18 34,18 Z" fill="#FFFFFF" opacity="0.62" stroke="#2D241E" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
        </g>

        <g id="mg-3d-base">
            <use href="#ms-outline-path" transform="translate(0, 22)" fill="none" stroke="#8CE9FA" stroke-width="76" stroke-linejoin="round" opacity="0.32"/>
            <use href="#ms-outline-path" transform="translate(0, 22)" fill="none" stroke="#B7F4FF" stroke-width="40" stroke-linejoin="round" opacity="0.45"/>
            <use href="#ms-outline-path" transform="translate(10, 44)" fill="rgba(45, 36, 30, 0.10)"/>
            <use href="#ms-outline-path" transform="translate(0, 26)" fill="url(#mgDeepBase)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>
            <use href="#ms-outline-path" transform="translate(0, 14)" fill="url(#mgExtrusion)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>

            <g id="mg-surface-group">
                <use href="#ms-outline-path" fill="url(#mgSurface)" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
                <g clip-path="url(#ms-clip)">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#ms-terrain-grain)" opacity="0.9"/>
                    <ellipse cx="265" cy="315" rx="145" ry="135" fill="url(#msPantanalGrad)"/>

                    <!-- Rios Paraguai, Aquidauana e Paraná -->
                    <path class="map-river-main" d="M 185,225 Q 205,335 215,435 T 235,515" fill="none" stroke="#38BDF8" stroke-width="7" stroke-linecap="round" opacity="0.82"/>
                    <path class="map-river-shine" d="M 185,225 Q 205,335 215,435 T 235,515" fill="none" stroke="#E0F2FE" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
                    <path class="map-river-sec" d="M 525,385 Q 405,395 295,365 T 205,355" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round" opacity="0.72"/>

                    <use href="#sym-mtn-green" x="315" y="455" width="42" height="26"/>
                    <use href="#sym-mtn-green" x="435" y="345" width="40" height="25"/>
                    <use href="#sym-tree-palm" x="235" y="295" width="20" height="24"/>
                    <use href="#sym-tree-cerrado" x="595" y="315" width="26" height="24"/>
                    <use href="#sym-tree-cerrado" x="475" y="575" width="26" height="24"/>
                </g>

                <g id="exploration-fog-layer" class="hidden" clip-path="url(#ms-clip)" pointer-events="none">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#mgFogGrad)" mask="url(#exploration-fog-mask)"/>
                </g>

                <g id="illustrative-route-layer" class="hidden" pointer-events="none" aria-hidden="true">
                    <path id="illustrative-route-path" d="" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-dasharray="9 8" stroke-linecap="round" opacity="0.88"/>
                    <g id="animated-car" transform="translate(515, 425)">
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

                <use href="#ms-outline-path" fill="none" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
            </g>
        </g>

        <g transform="translate(135, 650)" opacity="0.92">
            <circle cx="0" cy="0" r="34" fill="#FDF6EC" stroke="#2D241E" stroke-width="3"/>
            <polygon points="0,-24 6,-4 -6,-4" fill="#E04F3E" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="0,24 6,4 -6,4" fill="#6CC4E8" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="24,0 4,6 4,-6" fill="#F4B942" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="-24,0 -4,6 -4,-6" fill="#F4B942" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="0" cy="0" r="4.5" fill="#2D241E"/>
            <text x="0" y="-39" text-anchor="middle" font-family="Fredoka" font-size="13" font-weight="700" fill="#2D241E">N</text>
        </g>
    `;

    const MS_PLACES = [
        // Capital & Centro
        { id: "ms-campo-grande", state: "MS", name: "Campo Grande", mapsQuery: "Campo Grande, MS, Brasil", region: "Campo Grande e Centro", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 51.5, y: 42.5, highlights: "Parque das Nações Indígenas, Bioparque Pantanal, Feira Central e araras-canindé." },
        { id: "ms-aquidauana", state: "MS", name: "Aquidauana / Piraputanga", mapsQuery: "Piraputanga, Aquidauana, MS, Brasil", region: "Campo Grande e Centro", distBH: 140, distCapital: 140, icon: "mountain", x: 39.5, y: 42.5, highlights: "Estrada Parque de Piraputanga, Morro do Paxixi e cânions." },

        // Serra da Bodoquena & Bonito
        { id: "ms-bonito", state: "MS", name: "Bonito", mapsQuery: "Bonito, MS, Brasil", region: "Bonito e Bodoquena", distBH: 295, distCapital: 295, icon: "waterfall", priority: true, x: 30.5, y: 54.5, highlights: "Gruta do Lago Azul, Rio Sucuri, Abismo Anhumas e flutuação em águas cristalinas." },
        { id: "ms-jardim", state: "MS", name: "Jardim / Buraco das Araras", mapsQuery: "Buraco das Araras, Jardim, MS, Brasil", region: "Bonito e Bodoquena", distBH: 235, distCapital: 235, icon: "cave", priority: true, x: 35.5, y: 58.5, highlights: "Recanto Ecológico Rio da Prata, Lagoa Misteriosa e Buraco das Araras." },
        { id: "ms-bodoquena", state: "MS", name: "Bodoquena / Boca da Onça", mapsQuery: "Boca da Onça, Bodoquena, MS, Brasil", region: "Bonito e Bodoquena", distBH: 265, distCapital: 265, icon: "waterfall", priority: true, x: 30.5, y: 47.5, highlights: "Cachoeira Boca da Onça (156m), Parque Nacional da Serra da Bodoquena." },

        // Pantanal Sul
        { id: "ms-corumba", state: "MS", name: "Corumbá / Estrada Parque", mapsQuery: "Corumbá, MS, Brasil", region: "Pantanal Sul", distBH: 425, distCapital: 425, icon: "beach", priority: true, x: 19.5, y: 34.5, highlights: "Capital do Pantanal, Rio Paraguai, Casario do Porto e Estrada Parque." },
        { id: "ms-miranda", state: "MS", name: "Miranda", mapsQuery: "Miranda, MS, Brasil", region: "Pantanal Sul", distBH: 205, distCapital: 205, icon: "train", priority: true, x: 31.5, y: 41.5, highlights: "Fazenda San Francisco, Trem do Pantanal e safári pantaneiro." },

        // Norte & Bolsão
        { id: "ms-costa-rica", state: "MS", name: "Costa Rica", mapsQuery: "Parque Estadual das Nascentes do Rio Taquari, Costa Rica, MS, Brasil", region: "Norte e Bolsão", distBH: 335, distCapital: 335, icon: "canyon", priority: true, x: 64.5, y: 21.5, highlights: "Capital dos Esportes de Aventura, Salto do Sucuriú e cânions." },
        { id: "ms-coxim", state: "MS", name: "Coxim", mapsQuery: "Coxim, MS, Brasil", region: "Norte e Bolsão", distBH: 255, distCapital: 255, icon: "waterfall", x: 50.5, y: 21.5, highlights: "Capital do Peixe, Rio Taquari e cachoeiras." },
        { id: "ms-tres-lagoas", state: "MS", name: "Três Lagoas", mapsQuery: "Três Lagoas, MS, Brasil", region: "Norte e Bolsão", distBH: 325, distCapital: 325, icon: "city", x: 76.5, y: 41.5, highlights: "Lagoa Maior, Balneário Municipal e Rio Paraná." },

        // Sul & Fronteira
        { id: "ms-dourados", state: "MS", name: "Dourados", mapsQuery: "Dourados, MS, Brasil", region: "Sul e Fronteira", distBH: 230, distCapital: 230, icon: "city", x: 48.5, y: 63.5, highlights: "Parque Antenor Martins, Museu Histórico e cultura fronteiriça." },
        { id: "ms-ponta-pora", state: "MS", name: "Ponta Porã", mapsQuery: "Ponta Porã, MS, Brasil", region: "Sul e Fronteira", distBH: 325, distCapital: 325, icon: "city", x: 40.5, y: 71.5, highlights: "Fronteira aberta com Pedro Juan Caballero (Paraguai) e Parque dos Ervais." }
    ];

    registerStateModule("MS", {
        name: "Mato Grosso do Sul",
        capitalName: "Campo Grande",
        capitalShort: "MS",
        capitalCoords: { x: 51.5, y: 42.5 },
        defaultRegion: "Mato Grosso do Sul",
        svgInnerHtml: MS_SVG_INNER,
        places: MS_PLACES
    });
})();
