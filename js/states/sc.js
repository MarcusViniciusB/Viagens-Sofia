// =====================================================================
// MÓDULO DO ESTADO: SANTA CATARINA (SC)
// SVG Diorama 2.5D + Destinos Turísticos Catarinenses (distCapital em km)
// =====================================================================

(function () {
    const SC_SVG_INNER = `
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
            <path id="sc-outline-path" d="M 291.8,184.4 L 279.3,177.7 L 274,179.1 L 260.4,174.4 L 251.7,170.4 L 242,169.6 L 219.4,170.6 L 214.8,171.1 L 200.8,172.5 L 180.3,169.1 L 178.8,168.6 L 151.9,151.3 L 138.2,157 L 138.2,157 L 105.8,151.5 L 98.1,182.8 L 98.1,185.3 L 93.1,201.9 L 91.5,213 L 94.1,239.3 L 99.8,255.7 L 100.1,264.3 L 100.7,273 L 91.2,283.8 L 75,312.6 L 77.7,313.9 L 93.6,315.1 L 111.9,316.3 L 120,314.1 L 129.3,317.1 L 149.9,302.6 L 159.1,306.3 L 155,319.9 L 176,316.8 L 193.2,302 L 202.4,299.4 L 206.3,307.7 L 209.6,321.3 L 228.3,313 L 236.1,318.8 L 238.5,319.2 L 253.1,333 L 276,325.3 L 277.3,328.7 L 293.4,321.3 L 295.5,332.7 L 298.8,334.4 L 314,339.1 L 320,328.2 L 325.7,341.1 L 344,343.4 L 353,343.9 L 363.2,348.9 L 382.7,366.5 L 386,374.8 L 393.6,373.5 L 407.1,367.3 L 417.8,368.9 L 426.2,384.4 L 431,381.2 L 445,389.7 L 468.1,409.4 L 473.7,412.2 L 507.8,435.6 L 507.3,438.8 L 515.9,452.2 L 519.5,449.6 L 535.5,465.9 L 555.2,502.3 L 563.5,506 L 576.2,527.7 L 605.6,534.7 L 661,542.8 L 676.2,535.9 L 700.2,541 L 714.1,549.7 L 717.8,569.1 L 717.7,569.3 L 705.4,565.7 L 696.5,583.8 L 681.8,586.1 L 679.3,615.5 L 678.5,625.2 L 678.2,646.2 L 669.1,666.3 L 650.2,668.2 L 649.2,681.7 L 665.3,696.6 L 666.4,695.6 L 653.9,679.4 L 678.2,669.2 L 686.9,672 L 704,684.4 L 716.3,691.4 L 726.8,676.1 L 746.9,651 L 768.6,626.5 L 782,613.7 L 797.9,599.5 L 849.2,566.7 L 866.6,547.3 L 872.8,518.6 L 884,478.5 L 886.1,449 L 891.4,441.9 L 893,431.3 L 902.1,420.3 L 925,362.1 L 917.8,349.9 L 900.8,354.8 L 890.1,338.6 L 888.9,321.3 L 892.7,320.2 L 905.6,317.9 L 903.6,302.5 L 891.6,308.5 L 891,293.8 L 884.9,276.1 L 882.8,267.8 L 886,252.6 L 879.8,242.9 L 876.6,233.6 L 879.3,209.5 L 881.4,203.6 L 890.2,186.9 L 906,145.9 L 894.1,137 L 890.1,103.4 L 876.6,104.7 L 834.8,105.8 L 832.1,105.2 L 790.7,112.9 L 771,131.6 L 760.4,137.4 L 751.6,140 L 751.4,141.6 L 733.4,147.3 L 719.8,140.8 L 692.7,113.8 L 681.9,110.8 L 672.7,109.5 L 642.1,119.8 L 629.9,115 L 614.8,127.2 L 583,107.9 L 573.9,118.5 L 563.2,139.4 L 562.3,140.5 L 531.7,158.3 L 517.5,148.8 L 503.9,147.4 L 484.6,159.9 L 476.9,169.2 L 474.1,175.4 L 469.4,180.9 L 481.6,211.8 L 479,217.8 L 455.3,224 L 452.2,233.4 L 436.5,209.6 L 388,209.7 L 356.1,203.5 L 336,189.4 L 291.8,184.4 Z"/>
            <clipPath id="sc-clip">
                <use href="#sc-outline-path"/>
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
            <pattern id="sc-terrain-grain" width="44" height="44" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="9" r="1.1" fill="#357A29" opacity="0.14"/>
                <circle cx="29" cy="14" r="0.9" fill="#FFFFFF" opacity="0.22"/>
                <circle cx="19" cy="31" r="1.2" fill="#357A29" opacity="0.12"/>
                <circle cx="38" cy="36" r="0.9" fill="#FFFFFF" opacity="0.18"/>
                <path d="M 12,21 Q 14,18 16,21" fill="none" stroke="#357A29" stroke-width="1" stroke-linecap="round" opacity="0.14"/>
            </pattern>
            <radialGradient id="scSerraGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#4A9B3B" stop-opacity="0.45"/>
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
            <g class="cloud-1" transform="translate(155, 165)">
                <path d="M 0,18 Q -12,18 -12,8 Q -12,-2 0,-2 Q 4,-14 18,-14 Q 32,-14 35,-2 Q 46,-2 46,8 Q 46,18 34,18 Z" fill="#FFFFFF" opacity="0.62" stroke="#2D241E" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
            <g class="cloud-2" transform="translate(765, 100)">
                <path d="M 0,15 Q -10,15 -10,6 Q -10,-2 0,-2 Q 3,-12 15,-12 Q 26,-12 29,-2 Q 38,-2 38,6 Q 38,15 28,15 Z" fill="#FFFFFF" opacity="0.54" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
            </g>
        </g>

        <!-- BASE 2.5D DO ESTADO DE SANTA CATARINA -->
        <g id="mg-3d-base">
            <use href="#sc-outline-path" transform="translate(0, 22)" fill="none" stroke="#8CE9FA" stroke-width="76" stroke-linejoin="round" opacity="0.38"/>
            <use href="#sc-outline-path" transform="translate(0, 22)" fill="none" stroke="#B7F4FF" stroke-width="40" stroke-linejoin="round" opacity="0.52"/>
            <use href="#sc-outline-path" transform="translate(0, 24)" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-dasharray="28 18" stroke-linecap="round" stroke-linejoin="round" class="sea-foam-ring" opacity="0.78"/>

            <use href="#sym-sailboat" x="900" y="340" width="28" height="24"/>
            <use href="#sym-sailboat" x="855" y="545" width="26" height="22"/>
            <use href="#sym-sailboat" x="745" y="675" width="24" height="21"/>

            <use href="#sc-outline-path" transform="translate(10, 44)" fill="rgba(45, 36, 30, 0.10)"/>
            <use href="#sc-outline-path" transform="translate(0, 26)" fill="url(#mgDeepBase)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>
            <use href="#sc-outline-path" transform="translate(0, 14)" fill="url(#mgExtrusion)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>

            <g id="mg-surface-group">
                <use href="#sc-outline-path" fill="url(#mgSurface)" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
                <g clip-path="url(#sc-clip)">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#sc-terrain-grain)" opacity="0.9"/>
                    <ellipse cx="620" cy="480" rx="145" ry="145" fill="url(#scSerraGrad)"/>

                    <!-- Faixa de Areia do Litoral Catarinense -->
                    <path d="M 855,195 Q 875,320 855,455 Q 815,585 675,680" fill="none" stroke="#FDE68A" stroke-width="14" stroke-linecap="round" opacity="0.78"/>

                    <!-- Rio Itajaí-Açu e Rio Uruguai -->
                    <path class="map-river-main" d="M 615,310 Q 705,305 785,295 T 860,285" fill="none" stroke="#38BDF8" stroke-width="6.5" stroke-linecap="round" opacity="0.82"/>
                    <path class="map-river-shine" d="M 615,310 Q 705,305 785,295 T 860,285" fill="none" stroke="#E0F2FE" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
                    <path class="map-river-sec" d="M 415,495 Q 305,470 205,460 T 115,435" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round" opacity="0.72"/>

                    <!-- Serra Catarinense, Araucárias e Palmeirais -->
                    <use href="#sym-mtn-twin" x="625" y="485" width="52" height="28"/>
                    <use href="#sym-mtn-green" x="565" y="435" width="42" height="26"/>
                    <use href="#sym-tree-araucaria" x="595" y="510" width="22" height="26"/>
                    <use href="#sym-tree-araucaria" x="520" y="475" width="22" height="26"/>
                    <use href="#sym-tree-araucaria" x="455" y="385" width="22" height="26"/>
                    <use href="#sym-tree-lush" x="675" y="255" width="24" height="24"/>
                    <use href="#sym-tree-palm" x="835" y="365" width="20" height="24"/>
                    <use href="#sym-tree-palm" x="805" y="495" width="20" height="24"/>
                    <use href="#sym-tree-palm" x="715" y="615" width="20" height="24"/>
                </g>

                <g id="exploration-fog-layer" class="hidden" clip-path="url(#sc-clip)" pointer-events="none">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#mgFogGrad)" mask="url(#exploration-fog-mask)"/>
                </g>

                <g id="illustrative-route-layer" class="hidden" pointer-events="none" aria-hidden="true">
                    <path id="illustrative-route-path" d="" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-dasharray="9 8" stroke-linecap="round" opacity="0.88"/>
                    <g id="animated-car" transform="translate(825, 535)">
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

                <use href="#sc-outline-path" fill="none" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
            </g>
        </g>

        <g id="ambient-birds" pointer-events="none" aria-hidden="true">
            <g class="ambient-bird bird-1" stroke="#2D241E" stroke-width="1.8" fill="none" stroke-linecap="round">
                <path d="M 880,220 Q 885,214 890,220 Q 895,214 900,220"/>
            </g>
            <g class="ambient-bird bird-2" stroke="#2D241E" stroke-width="1.7" fill="none" stroke-linecap="round">
                <path d="M 275,210 Q 280,204 285,210 Q 290,204 295,210"/>
            </g>
        </g>

        <g transform="translate(155, 645)" opacity="0.92">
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

    const SC_PLACES = [
        // Grande Florianópolis
        { id: "sc-florianopolis", state: "SC", name: "Florianópolis", mapsQuery: "Florianópolis, SC, Brasil", region: "Grande Florianópolis", distBH: 0, distCapital: 0, icon: "beach", priority: true, x: 89.75, y: 48.44, highlights: "Ilha da Magia, Ponte Hercílio Luz, Lagoa da Conceição, Jurerê e Praia da Joaquina." },
        { id: "sc-santo-amaro-imperatriz", state: "SC", name: "Santo Amaro da Imperatriz", mapsQuery: "Santo Amaro da Imperatriz, SC, Brasil", region: "Grande Florianópolis", distBH: 35, distCapital: 35, icon: "thermal", x: 86.11, y: 50.42, highlights: "Águas termais, rafting no Rio Cubatão e Parque Estadual da Serra do Tabuleiro." },
        { id: "sc-guarda-do-embau", state: "SC", name: "Guarda do Embaú", mapsQuery: "Guarda do Embaú, Palhoça, SC, Brasil", region: "Grande Florianópolis", distBH: 50, distCapital: 50, icon: "beach", priority: true, x: 87.85, y: 49.55, highlights: "Reserva Mundial de Surf, travessia do Rio da Madre e Pedra do Urubu." },

        // Litoral Norte & Costa Esmeralda
        { id: "sc-balneario-camboriu", state: "SC", name: "Balneário Camboriú", mapsQuery: "Balneário Camboriú, SC, Brasil", region: "Litoral Norte e Costa Esmeralda", distBH: 82, distCapital: 82, icon: "city", priority: true, x: 88.39, y: 35.23, highlights: "Parque Unipraias, Cristo Luz, Praia Central e Roda-Gigante FG Big Wheel." },
        { id: "sc-bombinhas", state: "SC", name: "Bombinhas", mapsQuery: "Bombinhas, SC, Brasil", region: "Litoral Norte e Costa Esmeralda", distBH: 75, distCapital: 75, icon: "beach", priority: true, x: 90.26, y: 38.41, highlights: "Capital do Mergulho Ecológico, Sepultura, Quatro Ilhas e Mirante Eco 360." },
        { id: "sc-itapema", state: "SC", name: "Itapema / Porto Belo", mapsQuery: "Itapema, SC, Brasil", region: "Litoral Norte e Costa Esmeralda", distBH: 68, distCapital: 68, icon: "beach", x: 88.68, y: 37.27, highlights: "Meia Praia, Mirante do Encanto e Ilha de Porto Belo." },
        { id: "sc-penha-beto-carrero", state: "SC", name: "Penha / Beto Carrero", mapsQuery: "Beto Carrero World, Penha, SC, Brasil", region: "Litoral Norte e Costa Esmeralda", distBH: 112, distCapital: 112, icon: "monument", priority: true, x: 86.3, y: 31.44, highlights: "Parque Beto Carrero World, Praia da Armação e Ponta da Vigia." },
        { id: "sc-sao-francisco-do-sul", state: "SC", name: "São Francisco do Sul", mapsQuery: "São Francisco do Sul, SC, Brasil", region: "Litoral Norte e Costa Esmeralda", distBH: 195, distCapital: 195, icon: "beach", x: 88.4, y: 19.1, highlights: "Centro histórico colonial, Museu Nacional do Mar e Prainha." },

        // Vale Europeu & Norte
        { id: "sc-blumenau", state: "SC", name: "Blumenau", mapsQuery: "Vila Germânica, Blumenau, SC, Brasil", region: "Vale Europeu e Norte", distBH: 140, distCapital: 140, icon: "city", priority: true, x: 81.61, y: 33.52, highlights: "Oktoberfest, Parque Vila Germânica, Museu da Cerveja e arquitetura enxaimel." },
        { id: "sc-pomerode", state: "SC", name: "Pomerode", mapsQuery: "Pomerode, SC, Brasil", region: "Vale Europeu e Norte", distBH: 165, distCapital: 165, icon: "museum", priority: true, x: 79.94, y: 29.65, highlights: "Cidade mais alemã do Brasil, Rota do Enxaimel e Alles Park." },
        { id: "sc-joinville", state: "SC", name: "Joinville", mapsQuery: "Joinville, SC, Brasil", region: "Vale Europeu e Norte", distBH: 180, distCapital: 180, icon: "city", x: 85.07, y: 20.13, highlights: "Rua das Palmeiras, Festival de Dança, Escola Bolshoi e Mirante." },
        { id: "sc-nova-trento", state: "SC", name: "Nova Trento", mapsQuery: "Santuário Santa Paulina, Nova Trento, SC, Brasil", region: "Vale Europeu e Norte", distBH: 85, distCapital: 85, icon: "church", x: 83.8, y: 41.49, highlights: "Santuário Santa Paulina, vinícolas italianas e Morro da Cruz." },

        // Serra Catarinense
        { id: "sc-urubici", state: "SC", name: "Urubici", mapsQuery: "Morro da Igreja, Urubici, SC, Brasil", region: "Serra Catarinense", distBH: 170, distCapital: 170, icon: "mountain", priority: true, x: 73.5, y: 57.67, highlights: "Morro da Igreja, Pedra Furada, Serra do Corvo Branco e Cascata do Avencal." },
        { id: "sc-bom-jardim-da-serra", state: "SC", name: "Bom Jardim / Serra do Rio do Rastro", mapsQuery: "Mirante Serra do Rio do Rastro, Bom Jardim da Serra, SC, Brasil", region: "Serra Catarinense", distBH: 225, distCapital: 225, icon: "mirante", priority: true, x: 72.8, y: 64.74, highlights: "Serra do Rio do Rastro, Cânion da Ronda e mirantes cinematográficos." },
        { id: "sc-sao-joaquim", state: "SC", name: "São Joaquim", mapsQuery: "São Joaquim, SC, Brasil", region: "Serra Catarinense", distBH: 225, distCapital: 225, icon: "mountain", x: 68.01, y: 63.66, highlights: "Vinhos de altitude, maçãs, geadas e Parque Nacional de São Joaquim." },
        { id: "sc-lages", state: "SC", name: "Lages", mapsQuery: "Lages, SC, Brasil", region: "Serra Catarinense", distBH: 225, distCapital: 225, icon: "city", x: 62.1, y: 53.27, highlights: "Festa Nacional do Pinhão, turismo rural e fazendas centenárias." },

        // Litoral Sul
        { id: "sc-garopaba", state: "SC", name: "Garopaba / Praia do Rosa", mapsQuery: "Praia do Rosa, Imbituba, SC, Brasil", region: "Litoral Sul", distBH: 90, distCapital: 90, icon: "beach", priority: true, x: 86.7, y: 57.54, highlights: "Praia do Rosa, Dunas do Siriú, surf e observação de baleias-francas." },
        { id: "sc-laguna", state: "SC", name: "Laguna", mapsQuery: "Laguna, SC, Brasil", region: "Litoral Sul", distBH: 125, distCapital: 125, icon: "beach", x: 86.18, y: 67.96, highlights: "Farol de Santa Marta, centro histórico e pesca com auxílio dos botos." },
        { id: "sc-praia-grande-sc", state: "SC", name: "Praia Grande (Cânions)", mapsQuery: "Praia Grande, SC, Brasil", region: "Litoral Sul", distBH: 280, distCapital: 280, icon: "canyon", priority: true, x: 67.9, y: 83.49, highlights: "Capital dos Cânions, passeios de balão e Cânion Malacara." },

        // Meio-Oeste & Oeste
        { id: "sc-treze-tilias", state: "SC", name: "Treze Tílias", mapsQuery: "Treze Tílias, SC, Brasil", region: "Meio-Oeste e Oeste", distBH: 420, distCapital: 420, icon: "museum", x: 45.26, y: 35.44, highlights: "Tirol Brasileiro, arquitetura austríaca e esculturas em madeira." },
        { id: "sc-piratuba", state: "SC", name: "Piratuba", mapsQuery: "Termas de Piratuba, SC, Brasil", region: "Meio-Oeste e Oeste", distBH: 440, distCapital: 440, icon: "thermal", x: 39.69, y: 44.7, highlights: "Parque Termal de Piratuba e passeio de Maria Fumaça." },
        { id: "sc-chapeco", state: "SC", name: "Chapecó", mapsQuery: "Chapecó, SC, Brasil", region: "Meio-Oeste e Oeste", distBH: 550, distCapital: 550, icon: "city", x: 26.5, y: 37.59, highlights: "Ecoparque, Monumento O Desbravador e Arena Condá." }
    ];

    registerStateModule("SC", {
        name: "Santa Catarina",
        capitalName: "Florianópolis",
        capitalShort: "SC",
        capitalCoords: { x: 89.75, y: 48.44 },
        defaultRegion: "Santa Catarina",
        svgInnerHtml: SC_SVG_INNER,
        places: SC_PLACES
    });
})();
