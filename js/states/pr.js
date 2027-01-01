// =====================================================================
// MÓDULO DO ESTADO: PARANÁ (PR)
// SVG Diorama 2.5D + Destinos Turísticos Paranaenses (distCapital em km)
// =====================================================================

(function () {
    const PR_SVG_INNER = `
        <defs>
            <linearGradient id="mgSurface" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#9EE282"/>
                <stop offset="45%" stop-color="#7EC965"/>
                <stop offset="100%" stop-color="#61B04D"/>
            </linearGradient>
            <linearGradient id="mgExtrusion" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#D4744A"/>
                <stop offset="100%" stop-color="#9E4A2B"/>
            </linearGradient>
            <linearGradient id="mgDeepBase" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#8A3E22"/>
                <stop offset="100%" stop-color="#692D17"/>
            </linearGradient>
            <path id="pr-outline-path" d="M 140,425 C 155,345 180,270 220,210 C 260,150 325,120 405,125 C 485,130 565,148 645,170 C 715,190 775,235 815,295 C 855,355 885,425 895,495 C 902,545 875,585 835,610 C 790,635 735,642 675,650 C 605,660 530,665 455,655 C 380,645 305,625 235,605 C 175,588 125,575 118,530 C 112,490 128,460 140,425 Z"/>
            <clipPath id="pr-clip">
                <use href="#pr-outline-path"/>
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
            <pattern id="pr-terrain-grain" width="44" height="44" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="9" r="1.1" fill="#357A29" opacity="0.14"/>
                <circle cx="29" cy="14" r="0.9" fill="#FFFFFF" opacity="0.22"/>
                <circle cx="19" cy="31" r="1.2" fill="#357A29" opacity="0.12"/>
                <circle cx="38" cy="36" r="0.9" fill="#FFFFFF" opacity="0.18"/>
                <path d="M 12,21 Q 14,18 16,21" fill="none" stroke="#357A29" stroke-width="1" stroke-linecap="round" opacity="0.14"/>
            </pattern>
            <radialGradient id="prSerraGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#4A9B3B" stop-opacity="0.42"/>
                <stop offset="100%" stop-color="#61B04D" stop-opacity="0"/>
            </radialGradient>
            <symbol id="sym-mtn-green" viewBox="-26 -24 52 34">
                <ellipse cx="1" cy="5" rx="22" ry="5" fill="#2D241E" opacity="0.14"/>
                <path d="M -21,4 Q -11,-17 0,-19 Q 11,-17 21,4 Q 0,8 -21,4 Z" fill="#4C9A3D" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M -20,4 Q -10,-16 0,-18.5 Q -3,-5 -1,5.5 Q -11,6 -20,4 Z" fill="#6BBF59"/>
            </symbol>
            <symbol id="sym-mtn-twin" viewBox="-34 -26 68 36">
                <ellipse cx="2" cy="5" rx="30" ry="5.5" fill="#2D241E" opacity="0.14"/>
                <path d="M -28,4 Q -18,-14 -9,-16 Q 0,-14 7,4 Z" fill="#49933B" stroke="#2D241E" stroke-width="1.4" stroke-linejoin="round"/>
                <path d="M -8,5 Q 3,-20 13,-22 Q 23,-20 30,5 Q 11,8 -8,5 Z" fill="#3F8533" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
            </symbol>
            <symbol id="sym-tree-araucaria" viewBox="-14 -26 28 32">
                <ellipse cx="0.5" cy="3" rx="6.5" ry="2.2" fill="#2D241E" opacity="0.16"/>
                <line x1="0" y1="3" x2="0" y2="-16" stroke="#2D241E" stroke-width="2.4" stroke-linecap="round"/>
                <line x1="0" y1="3" x2="0" y2="-16" stroke="#85583A" stroke-width="1.3" stroke-linecap="round"/>
                <ellipse cx="0" cy="-17.5" rx="10.5" ry="3.8" fill="#3D8A33" stroke="#2D241E" stroke-width="1.1"/>
            </symbol>
            <symbol id="sym-tree-lush" viewBox="-14 -22 28 28">
                <ellipse cx="0.5" cy="3" rx="9" ry="2.6" fill="#2D241E" opacity="0.18"/>
                <rect x="-1.8" y="-5" width="3.6" height="8" rx="1" fill="#6E472D" stroke="#2D241E" stroke-width="1"/>
                <circle cx="-4.5" cy="-9.5" r="5.5" fill="#37802E" stroke="#2D241E" stroke-width="1.1"/>
                <circle cx="4.5" cy="-9.5" r="5.5" fill="#37802E" stroke="#2D241E" stroke-width="1.1"/>
                <circle cx="0" cy="-13" r="6.8" fill="#4AA13E" stroke="#2D241E" stroke-width="1.2"/>
            </symbol>
            <symbol id="sym-tree-palm" viewBox="-12 -24 24 30">
                <ellipse cx="0" cy="3" rx="5" ry="1.8" fill="#2D241E" opacity="0.14"/>
                <path d="M 0,3 Q 2,-6 0,-15" fill="none" stroke="#8A6141" stroke-width="2" stroke-linecap="round"/>
                <path d="M 0,-15 Q -7,-18 -9,-12 M 0,-15 Q 7,-18 9,-12 M 0,-15 Q -5,-22 -2,-23 M 0,-15 Q 5,-22 3,-23" fill="none" stroke="#539E3F" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="0" cy="-15" r="2.2" fill="#7CC65E"/>
            </symbol>
            <symbol id="sym-sailboat" viewBox="-16 -22 32 28">
                <ellipse cx="0" cy="4" rx="13" ry="3" fill="#0284C7" opacity="0.25"/>
                <path d="M -11,1 L 11,1 L 7,6 L -7,6 Z" fill="#C8643B" stroke="#2D241E" stroke-width="1.3" stroke-linejoin="round"/>
                <line x1="0" y1="1" x2="0" y2="-18" stroke="#2D241E" stroke-width="1.6"/>
                <polygon points="0,-17 10,-3 0,-3" fill="#FDF6EC" stroke="#2D241E" stroke-width="1.2" stroke-linejoin="round"/>
                <polygon points="-1,-14 -8,-3 -1,-3" fill="#FDE68A" stroke="#2D241E" stroke-width="1.1" stroke-linejoin="round"/>
            </symbol>
        </defs>

        <!-- Nuvens Flutuantes -->
        <g id="ambient-clouds" pointer-events="none" aria-hidden="true">
            <g class="cloud-1" transform="translate(175, 130)">
                <path d="M 0,18 Q -12,18 -12,8 Q -12,-2 0,-2 Q 4,-14 18,-14 Q 32,-14 35,-2 Q 46,-2 46,8 Q 46,18 34,18 Z" fill="#FFFFFF" opacity="0.62" stroke="#2D241E" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
            <g class="cloud-2" transform="translate(765, 145)">
                <path d="M 0,15 Q -10,15 -10,6 Q -10,-2 0,-2 Q 3,-12 15,-12 Q 26,-12 29,-2 Q 38,-2 38,6 Q 38,15 28,15 Z" fill="#FFFFFF" opacity="0.54" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
            </g>
        </g>

        <!-- BASE 2.5D DO ESTADO DO PARANÁ -->
        <g id="mg-3d-base">
            <use href="#pr-outline-path" transform="translate(0, 22)" fill="none" stroke="#8CE9FA" stroke-width="76" stroke-linejoin="round" opacity="0.38"/>
            <use href="#pr-outline-path" transform="translate(0, 22)" fill="none" stroke="#B7F4FF" stroke-width="40" stroke-linejoin="round" opacity="0.52"/>
            <use href="#pr-outline-path" transform="translate(0, 24)" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-dasharray="28 18" stroke-linecap="round" stroke-linejoin="round" class="sea-foam-ring" opacity="0.78"/>

            <use href="#sym-sailboat" x="910" y="535" width="26" height="22"/>
            <use href="#sym-sailboat" x="875" y="625" width="24" height="21"/>

            <use href="#pr-outline-path" transform="translate(10, 44)" fill="rgba(45, 36, 30, 0.10)"/>
            <use href="#pr-outline-path" transform="translate(0, 26)" fill="url(#mgDeepBase)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>
            <use href="#pr-outline-path" transform="translate(0, 14)" fill="url(#mgExtrusion)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>

            <g id="mg-surface-group">
                <use href="#pr-outline-path" fill="url(#mgSurface)" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
                <g clip-path="url(#pr-clip)">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#pr-terrain-grain)" opacity="0.9"/>
                    <ellipse cx="745" cy="485" rx="145" ry="135" fill="url(#prSerraGrad)"/>

                    <!-- Faixa de Areia do Litoral Paranaense -->
                    <path d="M 885,465 Q 892,525 855,585" fill="none" stroke="#FDE68A" stroke-width="13" stroke-linecap="round" opacity="0.78"/>

                    <!-- Rios Iguaçu e Ivaí -->
                    <path class="map-river-main" d="M 760,545 Q 580,555 415,540 T 135,515" fill="none" stroke="#38BDF8" stroke-width="7.5" stroke-linecap="round" opacity="0.82"/>
                    <path class="map-river-shine" d="M 760,545 Q 580,555 415,540 T 135,515" fill="none" stroke="#E0F2FE" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
                    <path class="map-river-sec" d="M 555,415 Q 430,360 325,315 T 195,255" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round" opacity="0.72"/>

                    <!-- Araucárias, Serra do Mar e Vegetação -->
                    <use href="#sym-mtn-twin" x="775" y="475" width="50" height="28"/>
                    <use href="#sym-mtn-green" x="675" y="410" width="40" height="25"/>
                    <use href="#sym-tree-araucaria" x="715" y="510" width="22" height="26"/>
                    <use href="#sym-tree-araucaria" x="625" y="505" width="22" height="26"/>
                    <use href="#sym-tree-araucaria" x="535" y="560" width="22" height="26"/>
                    <use href="#sym-tree-lush" x="215" y="475" width="24" height="24"/>
                    <use href="#sym-tree-lush" x="455" y="255" width="24" height="24"/>
                    <use href="#sym-tree-palm" x="855" y="520" width="20" height="24"/>
                </g>

                <g id="exploration-fog-layer" class="hidden" clip-path="url(#pr-clip)" pointer-events="none">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#mgFogGrad)" mask="url(#exploration-fog-mask)"/>
                </g>

                <g id="illustrative-route-layer" class="hidden" pointer-events="none" aria-hidden="true">
                    <path id="illustrative-route-path" d="" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-dasharray="9 8" stroke-linecap="round" opacity="0.88"/>
                    <g id="animated-car" transform="translate(765, 650)">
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

                <use href="#pr-outline-path" fill="none" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
            </g>
        </g>

        <g id="ambient-birds" pointer-events="none" aria-hidden="true">
            <g class="ambient-bird bird-1" stroke="#2D241E" stroke-width="1.8" fill="none" stroke-linecap="round">
                <path d="M 800,260 Q 805,254 810,260 Q 815,254 820,260"/>
            </g>
            <g class="ambient-bird bird-2" stroke="#2D241E" stroke-width="1.7" fill="none" stroke-linecap="round">
                <path d="M 280,150 Q 285,144 290,150 Q 295,144 300,150"/>
            </g>
        </g>

        <g transform="translate(145, 225)" opacity="0.92">
            <circle cx="0" cy="0" r="34" fill="#FDF6EC" stroke="#2D241E" stroke-width="3"/>
            <circle cx="0" cy="0" r="27" fill="none" stroke="#C8643B" stroke-width="1.5" stroke-dasharray="4 3"/>
            <polygon points="0,-24 6,-4 -6,-4" fill="#E04F3E" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="0,24 6,4 -6,4" fill="#6CC4E8" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="24,0 4,6 4,-6" fill="#F4B942" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="-24,0 -4,6 -4,-6" fill="#F4B942" stroke="#2D241E" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="0" cy="0" r="4.5" fill="#2D241E"/>
            <text x="0" y="-39" text-anchor="middle" font-family="Fredoka" font-size="13" font-weight="700" fill="#2D241E">N</text>
        </g>
    `;

    const PR_PLACES = [
        // Curitiba e Região Metropolitana
        { id: "pr-curitiba", state: "PR", name: "Curitiba", mapsQuery: "Curitiba, PR, Brasil", region: "Curitiba e Região", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 76.5, y: 65.0, highlights: "Jardim Botânico, Ópera de Arame, Museu Oscar Niemeyer e Parque Barigui." },
        { id: "pr-lapa", state: "PR", name: "Lapa", mapsQuery: "Centro Histórico, Lapa, PR, Brasil", region: "Curitiba e Região", distBH: 70, distCapital: 70, icon: "church", x: 70.5, y: 72.5, highlights: "Centro histórico preservado, Parque Estadual do Monge e Panteon dos Heróis." },
        { id: "pr-colombo", state: "PR", name: "Colombo / Circuito Italiano", mapsQuery: "Colombo, PR, Brasil", region: "Curitiba e Região", distBH: 22, distCapital: 22, icon: "cave", x: 78.2, y: 60.5, highlights: "Gruta do Bacaetava, vinícolas e gastronomia italiana." },

        // Litoral & Serra do Mar
        { id: "pr-morretes", state: "PR", name: "Morretes", mapsQuery: "Morretes, PR, Brasil", region: "Litoral e Serra do Mar", distBH: 70, distCapital: 70, icon: "train", priority: true, x: 82.8, y: 65.5, highlights: "Passeio de trem pela Serra do Mar, barreado e Rio Nhundiaquara." },
        { id: "pr-antonina", state: "PR", name: "Antonina", mapsQuery: "Antonina, PR, Brasil", region: "Litoral e Serra do Mar", distBH: 82, distCapital: 82, icon: "church", x: 84.2, y: 62.5, highlights: "Casario colonial, baía serena e trapiches históricos." },
        { id: "pr-ilha-do-mel", state: "PR", name: "Ilha do Mel", mapsQuery: "Ilha do Mel, Paranaguá, PR, Brasil", region: "Litoral e Serra do Mar", distBH: 115, distCapital: 115, icon: "beach", priority: true, x: 87.2, y: 65.5, highlights: "Gruta das Encantadas, Farol das Conchas, Fortaleza e praias sem carros." },
        { id: "pr-paranagua", state: "PR", name: "Paranaguá", mapsQuery: "Centro Histórico, Paranaguá, PR, Brasil", region: "Litoral e Serra do Mar", distBH: 90, distCapital: 90, icon: "city", x: 85.2, y: 67.5, highlights: "Cidade mais antiga do Paraná, Rua da Praia e embarque para Ilha do Mel." },
        { id: "pr-guaratuba", state: "PR", name: "Guaratuba / Matinhos", mapsQuery: "Guaratuba, PR, Brasil", region: "Litoral e Serra do Mar", distBH: 120, distCapital: 120, icon: "beach", x: 84.2, y: 71.5, highlights: "Morro do Cristo, Praia Brava de Caiobá e Baía de Guaratuba." },

        // Campos Gerais
        { id: "pr-ponta-grossa", state: "PR", name: "Ponta Grossa / Vila Velha", mapsQuery: "Parque Estadual de Vila Velha, Ponta Grossa, PR, Brasil", region: "Campos Gerais", distBH: 115, distCapital: 115, icon: "canyon", priority: true, x: 65.5, y: 58.5, highlights: "Parque Estadual de Vila Velha, Buraco do Padre e Cachoeira da Mariquinha." },
        { id: "pr-tibagi", state: "PR", name: "Tibagi / Canyon Guartelá", mapsQuery: "Parque Estadual do Guartelá, Tibagi, PR, Brasil", region: "Campos Gerais", distBH: 205, distCapital: 205, icon: "canyon", priority: true, x: 64.5, y: 49.5, highlights: "Cânion do Guartelá (6º maior do mundo), cachoeiras e rafting." },
        { id: "pr-castro", state: "PR", name: "Castro / Castrolanda", mapsQuery: "Castrolanda, Castro, PR, Brasil", region: "Campos Gerais", distBH: 155, distCapital: 155, icon: "museum", x: 69.5, y: 53.5, highlights: "Moinho De Immigrant, cultura holandesa e Parque Lacustre." },
        { id: "pr-carambei", state: "PR", name: "Carambeí", mapsQuery: "Parque Histórico de Carambeí, PR, Brasil", region: "Campos Gerais", distBH: 135, distCapital: 135, icon: "museum", x: 67.8, y: 55.5, highlights: "Parque Histórico de Carambeí e famosas tortas artesanais." },

        // Centro-Sul
        { id: "pr-prudentopolis", state: "PR", name: "Prudentópolis", mapsQuery: "Salto São Francisco, Prudentópolis, PR, Brasil", region: "Centro-Sul", distBH: 205, distCapital: 205, icon: "waterfall", priority: true, x: 56.2, y: 63.5, highlights: "Terra das Cachoeiras Gigantes, Salto São Francisco (196m) e cultura ucraniana." },
        { id: "pr-guarapuava", state: "PR", name: "Guarapuava", mapsQuery: "Parque das Araucárias, Guarapuava, PR, Brasil", region: "Centro-Sul", distBH: 255, distCapital: 255, icon: "mountain", x: 49.5, y: 61.5, highlights: "Parque das Araucárias, Distrito de Entre Rios e Lagoa das Lágrimas." },

        // Oeste & Cataratas
        { id: "pr-foz-do-iguacu", state: "PR", name: "Foz do Iguaçu", mapsQuery: "Cataratas do Iguaçu, Foz do Iguaçu, PR, Brasil", region: "Oeste e Cataratas", distBH: 635, distCapital: 635, icon: "waterfall", priority: true, x: 16.5, y: 67.5, highlights: "Cataratas do Iguaçu, Parque das Aves, Usina de Itaipu e Marco das 3 Fronteiras." },
        { id: "pr-cascavel", state: "PR", name: "Cascavel", mapsQuery: "Lago Municipal, Cascavel, PR, Brasil", region: "Oeste e Cataratas", distBH: 495, distCapital: 495, icon: "city", x: 26.5, y: 57.5, highlights: "Lago Municipal, Catedral Nossa Senhora Aparecida e Zoológico." },
        { id: "pr-toledo", state: "PR", name: "Toledo", mapsQuery: "Toledo, PR, Brasil", region: "Oeste e Cataratas", distBH: 540, distCapital: 540, icon: "city", x: 24.5, y: 51.5, highlights: "Parque Ecológico Diva Paim Barth e gastronomia regional." },

        // Norte & Noroeste
        { id: "pr-londrina", state: "PR", name: "Londrina", mapsQuery: "Lago Igapó, Londrina, PR, Brasil", region: "Norte do Paraná", distBH: 380, distCapital: 380, icon: "city", priority: true, x: 54.5, y: 27.5, highlights: "Lago Igapó, Jardim Botânico, Museu Histórico e Rota do Café." },
        { id: "pr-maringa", state: "PR", name: "Maringá", mapsQuery: "Catedral de Maringá, PR, Brasil", region: "Norte do Paraná", distBH: 425, distCapital: 425, icon: "church", priority: true, x: 43.5, y: 28.5, highlights: "Catedral Basílica (cone gigante), Parque do Ingá e Parque do Japão." },
        { id: "pr-carlopolis", state: "PR", name: "Carlópolis / Angra Doce", mapsQuery: "Carlópolis, PR, Brasil", region: "Norte do Paraná", distBH: 300, distCapital: 300, icon: "canyon", x: 66.5, y: 31.5, highlights: "Represa de Chavantes (Angra Doce), ilhas e esportes náuticos." },
        { id: "pr-umuarama", state: "PR", name: "Umuarama", mapsQuery: "Umuarama, PR, Brasil", region: "Noroeste", distBH: 580, distCapital: 580, icon: "city", x: 28.5, y: 34.5, highlights: "Bosque dos Xetá e réplica da Torre Eiffel." }
    ];

    registerStateModule("PR", {
        name: "Paraná",
        capitalName: "Curitiba",
        capitalShort: "PR",
        capitalCoords: { x: 76.5, y: 65.0 },
        defaultRegion: "Paraná",
        svgInnerHtml: PR_SVG_INNER,
        places: PR_PLACES
    });
})();
