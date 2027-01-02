// =====================================================================
// MÓDULO DO ESTADO: RIO DE JANEIRO (RJ)
// SVG Diorama 2.5D + Destinos Turísticos Fluminenses (distCapital em km)
// =====================================================================

(function () {
    const RJ_SVG_INNER = `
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
            <path id="rj-outline-path" d="M 127.9,598.2 L 94.7,614 L 87.6,656.3 L 75,665.7 L 109.3,704.2 L 139.9,701.9 L 150.2,686.6 L 124.8,662.3 L 110,665.5 L 121.4,630.9 L 153.4,624.7 L 191.5,600 L 191.1,625.3 L 230.4,626.2 L 265,604.7 L 292.2,598.6 L 310.5,598.9 L 361.2,630.7 L 421.2,621.8 L 448,596.1 L 423.9,573.8 L 436.5,554.6 L 474.6,546.4 L 477.4,554.2 L 477.3,558.2 L 460.6,584.6 L 459.1,607.4 L 480.1,612.8 L 560.8,603.7 L 617.1,603.2 L 638.8,604.1 L 691.7,602.6 L 706.4,576.8 L 705.5,555 L 701.7,524.3 L 704.3,515.9 L 739.3,481.9 L 767.2,454.6 L 799,439.3 L 887.5,406.7 L 915.7,389.3 L 920.5,363.6 L 906.1,295 L 901.6,266.9 L 925,220.9 L 886.8,203.7 L 856.7,206.7 L 814.8,197.9 L 795.7,191 L 776.6,184 L 761.2,175.1 L 757.5,137.2 L 755.8,120.7 L 748.5,103.7 L 733.5,98.4 L 727,95.8 L 715.4,102.3 L 715,113.9 L 705,135.4 L 667.1,144.4 L 681.4,155.9 L 682.4,157.6 L 674.1,168 L 662,181.3 L 657.5,188 L 655.9,202.2 L 651.2,229.5 L 648.7,230.7 L 640.1,250.5 L 644.6,264.4 L 624.8,286.8 L 623.4,288.9 L 642,317.6 L 617.9,325.5 L 600.2,334.1 L 599.4,334.4 L 568.4,348.5 L 555.6,354.8 L 502.6,382.2 L 482.6,392.1 L 452.2,408.8 L 454.7,392.6 L 454.6,391.2 L 433.7,391.1 L 412.3,386.2 L 407.9,385.3 L 388.3,398.4 L 354.9,397.4 L 338.2,404.5 L 329.4,402.1 L 317.4,399.2 L 271.3,418.6 L 227.4,437.8 L 225.3,440.6 L 210,447.1 L 188.4,443.8 L 167.2,444.6 L 148.5,462.1 L 122.8,473.4 L 122,471.6 L 92.1,476.5 L 90.9,478.9 L 90.9,479.3 L 117.1,506.4 L 126.3,525.6 L 165.3,528.4 L 188.1,527.5 L 192.2,522.2 L 217.2,525.8 L 230.4,541.9 L 197.4,582 L 159.1,582.4 L 129.9,596 L 127.9,598.2 Z"/>
            <clipPath id="rj-clip">
                <use href="#rj-outline-path"/>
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
            <pattern id="rj-terrain-grain" width="44" height="44" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="9" r="1.1" fill="#357A29" opacity="0.14"/>
                <circle cx="29" cy="14" r="0.9" fill="#FFFFFF" opacity="0.22"/>
                <circle cx="19" cy="31" r="1.2" fill="#357A29" opacity="0.12"/>
                <circle cx="38" cy="36" r="0.9" fill="#FFFFFF" opacity="0.18"/>
                <path d="M 12,21 Q 14,18 16,21" fill="none" stroke="#357A29" stroke-width="1" stroke-linecap="round" opacity="0.14"/>
            </pattern>
            <radialGradient id="rjSerraGrad" cx="50%" cy="50%" r="50%">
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
            <g class="cloud-1" transform="translate(185, 220)">
                <path d="M 0,18 Q -12,18 -12,8 Q -12,-2 0,-2 Q 4,-14 18,-14 Q 32,-14 35,-2 Q 46,-2 46,8 Q 46,18 34,18 Z" fill="#FFFFFF" opacity="0.62" stroke="#2D241E" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
            <g class="cloud-2" transform="translate(765, 110)">
                <path d="M 0,15 Q -10,15 -10,6 Q -10,-2 0,-2 Q 3,-12 15,-12 Q 26,-12 29,-2 Q 38,-2 38,6 Q 38,15 28,15 Z" fill="#FFFFFF" opacity="0.54" stroke="#2D241E" stroke-width="1.5" stroke-linejoin="round"/>
            </g>
        </g>

        <!-- BASE 2.5D DO ESTADO DO RIO DE JANEIRO -->
        <g id="mg-3d-base">
            <!-- Halo costeiro animado -->
            <use href="#rj-outline-path" transform="translate(0, 22)" fill="none" stroke="#8CE9FA" stroke-width="76" stroke-linejoin="round" opacity="0.38"/>
            <use href="#rj-outline-path" transform="translate(0, 22)" fill="none" stroke="#B7F4FF" stroke-width="40" stroke-linejoin="round" opacity="0.52"/>
            <use href="#rj-outline-path" transform="translate(0, 24)" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-dasharray="28 18" stroke-linecap="round" stroke-linejoin="round" class="sea-foam-ring" opacity="0.78"/>

            <!-- Barquinhos proporcionais no litoral fluminense -->
            <use href="#sym-sailboat" x="305" y="655" width="26" height="22"/>
            <use href="#sym-sailboat" x="550" y="618" width="28" height="24"/>
            <use href="#sym-sailboat" x="815" y="510" width="26" height="22"/>

            <!-- Sombra e extrusão 2.5D -->
            <use href="#rj-outline-path" transform="translate(10, 44)" fill="rgba(45, 36, 30, 0.10)"/>
            <use href="#rj-outline-path" transform="translate(0, 26)" fill="url(#mgDeepBase)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>
            <use href="#rj-outline-path" transform="translate(0, 14)" fill="url(#mgExtrusion)" stroke="#2D241E" stroke-width="4.5" stroke-linejoin="round"/>

            <g id="mg-surface-group">
                <use href="#rj-outline-path" fill="url(#mgSurface)" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
                <g clip-path="url(#rj-clip)">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#rj-terrain-grain)" opacity="0.9"/>
                    <ellipse cx="480" cy="430" rx="180" ry="120" fill="url(#rjSerraGrad)"/>

                    <!-- Faixa de Areia do Litoral (Costa Verde, Capital, Lagos) -->
                    <path d="M 140,625 Q 255,642 365,612 Q 485,585 605,585 Q 725,582 795,500 Q 845,415 865,305" fill="none" stroke="#FDE68A" stroke-width="14" stroke-linecap="round" opacity="0.78"/>

                    <!-- Rio Paraíba do Sul -->
                    <path class="map-river-main" d="M 135,485 Q 260,445 415,395 T 675,275 T 845,215" fill="none" stroke="#38BDF8" stroke-width="7" stroke-linecap="round" opacity="0.82"/>
                    <path class="map-river-shine" d="M 135,485 Q 260,445 415,395 T 675,275 T 845,215" fill="none" stroke="#E0F2FE" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>

                    <!-- Serra dos Órgãos, Itatiaia e Palmeirais -->
                    <use href="#sym-mtn-twin" x="485" y="425" width="52" height="28"/>
                    <use href="#sym-mtn-green" x="565" y="380" width="42" height="26"/>
                    <use href="#sym-mtn-twin" x="180" y="455" width="46" height="25"/>
                    <use href="#sym-tree-lush" x="395" y="495" width="24" height="24"/>
                    <use href="#sym-tree-lush" x="635" y="325" width="24" height="24"/>
                    <use href="#sym-tree-palm" x="255" y="605" width="20" height="24"/>
                    <use href="#sym-tree-palm" x="495" y="555" width="20" height="24"/>
                    <use href="#sym-tree-palm" x="720" y="545" width="20" height="24"/>
                </g>

                <!-- Neblina do Modo Exploração -->
                <g id="exploration-fog-layer" class="hidden" clip-path="url(#rj-clip)" pointer-events="none">
                    <rect x="0" y="0" width="1000" height="800" fill="url(#mgFogGrad)" mask="url(#exploration-fog-mask)"/>
                </g>

                <!-- Trajeto Ilustrativo da Capital (RJ) -->
                <g id="illustrative-route-layer" class="hidden" pointer-events="none" aria-hidden="true">
                    <path id="illustrative-route-path" d="" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-dasharray="9 8" stroke-linecap="round" opacity="0.88"/>
                    <g id="animated-car" transform="translate(495, 558)">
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
                <use href="#rj-outline-path" fill="none" stroke="#2D241E" stroke-width="5.5" stroke-linejoin="round"/>
            </g>
        </g>

        <!-- Pássaros & Rosa dos Ventos -->
        <g id="ambient-birds" pointer-events="none" aria-hidden="true">
            <g class="ambient-bird bird-1" stroke="#2D241E" stroke-width="1.8" fill="none" stroke-linecap="round">
                <path d="M 620,660 Q 625,654 630,660 Q 635,654 640,660"/>
            </g>
            <g class="ambient-bird bird-2" stroke="#2D241E" stroke-width="1.7" fill="none" stroke-linecap="round">
                <path d="M 330,275 Q 335,269 340,275 Q 345,269 350,275"/>
            </g>
        </g>

        <g transform="translate(135, 210)" opacity="0.92">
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

    const RJ_PLACES = [
        // Região Metropolitana
        { id: "rj-rio-de-janeiro", state: "RJ", name: "Rio de Janeiro", mapsQuery: "Rio de Janeiro, RJ, Brasil", region: "Região Metropolitana", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 43.96, y: 74.74, highlights: "Cristo Redentor, Pão de Açúcar, Copacabana, Ipanema e Floresta da Tijuca." },
        { id: "rj-niteroi", state: "RJ", name: "Niterói", mapsQuery: "Museu de Arte Contemporânea, Niterói, RJ, Brasil", region: "Região Metropolitana", distBH: 20, distCapital: 20, icon: "museum", priority: true, x: 46.06, y: 73.88, highlights: "MAC de Niemeyer, Parque da Cidade, Praia de Itacoatiara e fortalezas." },
        { id: "rj-marica", state: "RJ", name: "Maricá", mapsQuery: "Maricá, RJ, Brasil", region: "Região Metropolitana", distBH: 58, distCapital: 58, icon: "beach", x: 52.11, y: 75.4, highlights: "Lagoa de Araçatiba, Praia de Itaipuaçu e Pedra do Elefante." },

        // Costa Verde
        { id: "rj-paraty", state: "RJ", name: "Paraty", mapsQuery: "Centro Histórico, Paraty, RJ, Brasil", region: "Costa Verde", distBH: 245, distCapital: 245, icon: "church", priority: true, x: 11.08, y: 83.78, highlights: "Centro histórico colonial, Saco do Mamanguá, Trindade e alambiques." },
        { id: "rj-angra-dos-reis", state: "RJ", name: "Angra dos Reis", mapsQuery: "Angra dos Reis, RJ, Brasil", region: "Costa Verde", distBH: 155, distCapital: 155, icon: "beach", priority: true, x: 19.7, y: 77.31, highlights: "365 ilhas, passeios de escuna, Praia do Dentista e águas cristalinas." },
        { id: "rj-ilha-grande", state: "RJ", name: "Ilha Grande", mapsQuery: "Vila do Abraão, Ilha Grande, Angra dos Reis, RJ, Brasil", region: "Costa Verde", distBH: 165, distCapital: 165, icon: "beach", priority: true, x: 21.9, y: 79.31, highlights: "Lopes Mendes, Lagoa Azul, Pico do Papagaio e trilhas na Mata Atlântica." },
        { id: "rj-mangaratiba", state: "RJ", name: "Mangaratiba", mapsQuery: "Mangaratiba, RJ, Brasil", region: "Costa Verde", distBH: 105, distCapital: 105, icon: "beach", x: 25.74, y: 76.1, highlights: "Praia do Saco, cachoeiras da Serra do Piloto e acesso à Ilha Grande." },

        // Região dos Lagos
        { id: "rj-buzios", state: "RJ", name: "Armação dos Búzios", mapsQuery: "Búzios, RJ, Brasil", region: "Região dos Lagos", distBH: 175, distCapital: 175, icon: "beach", priority: true, x: 70.29, y: 68.11, highlights: "Rua das Pedras, Praia de Geribá, Ferradura e João Fernandes." },
        { id: "rj-arraial-do-cabo", state: "RJ", name: "Arraial do Cabo", mapsQuery: "Arraial do Cabo, RJ, Brasil", region: "Região dos Lagos", distBH: 165, distCapital: 165, icon: "beach", priority: true, x: 68.43, y: 75.3, highlights: "Caribe Brasileiro, Prainhas do Pontal do Atalaia e Praia do Farol." },
        { id: "rj-cabo-frio", state: "RJ", name: "Cabo Frio", mapsQuery: "Praia do Forte, Cabo Frio, RJ, Brasil", region: "Região dos Lagos", distBH: 155, distCapital: 155, icon: "beach", x: 69.36, y: 74.05, highlights: "Praia do Forte, Ilha do Japonês e Bairro da Passagem." },
        { id: "rj-saquarema", state: "RJ", name: "Saquarema", mapsQuery: "Saquarema, RJ, Brasil", region: "Região dos Lagos", distBH: 100, distCapital: 100, icon: "beach", x: 58.93, y: 75.21, highlights: "Capital Nacional do Surf, Praia de Itaúna e Igreja de Nossa Senhora de Nazareth." },
        { id: "rj-rio-das-ostras", state: "RJ", name: "Rio das Ostras", mapsQuery: "Rio das Ostras, RJ, Brasil", region: "Região dos Lagos", distBH: 170, distCapital: 170, icon: "beach", x: 71.12, y: 63.17, highlights: "Praia de Costazul, Lagoa de Iriry e Festival de Jazz e Blues." },

        // Região Serrana
        { id: "rj-petropolis", state: "RJ", name: "Petrópolis", mapsQuery: "Museu Imperial, Petrópolis, RJ, Brasil", region: "Região Serrana", distBH: 68, distCapital: 68, icon: "museum", priority: true, x: 44.13, y: 63.25, highlights: "Cidade Imperial, Museu Imperial, Palácio de Cristal e cervejaria Bohemia." },
        { id: "rj-teresopolis", state: "RJ", name: "Teresópolis", mapsQuery: "Parque Nacional da Serra dos Órgãos, Teresópolis, RJ, Brasil", region: "Região Serrana", distBH: 95, distCapital: 95, icon: "mountain", priority: true, x: 48.84, y: 60.23, highlights: "Dedo de Deus, Parque Nacional da Serra dos Órgãos e Feirinha do Alto." },
        { id: "rj-nova-friburgo", state: "RJ", name: "Nova Friburgo / Lumiar", mapsQuery: "Lumiar, Nova Friburgo, RJ, Brasil", region: "Região Serrana", distBH: 140, distCapital: 140, icon: "waterfall", priority: true, x: 58.33, y: 56.63, highlights: "Suíça Brasileira, Lumiar, São Pedro da Serra, cachoeiras e Pico da Caledônia." },
        { id: "rj-guapimirim", state: "RJ", name: "Guapimirim", mapsQuery: "Guapimirim, RJ, Brasil", region: "Região Serrana", distBH: 75, distCapital: 75, icon: "waterfall", x: 48.53, y: 63.67, highlights: "Poço Verde, Serra dos Órgãos e cachoeiras cristalinas." },

        // Médio Paraíba & Sul Fluminense
        { id: "rj-penedo", state: "RJ", name: "Penedo / Itatiaia", mapsQuery: "Penedo, Itatiaia, RJ, Brasil", region: "Médio Paraíba e Sul", distBH: 175, distCapital: 175, icon: "mountain", priority: true, x: 15.13, y: 61.76, highlights: "Colônia finlandesa, Pequena Finlândia, Pico das Agulhas Negras e cachoeiras." },
        { id: "rj-visconde-de-maua", state: "RJ", name: "Visconde de Mauá", mapsQuery: "Visconde de Mauá, Resende, RJ, Brasil", region: "Médio Paraíba e Sul", distBH: 195, distCapital: 195, icon: "waterfall", priority: true, x: 16.86, y: 61.8, highlights: "Maromba, Cachoeira do Escorrega, chalés na serra e gastronomia de truta." },
        { id: "rj-conservatoria", state: "RJ", name: "Conservatória", mapsQuery: "Conservatória, Valença, RJ, Brasil", region: "Médio Paraíba e Sul", distBH: 145, distCapital: 145, icon: "church", x: 31.35, y: 54.7, highlights: "Capital da Seresta, túneis históricos e fazendas do ciclo do café." },
        { id: "rj-miguel-pereira", state: "RJ", name: "Miguel Pereira", mapsQuery: "Miguel Pereira, RJ, Brasil", region: "Médio Paraíba e Sul", distBH: 115, distCapital: 115, icon: "train", x: 37.89, y: 61.41, highlights: "Terra dos Dinos, Lago de Javary, Rua Torta e clima serrano." },

        // Norte & Centro-Norte Fluminense
        { id: "rj-macae", state: "RJ", name: "Macaé / Sana", mapsQuery: "Arraial do Sana, Macaé, RJ, Brasil", region: "Norte Fluminense", distBH: 185, distCapital: 185, icon: "waterfall", x: 74.64, y: 59.06, highlights: "Arquipélago de Sant'Anna e o paraíso ecológico do Sana." },
        { id: "rj-campos-dos-goytacazes", state: "RJ", name: "Campos dos Goytacazes", mapsQuery: "Campos dos Goytacazes, RJ, Brasil", region: "Norte Fluminense", distBH: 280, distCapital: 280, icon: "city", x: 84.76, y: 41.1, highlights: "Lagoa de Cima, Farol de São Tomé e casarões históricos." },
        { id: "rj-sao-fidelis", state: "RJ", name: "São Fidélis", mapsQuery: "São Fidélis, RJ, Brasil", region: "Norte Fluminense", distBH: 265, distCapital: 265, icon: "mirante", x: 75.27, y: 37.96, highlights: "Cidade Poema, Pedra do Gambá e Rio Paraíba do Sul." }
    ];

    registerStateModule("RJ", {
        name: "Rio de Janeiro",
        capitalName: "Rio de Janeiro",
        capitalShort: "RJ",
        capitalCoords: { x: 43.96, y: 74.74 },
        defaultRegion: "Rio de Janeiro",
        svgInnerHtml: RJ_SVG_INNER,
        places: RJ_PLACES
    });
})();
