// =====================================================================
// MÓDULO: DISTRITO FEDERAL (DF)
// SVG Diorama 2.5D + Destinos Turísticos do DF (distCapital em km)
// =====================================================================

(function () {
    const DF_SVG_INNER = `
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
            <path id="df-outline-path" d="M 307.1,648.4 L 374.7,648.6 L 597.4,648.5 L 925,648.7 L 923.7,636.3 L 872.4,606.2 L 863.7,498.2 L 919.5,374.7 L 914.2,228.2 L 764.1,151.3 L 290.7,151.6 L 273.9,151.6 L 273.7,151.6 L 256.1,151.6 L 146.4,151.7 L 116,294.8 L 139.5,347.3 L 75,449.6 L 78.5,648.3 L 247,648.4 L 305.3,648.4 L 307.1,648.4 Z"/>
            <clipPath id="df-clip">
                <use href="#df-outline-path"/>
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
            <pattern id="df-terrain-grain" width="44" height="44" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="9" r="1.1" fill="#357A29" opacity="0.14"/>
                <circle cx="29" cy="14" r="0.9" fill="#FFFFFF" opacity="0.22"/>
                <circle cx="19" cy="31" r="1.2" fill="#357A29" opacity="0.12"/>
                <circle cx="38" cy="36" r="0.9" fill="#FFFFFF" opacity="0.18"/>
            </pattern>
            <symbol id="sym-tree-cerrado" viewBox="-14 -20 28 26">
                <ellipse cx="0.5" cy="3" rx="8" ry="2.2" fill="#2D241E" opacity="0.15"/>
                <path d="M 0,3 Q -2,-3 1,-8 M 0,-4 L -5,-9" fill="none" stroke="#6E4E34" stroke-width="2.2" stroke-linecap="round"/>
                <ellipse cx="-4.5" cy="-10.5" rx="5.5" ry="3.5" fill="#7CA846" stroke="#2D241E" stroke-width="1.1"/>
                <ellipse cx="3.5" cy="-12" rx="6.5" ry="3.8" fill="#90BA4E" stroke="#2D241E" stroke-width="1.1"/>
            </symbol>
            <symbol id="sym-mtn-green" viewBox="-26 -24 52 34">
                <ellipse cx="1" cy="5" rx="22" ry="5" fill="#2D241E" opacity="0.14"/>
                <path d="M -21,4 Q -11,-17 0,-19 Q 11,-17 21,4 Q 0,8 -21,4 Z" fill="#4C9A3D" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
            </symbol>
        </defs>

        <g id="ambient-clouds" pointer-events="none" aria-hidden="true">
            <g class="cloud-1" transform="translate(175, 100)">
                <path d="M 0,18 Q -12,18 -12,8 Q -12,-2 0,-2 Q 4,-14 18,-14 Q 32,-14 35,-2 Q 46,-2 46,8 Q 46,18 34,18 Z" fill="#FFFFFF" opacity="0.62" stroke="#2D241E" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
            <g class="cloud-2" transform="translate(765, 105)">
                <path d="M 0,15 Q -10,15 -10,6 Q -10,-2 0,-2 Q 3,-12 15,-12 Q 26,-12 29,-2 Q 38,-2 38,6 Q 38,15 28,15 Z" fill="#FFFFFF" opacity="0.54" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
            </g>
        </g>

        <g id="mg-3d-base">
            <use href="#df-outline-path" transform="translate(0, 22)" fill="none" stroke="#8CE9FA" stroke-width="76" stroke-linejoin="round" opacity="0.32"/>
            <use href="#df-outline-path" transform="translate(0, 22)" fill="none" stroke="#B7F4FF" stroke-width="40" stroke-linejoin="round" opacity="0.45"/>
            <use href="#df-outline-path" transform="translate(10, 44)" fill="rgba(45, 36, 30, 0.10)"/>
            <use href="#df-outline-path" transform="translate(0, 26)" fill="url(#mgDeepBase)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>
            <use href="#df-outline-path" transform="translate(0, 14)" fill="url(#mgExtrusion)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>

            <g id="mg-surface-group">
                <use href="#df-outline-path" fill="url(#mgSurface)" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
                <g clip-path="url(#df-clip)">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#df-terrain-grain)" opacity="0.9"/>

                    <!-- Lago Paranoá -->
                    <path d="M 520,330 Q 595,350 610,415 Q 595,465 545,455 Q 505,420 520,330 Z" fill="#38BDF8" stroke="#2D241E" stroke-width="2.5" opacity="0.88"/>

                    <!-- Eixos estilizados do Plano Piloto -->
                    <path d="M 415,400 L 535,400 M 475,335 Q 465,400 475,465" fill="none" stroke="#FDF6EC" stroke-width="5" stroke-linecap="round" opacity="0.65"/>

                    <use href="#sym-mtn-green" x="320" y="235" width="42" height="26"/>
                    <use href="#sym-tree-cerrado" x="260" y="490" width="26" height="24"/>
                    <use href="#sym-tree-cerrado" x="720" y="290" width="26" height="24"/>
                    <use href="#sym-tree-cerrado" x="670" y="510" width="26" height="24"/>
                </g>

                <g id="exploration-fog-layer" class="hidden" clip-path="url(#df-clip)" pointer-events="none">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#mgFogGrad)" mask="url(#exploration-fog-mask)"/>
                </g>

                <g id="illustrative-route-layer" class="hidden" pointer-events="none" aria-hidden="true">
                    <path id="illustrative-route-path" d="" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-dasharray="9 8" stroke-linecap="round" opacity="0.88"/>
                    <g id="animated-car" transform="translate(485, 500)">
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

                <use href="#df-outline-path" fill="none" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
            </g>
        </g>

        <g transform="translate(115, 680)" opacity="0.92">
            <circle cx="0" cy="0" r="32" fill="#FDF6EC" stroke="#2D241E" stroke-width="3"/>
            <polygon points="0,-22 5,-4 -5,-4" fill="#E04F3E" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="0,22 5,4 -5,4" fill="#6CC4E8" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="22,0 4,5 4,-5" fill="#F4B942" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="-22,0 -4,5 -4,-5" fill="#F4B942" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="0" cy="0" r="4" fill="#2D241E"/>
            <text x="0" y="-36" text-anchor="middle" font-family="Fredoka" font-size="12" font-weight="700" fill="#2D241E">N</text>
        </g>
    `;

    const DF_PLACES = [
        { id: "df-brasilia", state: "DF", name: "Brasília (Plano Piloto)", mapsQuery: "Esplanada dos Ministérios, Brasília, DF, Brasil", region: "Plano Piloto", distBH: 0, distCapital: 0, icon: "monument", priority: true, x: 38.25, y: 50.4, highlights: "Catedral Metropolitana, Congresso Nacional, Memorial JK e Torre de TV." },
        { id: "df-pontao-lago-sul", state: "DF", name: "Lago Paranoá / Pontão", mapsQuery: "Pontão do Lago Sul, Brasília, DF, Brasil", region: "Lago Paranoá", distBH: 8, distCapital: 8, icon: "beach", priority: true, x: 43.25, y: 52.4, highlights: "Orla gastronômica, Ponte JK, stand-up paddle e pôr do sol no lago." },
        { id: "df-ermida-dom-bosco", state: "DF", name: "Ermida Dom Bosco", mapsQuery: "Ermida Dom Bosco, Lago Sul, Brasília, DF, Brasil", region: "Lago Paranoá", distBH: 18, distCapital: 18, icon: "mirante", x: 46.25, y: 56.4, highlights: "Vista panorâmica de Brasília, pirâmide de Niemeyer e trilhas à beira do lago." },
        { id: "df-parque-nacional-agua-mineral", state: "DF", name: "Parque Nacional (Água Mineral)", mapsQuery: "Parque Nacional de Brasília, DF, Brasil", region: "Parques e Natureza", distBH: 12, distCapital: 12, icon: "thermal", priority: true, x: 34.25, y: 43.4, highlights: "Piscinas naturais de água mineral, trilhas de cerrado e macacos-prego." },
        { id: "df-jardim-botanico", state: "DF", name: "Jardim Botânico de Brasília", mapsQuery: "Jardim Botânico de Brasília, DF, Brasil", region: "Parques e Natureza", distBH: 20, distCapital: 20, icon: "museum", x: 47.25, y: 60.4, highlights: "Trilhas ecológicas, orquidário, casa de chá e mirante do cerrado." },
        { id: "df-torre-tv-digital", state: "DF", name: "Torre de TV Digital / Sobradinho", mapsQuery: "Torre de TV Digital, Brasília, DF, Brasil", region: "Região Norte", distBH: 24, distCapital: 24, icon: "mirante", x: 43.25, y: 37.4, highlights: "Flor do Cerrado projetada por Oscar Niemeyer com mirante 360°." },
        { id: "df-chapada-imperial", state: "DF", name: "Chapada Imperial", mapsQuery: "Chapada Imperial, Brazlândia, DF, Brasil", region: "Parques e Natureza", distBH: 52, distCapital: 52, icon: "waterfall", priority: true, x: 22.25, y: 38.4, highlights: "Mais de 30 cachoeiras preservadas, tirolesa e trilhas ecológicas." },
        { id: "df-salto-tororo", state: "DF", name: "Salto do Tororó", mapsQuery: "Cachoeira do Tororó, Brasília, DF, Brasil", region: "Região Sul", distBH: 35, distCapital: 35, icon: "waterfall", x: 48.25, y: 65.4, highlights: "Cachoeira de 18 metros no cerrado a poucos minutos do Plano Piloto." },
        { id: "df-catetinho", state: "DF", name: "Museu do Catetinho", mapsQuery: "Museu do Catetinho, Brasília, DF, Brasil", region: "Região Sul", distBH: 25, distCapital: 25, icon: "museum", x: 33.25, y: 64.4, highlights: "Primeira residência presidencial de JK durante a construção de Brasília." },
        { id: "df-planaltina", state: "DF", name: "Planaltina / Pedra Fundamental", mapsQuery: "Pedra Fundamental, Planaltina, DF, Brasil", region: "Região Leste", distBH: 42, distCapital: 42, icon: "church", x: 56.25, y: 41.4, highlights: "Centro histórico, Igreja de São Sebastião e marco da Pedra Fundamental." }
    ];

    registerStateModule("DF", {
        name: "Distrito Federal",
        capitalName: "Brasília",
        capitalShort: "DF",
        capitalCoords: { x: 38.25, y: 50.4 },
        defaultRegion: "Distrito Federal",
        svgInnerHtml: DF_SVG_INNER,
        places: DF_PLACES
    });
})();
