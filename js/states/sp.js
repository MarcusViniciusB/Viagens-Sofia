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
            <path id="sp-outline-path" d="M 684.9,326.9 L 690.6,319.8 L 692.2,310.3 L 697.8,307.9 L 701.9,298.9 L 702.2,291 L 692,285 L 689,279.8 L 677.9,277.7 L 676.3,278.8 L 666.5,282.6 L 654.4,284.2 L 655.8,277.5 L 651.3,268.2 L 644.2,259.8 L 644.3,256.4 L 641.4,244.3 L 638.3,235.9 L 633.9,225.9 L 633.9,225.8 L 637.8,213 L 645.9,207.9 L 641.9,196 L 642.4,195.5 L 641.8,193.4 L 634.2,188.3 L 627.6,180.8 L 629.2,167.7 L 633.4,161.1 L 633.5,160.3 L 624.2,149.6 L 608.9,134.6 L 603.3,137.1 L 594.7,142.6 L 583,136.3 L 574.6,136.7 L 572.8,145.6 L 570,150.7 L 562.2,141.5 L 553.1,153 L 541.1,142.4 L 539.6,150.9 L 517.5,150.7 L 509.3,151.5 L 498.9,154.9 L 491,153.2 L 482.2,154.4 L 476.1,166.1 L 478,178.8 L 476.1,182.7 L 468.9,179.2 L 466.7,155.3 L 459.1,153.5 L 453.9,165.6 L 447.9,170.1 L 440.6,164.4 L 440.1,161.4 L 436.2,149.8 L 441.6,134.6 L 422.2,135.5 L 407,129.5 L 394.1,130 L 379.2,131.3 L 366.1,129.1 L 360.2,124.8 L 353.9,124.9 L 338.2,124.3 L 327.1,115.7 L 316.8,118.5 L 311.9,123.4 L 305,129.1 L 290,134.4 L 286,136.7 L 275.1,146.5 L 275.1,147.6 L 264.8,166.6 L 242.5,174.3 L 235.3,185.6 L 221.2,201.4 L 220.5,201.9 L 214.8,215.4 L 215.9,235 L 201.7,245.9 L 191.5,261.1 L 193.3,275.3 L 183.7,291.5 L 170.4,299.3 L 174.8,310.4 L 164.7,320 L 149.8,340.8 L 142.8,355.4 L 136.7,362.7 L 117.8,374.8 L 89.9,392.4 L 78,400.1 L 75,407.7 L 81.3,407.3 L 83.9,405.3 L 92.2,401.9 L 105.6,405.6 L 107.4,406.3 L 124.1,401.9 L 128.9,407 L 137.7,406.3 L 140,406.5 L 152.5,408.3 L 162.7,411.1 L 165.6,402.2 L 167.2,397.9 L 177,399.1 L 177.4,399.2 L 189.5,405.6 L 190.5,406.8 L 193.8,408.7 L 206.9,412.5 L 215.2,411.4 L 215.5,411.4 L 226,414.7 L 232.7,410.9 L 243.5,412.3 L 246.8,413 L 254.8,418.1 L 258.4,419.7 L 274.7,425.3 L 277.2,424.2 L 282,425.8 L 291.9,432.8 L 294.6,441.6 L 309.7,437 L 315.4,436.7 L 320.2,439.9 L 336.1,437.9 L 337.9,441.2 L 350.9,441.7 L 357.6,440.4 L 365.2,436.9 L 372.7,441.9 L 372.9,442.3 L 386.1,453.4 L 387.4,454.5 L 388.4,455.8 L 397.2,461.9 L 405.7,475.6 L 404.7,482.6 L 408.5,493.8 L 406,500.5 L 408.1,513.7 L 410.7,516.2 L 412.1,528.3 L 407.5,533 L 414.4,542.1 L 415.7,540.9 L 419,552.1 L 433.3,563.7 L 432,572.3 L 441.2,582.3 L 441.2,591.2 L 441.3,594.2 L 441.5,595.4 L 435.3,606.7 L 435.7,617.8 L 445.6,621.7 L 450.3,618.7 L 453,619.7 L 473.7,618.9 L 483.3,619 L 503.3,618.4 L 509.3,624.3 L 506.6,643.9 L 503.5,652.8 L 507.5,661.2 L 521.3,650.5 L 529.6,656.3 L 537.6,651.6 L 551.3,684.3 L 568.6,668.9 L 569,657.9 L 585.9,640.2 L 616,619.1 L 648.1,595.7 L 665.2,575.6 L 683.1,564.4 L 693.1,558.8 L 713.3,549.4 L 716.8,546.6 L 721.5,548.8 L 733,548.7 L 737.9,534.8 L 765.6,524.6 L 792.9,528.4 L 796.7,533.3 L 808,529.8 L 805.1,519.5 L 807,510.8 L 819.4,506.1 L 839.3,497.3 L 854.4,481 L 860.5,486.4 L 871.9,484.4 L 856.8,467.4 L 862.4,463.3 L 865.4,444.7 L 880,437.7 L 880.9,436.8 L 893.7,430.8 L 910.5,430.6 L 925,413 L 919.2,405.9 L 908.2,404.3 L 906.4,406.6 L 896.4,407 L 879.3,405.8 L 875.3,397.3 L 863.8,385.4 L 860.5,387.7 L 848.9,392.6 L 835.9,394.1 L 833.8,394.8 L 829.8,398.3 L 820.1,406.6 L 807.6,410.9 L 805.7,407.6 L 800,404.4 L 790.5,410.8 L 790.8,405.6 L 782.3,410.7 L 781.1,402.7 L 776.3,407.3 L 779.7,410.7 L 769.1,419.5 L 777.9,422.9 L 772.6,429.7 L 762.8,433.4 L 754.7,431.1 L 745.8,436 L 732.3,432.7 L 717.8,436.8 L 715,428.1 L 719,422.5 L 705.6,416.2 L 713.2,411.9 L 710.2,405.3 L 707.2,397.3 L 698.3,392 L 692,388.8 L 687.7,381.3 L 681.8,375.2 L 685.9,365.9 L 686.7,362 L 689.2,362.2 L 693.7,357.7 L 682.2,352.2 L 688.8,344.6 L 691.8,343.1 L 684.9,326.9 Z"/>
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
        { id: "sp-sao-paulo", state: "SP", name: "São Paulo", mapsQuery: "São Paulo, SP, Brasil", region: "Capital e Grande SP", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 68.98, y: 62.67, highlights: "Avenida Paulista, Parque Ibirapuera, MASP, Pinacoteca e gastronomia mundial." },
        { id: "sp-mogi-das-cruzes", state: "SP", name: "Mogi das Cruzes", mapsQuery: "Mogi das Cruzes, SP, Brasil", region: "Capital e Grande SP", distBH: 58, distCapital: 58, icon: "mountain", priority: true, x: 73.3, y: 62.52, highlights: "Serra do Itapeti, Pico do Urubu, Parque Centenário e tradição de orquídeas e caqui." },
        { id: "sp-embu-das-artes", state: "SP", name: "Embu das Artes", mapsQuery: "Embu das Artes, SP, Brasil", region: "Capital e Grande SP", distBH: 30, distCapital: 30, icon: "museum", x: 66.9, y: 64.11, highlights: "Feira de artes e artesanato, centro histórico e gastronomia." },
        { id: "sp-paranapiacaba", state: "SP", name: "Paranapiacaba", mapsQuery: "Paranapiacaba, Santo André, SP, Brasil", region: "Capital e Grande SP", distBH: 52, distCapital: 52, icon: "train", priority: true, x: 69.89, y: 64.49, highlights: "Vila ferroviária inglesa, neblina da Serra do Mar e trilhas." },
        { id: "sp-atibaia", state: "SP", name: "Atibaia", mapsQuery: "Atibaia, SP, Brasil", region: "Capital e Grande SP", distBH: 67, distCapital: 67, icon: "mountain", x: 69.77, y: 57.33, highlights: "Pedra Grande, Festa das Flores e Morango e clima de serra." },
        { id: "sp-sao-roque", state: "SP", name: "São Roque", mapsQuery: "Roteiro do Vinho, São Roque, SP, Brasil", region: "Capital e Grande SP", distBH: 65, distCapital: 65, icon: "cheese", x: 64.26, y: 62.55, highlights: "Roteiro do Vinho, vinícolas, alcachofras e Ski Mountain Park." },

        // Litoral Norte
        { id: "sp-ubatuba", state: "SP", name: "Ubatuba", mapsQuery: "Ubatuba, SP, Brasil", region: "Litoral Norte", distBH: 224, distCapital: 224, icon: "beach", priority: true, x: 83.77, y: 61.4, highlights: "Mais de 100 praias, Ilha Anchieta, Projeto Tamar e Mata Atlântica." },
        { id: "sp-ilhabela", state: "SP", name: "Ilhabela", mapsQuery: "Ilhabela, SP, Brasil", region: "Litoral Norte", distBH: 210, distCapital: 210, icon: "beach", priority: true, x: 79.63, y: 65.05, highlights: "Praia de Castelhanos, cachoeiras, vela e centro histórico." },
        { id: "sp-sao-sebastiao", state: "SP", name: "São Sebastião / Maresias", mapsQuery: "Maresias, São Sebastião, SP, Brasil", region: "Litoral Norte", distBH: 195, distCapital: 195, icon: "beach", priority: true, x: 80.63, y: 66.05, highlights: "Maresias, Juquehy, Barra do Sahy e surf." },
        { id: "sp-caraguatatuba", state: "SP", name: "Caraguatatuba", mapsQuery: "Caraguatatuba, SP, Brasil", region: "Litoral Norte", distBH: 175, distCapital: 175, icon: "beach", x: 80.64, y: 63.7, highlights: "Mirante do Camaroeiro, Praia Martim de Sá e orla." },
        { id: "sp-bertioga", state: "SP", name: "Bertioga / Riviera", mapsQuery: "Riviera de São Lourenço, Bertioga, SP, Brasil", region: "Litoral Norte", distBH: 115, distCapital: 115, icon: "beach", x: 73.73, y: 66.74, highlights: "Riviera de São Lourenço, Forte São João e trilhas." },

        // Baixada Santista & Litoral Sul
        { id: "sp-santos", state: "SP", name: "Santos", mapsQuery: "Santos, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 78, distCapital: 78, icon: "beach", priority: true, x: 71.87, y: 68.09, highlights: "Maior jardim de orla do mundo, Museu do Café e bondinho histórico." },
        { id: "sp-guaruja", state: "SP", name: "Guarujá", mapsQuery: "Guarujá, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 95, distCapital: 95, icon: "beach", x: 72.6, y: 68.55, highlights: "Praia da Enseada, Pernambuco, Pitangueiras e mirantes." },
        { id: "sp-itanhaem", state: "SP", name: "Itanhaém", mapsQuery: "Itanhaém, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 110, distCapital: 110, icon: "beach", x: 67.57, y: 70.92, highlights: "Cama de Anchieta, Convento Nossa Senhora da Conceição e praias." },
        { id: "sp-peruibe", state: "SP", name: "Peruíbe", mapsQuery: "Peruíbe, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 138, distCapital: 138, icon: "beach", x: 65.54, y: 72.71, highlights: "Estação Ecológica Juréia-Itatins, Praia do Guaraú e cachoeiras." },
        { id: "sp-ilha-comprida", state: "SP", name: "Ilha Comprida / Iguape", mapsQuery: "Ilha Comprida, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 205, distCapital: 205, icon: "beach", x: 60.43, y: 78.1, highlights: "Dunas, 74 km de praias preservadas e centro histórico de Iguape." },
        { id: "sp-cananeia", state: "SP", name: "Cananéia / Ilha do Cardoso", mapsQuery: "Cananéia, SP, Brasil", region: "Baixada Santista e Litoral Sul", distBH: 265, distCapital: 265, icon: "beach", priority: true, x: 56.67, y: 81.75, highlights: "Parque Estadual da Ilha do Cardoso, golfinhos e manguezais." },

        // Serra da Mantiqueira & Vale do Paraíba
        { id: "sp-campos-do-jordao", state: "SP", name: "Campos do Jordão", mapsQuery: "Campos do Jordão, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 173, distCapital: 173, icon: "mountain", priority: true, x: 79.02, y: 52.34, highlights: "Vila Capivari, Horto Florestal, Morro do Elefante e arquitetura alpina." },
        { id: "sp-santo-antonio-do-pinhal", state: "SP", name: "Santo Antônio do Pinhal", mapsQuery: "Santo Antônio do Pinhal, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 170, distCapital: 170, icon: "mirante", x: 78.26, y: 53.6, highlights: "Pico Agudo, Jardim dos Pinhais e cafés na serra." },
        { id: "sp-sao-bento-do-sapucai", state: "SP", name: "São Bento do Sapucaí", mapsQuery: "Pedra do Baú, São Bento do Sapucaí, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 185, distCapital: 185, icon: "mountain", priority: true, x: 77.64, y: 51.75, highlights: "Complexo da Pedra do Baú, azeites artesanais e escalada." },
        { id: "sp-aparecida", state: "SP", name: "Aparecida", mapsQuery: "Santuário Nacional de Aparecida, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 170, distCapital: 170, icon: "church", priority: true, x: 82.36, y: 53.89, highlights: "Santuário Nacional de Nossa Senhora Aparecida e bondinho." },
        { id: "sp-cunha", state: "SP", name: "Cunha", mapsQuery: "Cunha, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 230, distCapital: 230, icon: "mountain", priority: true, x: 84.97, y: 56.76, highlights: "Lavandário, ateliês de cerâmica, Pedra da Macela e Serra do Mar." },
        { id: "sp-sao-luis-do-paraitinga", state: "SP", name: "São Luís do Paraitinga", mapsQuery: "São Luís do Paraitinga, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 175, distCapital: 175, icon: "church", x: 81.61, y: 58.67, highlights: "Casario colonial colorido, rafting no Rio Paraibuna e cultura caipira." },
        { id: "sp-bananal", state: "SP", name: "Bananal", mapsQuery: "Bananal, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 315, distCapital: 315, icon: "coffee", x: 90.95, y: 51.73, highlights: "Fazendas históricas do ciclo do café e Serra da Bocaina." },
        { id: "sp-sao-jose-dos-campos", state: "SP", name: "São José dos Campos", mapsQuery: "São José dos Campos, SP, Brasil", region: "Mantiqueira e Vale do Paraíba", distBH: 94, distCapital: 94, icon: "city", x: 76.16, y: 58.26, highlights: "Parque Vicentina Aranha, Banhado e São Francisco Xavier." },

        // Circuito das Águas & Campinas
        { id: "sp-campinas", state: "SP", name: "Campinas", mapsQuery: "Campinas, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 95, distCapital: 95, icon: "city", priority: true, x: 64.92, y: 54.6, highlights: "Lagoa do Taquaral, Maria Fumaça e Distrito de Joaquim Egídio." },
        { id: "sp-holambra", state: "SP", name: "Holambra", mapsQuery: "Holambra, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 135, distCapital: 135, icon: "museum", priority: true, x: 65.09, y: 51.2, highlights: "Cidade das Flores, arquitetura holandesa, Expoflora e Moinho." },
        { id: "sp-serra-negra", state: "SP", name: "Serra Negra", mapsQuery: "Serra Negra, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 145, distCapital: 145, icon: "thermal", priority: true, x: 68.37, y: 50.85, highlights: "Fontes minerais, teleférico, cafés e malharias." },
        { id: "sp-aguas-de-lindoia", state: "SP", name: "Águas de Lindóia", mapsQuery: "Águas de Lindóia, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 165, distCapital: 165, icon: "thermal", x: 69.05, y: 49.05, highlights: "Balneário Municipal, águas termais e Morro Pelado." },
        { id: "sp-socorro", state: "SP", name: "Socorro", mapsQuery: "Socorro, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 135, distCapital: 135, icon: "waterfall", priority: true, x: 70.07, y: 50.55, highlights: "Capital da Aventura, rafting no Rio do Peixe, grutas e mirantes." },
        { id: "sp-amparo", state: "SP", name: "Amparo", mapsQuery: "Amparo, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 130, distCapital: 130, icon: "coffee", x: 67.72, y: 52.08, highlights: "Fazendas históricas de café, alambiques e centro histórico." },
        { id: "sp-itu", state: "SP", name: "Itu", mapsQuery: "Itu, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 100, distCapital: 100, icon: "monument", x: 62.77, y: 59.1, highlights: "Cidade dos Exageros, Parque do Varvito e centro histórico." },
        { id: "sp-jundiai", state: "SP", name: "Jundiaí / Serra do Japi", mapsQuery: "Serra do Japi, Jundiaí, SP, Brasil", region: "Circuito das Águas e Campinas", distBH: 60, distCapital: 60, icon: "mountain", x: 66.53, y: 58.2, highlights: "Rota da Uva, Serra do Japi e vinícolas." },

        // Centro-Oeste, Cuesta & Cavernas
        { id: "sp-brotas", state: "SP", name: "Brotas", mapsQuery: "Brotas, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 245, distCapital: 245, icon: "waterfall", priority: true, x: 54.85, y: 46.55, highlights: "Cachoeiras, rafting no Rio Jacaré-Pepira e ecoturismo." },
        { id: "sp-aguas-de-sao-pedro", state: "SP", name: "Águas de São Pedro", mapsQuery: "Águas de São Pedro, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 185, distCapital: 185, icon: "thermal", x: 57.25, y: 50.65, highlights: "Estância hidromineral, Fontanário e parque aquático." },
        { id: "sp-piracicaba", state: "SP", name: "Piracicaba", mapsQuery: "Rua do Porto, Piracicaba, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 160, distCapital: 160, icon: "city", x: 59.39, y: 52.4, highlights: "Rua do Porto, Engenho Central e peixe na brasa." },
        { id: "sp-botucatu", state: "SP", name: "Botucatu", mapsQuery: "Cuesta de Botucatu, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 235, distCapital: 235, icon: "canyon", priority: true, x: 51.82, y: 54.33, highlights: "Cuesta de Botucatu, Pedra do Índio, Gigante Adormecido e cachoeiras." },
        { id: "sp-boituva", state: "SP", name: "Boituva", mapsQuery: "Boituva, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 118, distCapital: 118, icon: "mirante", x: 59.1, y: 59.5, highlights: "Capital do Paraquedismo e passeios de balão ao amanhecer." },
        { id: "sp-sorocaba", state: "SP", name: "Sorocaba", mapsQuery: "Sorocaba, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 100, distCapital: 100, icon: "city", x: 61.32, y: 62.21, highlights: "Zoológico Quinzinho de Barros, Jardim Botânico e parques." },
        { id: "sp-petar-iporanga", state: "SP", name: "Iporanga / PETAR", mapsQuery: "PETAR, Iporanga, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 320, distCapital: 320, icon: "cave", priority: true, x: 50.36, y: 76.21, highlights: "Mais de 300 cavernas, Caverna do Diabo, trilhas e cachoeiras." },
        { id: "sp-bauru", state: "SP", name: "Bauru", mapsQuery: "Bauru, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 325, distCapital: 325, icon: "city", x: 45.71, y: 47.13, highlights: "Jardim Botânico, Parque Vitória Régia e famoso lanche Bauru." },
        { id: "sp-sao-carlos", state: "SP", name: "São Carlos", mapsQuery: "São Carlos, SP, Brasil", region: "Centro, Cuesta e Cavernas", distBH: 235, distCapital: 235, icon: "museum", x: 57.13, y: 43.17, highlights: "Parque Ecológico, Museu da TAM e polo universitário." },

        // Norte & Nordeste Paulista
        { id: "sp-ribeirao-preto", state: "SP", name: "Ribeirão Preto", mapsQuery: "Ribeirão Preto, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 315, distCapital: 315, icon: "city", priority: true, x: 57.85, y: 32.27, highlights: "Theatro Pedro II, Choperia Pinguim e Bosque Fábio Barreto." },
        { id: "sp-olimpia", state: "SP", name: "Olímpia", mapsQuery: "Thermas dos Laranjais, Olímpia, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 435, distCapital: 435, icon: "thermal", priority: true, x: 47.38, y: 26.7, highlights: "Thermas dos Laranjais, águas quentes e Festival do Folclore." },
        { id: "sp-barretos", state: "SP", name: "Barretos", mapsQuery: "Barretos, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 425, distCapital: 425, icon: "monument", x: 50.62, y: 24.34, highlights: "Parque do Peão, Festa do Peão de Boiadeiro e tradição sertaneja." },
        { id: "sp-franca", state: "SP", name: "Franca", mapsQuery: "Franca, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 400, distCapital: 400, icon: "coffee", x: 61.71, y: 24.1, highlights: "Cafés da Alta Mogiana, Parque Fernando Costa e turismo rural." },
        { id: "sp-analandia", state: "SP", name: "Analândia", mapsQuery: "Morro do Cuscuzeiro, Analândia, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 220, distCapital: 220, icon: "mountain", x: 59.26, y: 44.61, highlights: "Morro do Cuscuzeiro, Morro do Camelo e escalada." },
        { id: "sp-sao-jose-do-rio-preto", state: "SP", name: "São José do Rio Preto", mapsQuery: "São José do Rio Preto, SP, Brasil", region: "Norte e Nordeste Paulista", distBH: 440, distCapital: 440, icon: "city", x: 42.96, y: 27.65, highlights: "Represa Municipal, Parque da Represa e gastronomia." },

        // Oeste Paulista
        { id: "sp-marilia", state: "SP", name: "Marília", mapsQuery: "Marília, SP, Brasil", region: "Oeste Paulista", distBH: 440, distCapital: 440, icon: "city", x: 37.5, y: 45.75, highlights: "Museu de Paleontologia, vales e serras da região." },
        { id: "sp-avare", state: "SP", name: "Avaré", mapsQuery: "Represa de Jurumirim, Avaré, SP, Brasil", region: "Oeste Paulista", distBH: 265, distCapital: 265, icon: "canyon", x: 47.25, y: 57.2, highlights: "Represa de Jurumirim, esportes náuticos e pôr do sol." },
        { id: "sp-aracatuba", state: "SP", name: "Araçatuba", mapsQuery: "Araçatuba, SP, Brasil", region: "Oeste Paulista", distBH: 520, distCapital: 520, icon: "city", x: 32.84, y: 32.75, highlights: "Rio Tietê navegável, praias de água doce e cultura regional." },
        { id: "sp-presidente-prudente", state: "SP", name: "Presidente Prudente", mapsQuery: "Presidente Prudente, SP, Brasil", region: "Oeste Paulista", distBH: 560, distCapital: 560, icon: "city", x: 23.78, y: 44.51, highlights: "Parque do Povo, Cidade da Criança e pôr do sol do Oeste." }
    ];

    registerStateModule("SP", {
        name: "São Paulo",
        capitalName: "São Paulo",
        capitalShort: "SP",
        capitalCoords: { x: 68.98, y: 62.67 },
        defaultRegion: "São Paulo",
        svgInnerHtml: SP_SVG_INNER,
        places: SP_PLACES
    });
})();
