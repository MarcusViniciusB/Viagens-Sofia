// =====================================================================
// AUTENTICAÇÃO (FIREBASE AUTH) E SINCRONIZAÇÃO EM TEMPO REAL (FIRESTORE)
// =====================================================================

(() => {
    const firebaseConfig = {
        apiKey: "AIzaSyDxP6isBR3fPd57pF4XX3W85ZYGfECXzt0",
        authDomain: "viagens-9fbcb.firebaseapp.com",
        projectId: "viagens-9fbcb",
        storageBucket: "viagens-9fbcb.firebasestorage.app",
        messagingSenderId: "227901128367",
        appId: "1:227901128367:web:9e7e8d29e96ae8fdff1e5a",
        measurementId: "G-QYPF7719N7"
    };
    const USERS_COLLECTION = "usuarios";
    const MAPS_COLLECTION = "mapas_lista";
    const USERNAMES_COLLECTION = "usernames";

    async function initFirebase() {
        try {
            const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
            const {
                getAuth,
                onAuthStateChanged,
                signInWithEmailAndPassword,
                createUserWithEmailAndPassword,
                updateProfile,
                deleteUser,
                GoogleAuthProvider,
                signInWithPopup,
                signInWithRedirect,
                getRedirectResult,
                sendPasswordResetEmail,
                signOut
            } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
            const {
                getFirestore,
                collection,
                doc,
                getDoc,
                setDoc,
                deleteDoc,
                onSnapshot,
                serverTimestamp
            } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");

            const app = initializeApp(firebaseConfig);
            const auth = getAuth(app);
            auth.languageCode = "pt-BR";
            const db = getFirestore(app);
            const googleProvider = new GoogleAuthProvider();
            googleProvider.setCustomParameters({ prompt: "select_account" });

            let unsubscribeMapsList = null;
            let unsubscribeCidades = null;
            let unsubscribeOrcamentos = null;
            let latestCloudMapsList = null;
            let cloudSyncStarted = false;

            function stopCloudSync() {
                cloudSyncStarted = false;
                latestCloudMapsList = null;
                if (typeof unsubscribeMapsList === "function") {
                    unsubscribeMapsList();
                    unsubscribeMapsList = null;
                }
                if (typeof unsubscribeCidades === "function") {
                    unsubscribeCidades();
                    unsubscribeCidades = null;
                }
                if (typeof unsubscribeOrcamentos === "function") {
                    unsubscribeOrcamentos();
                    unsubscribeOrcamentos = null;
                }
            }

            function ensureAuthenticated() {
                return Boolean(auth.currentUser?.uid);
            }

            function getUserMapsCollection() {
                return collection(db, USERS_COLLECTION, auth.currentUser.uid, MAPS_COLLECTION);
            }

            function getUserMapDoc(mapId) {
                return doc(db, USERS_COLLECTION, auth.currentUser.uid, MAPS_COLLECTION, mapId);
            }

            // Garante que os metadados dos mapas sejam sincronizados no espaço privado do usuário
            window.NossoMapaSalvarMapaMetaNuvem = async (meta) => {
                if (!ensureAuthenticated()) return;
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await setDoc(getUserMapDoc(meta.id), meta, { merge: true });
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao salvar metadados do mapa:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaExcluirMapaNuvem = async (mapId) => {
                if (!ensureAuthenticated()) return;
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await deleteDoc(getUserMapDoc(mapId));
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao excluir mapa:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaSalvarNuvem = async (mapId, cidadeId, dados) => {
                if (!ensureAuthenticated()) return;
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await setDoc(doc(db, USERS_COLLECTION, auth.currentUser.uid, MAPS_COLLECTION, mapId, "cidades", cidadeId), dados, { merge: true });
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao salvar cidade no Firestore:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaExcluirNuvem = async (mapId, cidadeId) => {
                if (!ensureAuthenticated()) return;
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await deleteDoc(doc(db, USERS_COLLECTION, auth.currentUser.uid, MAPS_COLLECTION, mapId, "cidades", cidadeId));
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao excluir cidade no Firestore:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaSalvarOrcamentoNuvem = async (mapId, budgetId, dados) => {
                if (!ensureAuthenticated()) return;
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await setDoc(doc(db, USERS_COLLECTION, auth.currentUser.uid, MAPS_COLLECTION, mapId, "orcamentos", budgetId), dados, { merge: true });
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao salvar orçamento no Firestore:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaExcluirOrcamentoNuvem = async (mapId, budgetId) => {
                if (!ensureAuthenticated()) return;
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await deleteDoc(doc(db, USERS_COLLECTION, auth.currentUser.uid, MAPS_COLLECTION, mapId, "orcamentos", budgetId));
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao excluir orçamento no Firestore:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaAssinarMapa = (mapId) => {
                if (!ensureAuthenticated()) return;
                if (typeof unsubscribeCidades === "function") {
                    unsubscribeCidades();
                }
                if (typeof unsubscribeOrcamentos === "function") {
                    unsubscribeOrcamentos();
                }
                const uid = auth.currentUser.uid;
                const cidadesRef = collection(db, USERS_COLLECTION, uid, MAPS_COLLECTION, mapId, "cidades");
                unsubscribeCidades = onSnapshot(cidadesRef, (snapshot) => {
                    const mudancas = snapshot.docChanges().map((change) => ({
                        type: change.type,
                        id: change.doc.id,
                        data: change.doc.data()
                    }));
                    window.NossoMapa?.aplicarDadosNuvem(mapId, mudancas);
                    window.NossoMapa?.setSyncBadge("synced");
                }, (err) => {
                    console.warn("Firestore offline/bloqueado ao ler cidades:", err);
                    window.NossoMapa?.setSyncBadge("local");
                });

                const orcamentosRef = collection(db, USERS_COLLECTION, uid, MAPS_COLLECTION, mapId, "orcamentos");
                unsubscribeOrcamentos = onSnapshot(orcamentosRef, (snapshot) => {
                    const mudancas = snapshot.docChanges().map((change) => ({
                        type: change.type,
                        id: change.doc.id,
                        data: change.doc.data()
                    }));
                    window.NossoMapa?.aplicarOrcamentosNuvem?.(mapId, mudancas);
                    window.NossoMapa?.setSyncBadge("synced");
                }, (err) => {
                    console.warn("Firestore offline/bloqueado ao ler orçamentos:", err);
                    window.NossoMapa?.setSyncBadge("local");
                });
            };

            function startCloudSync() {
                if (!ensureAuthenticated() || cloudSyncStarted) return;
                cloudSyncStarted = true;

                // Registra perfil básico do usuário no próprio documento
                setDoc(doc(db, USERS_COLLECTION, auth.currentUser.uid), {
                    email: auth.currentUser.email || null,
                    displayName: auth.currentUser.displayName || null,
                    updatedAt: serverTimestamp()
                }, { merge: true }).catch(() => {});

                unsubscribeMapsList = onSnapshot(getUserMapsCollection(), (snapshot) => {
                    if (snapshot.empty) {
                        const defaults = window.NossoMapa?.getMapsList() || [];
                        defaults.forEach(m => window.NossoMapaSalvarMapaMetaNuvem(m));
                    } else {
                        const lista = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
                        lista.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
                        latestCloudMapsList = lista;
                        window.NossoMapa?.aplicarListaMapasNuvem(lista);
                    }
                    window.NossoMapa?.setSyncBadge("synced");
                }, (err) => {
                    console.warn("Firestore offline/bloqueado ao ler mapas_lista:", err);
                    window.NossoMapa?.setSyncBadge("local");
                    if (err?.code === "permission-denied") {
                        window.NossoMapa?.onCloudPermissionDenied?.();
                    }
                });

                const activeId = window.NossoMapa?.getCurrentMapId();
                if (activeId) {
                    window.NossoMapaAssinarMapa(activeId);
                }
            }

            window.NossoMapaSincronizarTudo = () => {
                if (!ensureAuthenticated()) return;
                if (!cloudSyncStarted) {
                    startCloudSync();
                    return;
                }
                if (latestCloudMapsList) {
                    window.NossoMapa?.aplicarListaMapasNuvem(latestCloudMapsList);
                }
                const id = window.NossoMapa?.getCurrentMapId();
                if (id) window.NossoMapaAssinarMapa(id);
            };

            window.NossoMapaAuth = {
                isReady: () => true,
                getCurrentUser: () => auth.currentUser,
                loginWithEmail: (email, password) => signInWithEmailAndPassword(auth, email, password),
                registerWithEmail: async (email, password, username) => {
                    const cleanUsername = (username || "").trim();
                    const usernameLower = cleanUsername.toLowerCase();
                    if (!/^[a-zA-Z0-9._-]{3,20}$/.test(cleanUsername)) {
                        const err = new Error("Nome de usuário inválido.");
                        err.code = "app/invalid-username";
                        throw err;
                    }

                    const usernameRef = doc(db, USERNAMES_COLLECTION, usernameLower);
                    try {
                        const existing = await getDoc(usernameRef);
                        if (existing.exists()) {
                            const err = new Error("Este nome de usuário já está em uso.");
                            err.code = "app/username-taken";
                            throw err;
                        }
                    } catch (checkErr) {
                        if (checkErr?.code === "app/username-taken") throw checkErr;
                        if (checkErr?.code === "permission-denied") {
                            const err = new Error("Permissão negada ao verificar nome de usuário.");
                            err.code = "app/username-rules-missing";
                            throw err;
                        }
                        throw checkErr;
                    }

                    const cred = await createUserWithEmailAndPassword(auth, email, password);
                    try {
                        await setDoc(usernameRef, {
                            uid: cred.user.uid,
                            username: cleanUsername,
                            usernameLower,
                            createdAt: serverTimestamp()
                        });
                    } catch (reserveErr) {
                        try {
                            await deleteUser(cred.user);
                        } catch (_) {}
                        const err = new Error("Este nome de usuário já está em uso.");
                        err.code = reserveErr?.code === "permission-denied"
                            ? "app/username-taken"
                            : (reserveErr?.code || "app/username-taken");
                        throw err;
                    }

                    try {
                        await updateProfile(cred.user, { displayName: cleanUsername });
                    } catch (profileErr) {
                        console.warn("Conta criada, mas não foi possível salvar o nome:", profileErr);
                    }
                    return cred;
                },
                loginWithGoogle: async () => {
                    try {
                        return await signInWithPopup(auth, googleProvider);
                    } catch (err) {
                        if (err?.code === "auth/popup-blocked" || err?.code === "auth/operation-not-supported-in-this-environment") {
                            return signInWithRedirect(auth, googleProvider);
                        }
                        throw err;
                    }
                },
                resetPassword: (email) => sendPasswordResetEmail(auth, email),
                logout: async () => {
                    stopCloudSync();
                    await signOut(auth);
                }
            };

            // Trata retorno de login via redirect (mobile/popup bloqueado)
            getRedirectResult(auth).catch((err) => {
                console.warn("Erro no retorno do login Google:", err);
                window.NossoMapa?.onAuthError?.(err);
            });

            // Observa mudanças reais de sessão do Firebase Auth
            onAuthStateChanged(auth, (user) => {
                if (user) {
                    window.NossoMapa?.onAuthStateChanged?.(user);
                    startCloudSync();
                } else {
                    stopCloudSync();
                    window.NossoMapa?.onAuthStateChanged?.(null);
                }
            });
        } catch (err) {
            console.warn("Firebase indisponível, operando em modo offline:", err);
            window.NossoMapa?.setSyncBadge("local");
            window.NossoMapa?.onAuthUnavailable?.(err);
        }
    }

    initFirebase();
})();
