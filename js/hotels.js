// =====================================================================
// HOSPEDAGEM: ESTIMATIVAS DE DIÁRIAS + ATALHOS DE BUSCA POR CIDADE
// =====================================================================

// Faixas médias estimadas (R$/diária para casal) por destino específico
const HOTEL_PRICE_BY_ID = {
    "belo-horizonte":       { budget: 210, mid: 340, comfort: 580 },
    "brumadinho-inhotim":   { budget: 240, mid: 400, comfort: 680 },
    "serra-do-cipo":        { budget: 210, mid: 350, comfort: 590 },
    "ouro-preto":           { budget: 230, mid: 390, comfort: 680 },
    "mariana":              { budget: 180, mid: 300, comfort: 480 },
    "tiradentes":           { budget: 280, mid: 480, comfort: 850 },
    "sao-joao-del-rei":     { budget: 190, mid: 310, comfort: 500 },
    "lavras-novas":         { budget: 250, mid: 420, comfort: 720 },
    "santa-barbara-caraca": { budget: 210, mid: 360, comfort: 560 },
    "bichinho":             { budget: 240, mid: 400, comfort: 680 },
    "diamantina":           { budget: 190, mid: 320, comfort: 520 },
    "milho-verde":          { budget: 180, mid: 290, comfort: 470 },
    "serro":                { budget: 165, mid: 260, comfort: 420 },
    "capitolio":            { budget: 240, mid: 410, comfort: 720 },
    "sao-roque-de-minas":   { budget: 210, mid: 350, comfort: 580 },
    "delfinopolis":         { budget: 190, mid: 310, comfort: 500 },
    "carrancas":            { budget: 180, mid: 290, comfort: 470 },
    "sao-thome-das-letras": { budget: 170, mid: 280, comfort: 460 },
    "pocos-de-caldas":      { budget: 210, mid: 350, comfort: 600 },
    "sao-lourenco":         { budget: 200, mid: 340, comfort: 570 },
    "caxambu":              { budget: 185, mid: 300, comfort: 490 },
    "aiuruoca":             { budget: 190, mid: 320, comfort: 520 },
    "monte-verde":          { budget: 290, mid: 500, comfort: 900 },
    "goncalves":            { budget: 260, mid: 450, comfort: 780 },
    "extrema":              { budget: 220, mid: 370, comfort: 620 },
    "ibitipoca":            { budget: 220, mid: 370, comfort: 630 },
    "alto-caparao":         { budget: 200, mid: 340, comfort: 560 },
    "juiz-de-fora":         { budget: 180, mid: 290, comfort: 470 },
    "lapinha-da-serra":     { budget: 220, mid: 360, comfort: 590 },
    "araxa":                { budget: 210, mid: 360, comfort: 650 },
    "uberlandia":           { budget: 190, mid: 310, comfort: 500 },
    "uberaba":              { budget: 175, mid: 280, comfort: 450 },
    "januaria-peruacu":     { budget: 160, mid: 250, comfort: 400 },
    "montes-claros":        { budget: 170, mid: 270, comfort: 440 },
    "governador-valadares": { budget: 165, mid: 265, comfort: 430 }
};

// Fallback por região para as demais cidades e locais personalizados
const HOTEL_PRICE_BY_REGION = {
    "BH e Entorno":                 { budget: 180, mid: 290, comfort: 470 },
    "Cidades Históricas":           { budget: 200, mid: 330, comfort: 540 },
    "Estrada Real / Jequitinhonha": { budget: 165, mid: 265, comfort: 420 },
    "Capitólio e Canastra":         { budget: 210, mid: 350, comfort: 580 },
    "Centro-Oeste de Minas":        { budget: 160, mid: 255, comfort: 410 },
    "Sul de Minas":                 { budget: 185, mid: 300, comfort: 490 },
    "Sul de Minas e Mantiqueira":   { budget: 240, mid: 400, comfort: 680 },
    "Zona da Mata":                 { budget: 175, mid: 285, comfort: 460 },
    "Serra do Cipó":                { budget: 210, mid: 350, comfort: 590 },
    "Triângulo e Alto Paranaíba":   { budget: 175, mid: 280, comfort: 450 },
    "Noroeste de Minas":            { budget: 160, mid: 255, comfort: 410 },
    "Norte de Minas":               { budget: 155, mid: 245, comfort: 390 },
    "Vale do Mucuri":               { budget: 155, mid: 245, comfort: 390 },
    "Vale do Rio Doce":             { budget: 165, mid: 265, comfort: 430 }
};

