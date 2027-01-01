// =====================================================================
// SELETOR DE ESTADOS VIA MINI MAPA DO BRASIL
// =====================================================================

(function () {
    // Silhueta estilizada do Brasil (viewBox 0 0 220 220)
    // Estados disponíveis (MG, SP) são interativos; os demais ficam neutros.
    const BRAZIL_STATES_PATHS = [
        // Norte / Nordeste / Centro-Oeste / Sul (decorativos / futuros)
        { code: "RR", name: "Roraima", d: "M 68,14 L 84,12 L 90,26 L 78,36 L 66,28 Z" },
        { code: "AP", name: "Amapá", d: "M 106,18 L 122,16 L 126,32 L 112,38 L 104,28 Z" },
        { code: "AM", name: "Amazonas", d: "M 20,44 L 66,28 L 78,36 L 94,40 L 96,74 L 58,82 L 22,74 L 14,56 Z" },
        { code: "PA", name: "Pará", d: "M 94,40 L 126,32 L 142,46 L 136,84 L 100,84 L 96,74 Z" },
        { code: "AC", name: "Acre", d: "M 16,74 L 38,78 L 36,92 L 14,88 Z" },
        { code: "RO", name: "Rondônia", d: "M 42,78 L 68,82 L 66,104 L 44,100 Z" },
        { code: "TO", name: "Tocantins", d: "M 124,78 L 142,78 L 144,114 L 126,114 Z" },
        { code: "MA", name: "Maranhão", d: "M 142,46 L 164,50 L 162,82 L 138,82 Z" },
        { code: "PI", name: "Piauí", d: "M 164,50 L 178,56 L 174,90 L 156,88 Z" },
        { code: "CE", name: "Ceará", d: "M 178,52 L 196,58 L 192,76 L 176,74 Z" },
        { code: "RN", name: "Rio Grande do Norte", d: "M 196,60 L 210,64 L 208,74 L 194,74 Z" },
        { code: "PB", name: "Paraíba", d: "M 194,74 L 210,74 L 208,82 L 192,82 Z" },
        { code: "PE", name: "Pernambuco", d: "M 176,82 L 208,82 L 204,92 L 174,90 Z" },
        { code: "AL", name: "Alagoas", d: "M 192,92 L 204,92 L 200,100 L 188,98 Z" },
        { code: "SE", name: "Sergipe", d: "M 186,98 L 198,100 L 194,108 L 184,106 Z" },
        { code: "BA", name: "Bahia", d: "M 144,86 L 184,90 L 186,126 L 154,132 L 142,114 Z" },
        { code: "MT", name: "Mato Grosso", d: "M 68,84 L 118,84 L 122,126 L 76,126 L 68,104 Z" },
        { code: "GO", name: "Goiás", d: "M 118,106 L 144,108 L 142,138 L 116,138 Z" },
        { code: "DF", name: "Distrito Federal", d: "M 134,118 L 141,118 L 141,124 L 134,124 Z" },
        { code: "MS", name: "Mato Grosso do Sul", d: "M 82,128 L 116,128 L 118,160 L 88,162 L 80,144 Z" },

        // Sudeste
        { code: "MG", name: "Minas Gerais", d: "M 136,124 L 166,126 L 174,146 L 162,164 L 136,164 L 122,148 Z" },
        { code: "ES", name: "Espírito Santo", d: "M 174,140 L 186,144 L 182,162 L 170,158 Z" },
        { code: "RJ", name: "Rio de Janeiro", d: "M 162,164 L 182,162 L 176,174 L 156,174 Z" },
        { code: "SP", name: "São Paulo", d: "M 116,154 L 142,158 L 158,170 L 148,184 L 122,178 L 110,166 Z" },

        // Sul
        { code: "PR", name: "Paraná", d: "M 104,174 L 136,180 L 134,194 L 102,190 Z" },
        { code: "SC", name: "Santa Catarina", d: "M 106,192 L 134,194 L 130,206 L 108,202 Z" },
        { code: "RS", name: "Rio Grande do Sul", d: "M 92,202 L 126,206 L 114,226 L 86,216 Z" }
    ];

    function buildBrazilSvgMarkup(isExpanded) {
        const available = typeof getAvailableStateCodes === "function" ? getAvailableStateCodes() : ["MG", "SP"];
        const activeCode = typeof currentStateCode !== "undefined" ? currentStateCode : "MG";

        const paths = BRAZIL_STATES_PATHS.map(st => {
            const isAvailable = available.includes(st.code);
            const isActive = st.code === activeCode;
            const isGold = isAvailable && typeof isStateCompleted === "function" && isStateCompleted(st.code);

            // Regra visual pedida pelo usuário:
            // - Todos os estados disponíveis com a mesma cor (#7EC965)
            // - Estado 100% visitado fica dourado (#F4B942)
            // - Estado atual na visualização fica com contorno diferente (#C8643B + stroke-width maior)
            let fill = "#E5E0D8";
            let stroke = "#7A7067";
            let strokeWidth = isExpanded ? "1.6" : "2.2";
            let extraClass = "brazil-state-disabled";

            if (isAvailable) {
                fill = isGold ? "#F4B942" : "#7EC965";
                stroke = isActive ? "#C8643B" : "#2D241E";
                strokeWidth = isActive ? (isExpanded ? "3.8" : "4.5") : (isExpanded ? "2" : "2.4");
                extraClass = isActive ? "brazil-state-active brazil-state-available" : "brazil-state-available";
            }

            const titleTag = isExpanded ? `<title>${st.name}${isAvailable ? "" : " (Em breve)"}</title>` : "";
            const attrs = isExpanded && isAvailable
                ? `data-state-code="${st.code}" role="button" tabindex="0" aria-label="Abrir mapa de ${st.name}"`
                : "";

            return `<path d="${st.d}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" class="${extraClass}" ${attrs}>${titleTag}</path>`;
        });

        // Garante que o contorno do estado ativo fique por cima dos vizinhos
        const activeIdx = BRAZIL_STATES_PATHS.findIndex(st => st.code === activeCode);
        if (activeIdx > -1) {
            const activeMarkup = paths.splice(activeIdx, 1)[0];
            paths.push(activeMarkup);
        }

        return `<svg viewBox="6 6 212 226" class="w-full h-full overflow-visible" aria-hidden="${isExpanded ? "false" : "true"}">${paths.join("")}</svg>`;
    }

    function updateBrazilSelectorUI() {
        const miniContainer = document.getElementById("brazil-mini-svg-wrap");
        const expandedContainer = document.getElementById("brazil-expanded-svg-wrap");
        const badgeCode = document.getElementById("brazil-mini-code");

        if (miniContainer) {
            miniContainer.innerHTML = buildBrazilSvgMarkup(false);
        }
        if (badgeCode && typeof currentStateCode !== "undefined") {
            badgeCode.textContent = currentStateCode;
        }
        if (expandedContainer) {
            expandedContainer.innerHTML = buildBrazilSvgMarkup(true);
            bindExpandedStateClicks(expandedContainer);
        }
    }

    function bindExpandedStateClicks(container) {
        container.querySelectorAll("[data-state-code]").forEach(el => {
            const handleSelect = () => {
                const code = el.getAttribute("data-state-code");
                if (!code) return;
                closeBrazilSelector();
                if (typeof switchActiveState === "function") {
                    switchActiveState(code);
                }
            };
            el.addEventListener("click", handleSelect);
            el.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect();
                }
            });
        });
    }

    function openBrazilSelector() {
        const modal = document.getElementById("brazil-selector-modal");
        if (!modal) return;
        updateBrazilSelectorUI();
        modal.classList.remove("hidden");
    }

    function closeBrazilSelector() {
        const modal = document.getElementById("brazil-selector-modal");
        if (!modal) return;
        modal.classList.add("hidden");
    }

    function initBrazilSelector() {
        const btnOpen = document.getElementById("btn-brazil-selector");
        const btnClose = document.getElementById("btn-close-brazil-selector");
        const modal = document.getElementById("brazil-selector-modal");

        if (btnOpen) {
            btnOpen.addEventListener("click", openBrazilSelector);
        }
        if (btnClose) {
            btnClose.addEventListener("click", closeBrazilSelector);
        }
        if (modal) {
            modal.addEventListener("click", (e) => {
                if (e.target === modal) closeBrazilSelector();
            });
        }
        updateBrazilSelectorUI();
    }

    window.updateBrazilSelectorUI = updateBrazilSelectorUI;
    window.openBrazilSelector = openBrazilSelector;
    window.closeBrazilSelector = closeBrazilSelector;
    window.initBrazilSelector = initBrazilSelector;
})();
