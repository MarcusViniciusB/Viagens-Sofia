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
    const MAPS_COLLECTION = "mapas";
    const USERNAMES_COLLECTION = "usernames";

    function generateRandomInviteCode() {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let out = "";
        for (let i = 0; i < 6; i++) {
            out += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return out;
    }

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
                signOut,
                setPersistence,
                inMemoryPersistence
            } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
            const {
                getFirestore,
                collection,
                doc,
                getDoc,
                getDocs,
                setDoc,
                updateDoc,
                deleteDoc,
                onSnapshot,
                query,
                where,
                limit,
                runTransaction,
                arrayUnion,
                serverTimestamp
            } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");

            const app = initializeApp(firebaseConfig);
            const auth = getAuth(app);
            auth.languageCode = "pt-BR";
            await setPersistence(auth, inMemoryPersistence);
            const db = getFirestore(app);
            const googleProvider = new GoogleAuthProvider();
            googleProvider.setCustomParameters({ prompt: "select_account" });

            let unsubscribeMapsList = null;
            let unsubscribeCidades = null;
            let unsubscribeOrcamentos = null;
            const requestListeners = new Map(); // mapId -> unsubscribe
            const pendingRequestsByMap = new Map(); // mapId -> Array
            let latestCloudMapsList = null;
            let cloudSyncStarted = false;

            function stopRequestListeners() {
                requestListeners.forEach((unsub) => {
                    if (typeof unsub === "function") unsub();
                });
                requestListeners.clear();
                pendingRequestsByMap.clear();
                window.NossoMapa?.aplicarSolicitacoesNuvem?.([]);
            }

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
                stopRequestListeners();
            }

            function ensureAuthenticated() {
                return Boolean(auth.currentUser?.uid);
            }

            function emitAggregatedRequests() {
                const all = [];
                pendingRequestsByMap.forEach((list) => {
                    all.push(...list);
                });
                all.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
                window.NossoMapa?.aplicarSolicitacoesNuvem?.(all);
            }

            function syncRequestListeners(mapsLista) {
                if (!ensureAuthenticated()) return;
                const uid = auth.currentUser.uid;
                const ownedMaps = (mapsLista || []).filter((m) => m.ownerUid === uid);
                const ownedIds = new Set(ownedMaps.map((m) => m.id));

                // Remove listeners de mapas que não são mais do usuário
                Array.from(requestListeners.keys()).forEach((mapId) => {
                    if (!ownedIds.has(mapId)) {
                        const unsub = requestListeners.get(mapId);
                        if (typeof unsub === "function") unsub();
                        requestListeners.delete(mapId);
                        pendingRequestsByMap.delete(mapId);
                    }
                });

                // Cria listeners para mapas onde o usuário é dono
                ownedMaps.forEach((mapMeta) => {
                    if (requestListeners.has(mapMeta.id)) return;
                    const reqCol = collection(db, MAPS_COLLECTION, mapMeta.id, "solicitacoes");
                    const unsub = onSnapshot(reqCol, (snapshot) => {
                        const list = snapshot.docs
                            .map((d) => {
                                const data = d.data() || {};
                                return {
                                    id: d.id,
                                    uid: data.uid || d.id,
                                    username: data.username || data.email || "Usuário",
                                    email: data.email || "",
                                    mapId: mapMeta.id,
                                    mapName: mapMeta.name || mapMeta.id,
                                    status: data.status || "pending",
                                    createdAtMs: data.createdAt?.toMillis ? data.createdAt.toMillis() : (data.createdAtMs || 0)
                                };
                            })
                            .filter((r) => r.status === "pending");
                        pendingRequestsByMap.set(mapMeta.id, list);
                        emitAggregatedRequests();
                    }, (err) => {
                        console.warn("Erro ao ouvir solicitações do mapa", mapMeta.id, err);
                    });
                    requestListeners.set(mapMeta.id, unsub);
                });

                emitAggregatedRequests();
            }

            window.NossoMapaGerarCodigoUnico = async () => {
                for (let attempt = 0; attempt < 8; attempt++) {
                    const code = generateRandomInviteCode();
                    if (!ensureAuthenticated()) return code;
                    try {
                        const snap = await getDoc(doc(db, MAPS_COLLECTION, code));
                        if (!snap.exists()) return code;
                    } catch (_) {
                        return code;
                    }
                }
                return generateRandomInviteCode();
            };

            // Garante que os metadados dos mapas sejam sincronizados na coleção compartilhável
            window.NossoMapaSalvarMapaMetaNuvem = async (meta) => {
                if (!ensureAuthenticated()) return;
                const uid = auth.currentUser.uid;
                const username = auth.currentUser.displayName || auth.currentUser.email?.split("@")[0] || "Usuário";
                const payload = {
                    ...meta,
                    inviteCode: meta.inviteCode || meta.id,
                    ownerUid: meta.ownerUid || uid,
                    ownerUsername: meta.ownerUsername || username,
                    memberUids: Array.isArray(meta.memberUids) && meta.memberUids.length > 0 ? meta.memberUids : [uid]
                };
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await setDoc(doc(db, MAPS_COLLECTION, meta.id), payload, { merge: true });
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
                    await deleteDoc(doc(db, MAPS_COLLECTION, mapId));
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao excluir mapa:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaSalvarNuvem = async (mapId, cidadeId, dados) => {
                if (!ensureAuthenticated() || !mapId) return;
                const photosList = Array.isArray(dados?.photos) ? dados.photos : [];
                const cityRef = doc(db, MAPS_COLLECTION, mapId, "cidades", cidadeId);
                const fotosColRef = collection(db, MAPS_COLLECTION, mapId, "cidades", cidadeId, "fotos");

                window.NossoMapa?.setSyncBadge("saving");
                try {
                    // Salva cada foto em um documento próprio na subcoleção /fotos (1 MB por foto)
                    const activePhotoIds = new Set();
                    for (let i = 0; i < photosList.length; i++) {
                        const ph = photosList[i];
                        if (!ph || !ph.url) continue;
                        const pid = ph.id || `ph_${cidadeId}_${i}_${ph.createdAt || Date.now()}`;
                        if (!ph.id) ph.id = pid;
                        activePhotoIds.add(pid);
                        const photoPayload = {
                            id: pid,
                            url: ph.url,
                            caption: ph.caption || "",
                            date: ph.date || "",
                            isPublic: Boolean(ph.isPublic),
                            ownerUid: ph.ownerUid || null,
                            ownerEmail: ph.ownerEmail || null,
                            createdAt: ph.createdAt || Date.now(),
                            order: i
                        };
                        await setDoc(doc(fotosColRef, pid), photoPayload, { merge: true });
                    }

                    // Remove da subcoleção fotos que foram excluídas pelo usuário
                    const existingFotosSnap = await getDocs(fotosColRef);
                    for (const fDoc of existingFotosSnap.docs) {
                        if (!activePhotoIds.has(fDoc.id)) {
                            await deleteDoc(doc(fotosColRef, fDoc.id));
                        }
                    }

                    const cityDocPayload = {
                        ...dados,
                        photos: [],
                        photosInSubcollection: true,
                        photosCount: activePhotoIds.size
                    };
                    await setDoc(cityRef, cityDocPayload, { merge: true });
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    if (err?.code === "permission-denied") {
                        // Fallback caso as regras da subcoleção /fotos ainda não tenham sido publicadas
                        const approxSize = JSON.stringify(dados || {}).length;
                        if (approxSize <= 980000) {
                            try {
                                await setDoc(cityRef, dados, { merge: true });
                                window.NossoMapa?.setSyncBadge("synced");
                                return;
                            } catch (_) {}
                        }
                        if (typeof showToast === "function") {
                            showToast("⚠️ Publique o arquivo firestore.rules no Firebase para liberar fotos em alta qualidade.");
                        }
                    }
                    console.error("Erro ao salvar cidade/fotos no Firestore:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaExcluirNuvem = async (mapId, cidadeId) => {
                if (!ensureAuthenticated() || !mapId) return;
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    const fotosColRef = collection(db, MAPS_COLLECTION, mapId, "cidades", cidadeId, "fotos");
                    const fotosSnap = await getDocs(fotosColRef).catch(() => null);
                    if (fotosSnap) {
                        for (const fDoc of fotosSnap.docs) {
                            await deleteDoc(doc(fotosColRef, fDoc.id));
                        }
                    }
                    await deleteDoc(doc(db, MAPS_COLLECTION, mapId, "cidades", cidadeId));
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao excluir cidade no Firestore:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaSalvarOrcamentoNuvem = async (mapId, budgetId, dados) => {
                if (!ensureAuthenticated() || !mapId) return;
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await setDoc(doc(db, MAPS_COLLECTION, mapId, "orcamentos", budgetId), dados, { merge: true });
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao salvar orçamento no Firestore:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaExcluirOrcamentoNuvem = async (mapId, budgetId) => {
                if (!ensureAuthenticated() || !mapId) return;
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await deleteDoc(doc(db, MAPS_COLLECTION, mapId, "orcamentos", budgetId));
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao excluir orçamento no Firestore:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaAssinarMapa = (mapId) => {
                if (!ensureAuthenticated() || !mapId) return;
                if (typeof unsubscribeCidades === "function") {
                    unsubscribeCidades();
                }
                if (typeof unsubscribeOrcamentos === "function") {
                    unsubscribeOrcamentos();
                }
                const cidadesRef = collection(db, MAPS_COLLECTION, mapId, "cidades");
                unsubscribeCidades = onSnapshot(cidadesRef, async (snapshot) => {
                    const mudancas = await Promise.all(snapshot.docChanges().map(async (change) => {
                        const data = change.doc.data() || {};
                        if (change.type !== "removed" && data.photosInSubcollection) {
                            try {
                                const fotosSnap = await getDocs(collection(db, MAPS_COLLECTION, mapId, "cidades", change.doc.id, "fotos"));
                                const subPhotos = fotosSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
                                subPhotos.sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || (a.createdAt || 0) - (b.createdAt || 0));
                                data.photos = subPhotos;
                            } catch (subErr) {
                                console.warn("Erro ao carregar subcoleção de fotos:", subErr);
                            }
                        }
                        return {
                            type: change.type,
                            id: change.doc.id,
                            data
                        };
                    }));
                    window.NossoMapa?.aplicarDadosNuvem(mapId, mudancas);
                    window.NossoMapa?.setSyncBadge("synced");
                }, (err) => {
                    console.warn("Firestore offline/bloqueado ao ler cidades:", err);
                    window.NossoMapa?.setSyncBadge("local");
                });

                const orcamentosRef = collection(db, MAPS_COLLECTION, mapId, "orcamentos");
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

            window.NossoMapaConvites = {
                requestJoinMap: async (codeRaw) => {
                    if (!ensureAuthenticated()) {
                        const err = new Error("Faça login para entrar em um mapa.");
                        err.code = "app/auth-required";
                        throw err;
                    }
                    const code = (codeRaw || "").trim().toUpperCase();
                    if (!/^[A-Z0-9]{6}$/.test(code)) {
                        const err = new Error("Código inválido.");
                        err.code = "app/invalid-map-code";
                        throw err;
                    }
                    const mapSnap = await getDoc(doc(db, MAPS_COLLECTION, code));
                    if (!mapSnap.exists()) {
                        const err = new Error("Mapa não encontrado.");
                        err.code = "app/map-not-found";
                        throw err;
                    }
                    const mapData = mapSnap.data() || {};
                    const uid = auth.currentUser.uid;
                    if (Array.isArray(mapData.memberUids) && mapData.memberUids.includes(uid)) {
                        const err = new Error("Você já participa deste mapa.");
                        err.code = "app/already-map-member";
                        throw err;
                    }
                    const username = auth.currentUser.displayName || auth.currentUser.email?.split("@")[0] || "Usuário";
                    await setDoc(doc(db, MAPS_COLLECTION, code, "solicitacoes", uid), {
                        uid,
                        username,
                        email: auth.currentUser.email || "",
                        mapId: code,
                        mapName: mapData.name || code,
                        status: "pending",
                        createdAt: serverTimestamp(),
                        createdAtMs: Date.now()
                    });
                    return { mapId: code, mapName: mapData.name || code };
                },
                acceptJoinRequest: async (mapId, requesterUid, requesterInfo) => {
                    if (!ensureAuthenticated()) return;
                    const mapRef = doc(db, MAPS_COLLECTION, mapId);
                    await updateDoc(mapRef, {
                        memberUids: arrayUnion(requesterUid),
                        [`members.${requesterUid}`]: {
                            uid: requesterUid,
                            username: requesterInfo?.username || "Usuário",
                            email: requesterInfo?.email || "",
                            role: "editor",
                            joinedAt: Date.now()
                        }
                    });
                    await deleteDoc(doc(db, MAPS_COLLECTION, mapId, "solicitacoes", requesterUid));
                },
                rejectJoinRequest: async (mapId, requesterUid) => {
                    if (!ensureAuthenticated()) return;
                    await deleteDoc(doc(db, MAPS_COLLECTION, mapId, "solicitacoes", requesterUid));
                }
            };

            window.NossoMapaAdmin = {
                isAdminUser: (user = auth.currentUser) => {
                    if (!user) return false;
                    return (user.displayName || "").trim().toLowerCase() === "admin";
                },
                checkIsAdmin: async (user = auth.currentUser) => {
                    if (!user) return false;
                    if ((user.displayName || "").trim().toLowerCase() === "admin") return true;
                    try {
                        const snap = await getDoc(doc(db, USERNAMES_COLLECTION, "admin"));
                        return snap.exists() && snap.data()?.uid === user.uid;
                    } catch (_) {
                        return false;
                    }
                },
                fetchMetrics: async () => {
                    if (!ensureAuthenticated()) {
                        throw new Error("Usuário não autenticado.");
                    }
                    const warnings = [];
                    const [usersRes, usernamesRes, mapsRes] = await Promise.allSettled([
                        getDocs(collection(db, USERS_COLLECTION)),
                        getDocs(collection(db, USERNAMES_COLLECTION)),
                        getDocs(collection(db, MAPS_COLLECTION))
                    ]);

                    if (usersRes.status === "rejected") warnings.push("usuarios");
                    if (usernamesRes.status === "rejected") warnings.push("usernames");
                    if (mapsRes.status === "rejected") warnings.push("mapas");

                    const users = usersRes.status === "fulfilled"
                        ? usersRes.value.docs.map((d) => ({ id: d.id, ...d.data() }))
                        : [];
                    const usernames = usernamesRes.status === "fulfilled"
                        ? usernamesRes.value.docs.map((d) => ({ id: d.id, ...d.data() }))
                        : [];
                    const mapsRaw = mapsRes.status === "fulfilled"
                        ? mapsRes.value.docs.map((d) => ({ id: d.id, ...d.data() }))
                        : [];

                    let totalCitiesMarked = 0;
                    let totalVisited = 0;
                    let totalWishlist = 0;
                    let totalPhotos = 0;
                    let totalPhotoBytes = 0;
                    let totalBudgets = 0;

                    const maps = await Promise.all(mapsRaw.map(async (m) => {
                        const [citiesRes, budgetsRes] = await Promise.allSettled([
                            getDocs(collection(db, MAPS_COLLECTION, m.id, "cidades")),
                            getDocs(collection(db, MAPS_COLLECTION, m.id, "orcamentos"))
                        ]);
                        const citiesDocs = citiesRes.status === "fulfilled" ? citiesRes.value.docs : [];
                        const budgetsSize = budgetsRes.status === "fulfilled" ? budgetsRes.value.size : 0;

                        let mapVisited = 0;
                        let mapWishlist = 0;
                        let mapPhotos = 0;
                        citiesDocs.forEach((cd) => {
                            const c = cd.data() || {};
                            if (c.status === "visited") mapVisited++;
                            else if (c.status === "wishlist") mapWishlist++;
                            if (Array.isArray(c.photos)) {
                                mapPhotos += c.photos.length;
                                c.photos.forEach((p) => {
                                    if (typeof p?.url === "string") totalPhotoBytes += p.url.length;
                                });
                            }
                        });

                        totalCitiesMarked += citiesDocs.length;
                        totalVisited += mapVisited;
                        totalWishlist += mapWishlist;
                        totalPhotos += mapPhotos;
                        totalBudgets += budgetsSize;

                        return {
                            id: m.id,
                            inviteCode: m.inviteCode || m.id,
                            name: m.name || m.id,
                            emoji: m.emoji || "🗺️",
                            ownerUsername: m.ownerUsername || "—",
                            membersCount: Array.isArray(m.memberUids) ? m.memberUids.length : 0,
                            citiesCount: citiesDocs.length,
                            visitedCount: mapVisited,
                            photosCount: mapPhotos,
                            budgetsCount: budgetsSize
                        };
                    }));

                    const usernameByUid = new Map();
                    usernames.forEach((u) => {
                        if (u?.uid) {
                            usernameByUid.set(u.uid, u.username || u.id);
                        }
                    });

                    return {
                        warnings,
                        usersCount: users.length,
                        usernamesCount: usernames.length,
                        mapsCount: maps.length,
                        totalCitiesMarked,
                        totalVisited,
                        totalWishlist,
                        totalPhotos,
                        totalPhotoMB: Number((totalPhotoBytes / (1024 * 1024)).toFixed(2)),
                        totalBudgets,
                        users: users.map((u) => ({
                            ...u,
                            displayName: (u.displayName && !u.displayName.includes("@"))
                                ? u.displayName
                                : (usernameByUid.get(u.id) || u.displayName || "—"),
                            isPremium: Boolean(u.isPremium)
                        })),
                        usernames,
                        maps
                    };
                },
                setUserPremium: async (targetUid, isPremium) => {
                    if (!ensureAuthenticated() || !targetUid) {
                        throw new Error("Usuário não autenticado.");
                    }
                    await setDoc(doc(db, USERS_COLLECTION, targetUid), {
                        isPremium: Boolean(isPremium),
                        updatedAt: serverTimestamp()
                    }, { merge: true });
                    return Boolean(isPremium);
                }
            };

            let resolvedCurrentUsername = "";

            async function resolveCurrentUsername() {
                if (!auth.currentUser) return "";
                const raw = (auth.currentUser.displayName || "").trim();
                if (raw && !raw.includes("@")) {
                    resolvedCurrentUsername = raw;
                    return raw;
                }
                if (resolvedCurrentUsername) return resolvedCurrentUsername;
                try {
                    const uq = query(
                        collection(db, USERNAMES_COLLECTION),
                        where("uid", "==", auth.currentUser.uid),
                        limit(1)
                    );
                    const usnap = await getDocs(uq);
                    if (!usnap.empty) {
                        const d = usnap.docs[0].data();
                        const uname = (d?.username || usnap.docs[0].id || "").trim();
                        if (uname) {
                            resolvedCurrentUsername = uname;
                            updateProfile(auth.currentUser, { displayName: uname }).catch(() => {});
                            return uname;
                        }
                    }
                } catch (_) {}
                return "";
            }

            function startCloudSync() {
                if (!ensureAuthenticated() || cloudSyncStarted) return;
                cloudSyncStarted = true;

                // Registra perfil básico do usuário e inicializa isPremium: false se ainda não existir
                const userDocRef = doc(db, USERS_COLLECTION, auth.currentUser.uid);
                Promise.all([getDoc(userDocRef), resolveCurrentUsername()]).then(([snap, resolvedName]) => {
                    const existing = snap.exists() ? snap.data() : null;
                    const hasPremiumField = existing && typeof existing.isPremium === "boolean";
                    const premiumFlag = hasPremiumField ? existing.isPremium : false;

                    if (typeof isCurrentUserPremium !== "undefined") {
                        isCurrentUserPremium = premiumFlag;
                    }
                    window.NossoMapa?.onPremiumStatusChanged?.(premiumFlag);

                    const profilePayload = {
                        email: auth.currentUser.email || null,
                        displayName: resolvedName || auth.currentUser.displayName || null,
                        updatedAt: serverTimestamp()
                    };
                    if (!hasPremiumField) {
                        profilePayload.isPremium = false;
                    }
                    return setDoc(userDocRef, profilePayload, { merge: true });
                }).catch(() => {});

                const q = query(
                    collection(db, MAPS_COLLECTION),
                    where("memberUids", "array-contains", auth.currentUser.uid)
                );

                unsubscribeMapsList = onSnapshot(q, (snapshot) => {
                    if (snapshot.empty) {
                        latestCloudMapsList = [];
                        syncRequestListeners([]);
                        window.NossoMapa?.aplicarListaMapasNuvem([]);
                    } else {
                        const lista = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
                        lista.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
                        latestCloudMapsList = lista;
                        syncRequestListeners(lista);
                        window.NossoMapa?.aplicarListaMapasNuvem(lista);
                    }
                    window.NossoMapa?.setSyncBadge("synced");
                }, (err) => {
                    console.warn("Firestore offline/bloqueado ao ler mapas:", err);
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
                        window.NossoMapa?.onAuthStateChanged?.(cred.user);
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

            const PUBLIC_PHOTOS_COLLECTION = "fotos_publicas";
            const CITY_RATINGS_COLLECTION = "avaliacoes_cidades";

            window.NossoMapaCommunity = {
                publishPhoto: async ({ photoId, placeId, state, url, caption }) => {
                    if (!auth.currentUser) throw new Error("auth-required");
                    const resolved = await resolveCurrentUsername();
                    const rawName = (resolved || auth.currentUser.displayName || "").trim();
                    const authorName = rawName && !rawName.includes("@") ? rawName : "Viajante";
                    await setDoc(doc(db, PUBLIC_PHOTOS_COLLECTION, photoId), {
                        photoId,
                        placeId,
                        state: state || "MG",
                        url,
                        caption: (caption || "").trim(),
                        authorUid: auth.currentUser.uid,
                        authorName,
                        likedBy: [],
                        likesCount: 0,
                        commentsCount: 0,
                        createdAt: serverTimestamp()
                    });
                    return true;
                },
                unpublishPhoto: async (photoId) => {
                    if (!auth.currentUser) throw new Error("auth-required");
                    await deleteDoc(doc(db, PUBLIC_PHOTOS_COLLECTION, photoId));
                    return true;
                },
                updatePublicPhotoCaption: async (photoId, caption) => {
                    if (!auth.currentUser) return false;
                    try {
                        await updateDoc(doc(db, PUBLIC_PHOTOS_COLLECTION, photoId), {
                            caption: (caption || "").trim()
                        });
                        return true;
                    } catch (_) {
                        return false;
                    }
                },
                togglePhotoLike: async (photoId) => {
                    if (!auth.currentUser || !photoId) throw new Error("auth-required");
                    const uid = auth.currentUser.uid;
                    const ref = doc(db, PUBLIC_PHOTOS_COLLECTION, photoId);
                    return await runTransaction(db, async (tx) => {
                        const snap = await tx.get(ref);
                        if (!snap.exists()) throw new Error("photo-not-found");
                        const data = snap.data() || {};
                        const prevLiked = Array.isArray(data.likedBy) ? data.likedBy : [];
                        const already = prevLiked.includes(uid);
                        const nextLiked = already
                            ? prevLiked.filter((id) => id !== uid)
                            : [...prevLiked, uid];
                        tx.update(ref, {
                            likedBy: nextLiked,
                            likesCount: nextLiked.length
                        });
                        return {
                            liked: !already,
                            likedBy: nextLiked,
                            likesCount: nextLiked.length
                        };
                    });
                },
                fetchPublicPhotos: async (placeId) => {
                    if (!auth.currentUser || !placeId) return [];
                    const q = query(
                        collection(db, PUBLIC_PHOTOS_COLLECTION),
                        where("placeId", "==", placeId),
                        limit(30)
                    );
                    const snap = await getDocs(q);
                    const list = [];
                    snap.forEach((d) => {
                        const data = d.data();
                        if (data && data.url) {
                            const createdMs = typeof data.createdAt?.toMillis === "function"
                                ? data.createdAt.toMillis()
                                : (data.createdAt || 0);
                            const likedBy = Array.isArray(data.likedBy) ? data.likedBy : [];
                            list.push({
                                id: d.id,
                                ...data,
                                likedBy,
                                likesCount: typeof data.likesCount === "number" ? data.likesCount : likedBy.length,
                                commentsCount: typeof data.commentsCount === "number" ? data.commentsCount : 0,
                                createdMs
                            });
                        }
                    });
                    list.sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0));
                    return list;
                },
                fetchCommunityFeed: async (maxItems = 60) => {
                    if (!auth.currentUser) return [];
                    const q = query(
                        collection(db, PUBLIC_PHOTOS_COLLECTION),
                        limit(maxItems)
                    );
                    const snap = await getDocs(q);
                    const list = [];
                    snap.forEach((d) => {
                        const data = d.data();
                        if (data && data.url) {
                            const createdMs = typeof data.createdAt?.toMillis === "function"
                                ? data.createdAt.toMillis()
                                : (data.createdAt || 0);
                            const likedBy = Array.isArray(data.likedBy) ? data.likedBy : [];
                            list.push({
                                id: d.id,
                                ...data,
                                likedBy,
                                likesCount: typeof data.likesCount === "number" ? data.likesCount : likedBy.length,
                                commentsCount: typeof data.commentsCount === "number" ? data.commentsCount : 0,
                                createdMs
                            });
                        }
                    });
                    list.sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0));
                    return list;
                },
                fetchPhotoComments: async (photoId, maxItems = 50) => {
                    if (!auth.currentUser || !photoId) return [];
                    const q = query(
                        collection(db, PUBLIC_PHOTOS_COLLECTION, photoId, "comentarios"),
                        limit(maxItems)
                    );
                    const snap = await getDocs(q);
                    const list = [];
                    snap.forEach((d) => {
                        const data = d.data();
                        if (data && data.text) {
                            const createdMs = typeof data.createdAt?.toMillis === "function"
                                ? data.createdAt.toMillis()
                                : (data.createdAt || 0);
                            list.push({
                                id: d.id,
                                ...data,
                                createdMs
                            });
                        }
                    });
                    list.sort((a, b) => (a.createdMs || 0) - (b.createdMs || 0));
                    return list;
                },
                addPhotoComment: async (photoId, text) => {
                    if (!auth.currentUser || !photoId) throw new Error("auth-required");
                    const cleanText = String(text || "").trim().slice(0, 300);
                    if (!cleanText) throw new Error("empty-comment");

                    const resolved = await resolveCurrentUsername();
                    const rawName = (resolved || auth.currentUser.displayName || "").trim();
                    const authorName = rawName && !rawName.includes("@") ? rawName : "Viajante";
                    const photoRef = doc(db, PUBLIC_PHOTOS_COLLECTION, photoId);
                    const commentRef = doc(collection(db, PUBLIC_PHOTOS_COLLECTION, photoId, "comentarios"));

                    return await runTransaction(db, async (tx) => {
                        const snap = await tx.get(photoRef);
                        if (!snap.exists()) throw new Error("photo-not-found");
                        const prevCount = typeof snap.data()?.commentsCount === "number" ? snap.data().commentsCount : 0;
                        const nextCount = prevCount + 1;
                        tx.set(commentRef, {
                            authorUid: auth.currentUser.uid,
                            authorName,
                            text: cleanText,
                            createdAt: serverTimestamp()
                        });
                        tx.update(photoRef, { commentsCount: nextCount });
                        return {
                            comment: {
                                id: commentRef.id,
                                authorUid: auth.currentUser.uid,
                                authorName,
                                text: cleanText,
                                createdMs: Date.now()
                            },
                            commentsCount: nextCount
                        };
                    });
                },
                deletePhotoComment: async (photoId, commentId) => {
                    if (!auth.currentUser || !photoId || !commentId) throw new Error("auth-required");
                    const photoRef = doc(db, PUBLIC_PHOTOS_COLLECTION, photoId);
                    const commentRef = doc(db, PUBLIC_PHOTOS_COLLECTION, photoId, "comentarios", commentId);
                    return await runTransaction(db, async (tx) => {
                        const [photoSnap, commentSnap] = await Promise.all([
                            tx.get(photoRef),
                            tx.get(commentRef)
                        ]);
                        if (!commentSnap.exists()) return { commentsCount: photoSnap.exists() ? (photoSnap.data()?.commentsCount || 0) : 0 };
                        tx.delete(commentRef);
                        const prevCount = photoSnap.exists() && typeof photoSnap.data()?.commentsCount === "number"
                            ? photoSnap.data().commentsCount
                            : 1;
                        const nextCount = Math.max(0, prevCount - 1);
                        if (photoSnap.exists()) {
                            tx.update(photoRef, { commentsCount: nextCount });
                        }
                        return { commentsCount: nextCount };
                    });
                },
                fetchPublicPhotosByAuthor: async (authorUid, maxItems = 40) => {
                    if (!auth.currentUser || !authorUid) return [];
                    const q = query(
                        collection(db, PUBLIC_PHOTOS_COLLECTION),
                        where("authorUid", "==", authorUid),
                        limit(maxItems)
                    );
                    const snap = await getDocs(q);
                    const list = [];
                    snap.forEach((d) => {
                        const data = d.data();
                        if (data && data.url) {
                            const createdMs = typeof data.createdAt?.toMillis === "function"
                                ? data.createdAt.toMillis()
                                : (data.createdAt || 0);
                            const likedBy = Array.isArray(data.likedBy) ? data.likedBy : [];
                            list.push({
                                id: d.id,
                                ...data,
                                likedBy,
                                likesCount: typeof data.likesCount === "number" ? data.likesCount : likedBy.length,
                                createdMs
                            });
                        }
                    });
                    list.sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0));
                    return list;
                },
                submitCityRating: async (placeId, newRating) => {
                    if (!auth.currentUser || !placeId) return null;
                    const uid = auth.currentUser.uid;
                    const summaryRef = doc(db, CITY_RATINGS_COLLECTION, placeId);
                    const voteRef = doc(db, CITY_RATINGS_COLLECTION, placeId, "votos", uid);

                    return await runTransaction(db, async (tx) => {
                        const [summarySnap, voteSnap] = await Promise.all([
                            tx.get(summaryRef),
                            tx.get(voteRef)
                        ]);

                        const prevSum = summarySnap.exists() ? Number(summarySnap.data().sum || 0) : 0;
                        const prevCount = summarySnap.exists() ? Number(summarySnap.data().count || 0) : 0;
                        const prevVote = voteSnap.exists() ? Number(voteSnap.data().rating || 0) : 0;

                        let nextSum = prevSum - prevVote;
                        let nextCount = prevCount - (prevVote > 0 ? 1 : 0);

                        if (newRating > 0) {
                            nextSum += newRating;
                            nextCount += 1;
                            tx.set(voteRef, {
                                rating: newRating,
                                updatedAt: serverTimestamp()
                            });
                        } else if (voteSnap.exists()) {
                            tx.delete(voteRef);
                        }

                        nextSum = Math.max(0, nextSum);
                        nextCount = Math.max(0, nextCount);
                        const avg = nextCount > 0 ? Number((nextSum / nextCount).toFixed(2)) : 0;

                        tx.set(summaryRef, {
                            sum: nextSum,
                            count: nextCount,
                            avg,
                            updatedAt: serverTimestamp()
                        }, { merge: true });

                        return { avg, count: nextCount, myRating: newRating };
                    });
                },
                fetchCityRating: async (placeId) => {
                    if (!auth.currentUser || !placeId) return { avg: 0, count: 0 };
                    const snap = await getDoc(doc(db, CITY_RATINGS_COLLECTION, placeId));
                    if (!snap.exists()) return { avg: 0, count: 0 };
                    const d = snap.data();
                    return {
                        avg: Number(d.avg || 0),
                        count: Number(d.count || 0)
                    };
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
