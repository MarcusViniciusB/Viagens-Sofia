// =====================================================================
// INTERFACE: LOGIN, LISTA, PAINEL DE DIÁRIO, ADICIONAR LUGAR E FEEDBACK
// =====================================================================

// Mapeia códigos de erro do Firebase Auth para mensagens amigáveis em português
function getFirebaseAuthErrorMessage(err) {
    const code = err?.code || "";
    switch (code) {
        case "app/invalid-username":
            return "Nome de usuário inválido. Use 3 a 20 caracteres (letras, números, ponto, _ ou -, sem espaços).";
        case "app/username-taken":
            return "Este nome de usuário já está em uso. Escolha outro.";
        case "app/username-rules-missing":
            return "Regras do Firestore ainda não configuradas para verificar nomes de usuário.";
        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
            return "E-mail ou senha incorretos. Tente novamente.";
        case "auth/email-already-in-use":
            return "Este e-mail já está cadastrado. Tente entrar ou recuperar a senha.";
        case "auth/weak-password":
            return "A senha deve ter pelo menos 6 caracteres.";
        case "auth/password-does-not-meet-requirements":
            return "A senha não atende aos requisitos de segurança do Firebase.";
        case "auth/admin-restricted-operation":
            return "Cadastro desativado nas configurações do Firebase Console.";
        case "auth/invalid-email":
            return "Digite um endereço de e-mail válido.";
        case "auth/user-disabled":
            return "Esta conta foi desativada.";
        case "auth/too-many-requests":
            return "Muitas tentativas seguidas. Aguarde alguns minutos e tente novamente.";
        case "auth/network-request-failed":
            return "Sem conexão com a internet. Verifique sua rede.";
        case "auth/popup-closed-by-user":
        case "auth/cancelled-popup-request":
            return "Login com Google cancelado.";
        case "auth/operation-not-allowed":
            return "Login/cadastro por E-mail e Senha ainda não está ativado no Firebase Console.";
        case "auth/configuration-not-found":
            return "O Firebase Authentication ainda não foi ativado neste projeto (clique em Começar em Authentication no Firebase Console).";
        case "auth/unauthorized-domain":
            return "Este domínio ainda não está autorizado no Firebase Auth.";
        default:
            return code
                ? `Não foi possível concluir (${code}). Verifique seus dados e tente novamente.`
                : "Não foi possível concluir. Verifique seus dados e tente novamente.";
    }
}

