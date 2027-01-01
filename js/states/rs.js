// =====================================================================
// MÓDULO DO ESTADO: RIO GRANDE DO SUL (RS)
// SVG Diorama 2.5D + Destinos Turísticos Gaúchos (distCapital em km)
// =====================================================================

(function () {
    const RS_SVG_INNER = `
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
            <path id="rs-outline-path" d="M 380,95 C 455,75 550,82 630,115 C 695,142 765,180 825,228 C 865,260 875,305 848,350 C 818,400 785,455 752,512 C 718,570 675,635 635,695 C 605,740 568,750 532,718 C 495,685 460,645 415,625 C 365,602 305,595 245,565 C 185,535 125,495 95,455 C 68,420 98,370 145,320 C 195,265 245,205 295,155 C 325,125 350,103 380,95 Z"/>
            <clipPath id="rs-clip">
                <use href="#rs-outline-path"/>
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
            <pattern id="rs-terrain-grain" width="44" height="44" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="9" r="1.1" fill="#357A29" opacity="0.14"/>
                <circle cx="29" cy="14" r="0.9" fill="#FFFFFF" opacity="0.22"/>
                <circle cx="19" cy="31" r="1.2" fill="#357A29" opacity="0.12"/>
                <circle cx="38" cy="36" r="0.9" fill="#FFFFFF" opacity="0.18"/>
                <path d="M 12,21 Q 14,18 16,21" fill="none" stroke="#357A29" stroke-width="1" stroke-linecap="round" opacity="0.14"/>
            </pattern>
            <radialGradient id="rsPampaGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#D9C86C" stop-opacity="0.45"/>
                <stop offset="100%" stop-color="#9EE282" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="rsSerraGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#4A9B3B" stop-opacity="0.44"/>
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
            <g class="cloud-1" transform="translate(175, 115)">
                <path d="M 0,18 Q -12,18 -12,8 Q -12,-2 0,-2 Q 4,-14 18,-14 Q 32,-14 35,-2 Q 46,-2 46,8 Q 46,18 34,18 Z" fill="#FFFFFF" opacity="0.62" stroke="#2D241E" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
            <g class="cloud-2" transform="translate(760, 125)">
                <path d="M 0,15 Q -10,15 -10,6 Q -10,-2 0,-2 Q 3,-12 15,-12 Q 26,-12 29,-2 Q 38,-2 38,6 Q 38,15 28,15 Z" fill="#FFFFFF" opacity="0.54" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
            </g>
        </g>

        <!-- BASE 2.5D DO ESTADO DO RIO GRANDE DO SUL -->
        <g id="mg-3d-base">
            <use href="#rs-outline-path" transform="translate(0, 22)" fill="none" stroke="#8CE9FA" stroke-width="76" stroke-linejoin="round" opacity="0.38"/>
            <use href="#rs-outline-path" transform="translate(0, 22)" fill="none" stroke="#B7F4FF" stroke-width="40" stroke-linejoin="round" opacity="0.52"/>
            <use href="#rs-outline-path" transform="translate(0, 24)" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-dasharray="28 18" stroke-linecap="round" stroke-linejoin="round" class="sea-foam-ring" opacity="0.78"/>

            <use href="#sym-sailboat" x="875" y="340" width="28" height="24"/>
            <use href="#sym-sailboat" x="775" y="535" width="26" height="22"/>
            <use href="#sym-sailboat" x="665" y="705" width="24" height="21"/>

            <use href="#rs-outline-path" transform="translate(10, 44)" fill="rgba(45, 36, 30, 0.10)"/>
            <use href="#rs-outline-path" transform="translate(0, 26)" fill="url(#mgDeepBase)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>
            <use href="#rs-outline-path" transform="translate(0, 14)" fill="url(#mgExtrusion)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>

            <g id="mg-surface-group">
                <use href="#rs-outline-path" fill="url(#mgSurface)" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
                <g clip-path="url(#rs-clip)">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#rs-terrain-grain)" opacity="0.9"/>
                    <ellipse cx="320" cy="465" rx="185" ry="135" fill="url(#rsPampaGrad)"/>
                    <ellipse cx="645" cy="235" rx="155" ry="115" fill="url(#rsSerraGrad)"/>

                    <!-- Faixa de Areia do Litoral Gaúcho -->
                    <path d="M 852,265 Q 830,365 765,480 Q 695,605 585,720" fill="none" stroke="#FDE68A" stroke-width="14" stroke-linecap="round" opacity="0.78"/>

                    <!-- Lagoa dos Patos -->
                    <path d="M 685,355 Q 725,385 705,455 Q 685,535 625,585 Q 585,605 575,575 Q 595,505 635,435 Q 655,375 685,355 Z" fill="#38BDF8" stroke="#2D241E" stroke-width="2.5" opacity="0.88"/>

                    <!-- Rio Jacuí e Rio Uruguai -->
                    <path class="map-river-main" d="M 415,345 Q 515,355 605,345 T 675,355" fill="none" stroke="#38BDF8" stroke-width="6.5" stroke-linecap="round" opacity="0.82"/>
                    <path class="map-river-shine" d="M 415,345 Q 515,355 605,345 T 675,355" fill="none" stroke="#E0F2FE" stroke-width="2" stroke-linecap="round" opacity="0.75"/>

                    <!-- Serra Gaúcha, Aparados, Pampas e Litoral -->
                    <use href="#sym-mtn-twin" x="665" y="210" width="52" height="28"/>
                    <use href="#sym-mtn-green" x="585" y="235" width="42" height="26"/>
                    <use href="#sym-tree-araucaria" x="625" y="205" width="22" height="26"/>
                    <use href="#sym-tree-araucaria" x="720" y="220" width="22" height="26"/>
                    <use href="#sym-tree-araucaria" x="545" y="260" width="20" height="24"/>
                    <use href="#sym-tree-lush" x="345" y="205" width="24" height="24"/>
                    <use href="#sym-tree-lush" x="285" y="455" width="24" height="24"/>
                    <use href="#sym-tree-palm" x="805" y="290" width="20" height="24"/>
                </g>

                <g id="exploration-fog-layer" class="hidden" clip-path="url(#rs-clip)" pointer-events="none">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#mgFogGrad)" mask="url(#exploration-fog-mask)"/>
                </g>

                <g id="illustrative-route-layer" class="hidden" pointer-events="none" aria-hidden="true">
                    <path id="illustrative-route-path" d="" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-dasharray="9 8" stroke-linecap="round" opacity="0.88"/>
                    <g id="animated-car" transform="translate(675, 435)">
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

                <use href="#rs-outline-path" fill="none" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
            </g>
        </g>

        <g id="ambient-birds" pointer-events="none" aria-hidden="true">
            <g class="ambient-bird bird-1" stroke="#2D241E" stroke-width="1.8" fill="none" stroke-linecap="round">
                <path d="M 790,175 Q 795,169 800,175 Q 805,169 810,175"/>
            </g>
            <g class="ambient-bird bird-2" stroke="#2D241E" stroke-width="1.7" fill="none" stroke-linecap="round">
                <path d="M 180,260 Q 185,254 190,260 Q 195,254 200,260"/>
            </g>
        </g>

        <g transform="translate(155, 650)" opacity="0.92">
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

    const RS_PLACES = [
        // Região Metropolitana
        { id: "rs-porto-alegre", state: "RS", name: "Porto Alegre", mapsQuery: "Porto Alegre, RS, Brasil", region: "Região Metropolitana", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 67.5, y: 43.5, highlights: "Orla do Guaíba, Parque Redenção, Usina do Gasômetro e Fundação Iberê Camargo." },
        { id: "rs-viamao-itapua", state: "RS", name: "Viamão / Parque Itapuã", mapsQuery: "Parque Estadual de Itapuã, Viamão, RS, Brasil", region: "Região Metropolitana", distBH: 55, distCapital: 55, icon: "beach", x: 71.2, y: 46.5, highlights: "Encontro do Lago Guaíba com a Lagoa dos Patos e trilhas preservadas." },

        // Serra Gaúcha & Campos de Cima da Serra
        { id: "rs-gramado", state: "RS", name: "Gramado", mapsQuery: "Gramado, RS, Brasil", region: "Serra Gaúcha", distBH: 105, distCapital: 105, icon: "mountain", priority: true, x: 68.5, y: 31.5, highlights: "Lago Negro, Rua Coberta, Mini Mundo, Natal Luz e arquitetura europeia." },
        { id: "rs-canela", state: "RS", name: "Canela", mapsQuery: "Cascata do Caracol, Canela, RS, Brasil", region: "Serra Gaúcha", distBH: 112, distCapital: 112, icon: "waterfall", priority: true, x: 71.5, y: 31.0, highlights: "Cascata do Caracol, Catedral de Pedra, Skyglass e Parque da Ferradura." },
        { id: "rs-bento-goncalves", state: "RS", name: "Bento Gonçalves / Vale dos Vinhedos", mapsQuery: "Vale dos Vinhedos, Bento Gonçalves, RS, Brasil", region: "Serra Gaúcha", distBH: 125, distCapital: 125, icon: "coffee", priority: true, x: 61.5, y: 30.5, highlights: "Vale dos Vinhedos, Maria Fumaça, Caminhos de Pedra e vinícolas premiadas." },
        { id: "rs-garibaldi", state: "RS", name: "Garibaldi", mapsQuery: "Garibaldi, RS, Brasil", region: "Serra Gaúcha", distBH: 112, distCapital: 112, icon: "coffee", x: 60.5, y: 33.5, highlights: "Capital Brasileira do Espumante, casario histórico e Rota dos Espumantes." },
        { id: "rs-caxias-do-sul", state: "RS", name: "Caxias do Sul", mapsQuery: "Caxias do Sul, RS, Brasil", region: "Serra Gaúcha", distBH: 128, distCapital: 128, icon: "city", x: 65.5, y: 27.5, highlights: "Festa da Uva, Igreja de São Pelegrino e Parque dos Macaquinhos." },
        { id: "rs-nova-petropolis", state: "RS", name: "Nova Petrópolis", mapsQuery: "Nova Petrópolis, RS, Brasil", region: "Serra Gaúcha", distBH: 95, distCapital: 95, icon: "museum", x: 65.5, y: 34.5, highlights: "Jardim da Serra Gaúcha, Labirinto Verde e Ninho das Águias." },
        { id: "rs-cambara-do-sul", state: "RS", name: "Cambará do Sul", mapsQuery: "Cânion Itaimbezinho, Cambará do Sul, RS, Brasil", region: "Serra Gaúcha", distBH: 190, distCapital: 190, icon: "canyon", priority: true, x: 75.5, y: 28.5, highlights: "Cânions Itaimbezinho e Fortaleza, Parque Nacional de Aparados da Serra." },
        { id: "rs-sao-francisco-de-paula", state: "RS", name: "São Francisco de Paula", mapsQuery: "Lago São Bernardo, São Francisco de Paula, RS, Brasil", region: "Serra Gaúcha", distBH: 115, distCapital: 115, icon: "mountain", x: 73.5, y: 34.5, highlights: "Lago São Bernardo, Parque das 8 Cachoeiras e Livraria Miragem." },

        // Litoral Norte & Sul
        { id: "rs-torres", state: "RS", name: "Torres", mapsQuery: "Parque da Guarita, Torres, RS, Brasil", region: "Litoral Gaúcho", distBH: 195, distCapital: 195, icon: "beach", priority: true, x: 82.5, y: 33.5, highlights: "Falésias do Parque da Guarita, Festival de Balonismo e Ilha dos Lobos." },
        { id: "rs-capao-da-canoa", state: "RS", name: "Capão da Canoa / Xangri-Lá", mapsQuery: "Capão da Canoa, RS, Brasil", region: "Litoral Gaúcho", distBH: 135, distCapital: 135, icon: "beach", x: 79.5, y: 38.5, highlights: "Orla movimentada, Marina Park e praias do Litoral Norte." },
        { id: "rs-tramandai", state: "RS", name: "Tramandaí / Imbé", mapsQuery: "Tramandaí, RS, Brasil", region: "Litoral Gaúcho", distBH: 120, distCapital: 120, icon: "beach", x: 77.5, y: 42.5, highlights: "Barra do Tramandaí, Festa Nacional do Peixe e orla." },
        { id: "rs-rio-grande", state: "RS", name: "Rio Grande / Praia do Cassino", mapsQuery: "Praia do Cassino, Rio Grande, RS, Brasil", region: "Litoral Gaúcho", distBH: 315, distCapital: 315, icon: "beach", priority: true, x: 60.5, y: 78.5, highlights: "Maior praia do mundo em extensão, Molhes da Barra e Museu Oceanográfico." },
        { id: "rs-pelotas", state: "RS", name: "Pelotas", mapsQuery: "Pelotas, RS, Brasil", region: "Litoral Gaúcho", distBH: 260, distCapital: 260, icon: "museum", x: 56.5, y: 73.5, highlights: "Capital Nacional do Doce, casarões históricos e Praia do Laranjal." },

        // Missões & Norte
        { id: "rs-sao-miguel-das-missoes", state: "RS", name: "São Miguel das Missões", mapsQuery: "Sítio Arqueológico São Miguel Arcanjo, RS, Brasil", region: "Missões e Norte", distBH: 485, distCapital: 485, icon: "monument", priority: true, x: 35.5, y: 24.5, highlights: "Ruínas jesuíticas Patrimônio da UNESCO e Espetáculo Som e Luz." },
        { id: "rs-passo-fundo", state: "RS", name: "Passo Fundo", mapsQuery: "Passo Fundo, RS, Brasil", region: "Missões e Norte", distBH: 290, distCapital: 290, icon: "city", x: 52.5, y: 21.5, highlights: "Parque da Gare, Jornada Nacional de Literatura e cachoeiras." },
        { id: "rs-ametista-do-sul", state: "RS", name: "Ametista do Sul", mapsQuery: "Ametista do Sul, RS, Brasil", region: "Missões e Norte", distBH: 435, distCapital: 435, icon: "cave", priority: true, x: 43.5, y: 15.5, highlights: "Capital Mundial da Pedra Ametista, igreja revestida de cristais e minas." },

        // Região Central & Pampa
        { id: "rs-santa-maria", state: "RS", name: "Santa Maria", mapsQuery: "Santa Maria, RS, Brasil", region: "Região Central", distBH: 290, distCapital: 290, icon: "city", x: 41.5, y: 42.5, highlights: "Coração do Rio Grande, Vila Belga e sítios paleontológicos." },
        { id: "rs-bage", state: "RS", name: "Bagé", mapsQuery: "Bagé, RS, Brasil", region: "Campanha e Pampa", distBH: 375, distCapital: 375, icon: "city", x: 36.5, y: 66.5, highlights: "Rainha da Fronteira, Forte de Santa Tecla e estâncias dos Pampas." },
        { id: "rs-santana-do-livramento", state: "RS", name: "Santana do Livramento", mapsQuery: "Santana do Livramento, RS, Brasil", region: "Campanha e Pampa", distBH: 495, distCapital: 495, icon: "city", x: 24.5, y: 61.5, highlights: "Fronteira da Paz com Rivera (Uruguai), vinícolas e Cerro de Palomas." },
        { id: "rs-uruguaiana", state: "RS", name: "Uruguaiana", mapsQuery: "Uruguaiana, RS, Brasil", region: "Campanha e Pampa", distBH: 635, distCapital: 635, icon: "city", x: 14.5, y: 52.5, highlights: "Ponte Internacional sobre o Rio Uruguai e pôr do sol no Pampa." }
    ];

    registerStateModule("RS", {
        name: "Rio Grande do Sul",
        capitalName: "Porto Alegre",
        capitalShort: "RS",
        capitalCoords: { x: 67.5, y: 43.5 },
        defaultRegion: "Rio Grande do Sul",
        svgInnerHtml: RS_SVG_INNER,
        places: RS_PLACES
    });
})();
