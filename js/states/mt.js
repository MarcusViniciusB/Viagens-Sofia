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
            <path id="mt-outline-path" d="M 478.8,193.2 L 454.4,191.1 L 449.4,193.6 L 445.3,183.5 L 434.6,182.7 L 430.7,179.5 L 431.9,174.3 L 421.9,163.1 L 408.9,159.2 L 408.8,155.1 L 398.1,152.8 L 395.6,138.4 L 392.3,130.9 L 395.1,119.2 L 383.4,103 L 379.5,85.2 L 369.4,67.5 L 364.8,65 L 360.1,71.4 L 360.8,81.6 L 355.2,91 L 350,94.6 L 355.6,110.9 L 353.9,125.6 L 347.6,136.1 L 349.3,142.7 L 346.4,149.5 L 353.1,150 L 346.1,155.5 L 304.2,155.8 L 225.1,155.3 L 154,155.5 L 160.9,163.1 L 155.6,173.9 L 157.3,183.7 L 151.2,184.2 L 151.9,188.6 L 154,196.9 L 160.5,207.6 L 154.5,213.1 L 158.6,222.1 L 156.6,230.8 L 153.9,234.7 L 155.8,250 L 161.4,257.1 L 160.5,278.9 L 156,292.6 L 163.4,292.7 L 189.6,293 L 222.7,292.9 L 226.9,299.4 L 252.2,301.2 L 252,308.5 L 255.9,314.7 L 254.8,320.1 L 244,330 L 244.8,346.5 L 251.8,350.9 L 252.1,358.1 L 256.9,363.6 L 257.7,371.6 L 264.3,377.6 L 254,393.8 L 249,395 L 243.6,416.4 L 239.6,416.9 L 234.4,423.8 L 230.4,435.1 L 228.1,438.9 L 227.1,447.4 L 212.1,454.8 L 207.4,462.4 L 221.9,468.7 L 223.2,477.6 L 227.4,481.2 L 221.4,487.6 L 223.1,501.3 L 234.1,520.6 L 235.8,550.5 L 215.6,550.5 L 236.2,574.1 L 240.2,623.8 L 283.3,624.6 L 325.1,626.4 L 346.8,627.3 L 353.4,623.8 L 352.1,639.6 L 346.5,644.2 L 344,665.8 L 349.2,672.3 L 348.8,681.3 L 358.1,692 L 373.4,702.1 L 380.3,697.9 L 388.3,705.2 L 392,709.1 L 392.5,714.7 L 397.5,720.2 L 407,724.7 L 411.1,721.6 L 427.1,718.7 L 435.1,711.1 L 435.4,706.1 L 441.9,703.2 L 451.3,689.1 L 468.6,690.5 L 480.1,683.5 L 492.8,680.5 L 496.4,686 L 519.7,692.8 L 519.8,692.8 L 525.7,700.2 L 538.3,703.7 L 548.2,710.4 L 548.3,710.5 L 565.2,708.9 L 572.2,702.4 L 587.1,699.9 L 599.4,711.3 L 606.1,707.7 L 613.2,708.4 L 616.4,699.7 L 619.5,699.4 L 628.9,688.2 L 637.4,685.7 L 636,711.2 L 632.7,711.9 L 626.7,713.8 L 620.8,727.2 L 631.7,732.5 L 641.6,731.1 L 649.3,735 L 654.3,732 L 664.5,732.9 L 674.6,734.6 L 669,717.8 L 664.6,714.5 L 664.3,707.4 L 664.2,701.4 L 665.7,688.4 L 672.2,676.6 L 675.4,674.6 L 678.2,661.2 L 683.4,659.6 L 684.3,658 L 689.3,655.5 L 696.4,647 L 695.4,643.8 L 701.7,639.5 L 698.5,626 L 706.8,621 L 711.4,615 L 718.1,612.2 L 724.7,600.4 L 739.6,599.9 L 741.9,596.9 L 747.5,596 L 754.4,585.3 L 753.6,578.6 L 758.6,574.7 L 761.8,555.2 L 768.7,548.4 L 779.8,544 L 775.7,543.7 L 780,543.7 L 780.5,543.1 L 780.7,542.8 L 781,542.5 L 782.6,543.1 L 784.5,547.1 L 795.1,539.7 L 795.3,539.7 L 796.1,539.4 L 795.7,537.7 L 795.7,537.3 L 803.6,514.8 L 801.5,507.6 L 806.9,490.9 L 811.1,488.2 L 809.1,465 L 813.1,462.7 L 816.1,451.5 L 821.9,446.2 L 825.2,439 L 827.6,421.1 L 831.3,410.2 L 824.5,407.6 L 820.7,396.9 L 824.4,384.8 L 823.2,370.2 L 820.9,369.8 L 820.8,355.6 L 823.4,349 L 818.7,339.1 L 821.6,330 L 817.4,327.6 L 819.7,313.1 L 825.3,297.7 L 823.9,289.2 L 827.7,278 L 825.6,272.2 L 825.7,272.2 L 829.4,269 L 833.6,256.2 L 837,253 L 838.2,240.5 L 844,233 L 848.8,220.8 L 810.8,218.3 L 782.8,216.6 L 724.5,212.5 L 702.3,210.9 L 670.9,208.5 L 643,206.4 L 611.3,204 L 580.3,201.7 L 557,199.8 L 503.6,195.3 L 485.9,193.8 L 478.8,193.2 Z"/>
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
        { id: "mt-cuiaba", state: "MT", name: "Cuiabá", mapsQuery: "Cuiabá, MT, Brasil", region: "Cuiabá e Chapada", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 48.95, y: 72.75, highlights: "Orla do Porto, Parque Mãe Bonifácia, Museu do Rio e culinária pantaneira." },
        { id: "mt-chapada-dos-guimaraes", state: "MT", name: "Chapada dos Guimarães", mapsQuery: "Chapada dos Guimarães, MT, Brasil", region: "Cuiabá e Chapada", distBH: 68, distCapital: 68, icon: "canyon", priority: true, x: 51.08, y: 71.69, highlights: "Véu de Noiva, Cidade de Pedra, Morro de São Jerônimo e Portão do Inferno." },
        { id: "mt-nobres", state: "MT", name: "Nobres / Bom Jardim", mapsQuery: "Vila Bom Jardim, Nobres, MT, Brasil", region: "Cuiabá e Chapada", distBH: 145, distCapital: 145, icon: "waterfall", priority: true, x: 47.54, y: 65.84, highlights: "Aquário Encantado, Rio Triste, Lagoa das Araras e flutuação em águas cristalinas." },
        { id: "mt-jaciara", state: "MT", name: "Jaciara", mapsQuery: "Jaciara, MT, Brasil", region: "Cuiabá e Chapada", distBH: 145, distCapital: 145, icon: "waterfall", x: 55.83, y: 75.53, highlights: "Cachoeira da Fumaça, Vale das Águas Quentes e rafting." },

        // Pantanal Norte
        { id: "mt-pocone", state: "MT", name: "Poconé / Transpantaneira", mapsQuery: "Transpantaneira, Poconé, MT, Brasil", region: "Pantanal Norte", distBH: 105, distCapital: 105, icon: "mirante", priority: true, x: 45.72, y: 77.96, highlights: "Portal do Pantanal, Estrada Parque Transpantaneira e safári fotográfico." },
        { id: "mt-porto-jofre", state: "MT", name: "Porto Jofre", mapsQuery: "Porto Jofre, Poconé, MT, Brasil", region: "Pantanal Norte", distBH: 250, distCapital: 250, icon: "beach", priority: true, x: 44.72, y: 81.46, highlights: "Encontro dos Rios Cuiabá e Piquiri, habitat das onças-pintadas." },
        { id: "mt-caceres", state: "MT", name: "Cáceres", mapsQuery: "Cáceres, MT, Brasil", region: "Pantanal Norte", distBH: 220, distCapital: 220, icon: "city", x: 39.26, y: 76.47, highlights: "Festival Internacional de Pesca, Dolina Água Milagrosa e Rio Paraguai." },

        // Leste & Araguaia
        { id: "mt-barra-do-garcas", state: "MT", name: "Barra do Garças / Serra do Roncador", mapsQuery: "Barra do Garças, MT, Brasil", region: "Leste e Araguaia", distBH: 515, distCapital: 515, icon: "mountain", priority: true, x: 72.41, y: 74.94, highlights: "Parque Estadual da Serra Azul, águas quentes e misticismo da Serra do Roncador." },
        { id: "mt-rondonopolis", state: "MT", name: "Rondonópolis", mapsQuery: "Rondonópolis, MT, Brasil", region: "Leste e Araguaia", distBH: 215, distCapital: 215, icon: "city", x: 57.89, y: 79.55, highlights: "Horto Florestal, Rio Vermelho e Cidade de Pedra." },

        // Médio-Norte & Amazônia
        { id: "mt-alta-floresta", state: "MT", name: "Alta Floresta / Cristalino", mapsQuery: "Alta Floresta, MT, Brasil", region: "Amazônia Mato-Grossense", distBH: 800, distCapital: 800, icon: "mountain", priority: true, x: 49.02, y: 27.8, highlights: "Reserva Particular do Cristalino, observação de aves e Rio Teles Pires." },
        { id: "mt-sinop", state: "MT", name: "Sinop", mapsQuery: "Sinop, MT, Brasil", region: "Amazônia Mato-Grossense", distBH: 500, distCapital: 500, icon: "city", x: 52.55, y: 43.44, highlights: "Parque Florestal, Praia do Cortado e Catedral Sagrado Coração." },
        { id: "mt-sorriso", state: "MT", name: "Sorriso", mapsQuery: "Sorriso, MT, Brasil", region: "Amazônia Mato-Grossense", distBH: 420, distCapital: 420, icon: "city", x: 51.26, y: 48.77, highlights: "Parque Ecológico Claudino Francio e Salto Magessi." },

        // Oeste
        { id: "mt-tangara-da-serra", state: "MT", name: "Tangará da Serra", mapsQuery: "Salto das Nuvens, Tangará da Serra, MT, Brasil", region: "Oeste", distBH: 245, distCapital: 245, icon: "waterfall", x: 40.42, y: 65.09, highlights: "Salto das Nuvens, Salto Maciel e Serra de Tapirapuã." },
        { id: "mt-vila-bela", state: "MT", name: "Vila Bela da Santíssima Trindade", mapsQuery: "Cachoeira do Jatobá, Vila Bela da Santíssima Trindade, MT, Brasil", region: "Oeste", distBH: 525, distCapital: 525, icon: "waterfall", priority: true, x: 25.38, y: 68.1, highlights: "Primeira capital de MT, Ruínas da Matriz e Cachoeira do Jatobá (252m)." }
    ];

    registerStateModule("MT", {
        name: "Mato Grosso",
        capitalName: "Cuiabá",
        capitalShort: "MT",
        capitalCoords: { x: 48.95, y: 72.75 },
        defaultRegion: "Mato Grosso",
        svgInnerHtml: MT_SVG_INNER,
        places: MT_PLACES
    });
})();