// Lógica de Login e Cadastro com Firebase Authentication + Modo Visitante
function initAuthGate() {
    // Limpa chave antiga do login temporário inseguro, se existir
    try { localStorage.removeItem("mapa_minas_auth"); } catch (_) {}

    const overlay = document.getElementById("login-overlay");
    const card = document.getElementById("login-card");
    const checkingEl = document.getElementById("login-auth-checking");
    const formContainer = document.getElementById("login-form-container");
    const tabLoginBtn = document.getElementById("tab-login");
    const tabRegisterBtn = document.getElementById("tab-register");
    const registerNameGroup = document.getElementById("register-name-group");
    const registerNameInput = document.getElementById("register-name");
    const registerConfirmGroup = document.getElementById("register-confirm-group");
    const registerConfirmInput = document.getElementById("register-password-confirm");
    const form = document.getElementById("login-form");
    const emailInput = document.getElementById("login-email");
    const passwordInput = document.getElementById("login-password");
    const togglePassBtn = document.getElementById("btn-toggle-password");
    const forgotBtn = document.getElementById("btn-forgot-password");
    const submitBtn = document.getElementById("btn-login-submit");
    const googleBtn = document.getElementById("btn-login-google");
    const tempBtn = document.getElementById("btn-login-temp");
    const errEl = document.getElementById("login-error");
    const successEl = document.getElementById("login-success");
    const userBadge = document.getElementById("auth-user-badge");

    let hasLoadedAuthenticatedSession = false;
    let isExplicitLoginAction = false;
    let authMode = "login"; // "login" | "register"

    function showAuthError(message) {
        successEl.classList.add("hidden");
        errEl.textContent = message;
        errEl.classList.remove("hidden");
        card.classList.remove("animate-shake");
        void card.offsetWidth;
        card.classList.add("animate-shake");
    }

    function showAuthSuccess(message) {
        errEl.classList.add("hidden");
        successEl.textContent = message;
        successEl.classList.remove("hidden");
    }

    function clearAuthMessages() {
        errEl.classList.add("hidden");
        successEl.classList.add("hidden");
    }

    function setAuthMode(mode) {
        authMode = mode;
        const isRegister = mode === "register";
        clearAuthMessages();

        tabLoginBtn.className = isRegister
            ? "py-1.5 px-2 rounded-lg text-xs font-extrabold text-ink/70 hover:text-ink transition"
            : "py-1.5 px-2 rounded-lg text-xs font-extrabold bg-terracota text-white shadow-[0_2px_0_#2D241E] transition";
        tabRegisterBtn.className = isRegister
            ? "py-1.5 px-2 rounded-lg text-xs font-extrabold bg-terracota text-white shadow-[0_2px_0_#2D241E] transition"
            : "py-1.5 px-2 rounded-lg text-xs font-extrabold text-ink/70 hover:text-ink transition";

        registerNameGroup.classList.toggle("hidden", !isRegister);
        registerConfirmGroup.classList.toggle("hidden", !isRegister);
        forgotBtn.classList.toggle("hidden", isRegister);
        registerNameInput.required = isRegister;
        registerConfirmInput.required = isRegister;
        passwordInput.autocomplete = isRegister ? "new-password" : "current-password";
        passwordInput.placeholder = isRegister ? "Crie uma senha (mín. 6 caracteres)" : "Digite sua senha...";
        submitBtn.textContent = isRegister ? "Criar Conta e Entrar ✨" : "Entrar no Mapa 🗺️";
    }

    function setLoadingState(loading, label) {
        submitBtn.disabled = loading;
        googleBtn.disabled = loading;
        tempBtn.disabled = loading;
        tabLoginBtn.disabled = loading;
        tabRegisterBtn.disabled = loading;
        submitBtn.classList.toggle("opacity-60", loading);
        googleBtn.classList.toggle("opacity-60", loading);
        if (loading) {
            submitBtn.textContent = label || "Aguarde...";
        } else {
            submitBtn.textContent = authMode === "register" ? "Criar Conta e Entrar ✨" : "Entrar no Mapa 🗺️";
        }
    }

    function showLoginForm() {
        checkingEl.classList.add("hidden");
        formContainer.classList.remove("hidden");
    }

    function clearSessionDataFromMemory() {
        hasLoadedAuthenticatedSession = false;
        currentAuthUser = null;
        placesMap.clear();
        budgetsMap.clear();
        mapsList = [];
        selectedPlaceId = null;
        renderMarkers();
        renderCityList();
        updateStats();
        if (userBadge) {
            userBadge.textContent = "";
            userBadge.classList.add("hidden");
            userBadge.classList.remove("sm:inline-flex");
        }
        const reqBadge = document.getElementById("maps-requests-badge");
        if (reqBadge) {
            reqBadge.textContent = "0";
            reqBadge.classList.add("hidden");
        }
        const adminBtn = document.getElementById("btn-open-admin");
        if (adminBtn) {
            adminBtn.classList.add("hidden");
            adminBtn.classList.remove("flex");
        }
    }

    function closeAllModalsOnAuthChange() {
        closePanel();
        closeListDrawer();
        closeMapsModal(true);
        if (typeof closeCalculatorModal === "function") closeCalculatorModal();
        const retroModal = document.getElementById("retrospective-modal");
        if (retroModal) {
            retroModal.classList.add("hidden");
            retroModal.classList.remove("flex");
        }
        const adminModal = document.getElementById("admin-modal");
        if (adminModal) {
            adminModal.classList.add("hidden");
            adminModal.classList.remove("flex");
        }
    }

    function updateUserBadge(label, title) {
        if (!userBadge) return;
        userBadge.textContent = label;
        userBadge.title = title || label;
        userBadge.classList.remove("hidden");
        userBadge.classList.add("sm:inline-flex");
    }

    tabLoginBtn.addEventListener("click", () => setAuthMode("login"));
    tabRegisterBtn.addEventListener("click", () => setAuthMode("register"));

    const togglePassConfirmBtn = document.getElementById("btn-toggle-password-confirm");
    togglePassBtn.addEventListener("click", () => {
        const isHidden = passwordInput.type === "password";
        passwordInput.type = isHidden ? "text" : "password";
        togglePassBtn.textContent = isHidden ? "🙈" : "👁️";
    });
    if (togglePassConfirmBtn) {
        togglePassConfirmBtn.addEventListener("click", () => {
            const isHidden = registerConfirmInput.type === "password";
            registerConfirmInput.type = isHidden ? "text" : "password";
            togglePassConfirmBtn.textContent = isHidden ? "🙈" : "👁️";
        });
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        clearAuthMessages();
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        if (!email || !password) {
            showAuthError("Preencha seu e-mail e senha.");
            return;
        }
        if (authMode === "register") {
            const username = registerNameInput.value.trim();
            if (!/^[a-zA-Z0-9._-]{3,20}$/.test(username)) {
                showAuthError("Nome de usuário inválido. Use 3 a 20 caracteres (letras, números, ponto, _ ou -, sem espaços).");
                registerNameInput.focus();
                return;
            }
            if (password.length < 6) {
                showAuthError("A senha deve ter pelo menos 6 caracteres.");
                passwordInput.focus();
                return;
            }
            if (password !== registerConfirmInput.value) {
                showAuthError("As senhas não coincidem. Verifique e tente novamente.");
                registerConfirmInput.focus();
                return;
            }
        }
        if (!window.NossoMapaAuth?.isReady?.()) {
            showAuthError("Serviço de autenticação ainda carregando. Tente novamente em instantes.");
            return;
        }
        try {
            isExplicitLoginAction = true;
            if (authMode === "register") {
                setLoadingState(true, "Criando conta...");
                await window.NossoMapaAuth.registerWithEmail(email, password, registerNameInput.value);
            } else {
                setLoadingState(true, "Entrando...");
                await window.NossoMapaAuth.loginWithEmail(email, password);
            }
        } catch (err) {
            console.error("[Auth] Erro no login/cadastro:", err);
            isExplicitLoginAction = false;
            showAuthError(getFirebaseAuthErrorMessage(err));
            passwordInput.select();
        } finally {
            setLoadingState(false);
        }
    });

    googleBtn.addEventListener("click", async () => {
        clearAuthMessages();
        if (!window.NossoMapaAuth?.isReady?.()) {
            showAuthError("Serviço de autenticação ainda carregando. Tente novamente em instantes.");
            return;
        }
        try {
            isExplicitLoginAction = true;
            setLoadingState(true, "Conectando com Google...");
            await window.NossoMapaAuth.loginWithGoogle();
        } catch (err) {
            isExplicitLoginAction = false;
            showAuthError(getFirebaseAuthErrorMessage(err));
        } finally {
            setLoadingState(false);
        }
    });

    forgotBtn.addEventListener("click", async () => {
        clearAuthMessages();
        const email = emailInput.value.trim();
        if (!email) {
            showAuthError("Digite seu e-mail acima para receber o link de redefinição.");
            emailInput.focus();
            return;
        }
        if (!window.NossoMapaAuth?.isReady?.()) {
            showAuthError("Serviço de autenticação indisponível no momento.");
            return;
        }
        try {
            setLoadingState(true, "Enviando e-mail...");
            await window.NossoMapaAuth.resetPassword(email);
            showAuthSuccess("Enviamos um e-mail de redefinição de senha! Verifique sua caixa de entrada e spam.");
        } catch (err) {
            showAuthError(getFirebaseAuthErrorMessage(err));
        } finally {
            setLoadingState(false);
        }
    });

    const GFX_WARNING_DISMISSED_KEY = "nosso_mapa_gfx_warning_dismissed_v1";
    let hasShownGfxWarningThisSession = false;

    function closeGfxWarningModal(saveDismissPreference = true) {
        const modal = document.getElementById("gfx-warning-modal");
        const checkbox = document.getElementById("gfx-warning-dont-show");
        if (saveDismissPreference && checkbox?.checked) {
            try { localStorage.setItem(GFX_WARNING_DISMISSED_KEY, "true"); } catch (_) {}
        }
        if (modal) {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }
    }

    function maybeShowGfxWarningPopup() {
        if (hasShownGfxWarningThisSession) return;
        let dismissed = false;
        try { dismissed = localStorage.getItem(GFX_WARNING_DISMISSED_KEY) === "true"; } catch (_) {}
        if (dismissed) return;
        const modal = document.getElementById("gfx-warning-modal");
        const checkbox = document.getElementById("gfx-warning-dont-show");
        if (!modal) return;
        if (checkbox) checkbox.checked = false;
        hasShownGfxWarningThisSession = true;
        modal.classList.remove("hidden");
        modal.classList.add("flex");
    }

    document.getElementById("btn-gfx-warning-ok")?.addEventListener("click", () => {
        closeGfxWarningModal(true);
    });

    document.getElementById("btn-gfx-warning-disable")?.addEventListener("click", () => {
        if (typeof setVisualEffectsEnabled === "function") {
            setVisualEffectsEnabled(false);
        }
        closeGfxWarningModal(true);
        showToast("✨ Efeitos visuais desativados!");
    });

    tempBtn.addEventListener("click", () => {
        clearAuthMessages();
        if (typeof enterTempMode === "function") enterTempMode();
        overlay.classList.add("hidden");
        passwordInput.value = "";
        updateUserBadge("👀 Visitante", "Modo visitante (demonstração)");
        showToast("👀 Modo visitante ativado — nada será salvo!");
        maybeShowGfxWarningPopup();
    });

    document.getElementById("btn-logout").addEventListener("click", async () => {
        hasShownGfxWarningThisSession = false;
        closeGfxWarningModal(false);
        closeAllModalsOnAuthChange();
        if (isTempSession) {
            isTempSession = false;
            clearSessionDataFromMemory();
            showLoginForm();
            overlay.classList.remove("hidden");
            clearAuthMessages();
            setTimeout(() => emailInput.focus(), 120);
            return;
        }
        if (window.NossoMapaAuth?.logout) {
            await window.NossoMapaAuth.logout();
        } else {
            clearSessionDataFromMemory();
            showLoginForm();
            overlay.classList.remove("hidden");
        }
    });

    const adminBtn = document.getElementById("btn-open-admin");
    const adminModal = document.getElementById("admin-modal");
    const adminContent = document.getElementById("admin-content");
    const adminUpdatedAt = document.getElementById("admin-updated-at");

    async function updateAdminButtonVisibility(user) {
        if (!adminBtn) return;
        let isAdmin = Boolean(window.NossoMapaAdmin?.isAdminUser?.(user));
        if (!isAdmin && user && window.NossoMapaAdmin?.checkIsAdmin) {
            isAdmin = await window.NossoMapaAdmin.checkIsAdmin(user);
        }
        adminBtn.classList.toggle("hidden", !isAdmin);
        adminBtn.classList.toggle("flex", isAdmin);
        if (typeof syncMobileMoreAdminVisibility === "function") {
            syncMobileMoreAdminVisibility();
        }
    }

    async function loadAndRenderAdminMetrics() {
        if (!adminContent) return;
        if (!currentAuthUser) {
            adminContent.innerHTML = `<p class="font-bold text-rose-700">Faça login como admin para ver as métricas.</p>`;
            return;
        }
        adminContent.innerHTML = `<p class="font-bold text-ink/70">Carregando métricas do Firestore...</p>`;
        const isAdmin = window.NossoMapaAdmin?.checkIsAdmin
            ? await window.NossoMapaAdmin.checkIsAdmin(currentAuthUser)
            : Boolean(window.NossoMapaAdmin?.isAdminUser?.(currentAuthUser));
        if (!isAdmin) {
            adminContent.innerHTML = `<p class="font-bold text-rose-700">Acesso restrito ao usuário "admin".</p>`;
            return;
        }
        try {
            const m = await window.NossoMapaAdmin.fetchMetrics();
            if (adminUpdatedAt) {
                adminUpdatedAt.textContent = `Atualizado em ${new Date().toLocaleTimeString("pt-BR")}`;
            }
            const usersHtml = m.users.length
                ? m.users.map((u) => {
                    const isPrem = Boolean(u.isPremium);
                    return `
                    <tr class="border-t border-ink/15">
                        <td class="py-1.5 pr-2 font-bold">${(u.displayName || "—")}</td>
                        <td class="py-1.5 pr-2">${(u.email || "—")}</td>
                        <td class="py-1.5 pr-2">
                            <button type="button" data-toggle-premium="${u.id}" data-premium="${isPrem ? "1" : "0"}" class="px-2 py-0.5 rounded-full border border-ink text-[10px] font-extrabold ${isPrem ? "bg-ouro text-ink" : "bg-white text-ink/70 hover:bg-creme"}">
                                ${isPrem ? "👑 Premium" : "🆓 Grátis"}
                            </button>
                        </td>
                        <td class="py-1.5 text-[10px] font-mono text-ink/60">${u.id}</td>
                    </tr>
                `;
                }).join("")
                : `<tr><td colspan="4" class="py-2 text-ink/60">Nenhum usuário registrado.</td></tr>`;

            const mapsHtml = m.maps.length
                ? m.maps.map((mp) => `
                    <tr class="border-t border-ink/15">
                        <td class="py-1.5 pr-2 font-bold">${mp.emoji} ${mp.name}</td>
                        <td class="py-1.5 pr-2 font-mono font-bold">${mp.inviteCode}</td>
                        <td class="py-1.5 pr-2">${mp.ownerUsername}</td>
                        <td class="py-1.5 pr-2 text-center">${mp.membersCount}</td>
                        <td class="py-1.5 pr-2 text-center">${mp.visitedCount}/${mp.citiesCount}</td>
                        <td class="py-1.5 pr-2 text-center">${mp.photosCount}</td>
                        <td class="py-1.5 text-center">${mp.budgetsCount}</td>
                    </tr>
                `).join("")
                : `<tr><td colspan="7" class="py-2 text-ink/60">Nenhum mapa criado.</td></tr>`;

            const warningBanner = m.warnings?.length
                ? `<div class="p-2.5 bg-amber-50 border border-amber-400 rounded-xl text-[11px] font-bold text-amber-900">⚠️ Algumas leituras foram bloqueadas (${m.warnings.join(", ")}). Publique o <code>firestore.rules</code> atualizado no Firebase Console para ver todas as métricas.</div>`
                : "";

            adminContent.innerHTML = `
                ${warningBanner}
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div class="p-3 bg-creme border border-ink rounded-xl">
                        <p class="text-[10px] font-extrabold text-ink/60 uppercase">Usuários</p>
                        <p class="text-xl font-black">${m.usersCount}</p>
                        <p class="text-[10px] font-bold text-ink/60">${m.usernamesCount} usernames</p>
                    </div>
                    <div class="p-3 bg-creme border border-ink rounded-xl">
                        <p class="text-[10px] font-extrabold text-ink/60 uppercase">Mapas</p>
                        <p class="text-xl font-black">${m.mapsCount}</p>
                    </div>
                    <div class="p-3 bg-creme border border-ink rounded-xl">
                        <p class="text-[10px] font-extrabold text-ink/60 uppercase">Cidades Marcadas</p>
                        <p class="text-xl font-black">${m.totalCitiesMarked}</p>
                        <p class="text-[10px] font-bold text-ink/60">${m.totalVisited} visitadas • ${m.totalWishlist} quero ir</p>
                    </div>
                    <div class="p-3 bg-creme border border-ink rounded-xl">
                        <p class="text-[10px] font-extrabold text-ink/60 uppercase">Fotos / Orçamentos</p>
                        <p class="text-xl font-black">${m.totalPhotos}</p>
                        <p class="text-[10px] font-bold text-ink/60">~${m.totalPhotoMB} MB • ${m.totalBudgets} orç.</p>
                    </div>
                </div>

                <div class="border border-ink/30 rounded-xl p-3 overflow-x-auto">
                    <h3 class="font-extrabold text-sm mb-2">🗺️ Mapas (${m.mapsCount})</h3>
                    <table class="w-full text-left border-collapse text-[11px]">
                        <thead>
                            <tr class="text-ink/65">
                                <th class="pb-1 pr-2">Nome</th>
                                <th class="pb-1 pr-2">Chave</th>
                                <th class="pb-1 pr-2">Dono</th>
                                <th class="pb-1 pr-2 text-center">Membros</th>
                                <th class="pb-1 pr-2 text-center">Visit./Marc.</th>
                                <th class="pb-1 pr-2 text-center">Fotos</th>
                                <th class="pb-1 text-center">Orç.</th>
                            </tr>
                        </thead>
                        <tbody>${mapsHtml}</tbody>
                    </table>
                </div>

                <div class="border border-ink/30 rounded-xl p-3 overflow-x-auto">
                    <h3 class="font-extrabold text-sm mb-2">👥 Usuários (${m.usersCount})</h3>
                    <table class="w-full text-left border-collapse text-[11px]">
                        <thead>
                            <tr class="text-ink/65">
                                <th class="pb-1 pr-2">Nome</th>
                                <th class="pb-1 pr-2">E-mail</th>
                                <th class="pb-1 pr-2">Plano</th>
                                <th class="pb-1">UID</th>
                            </tr>
                        </thead>
                        <tbody>${usersHtml}</tbody>
                    </table>
                </div>
            `;

            adminContent.querySelectorAll("[data-toggle-premium]").forEach((btn) => {
                btn.addEventListener("click", async () => {
                    const targetUid = btn.getAttribute("data-toggle-premium");
                    const currentPrem = btn.getAttribute("data-premium") === "1";
                    if (!targetUid || !window.NossoMapaAdmin?.setUserPremium) return;
                    btn.disabled = true;
                    try {
                        await window.NossoMapaAdmin.setUserPremium(targetUid, !currentPrem);
                        showToast(!currentPrem ? "👑 Usuário promovido para Premium!" : "🆓 Usuário alterado para Grátis.");
                        loadAndRenderAdminMetrics();
                    } catch (err) {
                        console.warn("Erro ao alterar plano do usuário:", err);
                        showToast("Não foi possível alterar o plano do usuário.");
                        btn.disabled = false;
                    }
                });
            });
        } catch (err) {
            console.error("Erro ao carregar métricas admin:", err);
            adminContent.innerHTML = `<p class="font-bold text-rose-700">Erro ao carregar métricas (${err?.code || err?.message || "desconhecido"}). Verifique se as regras do Firestore estão atualizadas e se o usuário "admin" está registrado.</p>`;
        }
    }

    adminBtn?.addEventListener("click", () => {
        adminModal?.classList.remove("hidden");
        adminModal?.classList.add("flex");
        loadAndRenderAdminMetrics();
    });
    document.getElementById("btn-close-admin")?.addEventListener("click", () => {
        adminModal?.classList.add("hidden");
        adminModal?.classList.remove("flex");
    });
    adminModal?.addEventListener("click", (e) => {
        if (e.target === adminModal) {
            adminModal.classList.add("hidden");
            adminModal.classList.remove("flex");
        }
    });
    document.getElementById("btn-refresh-admin")?.addEventListener("click", loadAndRenderAdminMetrics);

    // Hooks chamados pelo js/firebase-sync.js quando o estado do Firebase Auth muda
    window.NossoMapa = window.NossoMapa || {};
    window.NossoMapa.onAuthStateChanged = (user) => {
        showLoginForm();
        if (user) {
            currentAuthUser = user;
            if (isTempSession) {
                isTempSession = false;
            }
            if (!hasLoadedAuthenticatedSession) {
                hasLoadedAuthenticatedSession = true;
                loadMapsListFromLocal();
                initDefaultPlaces();
                loadBudgetsFromLocalCache();
                renderMarkers();
                renderCityList();
                updateStats();
                if (typeof renderMapsModalList === "function") renderMapsModalList();
                if (typeof onMapSwitchedCalculator === "function") onMapSwitchedCalculator();
            }
            const label = user.displayName ? user.displayName.split(" ")[0] : (user.email || "Conectado");
            const prefix = (typeof isCurrentUserPremium !== "undefined" && isCurrentUserPremium) ? "👑" : "👤";
            updateUserBadge(`${prefix} ${label}`, user.email || label);
            updateAdminButtonVisibility(user);
            clearAuthMessages();
            passwordInput.value = "";
            overlay.classList.add("hidden");
            if (mapsList.length === 0 && typeof openMapsModal === "function") {
                openMapsModal(true);
            }
            maybeShowGfxWarningPopup();
            if (isExplicitLoginAction) {
                isExplicitLoginAction = false;
                showToast("🔓 Bem-vindo ao Mappins!");
            }
        } else {
            if (typeof isCurrentUserPremium !== "undefined") {
                isCurrentUserPremium = false;
            }
            updateAdminButtonVisibility(null);
            if (!isTempSession) {
                hasShownGfxWarningThisSession = false;
                closeGfxWarningModal(false);
                closeAllModalsOnAuthChange();
                clearSessionDataFromMemory();
                overlay.classList.remove("hidden");
                setTimeout(() => emailInput.focus(), 120);
            }
        }
    };

    window.NossoMapa.onPremiumStatusChanged = (isPrem) => {
        if (!currentAuthUser) return;
        const label = currentAuthUser.displayName ? currentAuthUser.displayName.split(" ")[0] : (currentAuthUser.email || "Conectado");
        updateUserBadge(`${isPrem ? "👑" : "👤"} ${label}`, `${currentAuthUser.email || label}${isPrem ? " (Premium)" : ""}`);
        if (typeof updatePhotoQuotaUI === "function") updatePhotoQuotaUI();
    };

    window.NossoMapa.onAuthError = (err) => {
        showLoginForm();
        showAuthError(getFirebaseAuthErrorMessage(err));
    };

    window.NossoMapa.onAuthUnavailable = () => {
        showLoginForm();
        showAuthError("Não foi possível conectar ao Firebase Auth. Você ainda pode usar o Modo Visitante.");
    };

    window.NossoMapa.onCloudPermissionDenied = async () => {
        showLoginForm();
        showAuthError("Esta conta não tem permissão para acessar os mapas na nuvem.");
        if (window.NossoMapaAuth?.logout) {
            await window.NossoMapaAuth.logout();
        }
    };
}

