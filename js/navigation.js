// =====================================================================
// NAVEGAÇÃO RESPONSIVA (DESKTOP POPOVER + MOBILE BOTTOM NAV & SHEET)
// =====================================================================

(function () {
    function setMobileNavActive(tabName) {
        const nav = document.getElementById("mobile-bottom-nav");
        if (!nav) return;
        nav.querySelectorAll("[data-nav-tab]").forEach((btn) => {
            const isActive = btn.getAttribute("data-nav-tab") === tabName;
            btn.classList.toggle("bg-ouro", isActive);
            btn.classList.toggle("border-ink", isActive);
            btn.classList.toggle("shadow-[0_2px_0_#2D241E]", isActive);
            btn.classList.toggle("-translate-y-0.5", isActive);
            btn.classList.toggle("border-transparent", !isActive);
            btn.setAttribute("aria-current", isActive ? "page" : "false");
        });
    }

    function openMobileMoreSheet() {
        const sheet = document.getElementById("mobile-more-sheet");
        if (!sheet) return;
        syncMobileMoreAdminVisibility();
        syncMobileMoreLabels();
        sheet.classList.remove("hidden");
        sheet.classList.add("flex");
        setMobileNavActive("mais");
    }

    function closeMobileMoreSheet() {
        const sheet = document.getElementById("mobile-more-sheet");
        if (!sheet) return;
        sheet.classList.add("hidden");
        sheet.classList.remove("flex");
        if (typeof isAddMode !== "undefined" && isAddMode) {
            setMobileNavActive("adicionar");
        } else {
            const drawer = document.getElementById("list-drawer");
            const isDrawerOpen = drawer && !drawer.classList.contains("-translate-x-[120%]");
            setMobileNavActive(isDrawerOpen ? "destinos" : "mapa");
        }
    }

    function syncMobileMoreAdminVisibility() {
        const desktopAdminBtn = document.getElementById("btn-open-admin");
        const mobileAdminBtn = document.getElementById("btn-mobile-admin");
        if (!desktopAdminBtn || !mobileAdminBtn) return;
        const isVisible = !desktopAdminBtn.classList.contains("hidden");
        mobileAdminBtn.classList.toggle("hidden", !isVisible);
        mobileAdminBtn.classList.toggle("flex", isVisible);
    }

    function syncMobileMoreLabels() {
        const viewLabel = document.getElementById("view-label");
        const mobileViewLabel = document.getElementById("mobile-view-label");
        if (viewLabel && mobileViewLabel) {
            mobileViewLabel.textContent = viewLabel.textContent;
        }
        const nightIcon = document.querySelector("[data-night-icon]");
        const mobileNightIcon = document.getElementById("mobile-night-icon");
        if (nightIcon && mobileNightIcon) {
            mobileNightIcon.textContent = nightIcon.textContent;
        }
        const userBadge = document.getElementById("auth-user-badge");
        const mobileUserLabel = document.getElementById("mobile-more-user");
        if (userBadge && mobileUserLabel) {
            mobileUserLabel.textContent = userBadge.textContent || "Conta conectada";
        }
    }

    function toggleAppearancePopover(forceClose = false) {
        const pop = document.getElementById("appearance-popover");
        if (!pop) return;
        if (forceClose) {
            pop.classList.add("hidden");
            return;
        }
        pop.classList.toggle("hidden");
    }

    function initNavigation() {
        // Popover de Aparência & Efeitos (Desktop)
        const btnAppearance = document.getElementById("btn-appearance-menu");
        const popAppearance = document.getElementById("appearance-popover");
        if (btnAppearance && popAppearance) {
            btnAppearance.addEventListener("click", (e) => {
                e.stopPropagation();
                toggleAppearancePopover();
            });
            document.addEventListener("click", (e) => {
                if (!popAppearance.classList.contains("hidden") &&
                    !popAppearance.contains(e.target) &&
                    !btnAppearance.contains(e.target)) {
                    toggleAppearancePopover(true);
                }
            });
        }

        // Bottom Navigation Bar (Mobile)
        const navMapa = document.getElementById("nav-tab-mapa");
        const navAdicionar = document.getElementById("nav-tab-adicionar");
        const navFeed = document.getElementById("nav-tab-feed");
        const navGastos = document.getElementById("nav-tab-gastos");
        const navMais = document.getElementById("nav-tab-mais");

        navMapa?.addEventListener("click", () => {
            closeMobileMoreSheet();
            if (typeof closeFeedModal === "function") closeFeedModal();
            if (typeof closeListDrawer === "function") closeListDrawer();
            if (typeof closePanel === "function") closePanel();
            if (typeof isAddMode !== "undefined" && isAddMode && typeof setAddMode === "function") {
                setAddMode(false);
            }
            setMobileNavActive("mapa");
        });

        navAdicionar?.addEventListener("click", () => {
            closeMobileMoreSheet();
            if (typeof closeFeedModal === "function") closeFeedModal();
            if (typeof closeListDrawer === "function") closeListDrawer();
            if (typeof closePanel === "function") closePanel();
            if (typeof openCityManagerModal === "function") {
                openCityManagerModal();
            } else {
                document.getElementById("btn-add-mode")?.click();
            }
        });

        navFeed?.addEventListener("click", () => {
            closeMobileMoreSheet();
            if (typeof closeListDrawer === "function") closeListDrawer();
            if (typeof closePanel === "function") closePanel();
            if (typeof openFeedModal === "function") openFeedModal(false);
            setMobileNavActive("feed");
        });

        navGastos?.addEventListener("click", () => {
            closeMobileMoreSheet();
            if (typeof closeFeedModal === "function") closeFeedModal();
            if (typeof closeListDrawer === "function") closeListDrawer();
            document.getElementById("btn-open-calculator")?.click();
            setMobileNavActive("gastos");
        });

        navMais?.addEventListener("click", () => {
            const sheet = document.getElementById("mobile-more-sheet");
            if (sheet && !sheet.classList.contains("hidden")) {
                closeMobileMoreSheet();
            } else {
                openMobileMoreSheet();
            }
        });

        // Ações do Sheet "Mais" no Mobile
        const sheet = document.getElementById("mobile-more-sheet");
        sheet?.addEventListener("click", (e) => {
            if (e.target === sheet) closeMobileMoreSheet();
        });
        document.getElementById("btn-close-mobile-more")?.addEventListener("click", closeMobileMoreSheet);

        document.getElementById("btn-mobile-destinos")?.addEventListener("click", () => {
            closeMobileMoreSheet();
            if (typeof closeFeedModal === "function") closeFeedModal();
            if (typeof closePanel === "function") closePanel();
            document.getElementById("btn-open-list")?.click();
        });
        document.getElementById("btn-mobile-retro")?.addEventListener("click", () => {
            closeMobileMoreSheet();
            document.getElementById("btn-open-retrospective")?.click();
        });
        document.getElementById("btn-mobile-view")?.addEventListener("click", () => {
            document.getElementById("btn-toggle-view")?.click();
            syncMobileMoreLabels();
            closeMobileMoreSheet();
        });
        document.getElementById("btn-mobile-gfx")?.addEventListener("click", () => {
            closeMobileMoreSheet();
            document.getElementById("btn-gfx-settings")?.click();
        });
        document.getElementById("btn-mobile-night")?.addEventListener("click", () => {
            document.getElementById("btn-night-mode")?.click();
            syncMobileMoreLabels();
        });
        document.getElementById("btn-mobile-explore")?.addEventListener("click", () => {
            document.getElementById("btn-exploration-mode")?.click();
            closeMobileMoreSheet();
        });
        document.getElementById("btn-mobile-admin")?.addEventListener("click", () => {
            closeMobileMoreSheet();
            document.getElementById("btn-open-admin")?.click();
        });
        document.getElementById("btn-mobile-logout")?.addEventListener("click", () => {
            closeMobileMoreSheet();
            document.getElementById("btn-logout")?.click();
        });

        // Sincroniza retorno para tab "mapa" ao fechar modais/drawers
        document.getElementById("btn-close-list")?.addEventListener("click", () => setMobileNavActive("mapa"));
        document.getElementById("btn-close-calculator")?.addEventListener("click", () => setMobileNavActive("mapa"));
        document.getElementById("btn-cancel-add")?.addEventListener("click", () => setMobileNavActive("mapa"));

        setMobileNavActive("mapa");
    }

    window.setMobileNavActive = setMobileNavActive;
    window.syncMobileMoreAdminVisibility = syncMobileMoreAdminVisibility;

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initNavigation);
    } else {
        initNavigation();
    }
})();
