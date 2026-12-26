// =====================================================================
// ÍCONES LOW POLY 3D DOS DESTINOS DE MINAS GERAIS
// Estética geométrica facetada com iluminação direcional (luz topo-esquerda)
// =====================================================================

const LOWPOLY_ICONS = {
    // Base hexagonal/octagonal 3D compartilhada para dar sensação de peça de maquete
    pedestal(topColor = "#EFE6D8", sideLeft = "#D4C6B0", sideRight = "#B3A38B") {
        return `
            <polygon points="-14,6 0,11 0,15 -14,10" fill="${sideLeft}"/>
            <polygon points="14,6 0,11 0,15 14,10" fill="${sideRight}"/>
            <polygon points="-14,6 0,1 14,6 0,11" fill="${topColor}"/>
        `;
    },

    // Belo Horizonte (Referência central — Pampulha + marco dourado)
    bh: `
        <polygon points="-16,6 0,12 0,16 -16,10" fill="#B85630"/>
        <polygon points="16,6 0,12 0,16 16,10" fill="#8C3D1F"/>
        <polygon points="-16,6 0,0 16,6 0,12" fill="#D97448"/>
        <!-- Abóbada facetada inspirada na Pampulha -->
        <polygon points="-12,6 -6,-10 0,-13 0,6" fill="#FAF6EE"/>
        <polygon points="0,-13 6,-10 12,6 0,6" fill="#DFD6C5"/>
        <polygon points="-6,6 -2,-4 0,-5 0,6" fill="#5CBCE6"/>
        <polygon points="0,-5 2,-4 6,6 0,6" fill="#3B9ED8"/>
        <!-- Pináculo dourado -->
        <polygon points="-2,-13 0,-21 0,-13" fill="#F6CA65"/>
        <polygon points="0,-21 2,-13 0,-13" fill="#D49B2A"/>
    `,

    // Igrejas barrocas e patrimônio histórico
    church: `
        <polygon points="-14,6 0,11 0,15 -14,10" fill="#D4C6B0"/>
        <polygon points="14,6 0,11 0,15 14,10" fill="#B3A38B"/>
        <polygon points="-14,6 0,1 14,6 0,11" fill="#EFE6D8"/>
        <!-- Nave principal -->
        <polygon points="-10,6 -10,-6 0,-6 0,6" fill="#FAF6EE"/>
        <polygon points="0,6 0,-6 10,-6 10,6" fill="#DFD5C3"/>
        <!-- Frontão triangular -->
        <polygon points="-10,-6 0,-15 0,-6" fill="#D97448"/>
        <polygon points="0,-15 10,-6 0,-6" fill="#B04D27"/>
        <!-- Torres laterais -->
        <polygon points="-11,-6 -11,-15 -6,-15 -6,-6" fill="#FAF6EE"/>
        <polygon points="-11,-15 -8.5,-21 -6,-15" fill="#C8643B"/>
        <polygon points="6,-6 6,-15 11,-15 11,-6" fill="#DFD5C3"/>
        <polygon points="6,-15 8.5,-21 11,-15" fill="#9B4726"/>
        <!-- Porta e óculo -->
        <polygon points="-2.5,6 -2.5,-1 2.5,-1 2.5,6" fill="#6F4A32"/>
        <polygon points="0,-11 2,-9 0,-7 -2,-9" fill="#E9B44C"/>
    `,

    // Cânions e represas (Capitólio, Três Marias)
    canyon: `
        <polygon points="-15,6 0,11 0,15 -15,10" fill="#3B9ED8"/>
        <polygon points="15,6 0,11 0,15 15,10" fill="#2A7AA8"/>
        <polygon points="-15,6 0,1 15,6 0,11" fill="#7ED4F7"/>
        <!-- Paredão esquerdo facetado -->
        <polygon points="-13,6 -11,-16 -5,-12 -4,6" fill="#D97448"/>
        <polygon points="-5,-12 -1,-10 -2,6 -4,6" fill="#A84B28"/>
        <!-- Paredão direito facetado -->
        <polygon points="4,6 6,-14 11,-17 13,6" fill="#C8643B"/>
        <polygon points="2,6 3,-10 6,-14 4,6" fill="#8C3D1F"/>
        <!-- Espelho d'água cristalino -->
        <polygon points="-4,6 0,2 4,6 0,9" fill="#AEE8FF"/>
    `,

    // Montanhas e serras
    mountain: `
        <polygon points="-15,6 0,11 0,15 -15,10" fill="#46834B"/>
        <polygon points="15,6 0,11 0,15 15,10" fill="#305E34"/>
        <polygon points="-15,6 0,1 15,6 0,11" fill="#68AD64"/>
        <!-- Pico principal -->
        <polygon points="-8,6 3,-20 3,6" fill="#6D9478"/>
        <polygon points="3,-20 14,6 3,6" fill="#486852"/>
        <!-- Face iluminada no topo -->
        <polygon points="-1,-10 3,-20 3,-8" fill="#F5EFE6"/>
        <polygon points="3,-20 7,-10 3,-8" fill="#D6CEC0"/>
        <!-- Pico secundário -->
        <polygon points="-14,6 -7,-12 -7,6" fill="#7EC072"/>
        <polygon points="-7,-12 0,6 -7,6" fill="#52924C"/>
    `,

    // Museus e arquitetura moderna (Inhotim, Itabira, Uberaba)
    museum: `
        <polygon points="-14,6 0,11 0,15 -14,10" fill="#D4C6B0"/>
        <polygon points="14,6 0,11 0,15 14,10" fill="#B3A38B"/>
        <polygon points="-14,6 0,1 14,6 0,11" fill="#EFE6D8"/>
        <!-- Pavilhão geométrico -->
        <polygon points="-12,6 -12,-7 3,-7 3,6" fill="#FAF6EE"/>
        <polygon points="-13,-7 -4.5,-15 4,-7" fill="#C8643B"/>
        <polygon points="-9,-3 0,-3 0,2 -9,2" fill="#E9B44C"/>
        <!-- Árvore poligonal ao lado -->
        <polygon points="8,6 8,-2 10,-2 10,6" fill="#7D5236"/>
        <polygon points="4,-2 9,-16 9,-2" fill="#68AD64"/>
        <polygon points="9,-16 14,-2 9,-2" fill="#3D7B44"/>
    `,

    // Cidades gerais
    city: `
        <polygon points="-14,6 0,11 0,15 -14,10" fill="#C2B49E"/>
        <polygon points="14,6 0,11 0,15 14,10" fill="#9E907B"/>
        <polygon points="-14,6 0,1 14,6 0,11" fill="#E8DEC8"/>
        <!-- Prédio esquerdo -->
        <polygon points="-10,6 -10,-9 -4,-9 -4,6" fill="#FAF6EE"/>
        <polygon points="-4,6 -4,-9 0,-6 0,6" fill="#D3C8B6"/>
        <!-- Torre central -->
        <polygon points="-2,6 -2,-16 4,-16 4,6" fill="#7ED4F7"/>
        <polygon points="4,6 4,-16 9,-13 9,6" fill="#3B9ED8"/>
        <!-- Casinha terracota -->
        <polygon points="5,6 5,-3 12,-3 12,6" fill="#D97448"/>
        <polygon points="4,-3 8.5,-8 13,-3" fill="#9B4726"/>
    `,

    // Cachoeiras
    waterfall: `
        <polygon points="-14,6 0,11 0,15 -14,10" fill="#3B9ED8"/>
        <polygon points="14,6 0,11 0,15 14,10" fill="#2A7AA8"/>
        <polygon points="-14,6 0,1 14,6 0,11" fill="#7ED4F7"/>
        <!-- Rocha esquerda -->
        <polygon points="-13,6 -10,-15 -4,-15 -4,6" fill="#7C7066"/>
        <!-- Rocha direita -->
        <polygon points="4,6 4,-15 10,-15 13,6" fill="#5D534B"/>
        <!-- Queda d'água facetada -->
        <polygon points="-4,-15 0,-15 0,6 -4,6" fill="#AEE8FF"/>
        <polygon points="0,-15 4,-15 4,6 0,6" fill="#5BBCE6"/>
        <!-- Topo verde -->
        <polygon points="-12,-15 -7,-19 -3,-15" fill="#68AD64"/>
        <polygon points="3,-15 7,-19 12,-15" fill="#46834B"/>
    `,

    // Águas termais (Poços de Caldas, Araxá, Caxambu)
    thermal: `
        <polygon points="-14,6 0,11 0,15 -14,10" fill="#B3A38B"/>
        <polygon points="14,6 0,11 0,15 14,10" fill="#8C7E69"/>
        <polygon points="-14,6 0,1 14,6 0,11" fill="#EFE6D8"/>
        <!-- Piscina cristalina -->
        <polygon points="-10,5 0,1 10,5 0,9" fill="#5BBCE6"/>
        <polygon points="-6,5 0,2.5 6,5 0,7.5" fill="#AEE8FF"/>
        <!-- Vapor geométrico -->
        <polygon points="-6,-1 -4,-11 -2,-1" fill="#FFFFFF" opacity="0.88"/>
        <polygon points="-1,-3 1,-15 3,-3" fill="#FFFFFF" opacity="0.92"/>
        <polygon points="4,-1 6,-10 8,-1" fill="#FFFFFF" opacity="0.84"/>
    `,

    // Queijo Minas / Canastra / Serro
    cheese: `
        <polygon points="-14,6 0,11 0,15 -14,10" fill="#9E633D"/>
        <polygon points="14,6 0,11 0,15 14,10" fill="#78492A"/>
        <polygon points="-14,6 0,1 14,6 0,11" fill="#B87A4F"/>
        <!-- Peça de queijo facetada -->
        <polygon points="-10,4 -10,-4 0,-1 0,7" fill="#E9B44C"/>
        <polygon points="0,7 0,-1 10,-4 10,4" fill="#CF962B"/>
        <polygon points="-10,-4 0,-8 10,-4 0,-1" fill="#FBE08B"/>
        <polygon points="-3,-4 0,-5.5 3,-4 0,-2.5" fill="#E9B44C"/>
    `,

    // Grutas e cavernas
    cave: `
        <polygon points="-14,6 0,11 0,15 -14,10" fill="#7C7066"/>
        <polygon points="14,6 0,11 0,15 14,10" fill="#5D534B"/>
        <polygon points="-14,6 0,1 14,6 0,11" fill="#9B8E82"/>
        <!-- Monte rochoso -->
        <polygon points="-13,6 -6,-15 0,-17 0,6" fill="#9B8E82"/>
        <polygon points="0,-17 7,-14 13,6 0,6" fill="#6E6359"/>
        <!-- Abertura escura -->
        <polygon points="-6,6 -4,-5 0,-8 4,-5 6,6" fill="#242C30"/>
        <!-- Estalactite -->
        <polygon points="-2,-7 0,-1 2,-7" fill="#D4C6B0"/>
    `,

    // Trem turístico / Maria Fumaça
    train: `
        <polygon points="-14,6 0,11 0,15 -14,10" fill="#6E6359"/>
        <polygon points="14,6 0,11 0,15 14,10" fill="#4D453E"/>
        <polygon points="-14,6 0,1 14,6 0,11" fill="#9B8E82"/>
        <!-- Caldeira e cabine -->
        <polygon points="-11,4 -11,-6 2,-6 2,4" fill="#C8643B"/>
        <polygon points="2,4 2,-12 10,-12 10,4" fill="#E9B44C"/>
        <polygon points="4,-9 8,-9 8,-5 4,-5" fill="#FAF6EE"/>
        <!-- Chaminé e fumaça low poly -->
        <polygon points="-8,-6 -8,-12 -5,-12 -5,-6" fill="#2E3538"/>
        <polygon points="-9,-14 -6,-19 -3,-14" fill="#FFFFFF" opacity="0.9"/>
        <polygon points="-5,-17 -1,-22 2,-17" fill="#FFFFFF" opacity="0.75"/>
    `,

    // Monumentos (Congonhas)
    monument: `
        <polygon points="-14,6 0,11 0,15 -14,10" fill="#D4C6B0"/>
        <polygon points="14,6 0,11 0,15 14,10" fill="#B3A38B"/>
        <polygon points="-14,6 0,1 14,6 0,11" fill="#EFE6D8"/>
        <!-- Escadaria e obelisco facetado -->
        <polygon points="-8,5 0,2 8,5 0,8" fill="#D4C6B0"/>
        <polygon points="-3,4 -1.5,-16 0,-21 0,4" fill="#FAF6EE"/>
        <polygon points="0,-21 1.5,-16 3,4 0,4" fill="#CFC4B2"/>
        <polygon points="-1.5,-16 0,-21 1.5,-16 0,-13" fill="#E9B44C"/>
    `,

    // Café (Varginha / Sul de Minas)
    coffee: `
        <polygon points="-14,6 0,11 0,15 -14,10" fill="#9E633D"/>
        <polygon points="14,6 0,11 0,15 14,10" fill="#78492A"/>
        <polygon points="-14,6 0,1 14,6 0,11" fill="#D4C6B0"/>
        <!-- Xícara facetada -->
        <polygon points="-8,-6 0,-6 -1,5 -6,5" fill="#FAF6EE"/>
        <polygon points="0,-6 8,-6 6,5 -1,5" fill="#DFD5C3"/>
        <polygon points="-8,-6 0,-9 8,-6 0,-3" fill="#6F4E37"/>
        <!-- Vapor -->
        <polygon points="-3,-10 -1,-17 1,-10" fill="#FFFFFF" opacity="0.88"/>
        <polygon points="2,-11 4,-16 6,-11" fill="#FFFFFF" opacity="0.78"/>
    `,

    // Mirantes (São Thomé das Letras)
    mirante: `
        <polygon points="-14,6 0,11 0,15 -14,10" fill="#7C7066"/>
        <polygon points="14,6 0,11 0,15 14,10" fill="#5D534B"/>
        <polygon points="-14,6 0,1 14,6 0,11" fill="#9B8E82"/>
        <!-- Pirâmide de pedra -->
        <polygon points="-11,6 0,-16 0,6" fill="#D4C6B0"/>
        <polygon points="0,-16 11,6 0,6" fill="#9E8F7A"/>
        <polygon points="-3,-10 0,-16 3,-10 0,-7" fill="#E9B44C"/>
    `
};