// Monta URL oficial de rotas do Google Maps com a cidade como destino
function getGoogleMapsRouteUrl(place) {
    const stateCfg = typeof getStateConfig === "function" ? getStateConfig(place.state || "MG") : null;
    const stateName = stateCfg?.name || "Minas Gerais";
    const destination = place.mapsQuery
        || `${place.name.replace(/\s*\/\s*/g, ", ")}, ${stateName}, Brasil`;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=driving`;
}

// Lista lateral de cidades e distâncias
function renderCityList() {
    const container = document.getElementById("city-list-container");
    if (!container) return;

    let list = Array.from(placesMap.values()).filter(matchesFilterAndSearch);
    list.sort((a, b) => {
        const dA = a.distCapital ?? a.distBH ?? 0;
        const dB = b.distCapital ?? b.distBH ?? 0;
        if (currentSort === "distance-asc") return dA - dB;
        if (currentSort === "distance-desc") return dB - dA;
        if (currentSort === "region") return (a.region || "").localeCompare(b.region || "") || a.name.localeCompare(b.name);
        return a.name.localeCompare(b.name);
    });

    if (list.length === 0) {
        container.innerHTML = `<div class="text-center py-8 text-sm font-bold text-ink/50">Nenhuma cidade encontrada.</div>`;
        return;
    }

    container.innerHTML = "";
    const fragment = document.createDocumentFragment();
    list.forEach(place => {
        const photoCount = typeof getUserVisiblePhotos === "function" ? getUserVisiblePhotos(place).length : (Array.isArray(place.photos) ? place.photos.length : 0);
        const mapsUrl = getGoogleMapsRouteUrl(place);
        const statusChip = place.status === "visited"
            ? `<span class="px-2 py-0.5 rounded-full bg-serra/20 border border-serraDark text-[10px] font-extrabold text-serraDark">🏆 Visitado</span>`
            : place.status === "wishlist"
            ? `<span class="px-2 py-0.5 rounded-full bg-ouro/35 border border-ink/40 text-[10px] font-extrabold text-ink">⭐ Quero ir</span>`
            : "";

        const item = document.createElement("div");
        item.role = "button";
        item.tabIndex = 0;
        item.className = "w-full text-left bg-white hover:bg-creme border-2 border-ink rounded-2xl p-2.5 shadow-[0_2.5px_0_#2D241E] transition-transform active:translate-y-0.5 flex items-center gap-2.5 cursor-pointer";
        item.innerHTML = `
            <div class="w-10 h-10 rounded-xl bg-creme border border-ink flex items-center justify-center shrink-0">
                <svg viewBox="-18 -30 36 38" class="w-8 h-8">${getIconSvg(place.icon)}</svg>
            </div>
            <div class="flex-1 min-w-0">
                <div class="font-cartoon font-bold text-sm text-ink truncate">${place.name}</div>
                <div class="text-[11px] font-bold text-ink/60 truncate">${place.region}</div>
                <div class="flex flex-wrap items-center gap-1.5 mt-1">
                    <span class="px-2 py-0.5 rounded-full bg-ouro/30 border border-ink/30 text-[10px] font-extrabold text-ink">🚗 ${place.distBH} km</span>
                    ${statusChip}
                    ${photoCount > 0 ? `<span class="px-2 py-0.5 rounded-full bg-ceu border border-ink/30 text-[10px] font-extrabold text-ink">📷 ${photoCount}</span>` : ""}
                </div>
            </div>
            <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" data-maps-link title="Traçar rota no Google Maps" class="cartoon-btn-sm bg-ceu hover:bg-ouro/50 px-2 py-1.5 rounded-xl text-[11px] font-extrabold text-ink shrink-0 flex items-center gap-1">
                <span>🧭</span>
                <span>Maps</span>
            </a>
        `;
        item.querySelector("[data-maps-link]").addEventListener("click", (e) => {
            e.stopPropagation();
        });
        item.addEventListener("click", () => {
            closeListDrawer();
            focusOnPlace(place);
        });
        fragment.appendChild(item);
    });
    container.appendChild(fragment);
}

// Estatísticas da barra superior (por estado ativo)
function updateStats() {
    const activeCode = typeof currentStateCode !== "undefined" ? currentStateCode : "MG";
    const all = Array.from(placesMap.values()).filter(p => (p.state || "MG") === activeCode);
    const total = all.length;
    const visited = all.filter(p => p.status === "visited").length;
    const wishlist = all.filter(p => p.status === "wishlist").length;
    const pct = total > 0 ? Math.round((visited / total) * 100) : 0;

    document.getElementById("progress-text").textContent = `${visited} / ${total} visitadas`;
    document.getElementById("wishlist-count").textContent = `⭐ ${wishlist} quero ir`;
    document.getElementById("progress-percent").textContent = `${pct}%`;
    document.getElementById("progress-bar").style.width = `${pct}%`;

    if (typeof updateBrazilSelectorUI === "function") {
        updateBrazilSelectorUI();
    }
}

// Painel direito: Detalhes da cidade e diário
function openPanel(id) {
    const place = placesMap.get(id);
    if (!place) return;
    if (window.innerWidth < 768 && typeof closeListDrawer === "function") {
        closeListDrawer();
    }
    selectedPlaceId = id;
    syncPanelWithPlace(place);
    document.getElementById("city-panel").classList.remove("translate-x-[120%]");
    if (typeof updatePinStates === "function") updatePinStates(); else renderMarkers();
}

function closePanel() {
    selectedPlaceId = null;
    document.getElementById("city-panel").classList.add("translate-x-[120%]");
    if (typeof updatePinStates === "function") updatePinStates(); else renderMarkers();
}

function syncPanelWithPlace(place) {
    const stateCfg = typeof getStateConfig === "function" ? getStateConfig(place.state || "MG") : null;
    const capShort = stateCfg?.capitalShort || "BH";
    const placeDist = place.distCapital ?? place.distBH ?? 0;

    document.getElementById("panel-icon").innerHTML = `<svg viewBox="-18 -30 36 38" class="w-10 h-10">${getIconSvg(place.icon)}</svg>`;
    document.getElementById("panel-region").textContent = place.region || stateCfg?.defaultRegion || "Minas Gerais";
    document.getElementById("panel-name").textContent = place.name;
    document.getElementById("panel-distance").textContent = placeDist === 0 ? `📍 Ponto de partida (${capShort})` : `🚗 ${placeDist} km de ${capShort}`;
    document.getElementById("btn-google-maps").href = getGoogleMapsRouteUrl(place);
    document.getElementById("panel-highlights").textContent = place.highlights || "";
    document.getElementById("diary-date").value = place.date || "";
    document.getElementById("diary-notes").value = place.notes || "";
    document.getElementById("delete-custom-wrapper").classList.toggle("hidden", !place.isCustom);

    document.querySelectorAll(".status-btn").forEach(btn => {
        const active = btn.dataset.status === place.status;
        btn.classList.toggle("bg-ouro", active && place.status === "wishlist");
        btn.classList.toggle("bg-serra", active && place.status === "visited");
        btn.classList.toggle("text-white", active && place.status === "visited");
        btn.classList.toggle("bg-white", !active);
        btn.classList.toggle("scale-[1.03]", active);
    });

    renderRating(place.rating || 0);
    renderPhotos(place);
    if (typeof loadCommunityRating === "function") {
        loadCommunityRating(place);
    }
    if (typeof loadCommunityPhotos === "function") {
        loadCommunityPhotos(place);
    }
    if (typeof loadPlaceDestinationPhotos === "function") {
        loadPlaceDestinationPhotos(place);
    }
    if (typeof renderPlaceHotelPrices === "function") {
        renderPlaceHotelPrices(place);
    }
}

const communityRatingsCache = new Map();

function updateCommunityRatingBadge(data) {
    const badge = document.getElementById("community-rating-badge");
    if (!badge) return;
    if (!data || !data.count) {
        badge.textContent = "⭐ Sem avaliações da comunidade ainda";
        return;
    }
    const avgStr = Number(data.avg || 0).toFixed(1).replace(".", ",");
    badge.textContent = `⭐ ${avgStr} (${data.count} avaliação${data.count > 1 ? "ões" : ""})`;
}

async function loadCommunityRating(place, forceRefresh = false) {
    const badge = document.getElementById("community-rating-badge");
    if (!badge || !place) return;
    if (isTempSession || !currentAuthUser || !window.NossoMapaCommunity?.fetchCityRating) {
        badge.textContent = "⭐ Entre para ver a média dos viajantes";
        return;
    }
    if (!forceRefresh && communityRatingsCache.has(place.id)) {
        updateCommunityRatingBadge(communityRatingsCache.get(place.id));
        return;
    }
    badge.textContent = "⭐ Carregando média...";
    try {
        const res = await window.NossoMapaCommunity.fetchCityRating(place.id);
        communityRatingsCache.set(place.id, res);
        if (selectedPlaceId === place.id) {
            updateCommunityRatingBadge(res);
        }
    } catch (_) {
        if (selectedPlaceId === place.id) {
            badge.textContent = "⭐ Média indisponível no momento";
        }
    }
}

function renderRating(currentRating) {
    const container = document.getElementById("rating-container");
    container.innerHTML = "";
    for (let i = 1; i <= 5; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "text-2xl transition-transform hover:scale-125 focus:outline-none";
        btn.textContent = i <= currentRating ? "💖" : "🤍";
        btn.addEventListener("click", async () => {
            if (!selectedPlaceId) return;
            const place = placesMap.get(selectedPlaceId);
            if (!place) return;
            place.rating = place.rating === i ? 0 : i;
            renderRating(place.rating);
            savePlaceToCloud(place);

            if (!isTempSession && currentAuthUser && window.NossoMapaCommunity?.submitCityRating) {
                try {
                    const updated = await window.NossoMapaCommunity.submitCityRating(place.id, place.rating);
                    if (updated) {
                        communityRatingsCache.set(place.id, updated);
                        if (selectedPlaceId === place.id) {
                            updateCommunityRatingBadge(updated);
                        }
                    }
                } catch (err) {
                    console.warn("Erro ao registrar nota na comunidade:", err);
                }
            }
        });
        container.appendChild(btn);
    }
}

// Indicador de status de sincronização
function setSyncBadge(state) {
    const headerBadge = document.getElementById("header-sync-badge");
    const syncDot = document.getElementById("sync-dot");
    const syncText = document.getElementById("sync-text");

    if (isTempSession || state === "temp") {
        if (headerBadge) headerBadge.innerHTML = `<span>👀</span><span>Modo Temporário</span>`;
        if (syncDot) syncDot.className = "w-2.5 h-2.5 rounded-full bg-ouro";
        if (syncText) syncText.textContent = "Modo Temporário (não salva)";
        return;
    }

    if (state === "synced") {
        if (headerBadge) headerBadge.innerHTML = `<span>🟢</span><span>Sincronizado</span>`;
        if (syncDot) syncDot.className = "w-2.5 h-2.5 rounded-full bg-serra";
        if (syncText) syncText.textContent = "Sincronizado";
    } else if (state === "saving") {
        if (headerBadge) headerBadge.innerHTML = `<span>🟡</span><span>Salvando...</span>`;
        if (syncDot) syncDot.className = "w-2.5 h-2.5 rounded-full bg-amber-400";
        if (syncText) syncText.textContent = "Salvando...";
    } else {
        if (headerBadge) headerBadge.innerHTML = `<span>🟠</span><span>Modo Local</span>`;
        if (syncDot) syncDot.className = "w-2.5 h-2.5 rounded-full bg-amber-500";
        if (syncText) syncText.textContent = "Modo Local";
    }
}

// Abertura e fechamento do drawer esquerdo
function openListDrawer() {
    if (window.innerWidth < 768 && typeof closePanel === "function") {
        closePanel();
    }
    document.getElementById("list-drawer").classList.remove("-translate-x-[120%]");
    renderCityList();
}
function closeListDrawer() {
    document.getElementById("list-drawer").classList.add("-translate-x-[120%]");
}

document.getElementById("btn-open-list").addEventListener("click", () => {
    const drawer = document.getElementById("list-drawer");
    if (drawer.classList.contains("-translate-x-[120%]")) openListDrawer();
    else closeListDrawer();
});
document.getElementById("btn-close-list").addEventListener("click", closeListDrawer);
document.getElementById("btn-close-panel").addEventListener("click", closePanel);

// Minimizar / abrir barra superior (header)
const HEADER_MINIMIZED_STORAGE_KEY = "nosso_mapa_header_minimized_v1";

function setHeaderMinimized(minimized, persist = true) {
    const headerBar = document.getElementById("header-main-bar");
    const toggleBtn = document.getElementById("btn-toggle-header");
    if (!headerBar || !toggleBtn) return;

    const iconEl = document.getElementById("header-toggle-icon");
    const labelEl = document.getElementById("header-toggle-label");
    const isMin = Boolean(minimized);

    headerBar.classList.toggle("hidden", isMin);
    toggleBtn.setAttribute("aria-expanded", String(!isMin));
    toggleBtn.title = isMin ? "Abrir barra superior" : "Minimizar barra superior";
    toggleBtn.classList.toggle("bg-ouro", isMin);
    toggleBtn.classList.toggle("bg-creme", !isMin);

    if (iconEl) iconEl.textContent = isMin ? "▼" : "▲";
    if (labelEl) {
        labelEl.textContent = isMin ? "Abrir barra" : "Minimizar";
        labelEl.classList.toggle("hidden", !isMin);
        labelEl.classList.toggle("sm:inline", !isMin);
    }

    if (persist) {
        try {
            localStorage.setItem(HEADER_MINIMIZED_STORAGE_KEY, isMin ? "1" : "0");
        } catch {}
    }
}

const btnToggleHeader = document.getElementById("btn-toggle-header");
if (btnToggleHeader) {
    btnToggleHeader.addEventListener("click", () => {
        const headerBar = document.getElementById("header-main-bar");
        const currentlyMinimized = headerBar ? headerBar.classList.contains("hidden") : false;
        setHeaderMinimized(!currentlyMinimized, true);
    });
}

try {
    if (localStorage.getItem(HEADER_MINIMIZED_STORAGE_KEY) === "1") {
        setHeaderMinimized(true, false);
    }
} catch {}

// Busca, ordenação e filtros
let searchListDebounce = null;
document.getElementById("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    if (typeof updatePinStates === "function") updatePinStates(); else renderMarkers();
    clearTimeout(searchListDebounce);
    searchListDebounce = setTimeout(renderCityList, 80);
});

document.getElementById("sort-select").addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderCityList();
});

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll(".filter-btn").forEach(b => {
            b.classList.remove("bg-ouro", "text-ink", "border", "border-ink");
            b.classList.add("text-ink/70");
        });
        btn.classList.remove("text-ink/70");
        btn.classList.add("bg-ouro", "text-ink", "border", "border-ink");
        if (typeof updatePinStates === "function") updatePinStates(); else renderMarkers();
        renderCityList();
    });
});

// Eventos do diário da cidade
document.querySelectorAll(".status-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        if (!selectedPlaceId) return;
        const place = placesMap.get(selectedPlaceId);
        if (!place) return;
        const wasVisited = place.status === "visited";
        place.status = btn.dataset.status;
        lastUpdatedPlaceId = place.id;

        syncPanelWithPlace(place);
        renderMarkers();
        renderCityList();
        updateStats();
        savePlaceToCloud(place);

        if (place.status === "visited" && !wasVisited) {
            launchConfetti();
            showToast(`🎉 Viva! ${place.name} marcado como visitado!`);
        }
    });
});

document.getElementById("diary-date").addEventListener("change", (e) => {
    if (!selectedPlaceId) return;
    const place = placesMap.get(selectedPlaceId);
    if (!place) return;
    place.date = e.target.value;
    savePlaceToCloud(place);
});

let notesDebounce = null;
document.getElementById("diary-notes").addEventListener("input", (e) => {
    if (!selectedPlaceId) return;
    const place = placesMap.get(selectedPlaceId);
    if (!place) return;
    place.notes = e.target.value;
    clearTimeout(notesDebounce);
    notesDebounce = setTimeout(() => savePlaceToCloud(place), 450);
});

document.getElementById("btn-delete-custom").addEventListener("click", () => {
    if (!selectedPlaceId) return;
    const place = placesMap.get(selectedPlaceId);
    if (!place || !place.isCustom) return;
    const name = place.name;
    placesMap.delete(place.id);
    deletePlaceFromCloud(place.id);
    closePanel();
    renderMarkers();
    renderCityList();
    updateStats();
    if (typeof populateCalculatorDestinations === "function") populateCalculatorDestinations();
    showToast(`🗑️ ${name} removido do mapa.`);
});

// Adicionar novo lugar personalizado no mapa
function setAddMode(active) {
    isAddMode = active;
    viewport.classList.toggle("adding-mode", active);
    const banner = document.getElementById("add-mode-banner");
    const bannerText = document.getElementById("add-mode-banner-text");
    if (bannerText) {
        const stateCfg = typeof getStateConfig === "function" ? getStateConfig(currentStateCode) : null;
        bannerText.textContent = `📍 Toque no mapa de ${stateCfg?.name || "destinos"} para cadastrar um novo lugar!`;
    }
    banner.classList.toggle("hidden", !active);
    if (active) closePanel();
    if (typeof setMobileNavActive === "function") {
        setMobileNavActive(active ? "adicionar" : "mapa");
    }
}

document.getElementById("btn-add-mode").addEventListener("click", () => setAddMode(!isAddMode));
document.getElementById("btn-cancel-add").addEventListener("click", () => setAddMode(false));

viewport.addEventListener("click", (e) => {
    if (!isAddMode || hasDragged) return;
    const coords = screenToMapPercent(e.clientX, e.clientY);

    pendingCoords = {
        x: Number(Math.max(8, Math.min(86, coords.x)).toFixed(2)),
        y: Number(Math.max(10, Math.min(91, coords.y)).toFixed(2))
    };

    setAddMode(false);
    openAddModal();
});

function openAddModal() {
    const modal = document.getElementById("add-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    if (pendingCoords) {
        document.getElementById("new-place-distance").value = estimateDistBH(pendingCoords.x, pendingCoords.y);
    }
    document.getElementById("new-place-name").focus();
}

function closeAddModal() {
    const modal = document.getElementById("add-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.getElementById("add-place-form").reset();
}

document.getElementById("btn-close-add-modal").addEventListener("click", closeAddModal);
document.getElementById("btn-cancel-modal").addEventListener("click", closeAddModal);

function initIconPicker() {
    const picker = document.getElementById("icon-picker");
    picker.innerHTML = "";
    ICON_KEYS.forEach(key => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `icon-opt p-2 rounded-xl border-2 border-ink flex items-center justify-center transition-all ${key === selectedNewIcon ? "bg-ouro scale-105" : "bg-white hover:bg-creme"}`;
        btn.innerHTML = `<svg viewBox="-18 -30 36 38" class="w-7 h-7">${getIconSvg(key)}</svg>`;
        btn.addEventListener("click", () => {
            selectedNewIcon = key;
            document.querySelectorAll(".icon-opt").forEach(b => {
                b.classList.remove("bg-ouro", "scale-105");
                b.classList.add("bg-white");
            });
            btn.classList.remove("bg-white");
            btn.classList.add("bg-ouro", "scale-105");
        });
        picker.appendChild(btn);
    });
}

document.getElementById("add-place-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!pendingCoords) return;

    const name = document.getElementById("new-place-name").value.trim();
    if (!name) return;

    const activeCode = typeof currentStateCode !== "undefined" ? currentStateCode : "MG";
    const stateCfg = typeof getStateConfig === "function" ? getStateConfig(activeCode) : null;
    const capShort = stateCfg?.capitalShort || "BH";

    const region = document.getElementById("new-place-region").value.trim() || stateCfg?.defaultRegion || "Minas Gerais";
    const parsedDist = parseInt(document.getElementById("new-place-distance").value, 10);
    const distBH = Number.isFinite(parsedDist) && parsedDist >= 0
        ? parsedDist
        : estimateDistBH(pendingCoords.x, pendingCoords.y);
    const status = document.getElementById("new-place-status").value;
    const highlights = document.getElementById("new-place-highlights").value.trim() || "Lugar especial adicionado pelo casal!";

    const newPlace = {
        id: "custom-" + Date.now(),
        state: activeCode,
        name,
        region,
        distBH,
        distCapital: distBH,
        highlights,
        icon: selectedNewIcon,
        x: pendingCoords.x,
        y: pendingCoords.y,
        status,
        date: "",
        rating: 0,
        notes: "",
        photos: [],
        isCustom: true
    };

    placesMap.set(newPlace.id, newPlace);
    savePlaceToCloud(newPlace);
    closeAddModal();
    renderMarkers();
    renderCityList();
    updateStats();
    if (typeof populateCalculatorDestinations === "function") populateCalculatorDestinations();
    openPanel(newPlace.id);

    if (status === "visited") launchConfetti();
    showToast(`📍 ${name} (${distBH} km de ${capShort}) adicionado!`);
});

// Feedback visual (Toast, Salvo e Confetes)
let saveIndTimer = null;
function showSaveIndicator() {
    const el = document.getElementById("save-indicator");
    if (!el) return;
    el.classList.remove("opacity-0");
    clearTimeout(saveIndTimer);
    saveIndTimer = setTimeout(() => el.classList.add("opacity-0"), 1800);
}

let toastTimer = null;
function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 2600);
}

let confettiAnimFrame = null;
function launchConfetti() {
    if (confettiAnimFrame !== null) { cancelAnimationFrame(confettiAnimFrame); confettiAnimFrame = null; }
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#F4B942", "#6BBF59", "#C8643B", "#F43F5E", "#6CC4E8"];
    const pieces = Array.from({ length: 75 }, () => ({
        x: canvas.width / 2 + (Math.random() - 0.5) * 260,
        y: canvas.height / 2 + (Math.random() - 0.5) * 120,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 11 - 4,
        size: Math.random() * 8 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 14
    }));

    let frame = 0;
    const degToRad = Math.PI / 180;
    function animate() {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < pieces.length; i++) {
            const p = pieces[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.32;
            p.rot += p.vrot;
            const rad = p.rot * degToRad;
            const cos = Math.cos(rad);
            const sin = Math.sin(rad);
            ctx.setTransform(cos, sin, -sin, cos, p.x, p.y);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size * 0.65);
        }
        frame++;
        if (frame < 95) { confettiAnimFrame = requestAnimationFrame(animate); } else { confettiAnimFrame = null; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); }
    }
    animate();
}
