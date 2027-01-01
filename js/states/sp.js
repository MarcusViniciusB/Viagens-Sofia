// =====================================================================
// MÓDULO DO ESTADO: SÃO PAULO (SP)
// SVG Diorama 2.5D + Destinos Turísticos Paulistas (distCapital em km)
// =====================================================================

(function () {
    const SP_SVG_INNER = `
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
            <path id="sp-outline-path" d="M 140,210 C 185,165 250,138 320,126 C 385,115 452,118 518,132 C 564,142 595,180 612,226 C 626,264 635,305 675,326 C 720,348 770,340 820,336 C 865,332 908,348 925,380 C 938,404 912,438 880,462 C 848,486 812,506 774,528 C 736,548 706,562 676,578 C 640,596 606,622 576,654 C 550,682 528,700 502,688 C 474,674 460,640 430,618 C 396,594 354,576 314,546 C 270,514 220,524 162,526 C 116,528 82,516 86,484 C 92,442 126,398 144,348 C 160,302 114,250 140,210 Z"/>
            <clipPath id="sp-clip">
                <use href="#sp-outline-path"/>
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
            <pattern id="sp-terrain-grain" width="44" height="44" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="9" r="1.1" fill="#357A29" opacity="0.14"/>
                <circle cx="29" cy="14" r="0.9" fill="#FFFFFF" opacity="0.22"/>
                <circle cx="19" cy="31" r="1.2" fill="#357A29" opacity="0.12"/>
                <circle cx="38" cy="36" r="0.9" fill="#FFFFFF" opacity="0.18"/>
                <path d="M 12,21 Q 14,18 16,21" fill="none" stroke="#357A29" stroke-width="1" stroke-linecap="round" opacity="0.14"/>
            </pattern>
            <radialGradient id="spOesteGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#D9C86C" stop-opacity="0.45"/>
                <stop offset="100%" stop-color="#9EE282" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="spSerraGrad" cx="50%" cy="50%" r="50%">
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
            <symbol id="sym-tree-palm" viewBox="-12 -24 24 30">
                <ellipse cx="0" cy="3" rx="5" ry="1.8" fill="#2D241E" opacity="0.14"/>
                <path d="M 0,3 Q 2,-6 0,-15" fill="none" stroke="#8A6141" stroke-width="2" stroke-linecap="round"/>
                <path d="M 0,-15 Q -7,-18 -9,-12 M 0,-15 Q 7,-18 9,-12 M 0,-15 Q -5,-22 -2,-23 M 0,-15 Q 5,-22 3,-23" fill="none" stroke="#539E3F" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="0" cy="-15" r="2.2" fill="#7CC65E"/>
            </symbol>
            <symbol id="sym-tree-lush" viewBox="-14 -22 28 28">
                <ellipse cx="0.5" cy="3" rx="9" ry="2.6" fill="#2D241E" opacity="0.18"/>
                <rect x="-1.8" y="-5" width="3.6" height="8" rx="1" fill="#6E472D" stroke="#2D241E" stroke-width="1"/>
                <circle cx="-4.5" cy="-9.5" r="5.5" fill="#37802E" stroke="#2D241E" stroke-width="1.1"/>
                <circle cx="4.5" cy="-9.5" r="5.5" fill="#37802E" stroke="#2D241E" stroke-width="1.1"/>
                <circle cx="0" cy="-13" r="6.8" fill="#4AA13E" stroke="#2D241E" stroke-width="1.2"/>
            </symbol>
            <symbol id="sym-coffee-row" viewBox="-18 -8 36 14">
                <ellipse cx="0" cy="2" rx="15" ry="3.2" fill="#467C32" opacity="0.28"/>
                <circle cx="-9" cy="0" r="4.2" fill="#3B842F" stroke="#2D241E" stroke-width="1"/>
                <circle cx="0" cy="0" r="4.5" fill="#48993A" stroke="#2D241E" stroke-width="1"/>
                <circle cx="9" cy="0" r="4.2" fill="#3B842F" stroke="#2D241E" stroke-width="1"/>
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
            <g class="cloud-1" transform="translate(150, 96)">
                <path d="M 0,18 Q -12,18 -12,8 Q -12,-2 0,-2 Q 4,-14 18,-14 Q 32,-14 35,-2 Q 46,-2 46,8 Q 46,18 34,18 Z" fill="#FFFFFF" opacity="0.62" stroke="#2D241E" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
            <g class="cloud-2" transform="translate(750, 125)">
                <path d="M 0,15 Q -10,15 -10,6 Q -10,-2 0,-2 Q 3,-12 15,-12 Q 26,-12 29,-2 Q 38,-2 38,6 Q 38,15 28,15 Z" fill="#FFFFFF" opacity="0.54" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
            </g>
        </g>

        <!-- BASE 2.5D DO ESTADO DE SÃO PAULO (COM HALO COSTEIRO HARMONIZADO) -->
        <g id="mg-3d-base">
            <!-- Halo de água suave ao redor da ilha (idêntico ao padrão de MG) -->
            <use href="#sp-outline-path" transform="translate(0, 22)" fill="none" stroke="#8CE9FA" stroke-width="76" stroke-linejoin="round" opacity="0.38"/>
            <use href="#sp-outline-path" transform="translate(0, 22)" fill="none" stroke="#B7F4FF" stroke-width="40" stroke-linejoin="round" opacity="0.52"/>
            <use href="#sp-outline-path" transform="translate(0, 24)" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-dasharray="28 18" stroke-linecap="round" stroke-linejoin="round" class="sea-foam-ring" opacity="0.78"/>

            <!-- Barquinhos proporcionais no litoral paulista -->
            <use href="#sym-sailboat" x="782" y="578" width="28" height="24"/>
            <use href="#sym-sailboat" x="888" y="492" width="24" height="21"/>
            <use href="#sym-sailboat" x="625" y="665" width="24" height="21"/>

            <!-- Sombra e extrusão 2.5D -->
            <use href="#sp-outline-path" transform="translate(10, 44)" fill="rgba(45, 36, 30, 0.10)"/>
            <use href="#sp-outline-path" transform="translate(0, 26)" fill="url(#mgDeepBase)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>
            <use href="#sp-outline-path" transform="translate(0, 14)" fill="url(#mgExtrusion)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>

            <g id="mg-surface-group">
                <use href="#sp-outline-path" fill="url(#mgSurface)" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
                <g clip-path="url(#sp-clip)">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#sp-terrain-grain)" opacity="0.9"/>
                    <ellipse cx="260" cy="360" rx="170" ry="150" fill="url(#spOesteGrad)"/>
                    <ellipse cx="705" cy="450" rx="165" ry="125" fill="url(#spSerraGrad)"/>

                    <!-- Faixa de Areia do Litoral -->
                    <path d="M 516,688 Q 612,608 712,554 Q 815,502 908,440" fill="none" stroke="#FDE68A" stroke-width="14" stroke-linecap="round" opacity="0.78"/>

                    <!-- Rios Principais (Tietê, Paranapanema, Paraíba do Sul) -->
                    <path class="map-river-main" d="M 675,495 Q 570,455 470,395 T 275,280 T 145,235" fill="none" stroke="#38BDF8" stroke-width="7.5" stroke-linecap="round" opacity="0.82"/>
                    <path class="map-river-shine" d="M 675,495 Q 570,455 470,395 T 275,280 T 145,235" fill="none" stroke="#E0F2FE" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
                    <path class="map-river-sec" d="M 435,605 Q 320,535 205,515 T 95,500" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round" opacity="0.72"/>
                    <path class="map-river-sec" d="M 685,465 Q 755,425 825,395 T 900,380" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round" opacity="0.72"/>

                    <!-- Serras, Florestas e Café (com width/height explícitos!) -->
                    <use href="#sym-mtn-twin" x="705" y="370" width="52" height="28"/>
                    <use href="#sym-mtn-green" x="635" y="352" width="40" height="26"/>
                    <use href="#sym-mtn-green" x="580" y="535" width="38" height="25"/>
                    <use href="#sym-tree-araucaria" x="752" y="395" width="22" height="26"/>
                    <use href="#sym-tree-araucaria" x="702" y="388" width="20" height="24"/>
                    <use href="#sym-tree-lush" x="450" y="600" width="24" height="24"/>
                    <use href="#sym-tree-lush" x="505" y="625" width="24" height="24"/>
                    <use href="#sym-tree-palm" x="832" y="452" width="20" height="24"/>
                    <use href="#sym-tree-palm" x="712" y="522" width="20" height="24"/>
                    <use href="#sym-tree-palm" x="556" y="624" width="20" height="24"/>
                    <use href="#sym-coffee-row" x="485" y="210" width="32" height="14"/>
                    <use href="#sym-coffee-row" x="540" y="255" width="32" height="14"/>
                    <use href="#sym-coffee-row" x="390" y="268" width="32" height="14"/>
                </g>

                <!-- Neblina do Modo Exploração -->
                <g id="exploration-fog-layer" class="hidden" clip-path="url(#sp-clip)" pointer-events="none">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#mgFogGrad)" mask="url(#exploration-fog-mask)"/>
                </g>

                <!-- Trajeto Ilustrativo da Capital (SP) -->
                <g id="illustrative-route-layer" class="hidden" pointer-events="none" aria-hidden="true">
                    <path id="illustrative-route-path" d="" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-dasharray="9 8" stroke-linecap="round" opacity="0.88"/>
                    <g id="animated-car" transform="translate(658, 505)">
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

                <!-- Borda final limpa -->
                <use href="#sp-outline-path" fill="none" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
            </g>
        </g>

        <!-- Pássaros & Rosa dos Ventos -->
        <g id="ambient-birds" pointer-events="none" aria-hidden="true">
            <g class="ambient-bird bird-1" stroke="#2D241E" stroke-width="1.8" fill="none" stroke-linecap="round">
                <path d="M 790,310 Q 795,304 800,310 Q 805,304 810,310"/>
            </g>
            <g class="ambient-bird bird-2" stroke="#2D241E" stroke-width="1.7" fill="none" stroke-linecap="round">
                <path d="M 250,180 Q 255,174 260,180 Q 265,174 270,180"/>
            </g>
        </g>

        <g transform="translate(135, 655)" opacity="0.92">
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

    const SP_PLACES = [
        // Capital e Grande SP
        { id: "sp-sao-paulo", state: "SP", name: "São Paulo", mapsQuery: "São Paulo, SP, Brasil", region: "Capital e Grande SP", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 65.8, y: 53.0, highlights: "Avenida Paulista, Parque Ibirapuera, MASP, Pinacoteca e gastronomia mundial." },
        { id: "sp-mogi-das-cruzes", state: "SP", name: "Mogi das Cruzes", mapsQuery: "Mogi das Cruzes, SP, Brasil", region: "Capital e Grande SP", distBH: 58, distCapital: 58, icon: "mountain", priority: true, x: 70.6, y: 52.8, highlights: "Serra do Itapeti, Pico do Urubu, Parque Centenário e tradição de orquídeas e caqui." },
        { id: "sp-embu-das-artes", state: "SP", name: "Embu das Artes", mapsQuery: "Embu das Artes, SP, Brasil", region: "Capital e Grande SP", distBH: 30, distCapital: 30, icon: "museum", x: 62.2, y: 54.0, highlights: "Feira de artes e artesanato, centro histórico e gastronomia." },
        { id: "sp-paranapiacaba", state: "SP", name: "Paranapiacaba", mapsQuery: "Paranapiacaba, Santo André, SP, Brasil", region: "Capital e Grande SP", distBH: 52, distCapital: 52, icon: "train", priority: true, x: 68.5, y: 56.2, highlights: "Vila ferroviária inglesa, neblina da Serra do Mar e trilhas." },
        { id: "sp-atibaia", state: "SP", name: "Atibaia", mapsQuery: "Atibaia, SP, Brasil", region: "Capital e Grande SP", distBH: 67, distCapital: 67, icon: "mountain", x: 65.6, y: 47.0, highlights: "Pedra Grande, Festa das Flores e Morango e clima de serra." },
        { id: "sp-sao-roque", state: "SP", name: "São Roque", mapsQuery: "Roteiro do Vinho, São Roque, SP, Brasil", region: "Capital e Grande SP", distBH: 65, distCapital: 65, icon: "cheese", x: 60.2, y: 52.2, highlights: "Roteiro do Vinho, vinícolas, alcachofras e Ski Mountain Park." },

        // Litoral Norte
        { id: "sp-ubatuba", state: "SP", name: "Ubatuba", mapsQuery: "Ubatuba, SP, Brasil", region: "Litoral Norte", distBH: 224, distCapital: 224, icon: "beach", priority: true, x: 86.0, y: 58.2, highlights: "Mais de 100 praias, Ilha Anchieta, Projeto Tamar e Mata Atlântica." },
        { id: "sp-ilhabela", state: "SP", name: "Ilhabela", mapsQuery: "Ilhabela, SP, Brasil", region: "Litoral Norte", distBH: 210, distCapital: 210, icon: "beach", priority: true, x: 83.2, y: 60.8, highlights: "Praia de Castelhanos, cachoeiras, vela e centro histórico." },
        { id: "sp-sao-sebastiao", state: "SP", name: "São Sebastião / Maresias", mapsQuery: "Maresias, São Sebastião, SP, Brasil", region: "Litoral Norte", distBH: 195, distCapital: 195, icon: "beach", priority: true, x: 78.8, y: 63.6, highlights: "Maresias, Juquehy, Barra do Sahy e surf." },
        { id: "sp-caraguatatuba", state: "SP", name: "Caraguatatuba", mapsQuery: "Caraguatatuba, SP, Brasil", region: "Litoral Norte", distBH: 175, distCapital: 175, icon: "beach", x: 81.2, y: 61.8, highlights: "Mirante do Camaroeiro, Praia Martim de Sá e orla." },
        { id: "sp-bertioga", state: "SP", name: "Bertioga / Riviera", mapsQuery: "Riviera de São Lourenço, Bertioga, SP, Brasil", region: "Litoral Norte", distBH: 115, distCapital: 115, icon: "beach", x: 74.2, y: 66.8, highlights: "Riviera de São Lourenço, Forte São João e trilhas." },

        // Baixada Santista & Litoral Sul
        { id: "sp-santos", state: "SP", name: "Santos", mapsQuery: "Santos, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 78, distCapital: 78, icon: "beach", priority: true, x: 69.0, y: 70.0, highlights: "Maior jardim de orla do mundo, Museu do Café e bondinho histórico." },
        { id: "sp-guaruja", state: "SP", name: "Guarujá", mapsQuery: "Guarujá, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 95, distCapital: 95, icon: "beach", x: 71.5, y: 68.6, highlights: "Praia da Enseada, Pernambuco, Pitangueiras e mirantes." },
        { id: "sp-itanhaem", state: "SP", name: "Itanhaém", mapsQuery: "Itanhaém, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 110, distCapital: 110, icon: "beach", x: 64.2, y: 73.5, highlights: "Cama de Anchieta, Convento Nossa Senhora da Conceição e praias." },
        { id: "sp-peruibe", state: "SP", name: "Peruíbe", mapsQuery: "Peruíbe, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 138, distCapital: 138, icon: "beach", x: 61.2, y: 76.6, highlights: "Estação Ecológica Juréia-Itatins, Praia do Guaraú e cachoeiras." },
        { id: "sp-ilha-comprida", state: "SP", name: "Ilha Comprida / Iguape", mapsQuery: "Ilha Comprida, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 205, distCapital: 205, icon: "beach", x: 56.4, y: 82.2, highlights: "Dunas, 74 km de praias preservadas e centro histórico de Iguape." },
        { id: "sp-cananeia", state: "SP", name: "Cananéia / Ilha do Cardoso", mapsQuery: "Cananéia, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 265, distCapital: 265, icon: "beach", priority: true, x: 52.2, y: 84.8, highlights: "Parque Estadual da Ilha do Cardoso, golfinhos e manguezais." },

        // Serra da Mantiqueira & Vale do Paraíba
        { id: "sp-campos-do-jordao", state: "SP", name: "Campos do Jordão", mapsQuery: "Campos do Jordão, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 173, distCapital: 173, icon: "mountain", priority: true, x: 75.5, y: 45.8, highlights: "Vila Capivari, Horto Florestal, Morro do Elefante e arquitetura alpina." },
        { id: "sp-santo-antonio-do-pinhal", state: "SP", name: "Santo Antônio do Pinhal", mapsQuery: "Santo Antônio do Pinhal, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 170, distCapital: 170, icon: "mirante", x: 73.2, y: 47.0, highlights: "Pico Agudo, Jardim dos Pinhais e cafés na serra." },
        { id: "sp-sao-bento-do-sapucai", state: "SP", name: "São Bento do Sapucaí", mapsQuery: "Pedra do Baú, São Bento do Sapucaí, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 185, distCapital: 185, icon: "mountain", priority: true, x: 72.0, y: 44.5, highlights: "Complexo da Pedra do Baú, azeites artesanais e escalada." },
        { id: "sp-aparecida", state: "SP", name: "Aparecida", mapsQuery: "Santuário Nacional de Aparecida, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 170, distCapital: 170, icon: "church", priority: true, x: 80.0, y: 46.5, highlights: "Santuário Nacional de Nossa Senhora Aparecida e bondinho." },
        { id: "sp-cunha", state: "SP", name: "Cunha", mapsQuery: "Cunha, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 230, distCapital: 230, icon: "mountain", priority: true, x: 84.5, y: 48.2, highlights: "Lavandário, ateliês de cerâmica, Pedra da Macela e Serra do Mar." },
        { id: "sp-sao-luis-do-paraitinga", state: "SP", name: "São Luís do Paraitinga", mapsQuery: "São Luís do Paraitinga, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 175, distCapital: 175, icon: "church", x: 79.2, y: 50.8, highlights: "Casario colonial colorido, rafting no Rio Paraibuna e cultura caipira." },
        { id: "sp-bananal", state: "SP", name: "Bananal", mapsQuery: "Bananal, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 315, distCapital: 315, icon: "coffee", x: 88.2, y: 45.8, highlights: "Fazendas históricas do ciclo do café e Serra da Bocaina." },
        { id: "sp-sao-jose-dos-campos", state: "SP", name: "São José dos Campos", mapsQuery: "São José dos Campos, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 94, distCapital: 94, icon: "city", x: 74.2, y: 50.0, highlights: "Parque Vicentina Aranha, Banhado e São Francisco Xavier." },

        // Circuito das Águas & Campinas
        { id: "sp-campinas", state: "SP", name: "Campinas", mapsQuery: "Campinas, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 95, distCapital: 95, icon: "city", priority: true, x: 59.8, y: 44.5, highlights: "Lagoa do Taquaral, Maria Fumaça e Distrito de Joaquim Egídio." },
        { id: "sp-holambra", state: "SP", name: "Holambra", mapsQuery: "Holambra, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 135, distCapital: 135, icon: "museum", priority: true, x: 60.5, y: 40.8, highlights: "Cidade das Flores, arquitetura holandesa, Expoflora e Moinho." },
        { id: "sp-serra-negra", state: "SP", name: "Serra Negra", mapsQuery: "Serra Negra, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 145, distCapital: 145, icon: "thermal", priority: true, x: 63.6, y: 40.5, highlights: "Fontes minerais, teleférico, cafés e malharias." },
        { id: "sp-aguas-de-lindoia", state: "SP", name: "Águas de Lindóia", mapsQuery: "Águas de Lindóia, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 165, distCapital: 165, icon: "thermal", x: 65.0, y: 41.2, highlights: "Balneário Municipal, águas termais e Morro Pelado." },
        { id: "sp-socorro", state: "SP", name: "Socorro", mapsQuery: "Socorro, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 135, distCapital: 135, icon: "waterfall", priority: true, x: 67.0, y: 43.5, highlights: "Capital da Aventura, rafting no Rio do Peixe, grutas e mirantes." },
        { id: "sp-amparo", state: "SP", name: "Amparo", mapsQuery: "Amparo, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 130, distCapital: 130, icon: "coffee", x: 62.6, y: 43.0, highlights: "Fazendas históricas de café, alambiques e centro histórico." },
        { id: "sp-itu", state: "SP", name: "Itu", mapsQuery: "Itu, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 100, distCapital: 100, icon: "monument", x: 58.2, y: 49.0, highlights: "Cidade dos Exageros, Parque do Varvito e centro histórico." },
        { id: "sp-jundiai", state: "SP", name: "Jundiaí / Serra do Japi", mapsQuery: "Serra do Japi, Jundiaí, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 60, distCapital: 60, icon: "mountain", x: 62.6, y: 48.8, highlights: "Rota da Uva, Serra do Japi e vinícolas." },

        // Centro-Oeste, Cuesta & Cavernas
        { id: "sp-brotas", state: "SP", name: "Brotas", mapsQuery: "Brotas, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 245, distCapital: 245, icon: "waterfall", priority: true, x: 48.2, y: 36.8, highlights: "Cachoeiras, rafting no Rio Jacaré-Pepira e ecoturismo." },
        { id: "sp-aguas-de-sao-pedro", state: "SP", name: "Águas de São Pedro", mapsQuery: "Águas de São Pedro, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 185, distCapital: 185, icon: "thermal", x: 51.5, y: 41.2, highlights: "Estância hidromineral, Fontanário e parque aquático." },
        { id: "sp-piracicaba", state: "SP", name: "Piracicaba", mapsQuery: "Rua do Porto, Piracicaba, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 160, distCapital: 160, icon: "city", x: 54.0, y: 42.4, highlights: "Rua do Porto, Engenho Central e peixe na brasa." },
        { id: "sp-botucatu", state: "SP", name: "Botucatu", mapsQuery: "Cuesta de Botucatu, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 235, distCapital: 235, icon: "canyon", priority: true, x: 46.5, y: 45.2, highlights: "Cuesta de Botucatu, Pedra do Índio, Gigante Adormecido e cachoeiras." },
        { id: "sp-boituva", state: "SP", name: "Boituva", mapsQuery: "Boituva, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 118, distCapital: 118, icon: "mirante", x: 54.4, y: 50.8, highlights: "Capital do Paraquedismo e passeios de balão ao amanhecer." },
        { id: "sp-sorocaba", state: "SP", name: "Sorocaba", mapsQuery: "Sorocaba, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 100, distCapital: 100, icon: "city", x: 56.5, y: 53.5, highlights: "Zoológico Quinzinho de Barros, Jardim Botânico e parques." },
        { id: "sp-petar-iporanga", state: "SP", name: "Iporanga / PETAR", mapsQuery: "PETAR, Iporanga, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 320, distCapital: 320, icon: "cave", priority: true, x: 46.8, y: 71.5, highlights: "Mais de 300 cavernas, Caverna do Diabo, trilhas e cachoeiras." },
        { id: "sp-bauru", state: "SP", name: "Bauru", mapsQuery: "Bauru, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 325, distCapital: 325, icon: "city", x: 40.5, y: 38.8, highlights: "Jardim Botânico, Parque Vitória Régia e famoso lanche Bauru." },
        { id: "sp-sao-carlos", state: "SP", name: "São Carlos", mapsQuery: "São Carlos, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 235, distCapital: 235, icon: "museum", x: 48.8, y: 32.2, highlights: "Parque Ecológico, Museu da TAM e polo universitário." },

        // Norte & Nordeste Paulista
        { id: "sp-ribeirao-preto", state: "SP", name: "Ribeirão Preto", mapsQuery: "Ribeirão Preto, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 315, distCapital: 315, icon: "city", priority: true, x: 48.0, y: 24.5, highlights: "Theatro Pedro II, Choperia Pinguim e Bosque Fábio Barreto." },
        { id: "sp-olimpia", state: "SP", name: "Olímpia", mapsQuery: "Thermas dos Laranjais, Olímpia, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 435, distCapital: 435, icon: "thermal", priority: true, x: 38.5, y: 20.5, highlights: "Thermas dos Laranjais, águas quentes e Festival do Folclore." },
        { id: "sp-barretos", state: "SP", name: "Barretos", mapsQuery: "Barretos, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 425, distCapital: 425, icon: "monument", x: 41.2, y: 18.2, highlights: "Parque do Peão, Festa do Peão de Boiadeiro e tradição sertaneja." },
        { id: "sp-franca", state: "SP", name: "Franca", mapsQuery: "Franca, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 400, distCapital: 400, icon: "coffee", x: 52.8, y: 20.2, highlights: "Cafés da Alta Mogiana, Parque Fernando Costa e turismo rural." },
        { id: "sp-analandia", state: "SP", name: "Analândia", mapsQuery: "Morro do Cuscuzeiro, Analândia, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 220, distCapital: 220, icon: "mountain", x: 50.8, y: 34.5, highlights: "Morro do Cuscuzeiro, Morro do Camelo e escalada." },
        { id: "sp-sao-jose-do-rio-preto", state: "SP", name: "São José do Rio Preto", mapsQuery: "São José do Rio Preto, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 440, distCapital: 440, icon: "city", x: 34.0, y: 21.8, highlights: "Represa Municipal, Parque da Represa e gastronomia." },

        // Oeste Paulista
        { id: "sp-marilia", state: "SP", name: "Marília", mapsQuery: "Marília, SP, Brasil", region: "Oeste Paulista", distBH: 440, distCapital: 440, icon: "city", x: 31.8, y: 41.2, highlights: "Museu de Paleontologia, vales e serras da região." },
        { id: "sp-avare", state: "SP", name: "Avaré", mapsQuery: "Represa de Jurumirim, Avaré, SP, Brasil", region: "Oeste Paulista", distBH: 265, distCapital: 265, icon: "canyon", x: 40.5, y: 50.5, highlights: "Represa de Jurumirim, esportes náuticos e pôr do sol." },
        { id: "sp-aracatuba", state: "SP", name: "Araçatuba", mapsQuery: "Araçatuba, SP, Brasil", region: "Oeste Paulista", distBH: 520, distCapital: 520, icon: "city", x: 24.5, y: 31.0, highlights: "Rio Tietê navegável, praias de água doce e cultura regional." },
        { id: "sp-presidente-prudente", state: "SP", name: "Presidente Prudente", mapsQuery: "Presidente Prudente, SP, Brasil", region: "Oeste Paulista", distBH: 560, distCapital: 560, icon: "city", x: 18.8, y: 52.0, highlights: "Parque do Povo, Cidade da Criança e pôr do sol do Oeste." }
    ];

    registerStateModule("SP", {
        name: "São Paulo",
        capitalName: "São Paulo",
        capitalShort: "SP",
        capitalCoords: { x: 65.8, y: 53.0 },
        defaultRegion: "São Paulo",
        svgInnerHtml: SP_SVG_INNER,
        places: SP_PLACES
    });
})();
