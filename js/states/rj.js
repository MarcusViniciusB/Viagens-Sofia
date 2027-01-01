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
            <path id="rj-outline-path" d="M 110,490 C 135,435 190,385 265,360 C 335,335 410,315 485,275 C 555,238 615,175 685,145 C 745,120 815,128 858,175 C 892,212 886,275 865,335 C 845,392 825,445 805,495 C 780,555 725,585 655,590 C 595,594 545,582 485,595 C 430,608 380,625 320,635 C 255,646 185,658 135,625 C 95,598 90,538 110,490 Z"/>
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
        { id: "rj-rio-de-janeiro", state: "RJ", name: "Rio de Janeiro", mapsQuery: "Rio de Janeiro, RJ, Brasil", region: "Região Metropolitana", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 49.5, y: 69.8, highlights: "Cristo Redentor, Pão de Açúcar, Copacabana, Ipanema e Floresta da Tijuca." },
        { id: "rj-niteroi", state: "RJ", name: "Niterói", mapsQuery: "Museu de Arte Contemporânea, Niterói, RJ, Brasil", region: "Região Metropolitana", distBH: 20, distCapital: 20, icon: "museum", priority: true, x: 54.0, y: 69.0, highlights: "MAC de Niemeyer, Parque da Cidade, Praia de Itacoatiara e fortalezas." },
        { id: "rj-marica", state: "RJ", name: "Maricá", mapsQuery: "Maricá, RJ, Brasil", region: "Região Metropolitana", distBH: 58, distCapital: 58, icon: "beach", x: 58.2, y: 70.5, highlights: "Lagoa de Araçatiba, Praia de Itaipuaçu e Pedra do Elefante." },

        // Costa Verde
        { id: "rj-paraty", state: "RJ", name: "Paraty", mapsQuery: "Centro Histórico, Paraty, RJ, Brasil", region: "Costa Verde", distBH: 245, distCapital: 245, icon: "church", priority: true, x: 16.5, y: 76.2, highlights: "Centro histórico colonial, Saco do Mamanguá, Trindade e alambiques." },
        { id: "rj-angra-dos-reis", state: "RJ", name: "Angra dos Reis", mapsQuery: "Angra dos Reis, RJ, Brasil", region: "Costa Verde", distBH: 155, distCapital: 155, icon: "beach", priority: true, x: 24.5, y: 74.5, highlights: "365 ilhas, passeios de escuna, Praia do Dentista e águas cristalinas." },
        { id: "rj-ilha-grande", state: "RJ", name: "Ilha Grande", mapsQuery: "Vila do Abraão, Ilha Grande, Angra dos Reis, RJ, Brasil", region: "Costa Verde", distBH: 165, distCapital: 165, icon: "beach", priority: true, x: 29.8, y: 75.5, highlights: "Lopes Mendes, Lagoa Azul, Pico do Papagaio e trilhas na Mata Atlântica." },
        { id: "rj-mangaratiba", state: "RJ", name: "Mangaratiba", mapsQuery: "Mangaratiba, RJ, Brasil", region: "Costa Verde", distBH: 105, distCapital: 105, icon: "beach", x: 35.5, y: 73.2, highlights: "Praia do Saco, cachoeiras da Serra do Piloto e acesso à Ilha Grande." },

        // Região dos Lagos
        { id: "rj-buzios", state: "RJ", name: "Armação dos Búzios", mapsQuery: "Búzios, RJ, Brasil", region: "Região dos Lagos", distBH: 175, distCapital: 175, icon: "beach", priority: true, x: 74.2, y: 65.5, highlights: "Rua das Pedras, Praia de Geribá, Ferradura e João Fernandes." },
        { id: "rj-arraial-do-cabo", state: "RJ", name: "Arraial do Cabo", mapsQuery: "Arraial do Cabo, RJ, Brasil", region: "Região dos Lagos", distBH: 165, distCapital: 165, icon: "beach", priority: true, x: 71.2, y: 69.8, highlights: "Caribe Brasileiro, Prainhas do Pontal do Atalaia e Praia do Farol." },
        { id: "rj-cabo-frio", state: "RJ", name: "Cabo Frio", mapsQuery: "Praia do Forte, Cabo Frio, RJ, Brasil", region: "Região dos Lagos", distBH: 155, distCapital: 155, icon: "beach", x: 69.8, y: 66.5, highlights: "Praia do Forte, Ilha do Japonês e Bairro da Passagem." },
        { id: "rj-saquarema", state: "RJ", name: "Saquarema", mapsQuery: "Saquarema, RJ, Brasil", region: "Região dos Lagos", distBH: 100, distCapital: 100, icon: "beach", x: 63.5, y: 70.5, highlights: "Capital Nacional do Surf, Praia de Itaúna e Igreja de Nossa Senhora de Nazareth." },
        { id: "rj-rio-das-ostras", state: "RJ", name: "Rio das Ostras", mapsQuery: "Rio das Ostras, RJ, Brasil", region: "Região dos Lagos", distBH: 170, distCapital: 170, icon: "beach", x: 75.5, y: 58.2, highlights: "Praia de Costazul, Lagoa de Iriry e Festival de Jazz e Blues." },

        // Região Serrana
        { id: "rj-petropolis", state: "RJ", name: "Petrópolis", mapsQuery: "Museu Imperial, Petrópolis, RJ, Brasil", region: "Região Serrana", distBH: 68, distCapital: 68, icon: "museum", priority: true, x: 47.5, y: 54.0, highlights: "Cidade Imperial, Museu Imperial, Palácio de Cristal e cervejaria Bohemia." },
        { id: "rj-teresopolis", state: "RJ", name: "Teresópolis", mapsQuery: "Parque Nacional da Serra dos Órgãos, Teresópolis, RJ, Brasil", region: "Região Serrana", distBH: 95, distCapital: 95, icon: "mountain", priority: true, x: 52.8, y: 51.5, highlights: "Dedo de Deus, Parque Nacional da Serra dos Órgãos e Feirinha do Alto." },
        { id: "rj-nova-friburgo", state: "RJ", name: "Nova Friburgo / Lumiar", mapsQuery: "Lumiar, Nova Friburgo, RJ, Brasil", region: "Região Serrana", distBH: 140, distCapital: 140, icon: "waterfall", priority: true, x: 60.5, y: 47.5, highlights: "Suíça Brasileira, Lumiar, São Pedro da Serra, cachoeiras e Pico da Caledônia." },
        { id: "rj-guapimirim", state: "RJ", name: "Guapimirim", mapsQuery: "Guapimirim, RJ, Brasil", region: "Região Serrana", distBH: 75, distCapital: 75, icon: "waterfall", x: 53.5, y: 57.5, highlights: "Poço Verde, Serra dos Órgãos e cachoeiras cristalinas." },

        // Médio Paraíba & Sul Fluminense
        { id: "rj-penedo", state: "RJ", name: "Penedo / Itatiaia", mapsQuery: "Penedo, Itatiaia, RJ, Brasil", region: "Médio Paraíba e Sul", distBH: 175, distCapital: 175, icon: "mountain", priority: true, x: 18.5, y: 56.5, highlights: "Colônia finlandesa, Pequena Finlândia, Pico das Agulhas Negras e cachoeiras." },
        { id: "rj-visconde-de-maua", state: "RJ", name: "Visconde de Mauá", mapsQuery: "Visconde de Mauá, Resende, RJ, Brasil", region: "Médio Paraíba e Sul", distBH: 195, distCapital: 195, icon: "waterfall", priority: true, x: 15.2, y: 61.5, highlights: "Maromba, Cachoeira do Escorrega, chalés na serra e gastronomia de truta." },
        { id: "rj-conservatoria", state: "RJ", name: "Conservatória", mapsQuery: "Conservatória, Valença, RJ, Brasil", region: "Médio Paraíba e Sul", distBH: 145, distCapital: 145, icon: "church", x: 32.5, y: 50.5, highlights: "Capital da Seresta, túneis históricos e fazendas do ciclo do café." },
        { id: "rj-miguel-pereira", state: "RJ", name: "Miguel Pereira", mapsQuery: "Miguel Pereira, RJ, Brasil", region: "Médio Paraíba e Sul", distBH: 115, distCapital: 115, icon: "train", x: 40.2, y: 54.5, highlights: "Terra dos Dinos, Lago de Javary, Rua Torta e clima serrano." },

        // Norte & Centro-Norte Fluminense
        { id: "rj-macae", state: "RJ", name: "Macaé / Sana", mapsQuery: "Arraial do Sana, Macaé, RJ, Brasil", region: "Norte Fluminense", distBH: 185, distCapital: 185, icon: "waterfall", x: 74.5, y: 46.5, highlights: "Arquipélago de Sant'Anna e o paraíso ecológico do Sana." },
        { id: "rj-campos-dos-goytacazes", state: "RJ", name: "Campos dos Goytacazes", mapsQuery: "Campos dos Goytacazes, RJ, Brasil", region: "Norte Fluminense", distBH: 280, distCapital: 280, icon: "city", x: 80.5, y: 27.5, highlights: "Lagoa de Cima, Farol de São Tomé e casarões históricos." },
        { id: "rj-sao-fidelis", state: "RJ", name: "São Fidélis", mapsQuery: "São Fidélis, RJ, Brasil", region: "Norte Fluminense", distBH: 265, distCapital: 265, icon: "mirante", x: 72.5, y: 28.5, highlights: "Cidade Poema, Pedra do Gambá e Rio Paraíba do Sul." }
    ];

    registerStateModule("RJ", {
        name: "Rio de Janeiro",
        capitalName: "Rio de Janeiro",
        capitalShort: "RJ",
        capitalCoords: { x: 49.5, y: 69.8 },
        defaultRegion: "Rio de Janeiro",
        svgInnerHtml: RJ_SVG_INNER,
        places: RJ_PLACES
    });
})();