function getLowPolyIconSvg(iconName, isBH = false) {
    if (isBH) return LOWPOLY_ICONS.bh;
    return LOWPOLY_ICONS[iconName] || LOWPOLY_ICONS.city;
}


// Substitui os ícones disponíveis pelas imagens personalizadas Low Poly
const LP_IMG_ATTRS = 'x="-20" y="-31" width="40" height="40" preserveAspectRatio="xMidYMid meet"';
LOWPOLY_ICONS.church    = `<image href="assets/igreja.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.waterfall = `<image href="assets/cachoeira.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.mountain  = `<image href="assets/montanha.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.city      = `<image href="assets/cidade%20maior.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.canyon    = `<image href="assets/canion.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.cave      = `<image href="assets/cave.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.cheese    = `<image href="assets/cheese.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.coffee    = `<image href="assets/coffee.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.monument  = `<image href="assets/monument.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.museum    = `<image href="assets/museum.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.thermal   = `<image href="assets/thermal.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.train     = `<image href="assets/train.png" ${LP_IMG_ATTRS}/>`;
LOWPOLY_ICONS.waterfall = `<image href="assets/cachoeira.png" x="-17" y="-28" width="34" height="34" preserveAspectRatio="xMidYMid meet"/>`;
LOWPOLY_ICONS.mountain = `<image href="assets/montanha.png" x="-17" y="-28" width="34" height="34" preserveAspectRatio="xMidYMid meet"/>`;
LOWPOLY_ICONS.city = `<image href="assets/cidade%20maior.png" x="-17" y="-28" width="34" height="34" preserveAspectRatio="xMidYMid meet"/>`;
// Substitui os ícones cartoon globais pelos ícones Low Poly 3D quando integrado ao motor compartilhado
if (typeof ICON_SVGS !== "undefined") {
    Object.keys(ICON_SVGS).forEach((key) => {
        if (LOWPOLY_ICONS[key]) {
            ICON_SVGS[key] = LOWPOLY_ICONS[key];
        }
    });
}