const HOTEL_PRICE_DEFAULT = { budget: 180, mid: 290, comfort: 470 };

function getEstimatedHotelPrices(place) {
    if (!place) return HOTEL_PRICE_DEFAULT;
    if (HOTEL_PRICE_BY_ID[place.id]) return HOTEL_PRICE_BY_ID[place.id];
    if (place.region && HOTEL_PRICE_BY_REGION[place.region]) return HOTEL_PRICE_BY_REGION[place.region];
    return HOTEL_PRICE_DEFAULT;
}

function getHotelSearchQuery(place) {
    const rawName = (place?.name || "Minas Gerais").split("/")[0].trim();
    if (/minas gerais|\bmg\b/i.test(rawName)) return rawName;
    return `${rawName}, Minas Gerais, Brasil`;
}

function getHotelSearchUrls(place) {
    const query = getHotelSearchQuery(place);
    const encoded = encodeURIComponent(query);
    return {
        googleHotels: `https://www.google.com/travel/hotels?q=${encoded}`,
        booking: `https://www.booking.com/searchresults.pt-br.html?ss=${encoded}`,
        airbnb: `https://www.airbnb.com.br/s/${encoded}/homes`
    };
}

function formatHotelBRL(value) {
    return `R$ ${Math.round(value).toLocaleString("pt-BR")}`;
}

function applyHotelRateToCalculator(placeId, dailyRate) {
    if (typeof openCalculatorModal !== "function") return;
    openCalculatorModal(placeId || null);
    const rateInput = document.getElementById("calc-daily-rate");
    if (rateInput) {
        rateInput.value = String(dailyRate);
        rateInput.dispatchEvent(new Event("input", { bubbles: true }));
    }
}

function renderPlaceHotelPrices(place) {
    const section = document.getElementById("hotel-prices-section");
    if (!section || !place) return;

    const prices = getEstimatedHotelPrices(place);
    const urls = getHotelSearchUrls(place);

    const tiers = [
        { key: "budget", label: "Econômico", icon: "🛏️", price: prices.budget },
        { key: "mid", label: "Médio", icon: "🏨", price: prices.mid },
        { key: "comfort", label: "Conforto", icon: "✨", price: prices.comfort }
    ];

    const tiersContainer = document.getElementById("hotel-tiers-grid");
    if (tiersContainer) {
        tiersContainer.innerHTML = "";
        tiers.forEach((tier) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.title = `Usar diária ${tier.label.toLowerCase()} (${formatHotelBRL(tier.price)}) na calculadora`;
            btn.className = "cartoon-btn-sm bg-creme hover:bg-ouro/40 rounded-xl p-2 text-center flex flex-col items-center gap-0.5 cursor-pointer transition-colors";
            btn.innerHTML = `
                <span class="text-[10px] font-extrabold text-ink/65 uppercase tracking-wide">${tier.icon} ${tier.label}</span>
                <span class="text-sm font-black text-ink">${formatHotelBRL(tier.price)}</span>
                <span class="text-[9px] font-bold text-ink/50">/noite</span>
            `;
            btn.addEventListener("click", () => {
                applyHotelRateToCalculator(place.id, tier.price);
            });
            tiersContainer.appendChild(btn);
        });
    }

    const googleLink = document.getElementById("btn-hotel-google");
    const bookingLink = document.getElementById("btn-hotel-booking");
    const airbnbLink = document.getElementById("btn-hotel-airbnb");
    if (googleLink) googleLink.href = urls.googleHotels;
    if (bookingLink) bookingLink.href = urls.booking;
    if (airbnbLink) airbnbLink.href = urls.airbnb;
}
