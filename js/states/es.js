// =====================================================================
// MÓDULO DO ESTADO: ESPÍRITO SANTO (ES)
// SVG Diorama 2.5D + Destinos Turísticos Capixabas (distCapital em km)
// =====================================================================

(function () {
    const ES_SVG_INNER = `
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
            <path id="es-outline-path" d="M 407.4,467.9 L 402.5,467 L 381.4,519.8 L 380.7,520.1 L 334.3,520 L 317.5,520 L 314.2,530.4 L 305.4,540.4 L 298.5,552.6 L 302.8,559.7 L 308.9,562.3 L 309.6,573 L 304.8,574.3 L 300.1,615.1 L 295.7,629.8 L 301.3,632.1 L 314.1,636.5 L 320.4,650.8 L 321.8,664.7 L 324.9,696.5 L 338.1,704 L 354.4,709.9 L 370.7,715.7 L 406.5,723 L 432.3,720.5 L 464.9,735 L 471.3,713.2 L 493,675 L 502.3,649.4 L 513,643.3 L 537.1,629.7 L 573,584.5 L 592,542.2 L 603,527 L 607.3,490 L 614.2,481.7 L 632.6,442.9 L 659.1,417.8 L 677.8,410.4 L 700.4,342.7 L 694.8,301.8 L 689.7,225 L 693.1,188.1 L 704.3,152.5 L 659.1,121.4 L 602,82.6 L 601.6,82.4 L 574.6,71.1 L 545.2,65 L 520.2,88.7 L 495,77.8 L 475.7,83.5 L 499.6,107.4 L 448,118.7 L 428.2,146.8 L 431,165.9 L 424,172.6 L 453.4,176.1 L 452.9,189.9 L 448.2,210.9 L 468.5,222 L 473.1,246.5 L 452.9,250.8 L 430.5,243.1 L 414.6,242.9 L 412.6,254 L 432.3,261.3 L 445.6,271.9 L 446.4,293.9 L 464.3,306.8 L 469.6,326.5 L 470.2,332.1 L 463.9,366 L 462.8,382.1 L 426.5,414.9 L 425.3,433.5 L 423,458 L 407.4,467.9 Z"/>
            <clipPath id="es-clip">
                <use href="#es-outline-path"/>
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
            <pattern id="es-terrain-grain" width="44" height="44" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="9" r="1.1" fill="#357A29" opacity="0.14"/>
                <circle cx="29" cy="14" r="0.9" fill="#FFFFFF" opacity="0.22"/>
                <circle cx="19" cy="31" r="1.2" fill="#357A29" opacity="0.12"/>
                <circle cx="38" cy="36" r="0.9" fill="#FFFFFF" opacity="0.18"/>
                <path d="M 12,21 Q 14,18 16,21" fill="none" stroke="#357A29" stroke-width="1" stroke-linecap="round" opacity="0.14"/>
            </pattern>
            <radialGradient id="esSerraGrad" cx="50%" cy="50%" r="50%">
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
            <g class="cloud-1" transform="translate(210, 120)">
                <path d="M 0,18 Q -12,18 -12,8 Q -12,-2 0,-2 Q 4,-14 18,-14 Q 32,-14 35,-2 Q 46,-2 46,8 Q 46,18 34,18 Z" fill="#FFFFFF" opacity="0.62" stroke="#2D241E" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
            <g class="cloud-2" transform="translate(745, 220)">
                <path d="M 0,15 Q -10,15 -10,6 Q -10,-2 0,-2 Q 3,-12 15,-12 Q 26,-12 29,-2 Q 38,-2 38,6 Q 38,15 28,15 Z" fill="#FFFFFF" opacity="0.54" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
            </g>
        </g>

        <!-- BASE 2.5D DO ESTADO DO ESPÍRITO SANTO -->
        <g id="mg-3d-base">
            <!-- Halo costeiro animado -->
            <use href="#es-outline-path" transform="translate(0, 22)" fill="none" stroke="#8CE9FA" stroke-width="76" stroke-linejoin="round" opacity="0.38"/>
            <use href="#es-outline-path" transform="translate(0, 22)" fill="none" stroke="#B7F4FF" stroke-width="40" stroke-linejoin="round" opacity="0.52"/>
            <use href="#es-outline-path" transform="translate(0, 24)" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-dasharray="28 18" stroke-linecap="round" stroke-linejoin="round" class="sea-foam-ring" opacity="0.78"/>

            <!-- Barquinhos proporcionais no litoral capixaba -->
            <use href="#sym-sailboat" x="695" y="295" width="26" height="22"/>
            <use href="#sym-sailboat" x="635" y="510" width="28" height="24"/>
            <use href="#sym-sailboat" x="550" y="680" width="24" height="21"/>

            <!-- Sombra e extrusão 2.5D -->
            <use href="#es-outline-path" transform="translate(10, 44)" fill="rgba(45, 36, 30, 0.10)"/>
            <use href="#es-outline-path" transform="translate(0, 26)" fill="url(#mgDeepBase)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>
            <use href="#es-outline-path" transform="translate(0, 14)" fill="url(#mgExtrusion)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>

            <g id="mg-surface-group">
                <use href="#es-outline-path" fill="url(#mgSurface)" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
                <g clip-path="url(#es-clip)">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#es-terrain-grain)" opacity="0.9"/>
                    <ellipse cx="430" cy="480" rx="135" ry="165" fill="url(#esSerraGrad)"/>

                    <!-- Faixa de Areia do Litoral Capixaba -->
                    <path d="M 672,145 Q 655,280 628,415 Q 595,550 510,665 Q 465,715 435,725" fill="none" stroke="#FDE68A" stroke-width="14" stroke-linecap="round" opacity="0.78"/>

                    <!-- Rio Doce -->
                    <path class="map-river-main" d="M 342,275 Q 445,290 545,305 T 652,320" fill="none" stroke="#38BDF8" stroke-width="7" stroke-linecap="round" opacity="0.82"/>
                    <path class="map-river-shine" d="M 342,275 Q 445,290 545,305 T 652,320" fill="none" stroke="#E0F2FE" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>

                    <!-- Montanhas Capixabas, Caparaó, Café e Palmeirais -->
                    <use href="#sym-mtn-twin" x="345" y="575" width="48" height="26"/>
                    <use href="#sym-mtn-green" x="435" y="475" width="42" height="26"/>
                    <use href="#sym-coffee-row" x="415" y="380" width="32" height="14"/>
                    <use href="#sym-coffee-row" x="465" y="195" width="32" height="14"/>
                    <use href="#sym-tree-lush" x="515" y="245" width="24" height="24"/>
                    <use href="#sym-tree-palm" x="635" y="175" width="20" height="24"/>
                    <use href="#sym-tree-palm" x="565" y="485" width="20" height="24"/>
                    <use href="#sym-tree-palm" x="495" y="645" width="20" height="24"/>
                </g>

                <!-- Neblina do Modo Exploração -->
                <g id="exploration-fog-layer" class="hidden" clip-path="url(#es-clip)" pointer-events="none">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#mgFogGrad)" mask="url(#exploration-fog-mask)"/>
                </g>

                <!-- Trajeto Ilustrativo da Capital (ES) -->
                <g id="illustrative-route-layer" class="hidden" pointer-events="none" aria-hidden="true">
                    <path id="illustrative-route-path" d="" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-dasharray="9 8" stroke-linecap="round" opacity="0.88"/>
                    <g id="animated-car" transform="translate(565, 585)">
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
                <use href="#es-outline-path" fill="none" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
            </g>
        </g>

        <!-- Pássaros & Rosa dos Ventos -->
        <g id="ambient-birds" pointer-events="none" aria-hidden="true">
            <g class="ambient-bird bird-1" stroke="#2D241E" stroke-width="1.8" fill="none" stroke-linecap="round">
                <path d="M 730,415 Q 735,409 740,415 Q 745,409 750,415"/>
            </g>
            <g class="ambient-bird bird-2" stroke="#2D241E" stroke-width="1.7" fill="none" stroke-linecap="round">
                <path d="M 240,320 Q 245,314 250,320 Q 255,314 260,320"/>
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

    const ES_PLACES = [
        // Grande Vitória
        { id: "es-vitoria", state: "ES", name: "Vitória", mapsQuery: "Vitória, ES, Brasil", region: "Grande Vitória", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 58.49, y: 67.66, highlights: "Curva da Jurema, Ilha do Boi, Palácio Anchieta e Projeto Tamar." },
        { id: "es-vila-velha", state: "ES", name: "Vila Velha", mapsQuery: "Convento da Penha, Vila Velha, ES, Brasil", region: "Grande Vitória", distBH: 10, distCapital: 10, icon: "church", priority: true, x: 58.96, y: 68.31, highlights: "Convento da Penha, Praia da Costa, Farol de Santa Luzia e Fábrica Garoto." },
        { id: "es-serra-jacaraipe", state: "ES", name: "Serra / Jacaraípe", mapsQuery: "Praia de Jacaraípe, Serra, ES, Brasil", region: "Grande Vitória", distBH: 28, distCapital: 28, icon: "beach", x: 58.59, y: 62.89, highlights: "Manguinhos, Jacaraípe, Mestre Álvaro e Igreja dos Reis Magos." },
        { id: "es-guarapari", state: "ES", name: "Guarapari", mapsQuery: "Praia do Morro, Guarapari, ES, Brasil", region: "Grande Vitória", distBH: 54, distCapital: 54, icon: "beach", priority: true, x: 54.85, y: 76.55, highlights: "Praia do Morro, Bacutia, Meaípe, Setiba e areias monazíticas." },

        // Montanhas Capixabas
        { id: "es-domingos-martins", state: "ES", name: "Domingos Martins / Pedra Azul", mapsQuery: "Pedra Azul, Domingos Martins, ES, Brasil", region: "Montanhas Capixabas", distBH: 95, distCapital: 95, icon: "mountain", priority: true, x: 52.07, y: 68.76, highlights: "Rota do Lagarto, Pedra Azul, cultura alemã e cafés especiais." },
        { id: "es-santa-teresa", state: "ES", name: "Santa Teresa", mapsQuery: "Santa Teresa, ES, Brasil", region: "Montanhas Capixabas", distBH: 78, distCapital: 78, icon: "museum", priority: true, x: 53.21, y: 58.35, highlights: "Primeira colônia italiana do Brasil, Rua do Lazer e Museu Mello Leitão." },
        { id: "es-venda-nova-imigrante", state: "ES", name: "Venda Nova do Imigrante", mapsQuery: "Venda Nova do Imigrante, ES, Brasil", region: "Montanhas Capixabas", distBH: 105, distCapital: 105, icon: "coffee", x: 43.26, y: 67.95, highlights: "Capital Nacional do Agroturismo, Festa da Polenta e fazendas." },
        { id: "es-alfredo-chaves", state: "ES", name: "Alfredo Chaves", mapsQuery: "Matilde, Alfredo Chaves, ES, Brasil", region: "Montanhas Capixabas", distBH: 90, distCapital: 90, icon: "waterfall", x: 50.31, y: 75.63, highlights: "Cachoeira de Matilde, rampa de voo livre e túneis ferroviários." },

        // Caparaó & Sul
        { id: "es-dourados-caparao", state: "ES", name: "Dores do Rio Preto / Caparaó", mapsQuery: "Pedra Menina, Dores do Rio Preto, ES, Brasil", region: "Caparaó e Sul", distBH: 215, distCapital: 215, icon: "mountain", priority: true, x: 30.2, y: 76.94, highlights: "Portaria capixaba do Parque Nacional do Caparaó e cafés premiados." },
        { id: "es-anchieta", state: "ES", name: "Anchieta / Iriri", mapsQuery: "Balneário de Iriri, Anchieta, ES, Brasil", region: "Caparaó e Sul", distBH: 82, distCapital: 82, icon: "beach", x: 52.38, y: 79.45, highlights: "Santuário Nacional de São José de Anchieta e praias de Iriri." },
        { id: "es-marataizes", state: "ES", name: "Marataízes", mapsQuery: "Marataízes, ES, Brasil", region: "Caparaó e Sul", distBH: 132, distCapital: 132, icon: "beach", x: 48.76, y: 85.45, highlights: "Falésias, Lagoa do Siri e Praia Central." },
        { id: "es-cachoeiro", state: "ES", name: "Cachoeiro de Itapemirim", mapsQuery: "Cachoeiro de Itapemirim, ES, Brasil", region: "Caparaó e Sul", distBH: 138, distCapital: 138, icon: "city", x: 43.55, y: 80.7, highlights: "Terra de Roberto Carlos, Pedra do Itabira e Pico do Frade e a Freira." },

        // Litoral Norte & Noroeste
        { id: "es-aracruz", state: "ES", name: "Aracruz / Santa Cruz", mapsQuery: "Santa Cruz, Aracruz, ES, Brasil", region: "Litoral Norte", distBH: 80, distCapital: 80, icon: "beach", x: 59.16, y: 55.49, highlights: "Praia dos Padres, Barra do Sahy e aldeias indígenas." },
        { id: "es-linhares", state: "ES", name: "Linhares / Regência", mapsQuery: "Regência, Linhares, ES, Brasil", region: "Litoral Norte", distBH: 135, distCapital: 135, icon: "beach", priority: true, x: 63.09, y: 45.04, highlights: "Lagoa Juparanã, Reserva Natural Vale e vila surfista de Regência." },
        { id: "es-sao-mateus", state: "ES", name: "São Mateus / Guriri", mapsQuery: "Ilha de Guriri, São Mateus, ES, Brasil", region: "Litoral Norte", distBH: 215, distCapital: 215, icon: "beach", x: 66.91, y: 28.5, highlights: "Sítio Histórico Porto de São Mateus e Ilha de Guriri." },
        { id: "es-itaunas", state: "ES", name: "Itaúnas / Conceição da Barra", mapsQuery: "Vila de Itaúnas, Conceição da Barra, ES, Brasil", region: "Litoral Norte", distBH: 265, distCapital: 265, icon: "beach", priority: true, x: 69.16, y: 25.24, highlights: "Dunas douradas, Parque Estadual de Itaúnas e forró pé de serra." },
        { id: "es-colatina", state: "ES", name: "Colatina", mapsQuery: "Colatina, ES, Brasil", region: "Noroeste Capixaba", distBH: 130, distCapital: 130, icon: "city", x: 52.67, y: 48.84, highlights: "Ponte Florentino Avidos, pôr do sol no Rio Doce e Cristo Redentor." },
        { id: "es-pancas", state: "ES", name: "Pancas", mapsQuery: "Pontões Capixabas, Pancas, ES, Brasil", region: "Noroeste Capixaba", distBH: 178, distCapital: 178, icon: "canyon", priority: true, x: 48.48, y: 40.83, highlights: "Monumento Natural dos Pontões Capixabas, escalada e voo livre." }
    ];

    registerStateModule("ES", {
        name: "Espírito Santo",
        capitalName: "Vitória",
        capitalShort: "ES",
        capitalCoords: { x: 58.49, y: 67.66 },
        defaultRegion: "Espírito Santo",
        svgInnerHtml: ES_SVG_INNER,
        places: ES_PLACES
    });
})();
