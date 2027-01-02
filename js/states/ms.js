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
            <path id="ms-outline-path" d="M 604.2,144.8 L 596.7,149.4 L 585.2,143.4 L 570.5,145.6 L 554.4,137.3 L 563.1,116.6 L 572,113.7 L 576.9,112.6 L 579.1,73 L 566.3,77 L 552.4,94.2 L 547.9,94.7 L 543,108.2 L 532.6,107.2 L 522.5,112.6 L 504.3,95 L 482.1,98.9 L 471.7,109 L 446.6,111.5 L 446.4,111.3 L 431.8,100.9 L 413.1,95.6 L 404.2,84 L 404.1,84 L 369.4,73.5 L 364.1,65 L 345.3,69.6 L 328.1,80.4 L 302.4,78.3 L 288.5,100.1 L 278.8,104.7 L 278.3,112.4 L 266.4,124.2 L 242.6,128.7 L 236.5,133.4 L 222.4,126.5 L 215,118 L 214.2,109.3 L 208.8,103.2 L 206,110.2 L 212.5,119.1 L 211.6,128.9 L 225,158.3 L 235.9,168.2 L 226.4,168.9 L 207.5,232.9 L 212.6,246 L 206,246.1 L 174.3,316.4 L 199.1,337 L 170.9,355.9 L 177.5,364.5 L 179.6,377.5 L 186.6,382.9 L 185.1,398.9 L 190.1,408.3 L 198.6,412.3 L 190,417.3 L 199.1,419.9 L 192.7,426.8 L 201.4,430.7 L 198.4,440.8 L 199.5,467.7 L 189.8,491.6 L 196.7,503.3 L 189,519 L 193.9,522.1 L 186.7,542.7 L 209.2,547.6 L 221.7,543.3 L 230.2,550.9 L 248.1,557.9 L 272.7,556.6 L 291.4,563.3 L 316.4,554.2 L 322.4,543.5 L 332.4,541.4 L 336.7,551.7 L 349.1,561.1 L 382.4,562 L 389.3,571.4 L 393.3,587.7 L 403.3,601.4 L 398.5,616.9 L 404.8,646.1 L 410,654.7 L 413.2,668 L 408.1,678.2 L 410.8,692.2 L 419.4,700.9 L 418.5,720.3 L 422.4,725.9 L 435.2,727.6 L 453.4,727.7 L 487.8,711.9 L 511.2,721.7 L 523.9,735 L 534.6,728.3 L 542.3,715.3 L 542.4,709.5 L 545.3,698 L 547.2,692.3 L 553.6,674.3 L 571.6,666.1 L 575.9,658.8 L 583,643.4 L 583.2,631.6 L 591.2,620.6 L 603.6,613.1 L 611.1,608.4 L 619.1,605.3 L 629.3,597.5 L 631.3,594.5 L 634.2,587.4 L 645.6,580.1 L 672.2,563.5 L 690.3,552.1 L 696.2,545.2 L 702.8,531.4 L 717.2,511.8 L 726.7,502.7 L 722.5,492.3 L 735.3,484.9 L 744.4,469.6 L 742.8,456.2 L 752.5,441.9 L 766,431.5 L 765,413.1 L 770.4,400.3 L 771.1,399.9 L 784.7,385 L 791.5,374.3 L 812.8,367 L 822.6,349.1 L 822.7,348.1 L 819.7,319.5 L 819.3,309.8 L 829.1,300 L 828.7,288.1 L 814.4,272.5 L 782,258.2 L 773.7,256.5 L 759.8,254.1 L 745.3,247.7 L 737.2,239.6 L 724.6,237.9 L 715.2,227.8 L 701.5,226 L 694.4,217.8 L 686.2,211.2 L 663.8,212.7 L 652.4,208.2 L 648.1,205.1 L 644.1,198.9 L 655.6,186.6 L 662.8,180.8 L 657.2,175.7 L 631.8,176 L 627.9,153.7 L 634.3,148.8 L 619.3,146.2 L 604.2,144.8 Z"/>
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
        { id: "ms-campo-grande", state: "MS", name: "Campo Grande", mapsQuery: "Campo Grande, MS, Brasil", region: "Campo Grande e Centro", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 49.27, y: 47.92, highlights: "Parque das Nações Indígenas, Bioparque Pantanal, Feira Central e araras-canindé." },
        { id: "ms-aquidauana", state: "MS", name: "Aquidauana / Piraputanga", mapsQuery: "Piraputanga, Aquidauana, MS, Brasil", region: "Campo Grande e Centro", distBH: 140, distCapital: 140, icon: "mountain", x: 38.75, y: 48.14, highlights: "Estrada Parque de Piraputanga, Morro do Paxixi e cânions." },

        // Serra da Bodoquena & Bonito
        { id: "ms-bonito", state: "MS", name: "Bonito", mapsQuery: "Bonito, MS, Brasil", region: "Bonito e Bodoquena", distBH: 295, distCapital: 295, icon: "waterfall", priority: true, x: 32.42, y: 56.15, highlights: "Gruta do Lago Azul, Rio Sucuri, Abismo Anhumas e flutuação em águas cristalinas." },
        { id: "ms-jardim", state: "MS", name: "Jardim / Buraco das Araras", mapsQuery: "Buraco das Araras, Jardim, MS, Brasil", region: "Bonito e Bodoquena", distBH: 235, distCapital: 235, icon: "cave", priority: true, x: 35.46, y: 60.45, highlights: "Recanto Ecológico Rio da Prata, Lagoa Misteriosa e Buraco das Araras." },
        { id: "ms-bodoquena", state: "MS", name: "Bodoquena / Boca da Onça", mapsQuery: "Boca da Onça, Bodoquena, MS, Brasil", region: "Bonito e Bodoquena", distBH: 265, distCapital: 265, icon: "waterfall", priority: true, x: 30.33, y: 49, highlights: "Cachoeira Boca da Onça (156m), Parque Nacional da Serra da Bodoquena." },

        // Pantanal Sul
        { id: "ms-corumba", state: "MS", name: "Corumbá / Estrada Parque", mapsQuery: "Corumbá, MS, Brasil", region: "Pantanal Sul", distBH: 425, distCapital: 425, icon: "beach", priority: true, x: 21.8, y: 30.43, highlights: "Capital do Pantanal, Rio Paraguai, Casario do Porto e Estrada Parque." },
        { id: "ms-miranda", state: "MS", name: "Miranda", mapsQuery: "Miranda, MS, Brasil", region: "Pantanal Sul", distBH: 205, distCapital: 205, icon: "train", priority: true, x: 33.41, y: 45.34, highlights: "Fazenda San Francisco, Trem do Pantanal e safári pantaneiro." },

        // Norte & Bolsão
        { id: "ms-costa-rica", state: "MS", name: "Costa Rica", mapsQuery: "Parque Estadual das Nascentes do Rio Taquari, Costa Rica, MS, Brasil", region: "Norte e Bolsão", distBH: 335, distCapital: 335, icon: "canyon", priority: true, x: 62.92, y: 24.79, highlights: "Capital dos Esportes de Aventura, Salto do Sucuriú e cânions." },
        { id: "ms-coxim", state: "MS", name: "Coxim", mapsQuery: "Coxim, MS, Brasil", region: "Norte e Bolsão", distBH: 255, distCapital: 255, icon: "waterfall", x: 48.17, y: 24.27, highlights: "Capital do Peixe, Rio Taquari e cachoeiras." },
        { id: "ms-tres-lagoas", state: "MS", name: "Três Lagoas", mapsQuery: "Três Lagoas, MS, Brasil", region: "Norte e Bolsão", distBH: 325, distCapital: 325, icon: "city", x: 75.9, y: 52, highlights: "Lagoa Maior, Balneário Municipal e Rio Paraná." },

        // Sul & Fronteira
        { id: "ms-dourados", state: "MS", name: "Dourados", mapsQuery: "Dourados, MS, Brasil", region: "Sul e Fronteira", distBH: 230, distCapital: 230, icon: "city", x: 47.61, y: 69.47, highlights: "Parque Antenor Martins, Museu Histórico e cultura fronteiriça." },
        { id: "ms-ponta-pora", state: "MS", name: "Ponta Porã", mapsQuery: "Ponta Porã, MS, Brasil", region: "Sul e Fronteira", distBH: 325, distCapital: 325, icon: "city", x: 39.36, y: 73.19, highlights: "Fronteira aberta com Pedro Juan Caballero (Paraguai) e Parque dos Ervais." }
    ];

    registerStateModule("MS", {
        name: "Mato Grosso do Sul",
        capitalName: "Campo Grande",
        capitalShort: "MS",
        capitalCoords: { x: 49.27, y: 47.92 },
        defaultRegion: "Mato Grosso do Sul",
        svgInnerHtml: MS_SVG_INNER,
        places: MS_PLACES
    });
})();
