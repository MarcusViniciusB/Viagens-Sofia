// =====================================================================
// MÓDULO DO ESTADO: GOIÁS (GO)
// SVG Diorama 2.5D + Destinos Turísticos Goianos (distCapital em km)
// =====================================================================

(function () {
    const GO_SVG_INNER = `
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
            <path id="go-outline-path" d="M 621.9,374 L 625.1,359.1 L 636.6,359.1 L 638.4,359.1 L 638.4,359.1 L 640.2,359.1 L 689.5,359.1 L 705.1,367.1 L 705.7,382.4 L 699.9,395.3 L 700.8,406.5 L 706.1,409.7 L 721.9,399.3 L 738.7,398.3 L 752,394 L 745,369.3 L 739.3,364.9 L 740.7,353.5 L 748,346.9 L 745.8,338.6 L 740.1,331 L 741.2,317 L 747.4,312.5 L 768.4,320 L 777.5,316.9 L 779.6,316.4 L 774.4,294 L 779.6,283.5 L 796,294 L 796.3,302.1 L 809.3,306.8 L 821.8,299.7 L 823.1,281.1 L 823.5,280.3 L 826.4,279 L 825.4,259.2 L 833.8,250.5 L 819.9,238.8 L 808.6,231.7 L 804.7,221.5 L 806.1,217.8 L 801.3,211.9 L 803.9,189.3 L 810.6,179.4 L 802.8,177 L 806.3,166.3 L 802.8,163.5 L 819.2,150.2 L 816,146.6 L 798.7,152.2 L 795.5,146.2 L 798.2,128.3 L 815.1,114.5 L 792.2,121.4 L 787.3,105.4 L 784.8,116.2 L 784,119.5 L 767.5,119.4 L 757.1,119.3 L 747.6,128.6 L 698.6,147.1 L 682.6,133.3 L 673.8,142.9 L 677.7,157.1 L 672.5,166.6 L 661.7,153.4 L 646.3,152.1 L 636.5,144.9 L 627.9,150.7 L 630.2,136.7 L 601.6,148.8 L 596.3,135.4 L 590.5,151.9 L 590.9,134 L 584.6,123.3 L 564.1,103.6 L 563.2,104.9 L 554.5,118.2 L 541.6,102.4 L 530.7,111.2 L 519.9,137 L 518.8,148 L 469.6,119.9 L 444.4,112.2 L 433,102.5 L 439,84.1 L 443.7,80.9 L 441.7,73.2 L 448.4,65 L 433.5,74.2 L 421.8,89 L 414.8,109.1 L 409.3,125.5 L 405.7,152.5 L 400.8,163.4 L 392.2,171.5 L 387.7,188.2 L 381.7,191.8 L 384.7,226.8 L 378.4,230.9 L 370.4,256.1 L 373.5,266.9 L 361.8,300.9 L 361.8,301.6 L 362.3,304.1 L 361.2,304.5 L 360.9,304.6 L 345.1,315.7 L 342.3,309.8 L 339.4,309.2 L 339.2,309.7 L 338.6,310.4 L 338.1,311 L 321.6,317.7 L 311.3,328 L 306.6,357.5 L 299.2,363.3 L 300.4,373.4 L 290.1,389.6 L 281.8,390.9 L 278.4,395.4 L 256.1,396.2 L 246.4,413.9 L 236.3,418.2 L 229.6,427.3 L 217.2,434.8 L 221.9,455.2 L 212.5,461.7 L 214.1,466.5 L 203.5,479.3 L 196,483.1 L 194.7,485.5 L 186.9,488 L 182.8,508.1 L 178.1,511.2 L 168.4,529 L 166.2,548.6 L 166.3,557.7 L 166.8,568.3 L 173.3,573.4 L 181.6,598.8 L 175.2,603.5 L 179.1,625.2 L 204.5,624.9 L 210.2,629.9 L 202.9,635.6 L 191.4,647.6 L 195.4,653.6 L 199.7,656.7 L 211.1,661.1 L 233.5,659.5 L 241.7,666 L 248.8,674 L 262.6,675.8 L 272,685.6 L 284.6,687.2 L 292.7,695.2 L 307.3,701.4 L 321.2,703.7 L 329.4,705.4 L 361.9,719.3 L 376.2,734.5 L 386.1,735 L 381.6,730.2 L 385.9,719.6 L 393.9,710.4 L 394.5,707.9 L 402.5,703 L 412.6,699.6 L 418.2,682.8 L 429.2,667.5 L 436.7,660.3 L 454,659.1 L 458.7,652.5 L 480,656.5 L 483.3,653.3 L 486.5,653.2 L 502.5,646.6 L 508,645.9 L 518.3,655.6 L 525.7,648.9 L 529.6,645 L 533.6,634.7 L 547.4,633.6 L 556,626.2 L 559.8,624.5 L 571.7,629 L 583.8,628 L 612.2,630.6 L 618.6,626.7 L 622.6,628.3 L 640.9,636.8 L 647.5,642.9 L 655.7,638 L 656,637.2 L 664.3,635.1 L 672.5,629.2 L 678.8,625.4 L 679.1,618.8 L 695.2,611.2 L 697.2,609 L 708.6,599.4 L 700.6,579.6 L 710.2,558.8 L 705.9,552.3 L 691.9,551.4 L 685.5,544.1 L 686.6,539.9 L 687.9,531.7 L 689.9,533.9 L 702.3,516.6 L 717.8,506.9 L 722.8,498.9 L 715.4,489 L 713.8,474.4 L 707.5,465.5 L 696.8,460.6 L 693,450.2 L 705,426 L 706.3,410.9 L 672.1,410.9 L 648.9,410.9 L 641.9,410.9 L 641.7,410.9 L 641.7,410.9 L 635.6,410.9 L 618,410.9 L 617.7,390.2 L 624.4,379.5 L 621.9,374 Z"/>
            <clipPath id="go-clip">
                <use href="#go-outline-path"/>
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
            <pattern id="go-terrain-grain" width="44" height="44" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="9" r="1.1" fill="#357A29" opacity="0.14"/>
                <circle cx="29" cy="14" r="0.9" fill="#FFFFFF" opacity="0.22"/>
                <circle cx="19" cy="31" r="1.2" fill="#357A29" opacity="0.12"/>
                <circle cx="38" cy="36" r="0.9" fill="#FFFFFF" opacity="0.18"/>
                <path d="M 12,21 Q 14,18 16,21" fill="none" stroke="#357A29" stroke-width="1" stroke-linecap="round" opacity="0.14"/>
            </pattern>
            <radialGradient id="goCerradoGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#D9C86C" stop-opacity="0.48"/>
                <stop offset="100%" stop-color="#85CD66" stop-opacity="0"/>
            </radialGradient>
            <symbol id="sym-chapada" viewBox="-32 -20 64 30">
                <ellipse cx="1" cy="5" rx="28" ry="4.8" fill="#2D241E" opacity="0.14"/>
                <path d="M -26,4 L -18,-11 Q -16,-13 -12,-13 L 12,-13 Q 16,-13 18,-11 L 26,4 Q 0,7 -26,4 Z" fill="#B68E65" stroke="#2D241E" stroke-width="1.4" stroke-linejoin="round"/>
                <path d="M -17,-10.5 Q 0,-14.5 17,-10.5 Q 0,-8 -17,-10.5 Z" fill="#9DD46B" stroke="#2D241E" stroke-width="1.1" stroke-linejoin="round"/>
            </symbol>
            <symbol id="sym-mtn-green" viewBox="-26 -24 52 34">
                <ellipse cx="1" cy="5" rx="22" ry="5" fill="#2D241E" opacity="0.14"/>
                <path d="M -21,4 Q -11,-17 0,-19 Q 11,-17 21,4 Q 0,8 -21,4 Z" fill="#4C9A3D" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M -20,4 Q -10,-16 0,-18.5 Q -3,-5 -1,5.5 Q -11,6 -20,4 Z" fill="#6BBF59"/>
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
            <g class="cloud-1" transform="translate(175, 130)">
                <path d="M 0,18 Q -12,18 -12,8 Q -12,-2 0,-2 Q 4,-14 18,-14 Q 32,-14 35,-2 Q 46,-2 46,8 Q 46,18 34,18 Z" fill="#FFFFFF" opacity="0.62" stroke="#2D241E" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
            <g class="cloud-2" transform="translate(765, 160)">
                <path d="M 0,15 Q -10,15 -10,6 Q -10,-2 0,-2 Q 3,-12 15,-12 Q 26,-12 29,-2 Q 38,-2 38,6 Q 38,15 28,15 Z" fill="#FFFFFF" opacity="0.54" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
            </g>
        </g>

        <g id="mg-3d-base">
            <use href="#go-outline-path" transform="translate(0, 22)" fill="none" stroke="#8CE9FA" stroke-width="76" stroke-linejoin="round" opacity="0.32"/>
            <use href="#go-outline-path" transform="translate(0, 22)" fill="none" stroke="#B7F4FF" stroke-width="40" stroke-linejoin="round" opacity="0.45"/>
            <use href="#go-outline-path" transform="translate(10, 44)" fill="rgba(45, 36, 30, 0.10)"/>
            <use href="#go-outline-path" transform="translate(0, 26)" fill="url(#mgDeepBase)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>
            <use href="#go-outline-path" transform="translate(0, 14)" fill="url(#mgExtrusion)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>

            <g id="mg-surface-group">
                <use href="#go-outline-path" fill="url(#mgSurface)" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
                <g clip-path="url(#go-clip)">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#go-terrain-grain)" opacity="0.9"/>
                    <ellipse cx="450" cy="400" rx="220" ry="180" fill="url(#goCerradoGrad)"/>

                    <!-- Rios Araguaia, Tocantins e Paranaíba -->
                    <path class="map-river-main" d="M 275,275 Q 245,385 215,495 T 195,585" fill="none" stroke="#38BDF8" stroke-width="7" stroke-linecap="round" opacity="0.82"/>
                    <path class="map-river-shine" d="M 275,275 Q 245,385 215,495 T 195,585" fill="none" stroke="#E0F2FE" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
                    <path class="map-river-sec" d="M 555,215 Q 525,165 495,115" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round" opacity="0.72"/>

                    <!-- Chapada dos Veadeiros, Serra dos Pireneus e Cerrado -->
                    <use href="#sym-chapada" x="595" y="210" width="56" height="28"/>
                    <use href="#sym-mtn-green" x="485" y="340" width="42" height="26"/>
                    <use href="#sym-tree-cerrado" x="395" y="295" width="26" height="24"/>
                    <use href="#sym-tree-cerrado" x="315" y="545" width="26" height="24"/>
                    <use href="#sym-tree-cerrado" x="585" y="455" width="26" height="24"/>
                    <use href="#sym-tree-palm" x="675" y="315" width="20" height="24"/>
                </g>

                <g id="exploration-fog-layer" class="hidden" clip-path="url(#go-clip)" pointer-events="none">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#mgFogGrad)" mask="url(#exploration-fog-mask)"/>
                </g>

                <g id="illustrative-route-layer" class="hidden" pointer-events="none" aria-hidden="true">
                    <path id="illustrative-route-path" d="" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-dasharray="9 8" stroke-linecap="round" opacity="0.88"/>
                    <g id="animated-car" transform="translate(505, 455)">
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

                <use href="#go-outline-path" fill="none" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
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

    const GO_PLACES = [
        // Região Metropolitana & Entorno
        { id: "go-goiania", state: "GO", name: "Goiânia", mapsQuery: "Goiânia, GO, Brasil", region: "Goiânia e Entorno", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 52.82, y: 58.9, highlights: "Parque Flamboyant, Bosque dos Buritis, Centro Cultural Oscar Niemeyer e feiras." },
        { id: "go-pirenopolis", state: "GO", name: "Pirenópolis", mapsQuery: "Pirenópolis, GO, Brasil", region: "Goiânia e Entorno", distBH: 125, distCapital: 125, icon: "waterfall", priority: true, x: 55.61, y: 49.01, highlights: "Ruas de pedra coloniais, Rua do Lazer, Cachoeira do Abade e Serra dos Pireneus." },
        { id: "go-cidade-de-goias", state: "GO", name: "Cidade de Goiás", mapsQuery: "Goiás, GO, Brasil", region: "Goiânia e Entorno", distBH: 142, distCapital: 142, icon: "church", priority: true, x: 44.85, y: 49.99, highlights: "Patrimônio da UNESCO, Museu Casa de Cora Coralina e Rio Vermelho." },
        { id: "go-trindade", state: "GO", name: "Trindade", mapsQuery: "Santuário Basílica do Divino Pai Eterno, Trindade, GO, Brasil", region: "Goiânia e Entorno", distBH: 28, distCapital: 28, icon: "church", x: 50.75, y: 58.49, highlights: "Santuário Basílica do Divino Pai Eterno e turismo religioso." },

        // Chapada dos Veadeiros & Nordeste Goiano
        { id: "go-alto-paraiso", state: "GO", name: "Alto Paraíso de Goiás", mapsQuery: "Alto Paraíso de Goiás, GO, Brasil", region: "Chapada dos Veadeiros", distBH: 425, distCapital: 425, icon: "waterfall", priority: true, x: 68.79, y: 28.65, highlights: "Cachoeira dos Cristais, Loquinhas, Vale da Lua e Parque Nacional da Chapada." },
        { id: "go-sao-jorge", state: "GO", name: "Vila de São Jorge", mapsQuery: "São Jorge, Alto Paraíso de Goiás, GO, Brasil", region: "Chapada dos Veadeiros", distBH: 460, distCapital: 460, icon: "canyon", priority: true, x: 66.99, y: 29.45, highlights: "Entrada do Parque Nacional, Saltos do Rio Preto, Cariocas e Mirante da Janela." },
        { id: "go-cavalcante", state: "GO", name: "Cavalcante / Santa Bárbara", mapsQuery: "Cachoeira Santa Bárbara, Cavalcante, GO, Brasil", region: "Chapada dos Veadeiros", distBH: 515, distCapital: 515, icon: "waterfall", priority: true, x: 69.28, y: 24.71, highlights: "Cachoeira Santa Bárbara (azul-turquesa), Capivara e Comunidade Kalunga." },
        { id: "go-sao-domingos-terra-ronca", state: "GO", name: "São Domingos / Terra Ronca", mapsQuery: "Parque Estadual de Terra Ronca, São Domingos, GO, Brasil", region: "Chapada dos Veadeiros", distBH: 635, distCapital: 635, icon: "cave", priority: true, x: 75.79, y: 22.63, highlights: "Maior complexo de cavernas da América Latina, Angélica e Terra Ronca." },
        { id: "go-formosa", state: "GO", name: "Formosa / Salto do Itiquira", mapsQuery: "Salto do Itiquira, Formosa, GO, Brasil", region: "Chapada dos Veadeiros", distBH: 280, distCapital: 280, icon: "waterfall", x: 70.37, y: 45.34, highlights: "Salto do Itiquira (168m), Buraco das Araras e Lagoa Feia." },

        // Águas Quentes & Sul Goiano
        { id: "go-caldas-novas", state: "GO", name: "Caldas Novas", mapsQuery: "Caldas Novas, GO, Brasil", region: "Águas Quentes e Sul", distBH: 170, distCapital: 170, icon: "thermal", priority: true, x: 58.65, y: 71.41, highlights: "Maior estância hidrotermal do mundo, parques aquáticos e Lago Corumbá." },
        { id: "go-rio-quente", state: "GO", name: "Rio Quente", mapsQuery: "Hot Park, Rio Quente, GO, Brasil", region: "Águas Quentes e Sul", distBH: 178, distCapital: 178, icon: "thermal", priority: true, x: 57.3, y: 71.76, highlights: "Hot Park, Praia do Cerrado e águas naturalmente quentes." },
        { id: "go-cristalina", state: "GO", name: "Cristalina", mapsQuery: "Cristalina, GO, Brasil", region: "Águas Quentes e Sul", distBH: 280, distCapital: 280, icon: "monument", x: 67.85, y: 59.86, highlights: "Pedra Chapéu do Sol, cristais de quartzo e Balneário das Lajes." },

        // Vale do Araguaia & Sudoeste
        { id: "go-aruana", state: "GO", name: "Aruanã", mapsQuery: "Aruanã, GO, Brasil", region: "Araguaia e Sudoeste", distBH: 315, distCapital: 315, icon: "beach", priority: true, x: 36.34, y: 37.96, highlights: "Praias fluviais do Rio Araguaia, temporada de julho e pesca." },
        { id: "go-parauna", state: "GO", name: "Paraúna", mapsQuery: "Paraúna, GO, Brasil", region: "Araguaia e Sudoeste", distBH: 155, distCapital: 155, icon: "canyon", x: 42.05, y: 61.98, highlights: "Serra das Galés, formações rochosas e Ponte de Pedra." },
        { id: "go-rio-verde", state: "GO", name: "Rio Verde", mapsQuery: "Rio Verde, GO, Brasil", region: "Araguaia e Sudoeste", distBH: 235, distCapital: 235, icon: "city", x: 37.76, y: 71.99, highlights: "Capital do agronegócio goiano, cachoeiras e parques." },
        { id: "go-jatai", state: "GO", name: "Jataí", mapsQuery: "Jataí, GO, Brasil", region: "Araguaia e Sudoeste", distBH: 320, distCapital: 320, icon: "thermal", x: 30.47, y: 73, highlights: "Thermas Jataí, Lago Bom Sucesso e Parque das Emas nas proximidades." }
    ];

    registerStateModule("GO", {
        name: "Goiás",
        capitalName: "Goiânia",
        capitalShort: "GO",
        capitalCoords: { x: 52.82, y: 58.9 },
        defaultRegion: "Goiás",
        svgInnerHtml: GO_SVG_INNER,
        places: GO_PLACES
    });
})();
