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
            <path id="pr-outline-path" d="M 790.3,408.6 L 786.6,407.2 L 780.1,411.3 L 766.6,405.9 L 766,390.5 L 774.6,374.7 L 774.3,373 L 774.2,368.9 L 774.1,356.4 L 761.5,342.5 L 763.4,330.6 L 743.7,314.4 L 739.2,298.9 L 737.4,300.5 L 728,287.8 L 734.3,281.3 L 732.3,264.4 L 728.8,261 L 725.9,242.5 L 729.3,233.2 L 724.1,217.6 L 725.5,207.9 L 713.8,188.8 L 701.7,180.3 L 700.4,178.5 L 698.6,176.9 L 680.5,161.6 L 680.3,161 L 670,154 L 659.6,158.9 L 650.3,160.7 L 632.6,160.1 L 630.1,155.5 L 608.3,158.2 L 601.7,153.7 L 593.9,154.2 L 573.2,160.5 L 569.6,148.3 L 556,138.5 L 549.4,136.3 L 546,137.9 L 523.7,130.1 L 518.8,127.9 L 507.7,120.7 L 503.2,119.8 L 488.4,117.8 L 479.2,123.1 L 464.8,118.5 L 464.4,118.5 L 453,120.1 L 435.1,114.7 L 430.6,112.1 L 429.1,110.4 L 412.6,101.5 L 412,101.4 L 398.6,99.7 L 396.4,105.7 L 392.5,118.1 L 378.5,114.2 L 361.4,111.7 L 358.2,111.4 L 346.2,112.5 L 339.5,105.3 L 316.7,111.4 L 314.3,110.5 L 295.8,105.2 L 284.5,110 L 281,112.8 L 272.3,113.3 L 269.3,117.7 L 254.7,129.3 L 243.3,133.8 L 232.5,140.8 L 214.7,151.7 L 203.4,168 L 203,185.4 L 192.8,208.1 L 186.7,219 L 160.9,231.1 L 151.7,257.5 L 149,266 L 144.8,283 L 144.7,291.5 L 133.7,310.7 L 118.4,320.6 L 110.6,333.3 L 121.6,364.6 L 117.2,372.1 L 114.2,395.5 L 113.1,405.4 L 112.4,410.4 L 104.9,422.3 L 96.1,459.8 L 100.3,476.2 L 94,484.5 L 75,518.8 L 78.3,539.1 L 97.6,549.6 L 117.1,534.1 L 132.7,538 L 136.9,528.9 L 156.8,538.2 L 175.2,553.2 L 176.2,564.7 L 179.3,585 L 176.9,593.2 L 190.3,603.7 L 198.4,622.8 L 201.1,627.2 L 202.7,633.5 L 229.8,638 L 229.8,637.9 L 229.9,637.9 L 241.4,633.2 L 263.9,647.4 L 265.1,647.8 L 282.3,650.6 L 294.1,649.4 L 297.9,649 L 316.9,648.2 L 325,648.8 L 332.2,652.1 L 343.7,656 L 348.1,654.8 L 358.6,660.3 L 395.6,664.3 L 412.5,675.9 L 439.2,680.9 L 479.9,680.9 L 493,700.3 L 495.6,692.6 L 515.5,687.5 L 517.7,682.6 L 507.5,657.4 L 511.4,653 L 513.7,647.9 L 520.2,640.3 L 536.3,630.1 L 547.7,631.2 L 559.7,639 L 585.3,624.5 L 586,623.6 L 595,606.5 L 602.6,597.8 L 629.3,613.6 L 641.9,603.7 L 652.2,607.6 L 677.8,599.2 L 685.5,600.2 L 694.6,602.7 L 717.2,624.7 L 728.6,630 L 743.7,625.4 L 743.9,624.1 L 751.3,621.9 L 760.2,617.2 L 776.7,601.9 L 811.3,595.6 L 813.7,596.1 L 848.6,595.2 L 860,594.2 L 865.9,576.4 L 875.4,556.5 L 890.8,538.2 L 897.2,524.9 L 909.6,522 L 925,498.5 L 906.3,453 L 895.3,459.4 L 883.8,451.4 L 865,466.3 L 859.6,454.7 L 863.7,442.3 L 867.4,414.9 L 859.2,406.8 L 831.9,407.6 L 818.6,407.5 L 790.3,408.6 Z"/>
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
        { id: "pr-curitiba", state: "PR", name: "Curitiba", mapsQuery: "Curitiba, PR, Brasil", region: "Curitiba e Região", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 77.27, y: 64.29, highlights: "Jardim Botânico, Ópera de Arame, Museu Oscar Niemeyer e Parque Barigui." },
        { id: "pr-lapa", state: "PR", name: "Lapa", mapsQuery: "Centro Histórico, Lapa, PR, Brasil", region: "Curitiba e Região", distBH: 70, distCapital: 70, icon: "church", x: 71.38, y: 70.51, highlights: "Centro histórico preservado, Parque Estadual do Monge e Panteon dos Heróis." },
        { id: "pr-colombo", state: "PR", name: "Colombo / Circuito Italiano", mapsQuery: "Colombo, PR, Brasil", region: "Curitiba e Região", distBH: 22, distCapital: 22, icon: "cave", x: 77.77, y: 62.01, highlights: "Gruta do Bacaetava, vinícolas e gastronomia italiana." },

        // Litoral & Serra do Mar
        { id: "pr-morretes", state: "PR", name: "Morretes", mapsQuery: "Morretes, PR, Brasil", region: "Litoral e Serra do Mar", distBH: 70, distCapital: 70, icon: "train", priority: true, x: 82.88, y: 65.28, highlights: "Passeio de trem pela Serra do Mar, barreado e Rio Nhundiaquara." },
        { id: "pr-antonina", state: "PR", name: "Antonina", mapsQuery: "Antonina, PR, Brasil", region: "Litoral e Serra do Mar", distBH: 82, distCapital: 82, icon: "church", x: 84.38, y: 64.64, highlights: "Casario colonial, baía serena e trapiches históricos." },
        { id: "pr-ilha-do-mel", state: "PR", name: "Ilha do Mel", mapsQuery: "Ilha do Mel, Paranaguá, PR, Brasil", region: "Litoral e Serra do Mar", distBH: 115, distCapital: 115, icon: "beach", priority: true, x: 86.94, y: 66.03, highlights: "Gruta das Encantadas, Farol das Conchas, Fortaleza e praias sem carros." },
        { id: "pr-paranagua", state: "PR", name: "Paranaguá", mapsQuery: "Centro Histórico, Paranaguá, PR, Brasil", region: "Litoral e Serra do Mar", distBH: 90, distCapital: 90, icon: "city", x: 86.94, y: 66.03, highlights: "Cidade mais antiga do Paraná, Rua da Praia e embarque para Ilha do Mel." },
        { id: "pr-guaratuba", state: "PR", name: "Guaratuba / Matinhos", mapsQuery: "Guaratuba, PR, Brasil", region: "Litoral e Serra do Mar", distBH: 120, distCapital: 120, icon: "beach", x: 86.26, y: 72.58, highlights: "Morro do Cristo, Praia Brava de Caiobá e Baía de Guaratuba." },

        // Campos Gerais
        { id: "pr-ponta-grossa", state: "PR", name: "Ponta Grossa / Vila Velha", mapsQuery: "Parque Estadual de Vila Velha, Ponta Grossa, PR, Brasil", region: "Campos Gerais", distBH: 115, distCapital: 115, icon: "canyon", priority: true, x: 65.52, y: 58.41, highlights: "Parque Estadual de Vila Velha, Buraco do Padre e Cachoeira da Mariquinha." },
        { id: "pr-tibagi", state: "PR", name: "Tibagi / Canyon Guartelá", mapsQuery: "Parque Estadual do Guartelá, Tibagi, PR, Brasil", region: "Campos Gerais", distBH: 205, distCapital: 205, icon: "canyon", priority: true, x: 62.25, y: 48.09, highlights: "Cânion do Guartelá (6º maior do mundo), cachoeiras e rafting." },
        { id: "pr-castro", state: "PR", name: "Castro / Castrolanda", mapsQuery: "Castrolanda, Castro, PR, Brasil", region: "Campos Gerais", distBH: 155, distCapital: 155, icon: "museum", x: 67.55, y: 53, highlights: "Moinho De Immigrant, cultura holandesa e Parque Lacustre." },
        { id: "pr-carambei", state: "PR", name: "Carambeí", mapsQuery: "Parque Histórico de Carambeí, PR, Brasil", region: "Campos Gerais", distBH: 135, distCapital: 135, icon: "museum", x: 66.41, y: 55.25, highlights: "Parque Histórico de Carambeí e famosas tortas artesanais." },

        // Centro-Sul
        { id: "pr-prudentopolis", state: "PR", name: "Prudentópolis", mapsQuery: "Salto São Francisco, Prudentópolis, PR, Brasil", region: "Centro-Sul", distBH: 205, distCapital: 205, icon: "waterfall", priority: true, x: 54.98, y: 60.55, highlights: "Terra das Cachoeiras Gigantes, Salto São Francisco (196m) e cultura ucraniana." },
        { id: "pr-guarapuava", state: "PR", name: "Guarapuava", mapsQuery: "Parque das Araucárias, Guarapuava, PR, Brasil", region: "Centro-Sul", distBH: 255, distCapital: 255, icon: "mountain", x: 48.64, y: 63.76, highlights: "Parque das Araucárias, Distrito de Entre Rios e Lagoa das Lágrimas." },

        // Oeste & Cataratas
        { id: "pr-foz-do-iguacu", state: "PR", name: "Foz do Iguaçu", mapsQuery: "Cataratas do Iguaçu, Foz do Iguaçu, PR, Brasil", region: "Oeste e Cataratas", distBH: 635, distCapital: 635, icon: "waterfall", priority: true, x: 7.97, y: 66.5, highlights: "Cataratas do Iguaçu, Parque das Aves, Usina de Itaipu e Marco das 3 Fronteiras." },
        { id: "pr-cascavel", state: "PR", name: "Cascavel", mapsQuery: "Lago Municipal, Cascavel, PR, Brasil", region: "Oeste e Cataratas", distBH: 495, distCapital: 495, icon: "city", x: 22.62, y: 56.01, highlights: "Lago Municipal, Catedral Nossa Senhora Aparecida e Zoológico." },
        { id: "pr-toledo", state: "PR", name: "Toledo", mapsQuery: "Toledo, PR, Brasil", region: "Oeste e Cataratas", distBH: 540, distCapital: 540, icon: "city", x: 18.94, y: 51.84, highlights: "Parque Ecológico Diva Paim Barth e gastronomia regional." },

        // Norte & Noroeste
        { id: "pr-londrina", state: "PR", name: "Londrina", mapsQuery: "Lago Igapó, Londrina, PR, Brasil", region: "Norte do Paraná", distBH: 380, distCapital: 380, icon: "city", priority: true, x: 52.46, y: 26.39, highlights: "Lago Igapó, Jardim Botânico, Museu Histórico e Rota do Café." },
        { id: "pr-maringa", state: "PR", name: "Maringá", mapsQuery: "Catedral de Maringá, PR, Brasil", region: "Norte do Paraná", distBH: 425, distCapital: 425, icon: "church", priority: true, x: 42.5, y: 28.48, highlights: "Catedral Basílica (cone gigante), Parque do Ingá e Parque do Japão." },
        { id: "pr-carlopolis", state: "PR", name: "Carlópolis / Angra Doce", mapsQuery: "Carlópolis, PR, Brasil", region: "Norte do Paraná", distBH: 300, distCapital: 300, icon: "canyon", x: 71.29, y: 28.59, highlights: "Represa de Chavantes (Angra Doce), ilhas e esportes náuticos." },
        { id: "pr-umuarama", state: "PR", name: "Umuarama", mapsQuery: "Umuarama, PR, Brasil", region: "Noroeste", distBH: 580, distCapital: 580, icon: "city", x: 24.43, y: 34.65, highlights: "Bosque dos Xetá e réplica da Torre Eiffel." }
    ];

    registerStateModule("PR", {
        name: "Paraná",
        capitalName: "Curitiba",
        capitalShort: "PR",
        capitalCoords: { x: 77.27, y: 64.29 },
        defaultRegion: "Paraná",
        svgInnerHtml: PR_SVG_INNER,
        places: PR_PLACES
    });
})();
