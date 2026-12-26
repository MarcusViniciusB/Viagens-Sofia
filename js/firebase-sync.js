// =====================================================================
// SINCRONIZAÇÃO EM TEMPO REAL COM FIREBASE FIRESTORE (OPCIONAL)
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
    const MAPS_COLLECTION = "mapas_lista";

    async function initFirebase() {
        try {
            const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
            const { getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");

            const app = initializeApp(firebaseConfig);
            const db = getFirestore(app);
            let unsubscribeCidades = null;
            let unsubscribeOrcamentos = null;

            // Garante que os metadados dos mapas sejam sincronizados
            window.NossoMapaSalvarMapaMetaNuvem = async (meta) => {
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await setDoc(doc(db, MAPS_COLLECTION, meta.id), meta, { merge: true });
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao salvar metadados do mapa:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaExcluirMapaNuvem = async (mapId) => {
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
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await setDoc(doc(db, MAPS_COLLECTION, mapId, "cidades", cidadeId), dados, { merge: true });
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao salvar cidade no Firestore:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaExcluirNuvem = async (mapId, cidadeId) => {
                window.NossoMapa?.setSyncBadge("saving");
                try {
                    await deleteDoc(doc(db, MAPS_COLLECTION, mapId, "cidades", cidadeId));
                    window.NossoMapa?.setSyncBadge("synced");
                } catch (err) {
                    console.error("Erro ao excluir cidade no Firestore:", err);
                    window.NossoMapa?.setSyncBadge("local");
                }
            };

            window.NossoMapaSalvarOrcamentoNuvem = async (mapId, budgetId, dados) => {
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
                if (typeof unsubscribeCidades === "function") {
                    unsubscribeCidades();
                }
                if (typeof unsubscribeOrcamentos === "function") {
                    unsubscribeOrcamentos();
                }
                const cidadesRef = collection(db, MAPS_COLLECTION, mapId, "cidades");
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

            let latestCloudMapsList = null;
            // Ouve a lista de mapas em tempo real
            onSnapshot(collection(db, MAPS_COLLECTION), (snapshot) => {
                if (snapshot.empty) {
                    // Sobe os mapas padrão iniciais se a coleção estiver vazia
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
            });

            window.NossoMapaSincronizarTudo = () => {
                if (latestCloudMapsList) {
                    window.NossoMapa?.aplicarListaMapasNuvem(latestCloudMapsList);
                }
                const id = window.NossoMapa?.getCurrentMapId();
                if (id) window.NossoMapaAssinarMapa(id);
            };

            // Assina imediatamente o mapa ativo
            const activeId = window.NossoMapa?.getCurrentMapId();
            if (activeId) {
                window.NossoMapaAssinarMapa(activeId);
            }
        } catch (err) {
            console.warn("Firebase indisponível, operando em modo local:", err);
            window.NossoMapa?.setSyncBadge("local");
        }
    }

    initFirebase();
})();
