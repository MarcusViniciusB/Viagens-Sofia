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
            <path id="go-outline-path" d="M 455,85 C 515,75 585,82 645,108 C 695,130 740,175 765,235 C 790,295 790,365 765,435 C 740,505 705,565 650,615 C 595,665 525,705 445,715 C 365,725 285,705 230,660 C 175,615 155,550 175,480 C 195,410 235,345 275,275 C 315,205 355,145 405,105 C 422,92 438,88 455,85 Z"/>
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
        { id: "go-goiania", state: "GO", name: "Goiânia", mapsQuery: "Goiânia, GO, Brasil", region: "Goiânia e Entorno", distBH: 0, distCapital: 0, icon: "city", priority: true, x: 50.5, y: 56.8, highlights: "Parque Flamboyant, Bosque dos Buritis, Centro Cultural Oscar Niemeyer e feiras." },
        { id: "go-pirenopolis", state: "GO", name: "Pirenópolis", mapsQuery: "Pirenópolis, GO, Brasil", region: "Goiânia e Entorno", distBH: 125, distCapital: 125, icon: "waterfall", priority: true, x: 53.5, y: 49.5, highlights: "Ruas de pedra coloniais, Rua do Lazer, Cachoeira do Abade e Serra dos Pireneus." },
        { id: "go-cidade-de-goias", state: "GO", name: "Cidade de Goiás", mapsQuery: "Goiás, GO, Brasil", region: "Goiânia e Entorno", distBH: 142, distCapital: 142, icon: "church", priority: true, x: 40.5, y: 49.0, highlights: "Patrimônio da UNESCO, Museu Casa de Cora Coralina e Rio Vermelho." },
        { id: "go-trindade", state: "GO", name: "Trindade", mapsQuery: "Santuário Basílica do Divino Pai Eterno, Trindade, GO, Brasil", region: "Goiânia e Entorno", distBH: 28, distCapital: 28, icon: "church", x: 47.2, y: 57.5, highlights: "Santuário Basílica do Divino Pai Eterno e turismo religioso." },

        // Chapada dos Veadeiros & Nordeste Goiano
        { id: "go-alto-paraiso", state: "GO", name: "Alto Paraíso de Goiás", mapsQuery: "Alto Paraíso de Goiás, GO, Brasil", region: "Chapada dos Veadeiros", distBH: 425, distCapital: 425, icon: "waterfall", priority: true, x: 64.5, y: 29.5, highlights: "Cachoeira dos Cristais, Loquinhas, Vale da Lua e Parque Nacional da Chapada." },
        { id: "go-sao-jorge", state: "GO", name: "Vila de São Jorge", mapsQuery: "São Jorge, Alto Paraíso de Goiás, GO, Brasil", region: "Chapada dos Veadeiros", distBH: 460, distCapital: 460, icon: "canyon", priority: true, x: 61.5, y: 31.0, highlights: "Entrada do Parque Nacional, Saltos do Rio Preto, Cariocas e Mirante da Janela." },
        { id: "go-cavalcante", state: "GO", name: "Cavalcante / Santa Bárbara", mapsQuery: "Cachoeira Santa Bárbara, Cavalcante, GO, Brasil", region: "Chapada dos Veadeiros", distBH: 515, distCapital: 515, icon: "waterfall", priority: true, x: 62.5, y: 22.5, highlights: "Cachoeira Santa Bárbara (azul-turquesa), Capivara e Comunidade Kalunga." },
        { id: "go-sao-domingos-terra-ronca", state: "GO", name: "São Domingos / Terra Ronca", mapsQuery: "Parque Estadual de Terra Ronca, São Domingos, GO, Brasil", region: "Chapada dos Veadeiros", distBH: 635, distCapital: 635, icon: "cave", priority: true, x: 70.5, y: 27.5, highlights: "Maior complexo de cavernas da América Latina, Angélica e Terra Ronca." },
        { id: "go-formosa", state: "GO", name: "Formosa / Salto do Itiquira", mapsQuery: "Salto do Itiquira, Formosa, GO, Brasil", region: "Chapada dos Veadeiros", distBH: 280, distCapital: 280, icon: "waterfall", x: 68.5, y: 42.5, highlights: "Salto do Itiquira (168m), Buraco das Araras e Lagoa Feia." },

        // Águas Quentes & Sul Goiano
        { id: "go-caldas-novas", state: "GO", name: "Caldas Novas", mapsQuery: "Caldas Novas, GO, Brasil", region: "Águas Quentes e Sul", distBH: 170, distCapital: 170, icon: "thermal", priority: true, x: 56.5, y: 69.5, highlights: "Maior estância hidrotermal do mundo, parques aquáticos e Lago Corumbá." },
        { id: "go-rio-quente", state: "GO", name: "Rio Quente", mapsQuery: "Hot Park, Rio Quente, GO, Brasil", region: "Águas Quentes e Sul", distBH: 178, distCapital: 178, icon: "thermal", priority: true, x: 53.5, y: 70.5, highlights: "Hot Park, Praia do Cerrado e águas naturalmente quentes." },
        { id: "go-cristalina", state: "GO", name: "Cristalina", mapsQuery: "Cristalina, GO, Brasil", region: "Águas Quentes e Sul", distBH: 280, distCapital: 280, icon: "monument", x: 66.5, y: 57.5, highlights: "Pedra Chapéu do Sol, cristais de quartzo e Balneário das Lajes." },

        // Vale do Araguaia & Sudoeste
        { id: "go-aruana", state: "GO", name: "Aruanã", mapsQuery: "Aruanã, GO, Brasil", region: "Araguaia e Sudoeste", distBH: 315, distCapital: 315, icon: "beach", priority: true, x: 29.5, y: 42.5, highlights: "Praias fluviais do Rio Araguaia, temporada de julho e pesca." },
        { id: "go-parauna", state: "GO", name: "Paraúna", mapsQuery: "Paraúna, GO, Brasil", region: "Araguaia e Sudoeste", distBH: 155, distCapital: 155, icon: "canyon", x: 37.5, y: 63.5, highlights: "Serra das Galés, formações rochosas e Ponte de Pedra." },
        { id: "go-rio-verde", state: "GO", name: "Rio Verde", mapsQuery: "Rio Verde, GO, Brasil", region: "Araguaia e Sudoeste", distBH: 235, distCapital: 235, icon: "city", x: 32.5, y: 70.5, highlights: "Capital do agronegócio goiano, cachoeiras e parques." },
        { id: "go-jatai", state: "GO", name: "Jataí", mapsQuery: "Jataí, GO, Brasil", region: "Araguaia e Sudoeste", distBH: 320, distCapital: 320, icon: "thermal", x: 26.5, y: 73.5, highlights: "Thermas Jataí, Lago Bom Sucesso e Parque das Emas nas proximidades." }
    ];

    registerStateModule("GO", {
        name: "Goiás",
        capitalName: "Goiânia",
        capitalShort: "GO",
        capitalCoords: { x: 50.5, y: 56.8 },
        defaultRegion: "Goiás",
        svgInnerHtml: GO_SVG_INNER,
        places: GO_PLACES
    });
})();
