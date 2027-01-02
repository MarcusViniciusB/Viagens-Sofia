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
            <path id="rs-outline-path" d="M 474,554.7 L 493.3,569.2 L 497.6,583.3 L 500.4,598.1 L 518.4,614.5 L 541,625.7 L 556.6,618.9 L 559.1,608.7 L 573.5,604.4 L 580.3,596.6 L 571.9,593 L 580.8,574.9 L 589.1,574 L 583.4,591.5 L 590.9,605.7 L 589.3,623.6 L 580.4,643.3 L 570.9,651.5 L 556.2,639.7 L 545.6,639.3 L 541.2,660.4 L 533.7,670.9 L 528.1,666.6 L 515.6,685.8 L 519.4,704.1 L 512.2,713.6 L 510.9,729.5 L 519.7,735 L 524.2,735 L 575.7,688.6 L 589,670.6 L 600.2,646.7 L 606.5,622.7 L 617.8,593.4 L 634.8,575.6 L 633.2,553.5 L 620.9,544.2 L 623.8,538.1 L 630,529 L 640.1,528.7 L 642,518.7 L 642.3,509 L 650.2,489.9 L 659.6,487.4 L 676.3,485.7 L 675.5,474 L 683.4,470.2 L 691.7,467.4 L 686.7,456.1 L 691.1,445.7 L 697.7,445.7 L 697,422.7 L 702.4,422.9 L 707,406.2 L 718.3,401.8 L 711.8,388.2 L 701.6,380.7 L 703.9,363.3 L 706.5,361.8 L 709.9,376.2 L 724.6,384 L 725.3,397.3 L 736.2,401.7 L 737.5,390.7 L 760,386.7 L 763,377.8 L 769.8,383.3 L 766.3,407.2 L 753.6,394.9 L 757.3,408.3 L 757,429.1 L 751.5,440.3 L 733,448.1 L 734,458.9 L 714.5,472.1 L 716.4,487.3 L 709.5,504.7 L 698.7,512.2 L 692.9,508.1 L 672.9,535.8 L 657.3,539.3 L 651.7,546.3 L 634.7,542.8 L 641.9,551.5 L 636.5,573.7 L 657.9,551.2 L 693,528.7 L 713.9,509.4 L 743.8,477.7 L 750.3,469.7 L 787.9,408.3 L 795.1,388.6 L 797.5,381.6 L 802.2,367.6 L 806.6,355.4 L 810.4,346.2 L 811.4,343.7 L 815.4,334.9 L 822.7,320.1 L 823.7,318.3 L 834,301.8 L 841.9,289.9 L 835.1,285.9 L 825.5,278.8 L 820.6,277.2 L 807,283.1 L 814,292.3 L 813.4,292.9 L 804.4,284.3 L 805,276.6 L 815.5,275.5 L 820.6,264 L 820.8,252 L 821.2,246.4 L 822.6,229.5 L 830.8,228.2 L 835.9,217.8 L 842.7,219.8 L 842.8,219.7 L 840.7,208.6 L 832.9,203.6 L 819.5,200.7 L 811,204.6 L 780.1,200 L 763.6,196 L 756.5,183.6 L 751.9,181.4 L 740.9,160.5 L 732,151.1 L 730,152.7 L 725.2,145 L 725.5,143.2 L 706.3,129.7 L 703.3,128.1 L 690.4,116.8 L 682.5,111.9 L 679.8,113.7 L 675.1,104.8 L 669.2,104 L 661.6,107.5 L 657.4,108.2 L 655.5,103.5 L 644.7,93.4 L 639,90.5 L 633.9,90.2 L 623.7,88.9 L 620.5,81.5 L 617.2,87.8 L 608.7,85.1 L 606.8,84.1 L 605.6,77.6 L 596.6,81.8 L 595.9,79.9 L 583.1,84.3 L 575,76.4 L 573.6,76.1 L 569.3,72.8 L 558.8,77.6 L 557,69.7 L 554.8,65 L 549.7,66.5 L 540,75 L 528.3,76.8 L 530.6,69 L 525.5,66.8 L 513.9,75.1 L 508.8,73.4 L 504.2,74.7 L 494,74 L 485.1,73.3 L 483.6,72.6 L 474.1,70.9 L 464.7,82.2 L 459.8,86.1 L 453.3,82.3 L 450.6,94.4 L 444.8,100.7 L 433.7,96.5 L 428.2,104.1 L 418.3,101.8 L 414.6,110.6 L 406.6,112.4 L 398.5,109.6 L 391,126 L 382.7,135.3 L 378.1,141.5 L 365,142 L 358.5,149.6 L 353.1,152.9 L 350,159.8 L 344.5,165.1 L 315.6,180.7 L 324.5,190.7 L 322.5,198.3 L 308.7,192.2 L 305.8,204.6 L 293.7,209 L 295.5,214.6 L 278.9,234.5 L 269.7,237.8 L 267.6,249.5 L 258.3,265.1 L 244.6,269.2 L 238,286.8 L 228,299.4 L 211.4,321.9 L 197.4,334.7 L 188.4,335.8 L 180.2,346.5 L 180.4,355 L 168.5,369 L 157.2,375.9 L 159.5,383.2 L 175,388.3 L 191.1,386.6 L 198.8,369.3 L 221.9,366.8 L 238.6,378.1 L 248.3,394.2 L 255.6,396.6 L 262.9,408.4 L 270.5,411.5 L 279.4,418.8 L 282.7,428.9 L 293.7,437 L 294.8,466.8 L 307,465.8 L 324.7,453.9 L 332.3,441.7 L 344.6,459.1 L 352.1,462.4 L 361.2,484 L 376.1,492 L 379.5,487.2 L 396.8,503.1 L 408.5,502.5 L 418.5,504.6 L 428.4,516 L 430,524.3 L 461.8,552.4 L 474,554.7 Z"/>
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
        { id: "rs-porto-alegre", state: "RS", name: "Porto Alegre", mapsQuery: "Porto Alegre, RS, Brasil", region: "Região Metropolitana", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 71.22, y: 45.13, highlights: "Orla do Guaíba, Parque Redenção, Usina do Gasômetro e Fundação Iberê Camargo." },
        { id: "rs-viamao-itapua", state: "RS", name: "Viamão / Parque Itapuã", mapsQuery: "Parque Estadual de Itapuã, Viamão, RS, Brasil", region: "Região Metropolitana", distBH: 55, distCapital: 55, icon: "beach", x: 72.84, y: 45.76, highlights: "Encontro do Lago Guaíba com a Lagoa dos Patos e trilhas preservadas." },

        // Serra Gaúcha & Campos de Cima da Serra
        { id: "rs-gramado", state: "RS", name: "Gramado", mapsQuery: "Gramado, RS, Brasil", region: "Serra Gaúcha", distBH: 105, distCapital: 105, icon: "mountain", priority: true, x: 74.08, y: 36.84, highlights: "Lago Negro, Rua Coberta, Mini Mundo, Natal Luz e arquitetura europeia." },
        { id: "rs-canela", state: "RS", name: "Canela", mapsQuery: "Cascata do Caracol, Canela, RS, Brasil", region: "Serra Gaúcha", distBH: 112, distCapital: 112, icon: "waterfall", priority: true, x: 74.64, y: 36.63, highlights: "Cascata do Caracol, Catedral de Pedra, Skyglass e Parque da Ferradura." },
        { id: "rs-bento-goncalves", state: "RS", name: "Bento Gonçalves / Vale dos Vinhedos", mapsQuery: "Vale dos Vinhedos, Bento Gonçalves, RS, Brasil", region: "Serra Gaúcha", distBH: 125, distCapital: 125, icon: "coffee", priority: true, x: 68.52, y: 34.23, highlights: "Vale dos Vinhedos, Maria Fumaça, Caminhos de Pedra e vinícolas premiadas." },
        { id: "rs-garibaldi", state: "RS", name: "Garibaldi", mapsQuery: "Garibaldi, RS, Brasil", region: "Serra Gaúcha", distBH: 112, distCapital: 112, icon: "coffee", x: 68.36, y: 35.4, highlights: "Capital Brasileira do Espumante, casario histórico e Rota dos Espumantes." },
        { id: "rs-caxias-do-sul", state: "RS", name: "Caxias do Sul", mapsQuery: "Caxias do Sul, RS, Brasil", region: "Serra Gaúcha", distBH: 128, distCapital: 128, icon: "city", x: 71.45, y: 34.19, highlights: "Festa da Uva, Igreja de São Pelegrino e Parque dos Macaquinhos." },
        { id: "rs-nova-petropolis", state: "RS", name: "Nova Petrópolis", mapsQuery: "Nova Petrópolis, RS, Brasil", region: "Serra Gaúcha", distBH: 95, distCapital: 95, icon: "museum", x: 72.02, y: 36.85, highlights: "Jardim da Serra Gaúcha, Labirinto Verde e Ninho das Águias." },
        { id: "rs-cambara-do-sul", state: "RS", name: "Cambará do Sul", mapsQuery: "Cânion Itaimbezinho, Cambará do Sul, RS, Brasil", region: "Serra Gaúcha", distBH: 190, distCapital: 190, icon: "canyon", priority: true, x: 80.42, y: 32.74, highlights: "Cânions Itaimbezinho e Fortaleza, Parque Nacional de Aparados da Serra." },
        { id: "rs-sao-francisco-de-paula", state: "RS", name: "São Francisco de Paula", mapsQuery: "Lago São Bernardo, São Francisco de Paula, RS, Brasil", region: "Serra Gaúcha", distBH: 115, distCapital: 115, icon: "mountain", x: 76.63, y: 37.69, highlights: "Lago São Bernardo, Parque das 8 Cachoeiras e Livraria Miragem." },

        // Litoral Norte & Sul
        { id: "rs-torres", state: "RS", name: "Torres", mapsQuery: "Parque da Guarita, Torres, RS, Brasil", region: "Litoral Gaúcho", distBH: 195, distCapital: 195, icon: "beach", priority: true, x: 84.01, y: 36.34, highlights: "Falésias do Parque da Guarita, Festival de Balonismo e Ilha dos Lobos." },
        { id: "rs-capao-da-canoa", state: "RS", name: "Capão da Canoa / Xangri-Lá", mapsQuery: "Capão da Canoa, RS, Brasil", region: "Litoral Gaúcho", distBH: 135, distCapital: 135, icon: "beach", x: 81.45, y: 41.76, highlights: "Orla movimentada, Marina Park e praias do Litoral Norte." },
        { id: "rs-tramandai", state: "RS", name: "Tramandaí / Imbé", mapsQuery: "Tramandaí, RS, Brasil", region: "Litoral Gaúcho", distBH: 120, distCapital: 120, icon: "beach", x: 80.55, y: 44.52, highlights: "Barra do Tramandaí, Festa Nacional do Peixe e orla." },
        { id: "rs-rio-grande", state: "RS", name: "Rio Grande / Praia do Cassino", mapsQuery: "Praia do Cassino, Rio Grande, RS, Brasil", region: "Litoral Gaúcho", distBH: 315, distCapital: 315, icon: "beach", priority: true, x: 62.72, y: 69.33, highlights: "Maior praia do mundo em extensão, Molhes da Barra e Museu Oceanográfico." },
        { id: "rs-pelotas", state: "RS", name: "Pelotas", mapsQuery: "Pelotas, RS, Brasil", region: "Litoral Gaúcho", distBH: 260, distCapital: 260, icon: "museum", x: 61.39, y: 66.95, highlights: "Capital Nacional do Doce, casarões históricos e Praia do Laranjal." },

        // Missões & Norte
        { id: "rs-sao-miguel-das-missoes", state: "RS", name: "São Miguel das Missões", mapsQuery: "Sítio Arqueológico São Miguel Arcanjo, RS, Brasil", region: "Missões e Norte", distBH: 485, distCapital: 485, icon: "monument", priority: true, x: 42.12, y: 26.55, highlights: "Ruínas jesuíticas Patrimônio da UNESCO e Espetáculo Som e Luz." },
        { id: "rs-passo-fundo", state: "RS", name: "Passo Fundo", mapsQuery: "Passo Fundo, RS, Brasil", region: "Missões e Norte", distBH: 290, distCapital: 290, icon: "city", x: 60.77, y: 22.79, highlights: "Parque da Gare, Jornada Nacional de Literatura e cachoeiras." },
        { id: "rs-ametista-do-sul", state: "RS", name: "Ametista do Sul", mapsQuery: "Ametista do Sul, RS, Brasil", region: "Missões e Norte", distBH: 435, distCapital: 435, icon: "cave", priority: true, x: 54.04, y: 11.5, highlights: "Capital Mundial da Pedra Ametista, igreja revestida de cristais e minas." },

        // Região Central & Pampa
        { id: "rs-santa-maria", state: "RS", name: "Santa Maria", mapsQuery: "Santa Maria, RS, Brasil", region: "Região Central", distBH: 290, distCapital: 290, icon: "city", x: 48.56, y: 40.79, highlights: "Coração do Rio Grande, Vila Belga e sítios paleontológicos." },
        { id: "rs-bage", state: "RS", name: "Bagé", mapsQuery: "Bagé, RS, Brasil", region: "Campanha e Pampa", distBH: 375, distCapital: 375, icon: "city", x: 46.08, y: 61.48, highlights: "Rainha da Fronteira, Forte de Santa Tecla e estâncias dos Pampas." },
        { id: "rs-santana-do-livramento", state: "RS", name: "Santana do Livramento", mapsQuery: "Santana do Livramento, RS, Brasil", region: "Campanha e Pampa", distBH: 495, distCapital: 495, icon: "city", x: 33.58, y: 55.77, highlights: "Fronteira da Paz com Rivera (Uruguai), vinícolas e Cerro de Palomas." },
        { id: "rs-uruguaiana", state: "RS", name: "Uruguaiana", mapsQuery: "Uruguaiana, RS, Brasil", region: "Campanha e Pampa", distBH: 635, distCapital: 635, icon: "city", x: 20.14, y: 41.73, highlights: "Ponte Internacional sobre o Rio Uruguai e pôr do sol no Pampa." }
    ];

    registerStateModule("RS", {
        name: "Rio Grande do Sul",
        capitalName: "Porto Alegre",
        capitalShort: "RS",
        capitalCoords: { x: 71.22, y: 45.13 },
        defaultRegion: "Rio Grande do Sul",
        svgInnerHtml: RS_SVG_INNER,
        places: RS_PLACES
    });
})();
