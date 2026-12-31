// ==========================================================================
// TRIVIA FANA - MÓDULO MULTIJUGADOR ONLINE (FIREBASE REALTIME DATABASE)
// ==========================================================================

class MultiplayerManager {
    constructor() {
        this.currentMode = 'local'; // 'local' | 'online'
        this.onlineTab = 'create';  // 'create' | 'join' | 'waiting'
        this.roomCode = '';
        this.myPlayerId = '';
        this.isHost = false;
        this.playerName = 'Cami';
        this.hostClubId = (typeof CLUBS_LIST !== 'undefined' && CLUBS_LIST[0]) ? CLUBS_LIST[0].id : 'boca';
        this.guestClubId = (typeof CLUBS_LIST !== 'undefined' && CLUBS_LIST[1]) ? CLUBS_LIST[1].id : 'river';
        this.selectedTopics = (typeof DEFAULT_FANA_CATEGORIES !== 'undefined')
            ? [...DEFAULT_FANA_CATEGORIES]
            : ['historia', 'idolos', 'clasicos', 'mistica', 'datos'];
        this.targetPlayers = 2;
        this.playersInRoom = [];
        this.roomRef = null;
        this.isOnlineGameActive = false;
        this.lastHandledRollTimestamp = 0;
        this.lastHandledQuestionTimestamp = 0;
        this.lastHandledAnswerTimestamp = 0;

        this.initDOM();
        this.bindEvents();
        this.renderClubSelectors();
        this.renderOnlineTopicsGrid();
        this.checkURLParams();
        this.loadStoredFirebaseConfig();
    }

    initDOM() {
        // Mode buttons
        this.btnConnLocal = document.getElementById('btn-conn-local');
        this.btnConnOnline = document.getElementById('btn-conn-online');
        this.localContainer = document.getElementById('local-setup-container');
        this.onlineContainer = document.getElementById('online-setup-container');

        // Sub tabs
        this.tabCreateRoom = document.getElementById('tab-create-room');
        this.tabJoinRoom = document.getElementById('tab-join-room');
        this.panelCreateRoom = document.getElementById('panel-create-room');
        this.panelJoinRoom = document.getElementById('panel-join-room');
        this.panelWaitingRoom = document.getElementById('panel-waiting-room');

        // Host Inputs
        this.hostNameInput = document.getElementById('host-player-name');
        this.hostClubSelector = document.getElementById('host-club-selector');
        this.onlineTopicsGrid = document.getElementById('online-topics-grid');
        this.onlineTopicsCounter = document.getElementById('online-topics-counter');
        this.btnDoCreateRoom = document.getElementById('btn-do-create-room');

        // Guest Inputs
        this.joinCodeInput = document.getElementById('join-room-code-input');
        this.guestNameInput = document.getElementById('guest-player-name');
        this.guestClubSelector = document.getElementById('guest-club-selector');
        this.btnDoJoinRoom = document.getElementById('btn-do-join-room');

        // Waiting Room Elements
        this.displayRoomCode = document.getElementById('display-room-code');
        this.btnCopyLink = document.getElementById('btn-copy-room-link');
        this.copyBtnText = document.getElementById('copy-btn-text');
        this.btnShareWhatsApp = document.getElementById('btn-share-whatsapp');
        this.waitingCount = document.getElementById('waiting-count');
        this.waitingTopicsBadges = document.getElementById('waiting-topics-badges');
        this.waitingPlayersGrid = document.getElementById('waiting-players-grid');
        this.btnStartOnlineGame = document.getElementById('btn-start-online-game');
        this.btnLeaveRoom = document.getElementById('btn-leave-room');
        this.waitingRoomNotice = document.getElementById('waiting-room-notice');

        // Firebase Config Modal Elements
        this.firebaseModal = document.getElementById('firebase-config-modal');
        this.btnOpenFirebaseModal = document.getElementById('btn-open-firebase-modal');
        this.btnCloseFirebaseModal = document.getElementById('btn-close-firebase-modal');
        this.btnSaveFirebaseConfig = document.getElementById('btn-save-firebase-config');
        this.firebaseInputApiKey = document.getElementById('firebase-input-api-key');
        this.firebaseInputDbUrl = document.getElementById('firebase-input-db-url');
        this.firebaseInputProjectId = document.getElementById('firebase-input-project-id');
        this.firebaseStatusBadge = document.getElementById('firebase-status-badge');
    }

    bindEvents() {
        if (!this.btnConnLocal || !this.btnConnOnline) return;

        // 1. Selector Local vs Online
        this.btnConnLocal.addEventListener('click', () => this.switchMode('local'));
        this.btnConnOnline.addEventListener('click', () => this.switchMode('online'));

        // 2. Sub tabs: Crear vs Unirse
        if (this.tabCreateRoom) {
            this.tabCreateRoom.addEventListener('click', () => this.switchOnlineTab('create'));
        }
        if (this.tabJoinRoom) {
            this.tabJoinRoom.addEventListener('click', () => this.switchOnlineTab('join'));
        }

        // 3. Cantidad de Participantes Online (2, 3 o 4)
        document.querySelectorAll('.online-count-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.online-count-btn').forEach(b => {
                    b.classList.remove('active', 'border-2', 'border-indigo-600', 'bg-indigo-50', 'text-indigo-700', 'font-black', 'shadow-xs');
                    b.classList.add('border', 'border-slate-200', 'bg-white', 'text-slate-700', 'font-bold');
                });
                btn.classList.add('active', 'border-2', 'border-indigo-600', 'bg-indigo-50', 'text-indigo-700', 'font-black', 'shadow-xs');
                btn.classList.remove('border', 'border-slate-200', 'bg-white', 'text-slate-700', 'font-bold');
                this.targetPlayers = parseInt(btn.dataset.count, 10) || 2;
                console.log(`👥 Cantidad de jugadores online seleccionada: ${this.targetPlayers}`);
            });
        });

        // 6. Botón Crear Sala
        if (this.btnDoCreateRoom) {
            this.btnDoCreateRoom.addEventListener('click', () => this.handleCreateRoom());
        }

        // 7. Botón Unirse a Sala
        if (this.btnDoJoinRoom) {
            this.btnDoJoinRoom.addEventListener('click', () => this.handleJoinRoom());
        }

        // Auto-uppercase en código de sala
        if (this.joinCodeInput) {
            this.joinCodeInput.addEventListener('input', (e) => {
                e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
            });
            this.joinCodeInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') this.handleJoinRoom();
            });
        }

        // 8. Botón Copiar Enlace
        if (this.btnCopyLink) {
            this.btnCopyLink.addEventListener('click', () => this.copyInviteLink());
        }

        // 9. Salir de la sala
        if (this.btnLeaveRoom) {
            this.btnLeaveRoom.addEventListener('click', () => this.leaveRoom());
        }

        // 10. Comenzar Partida Online (Anfitrión)
        if (this.btnStartOnlineGame) {
            this.btnStartOnlineGame.addEventListener('click', () => this.startOnlineGame());
        }

        // 11. Modal de Configuración Firebase
        if (this.btnOpenFirebaseModal) {
            this.btnOpenFirebaseModal.addEventListener('click', () => this.openFirebaseModal());
        }
        if (this.btnCloseFirebaseModal) {
            this.btnCloseFirebaseModal.addEventListener('click', () => this.closeFirebaseModal());
        }
        if (this.btnSaveFirebaseConfig) {
            this.btnSaveFirebaseConfig.addEventListener('click', () => this.saveFirebaseConfig());
        }
    }

    loadStoredFirebaseConfig() {
        const stored = localStorage.getItem('trivia_fana_firebase_config');
        if (stored) {
            try {
                const conf = JSON.parse(stored);
                if (conf.apiKey && conf.databaseURL) {
                    if (typeof firebase !== 'undefined' && (!window.realtimeDb || !isFirebaseConfigured())) {
                        try {
                            if (firebase.apps.length === 0) {
                                window.firebaseApp = firebase.initializeApp(conf);
                            }
                            window.realtimeDb = firebase.database();
                            console.log("🟢 Firebase cargado desde localStorage.");
                        } catch (e) {
                            console.warn("Error cargando config de localStorage:", e);
                        }
                    }
                }
            } catch (e) {}
        }
        this.updateFirebaseStatusBadge();
    }

    updateFirebaseStatusBadge() {
        if (!this.firebaseStatusBadge) return;
        const ready = typeof realtimeDb !== 'undefined' && realtimeDb !== null;
        if (ready) {
            this.firebaseStatusBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black';
            this.firebaseStatusBadge.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-500"></span> <span>Servidor Firebase: Conectado</span>';
        } else {
            this.firebaseStatusBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-black cursor-pointer hover:bg-amber-200 transition-colors';
            this.firebaseStatusBadge.innerHTML = '<span class="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span> <span>Configurar Firebase (Clic acá)</span>';
            this.firebaseStatusBadge.onclick = () => this.openFirebaseModal();
        }
    }

    openFirebaseModal() {
        if (!this.firebaseModal) return;
        this.firebaseModal.classList.remove('hidden');
        this.firebaseModal.classList.add('flex');

        // Prellenar si hay algo guardado
        const stored = localStorage.getItem('trivia_fana_firebase_config');
        if (stored) {
            try {
                const conf = JSON.parse(stored);
                if (this.firebaseInputApiKey) this.firebaseInputApiKey.value = conf.apiKey || '';
                if (this.firebaseInputDbUrl) this.firebaseInputDbUrl.value = conf.databaseURL || '';
                if (this.firebaseInputProjectId) this.firebaseInputProjectId.value = conf.projectId || '';
            } catch (e) {}
        }
    }

    closeFirebaseModal() {
        if (!this.firebaseModal) return;
        this.firebaseModal.classList.add('hidden');
        this.firebaseModal.classList.remove('flex');
    }

    saveFirebaseConfig() {
        const apiKey = this.firebaseInputApiKey ? this.firebaseInputApiKey.value.trim() : '';
        const dbUrl = this.firebaseInputDbUrl ? this.firebaseInputDbUrl.value.trim() : '';
        const projId = this.firebaseInputProjectId ? this.firebaseInputProjectId.value.trim() : '';

        if (!apiKey || !dbUrl) {
            alert('Por favor ingresá al menos la API Key y la Database URL de tu proyecto de Firebase.');
            return;
        }

        const config = {
            apiKey: apiKey,
            authDomain: `${projId || 'trivia-fana'}.firebaseapp.com`,
            databaseURL: dbUrl,
            projectId: projId || 'trivia-fana',
            storageBucket: `${projId || 'trivia-fana'}.appspot.com`
        };

        localStorage.setItem('trivia_fana_firebase_config', JSON.stringify(config));

        try {
            if (typeof firebase !== 'undefined') {
                if (firebase.apps.length > 0) {
                    firebase.app().delete().then(() => {
                        window.firebaseApp = firebase.initializeApp(config);
                        window.realtimeDb = firebase.database();
                        this.updateFirebaseStatusBadge();
                        this.closeFirebaseModal();
                        alert('¡Configuración guardada y Firebase conectado exitosamente! 🎉');
                    });
                    return;
                } else {
                    window.firebaseApp = firebase.initializeApp(config);
                    window.realtimeDb = firebase.database();
                    this.updateFirebaseStatusBadge();
                    this.closeFirebaseModal();
                    alert('¡Configuración guardada y Firebase conectado exitosamente! 🎉');
                    return;
                }
            }
        } catch (err) {
            alert('Error al conectar con Firebase: ' + err.message);
        }
    }

    switchMode(mode) {
        this.currentMode = mode;
        const titleLocal = document.getElementById('title-conn-local');
        const titleOnline = document.getElementById('title-conn-online');

        if (mode === 'local') {
            this.btnConnLocal.classList.add('active', 'border-2', 'border-blue-500', 'bg-blue-50/50', 'shadow-sm');
            this.btnConnLocal.classList.remove('border-slate-200', 'bg-slate-50/60');
            if (titleLocal) titleLocal.className = 'font-black text-blue-700 text-sm';

            this.btnConnOnline.classList.remove('active', 'border-2', 'border-emerald-500', 'bg-emerald-50/50', 'shadow-sm');
            this.btnConnOnline.classList.add('border-slate-200', 'bg-slate-50/60');
            if (titleOnline) titleOnline.className = 'font-black text-slate-800 text-sm';

            if (this.localContainer) this.localContainer.classList.remove('hidden');
            if (this.onlineContainer) {
                this.onlineContainer.classList.add('hidden');
                this.onlineContainer.classList.remove('flex');
            }
        } else {
            this.btnConnOnline.classList.add('active', 'border-2', 'border-emerald-500', 'bg-emerald-50/50', 'shadow-sm');
            this.btnConnOnline.classList.remove('border-slate-200', 'bg-slate-50/60');
            if (titleOnline) titleOnline.className = 'font-black text-emerald-700 text-sm';

            this.btnConnLocal.classList.remove('active', 'border-2', 'border-blue-500', 'bg-blue-50/50', 'shadow-sm');
            this.btnConnLocal.classList.add('border-slate-200', 'bg-slate-50/60');
            if (titleLocal) titleLocal.className = 'font-black text-slate-800 text-sm';

            if (this.localContainer) this.localContainer.classList.add('hidden');
            if (this.onlineContainer) {
                this.onlineContainer.classList.remove('hidden');
                this.onlineContainer.classList.add('flex');
            }
        }
    }

    switchOnlineTab(tab) {
        this.onlineTab = tab;
        const tabsGroup = document.getElementById('online-tabs-group');
        
        if (tab === 'waiting') {
            if (tabsGroup) tabsGroup.classList.add('hidden');
            this.panelCreateRoom.classList.add('hidden');
            this.panelJoinRoom.classList.add('hidden');
            this.panelWaitingRoom.classList.remove('hidden');
            this.panelWaitingRoom.classList.add('flex');
            return;
        }

        if (tabsGroup) tabsGroup.classList.remove('hidden');
        this.panelWaitingRoom.classList.add('hidden');
        this.panelWaitingRoom.classList.remove('flex');

        if (tab === 'create') {
            this.tabCreateRoom.className = 'online-tab-btn active py-3 rounded-xl bg-white text-indigo-700 font-black text-sm shadow-xs flex items-center justify-center gap-2 transition-all';
            this.tabJoinRoom.className = 'online-tab-btn py-3 rounded-xl text-slate-600 hover:text-slate-900 font-bold text-sm flex items-center justify-center gap-2 transition-all';
            this.panelCreateRoom.classList.remove('hidden');
            this.panelCreateRoom.classList.add('flex');
            this.panelJoinRoom.classList.add('hidden');
            this.panelJoinRoom.classList.remove('flex');
        } else {
            this.tabJoinRoom.className = 'online-tab-btn active py-3 rounded-xl bg-white text-emerald-700 font-black text-sm shadow-xs flex items-center justify-center gap-2 transition-all';
            this.tabCreateRoom.className = 'online-tab-btn py-3 rounded-xl text-slate-600 hover:text-slate-900 font-bold text-sm flex items-center justify-center gap-2 transition-all';
            this.panelJoinRoom.classList.remove('hidden');
            this.panelJoinRoom.classList.add('flex');
            this.panelCreateRoom.classList.add('hidden');
            this.panelCreateRoom.classList.remove('flex');
        }
    }

    renderClubSelectors() {
        const clubs = (typeof CLUBS_LIST !== 'undefined') ? CLUBS_LIST : [];
        const renderGroup = (container, selectedId, accentColorClass, onPick) => {
            if (!container || clubs.length === 0) return;
            container.innerHTML = clubs.map(c => {
                const isSelected = c.id === selectedId;
                return `
                    <button type="button" class="club-opt p-2 rounded-xl border-2 ${isSelected ? accentColorClass : 'border-slate-200 bg-white hover:border-slate-300'} flex items-center gap-2 text-left transition-all cursor-pointer" data-club-id="${c.id}">
                        <span class="w-7 h-7 shrink-0 flex items-center justify-center">${c.crestSvg}</span>
                        <div class="min-w-0">
                            <div class="text-xs font-black text-slate-800 truncate">${c.shortName}</div>
                            <div class="h-1.5 w-8 rounded-full mt-0.5" style="background:${c.colors.gradient};"></div>
                        </div>
                    </button>
                `;
            }).join('');

            container.querySelectorAll('.club-opt').forEach(btn => {
                btn.addEventListener('click', () => {
                    onPick(btn.dataset.clubId);
                    if (window.game && window.game.audio) window.game.audio.playClack(380, 0.04);
                    this.renderClubSelectors();
                });
            });
        };

        renderGroup(this.hostClubSelector, this.hostClubId, 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-500/40 shadow-xs', (id) => {
            this.hostClubId = id;
        });
        renderGroup(this.guestClubSelector, this.guestClubId, 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500/40 shadow-xs', (id) => {
            this.guestClubId = id;
        });
    }

    generateRoomCode() {
        const words = ['FANA', 'GOLA', 'COPA', 'CLUB', 'CRAC', 'HINC', 'BOCA', 'RIVE', 'ROJO', 'ACAD', 'CICL', 'DIEZ'];
        return words[Math.floor(Math.random() * words.length)];
    }

    renderOnlineTopicsGrid() {
        if (!this.onlineTopicsGrid || typeof TOPICS_LIST === 'undefined') return;

        this.selectedTopics = (typeof DEFAULT_FANA_CATEGORIES !== 'undefined')
            ? [...DEFAULT_FANA_CATEGORIES]
            : TOPICS_LIST.slice(0, 5).map(t => t.id);

        this.onlineTopicsGrid.innerHTML = '';
        TOPICS_LIST.slice(0, 5).forEach(topic => {
            const card = document.createElement('div');
            card.dataset.topicId = topic.id;
            card.style.setProperty('--topic-neon', topic.neonHex);
            card.style.setProperty('--topic-glow', `${topic.neonHex}66`);
            card.className = 'topic-card is-selected rounded-xl p-2.5 text-left relative flex flex-col justify-between gap-1.5 select-none';

            card.innerHTML = `
                <div class="flex items-center justify-between gap-1">
                    <span class="w-8 h-8 rounded-lg flex items-center justify-center text-lg shadow-inner shrink-0" style="background: linear-gradient(135deg, ${topic.gradientFrom}, ${topic.gradientTo});">
                        ${topic.emoji}
                    </span>
                    <span class="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 text-slate-950 shadow-sm" style="background:${topic.neonHex};">
                        ✓
                    </span>
                </div>
                <span class="font-black text-[11px] text-white leading-tight line-clamp-2">${topic.name}</span>
            `;
            this.onlineTopicsGrid.appendChild(card);
        });

        if (this.onlineTopicsCounter) {
            this.onlineTopicsCounter.textContent = '5 Categorías Activas';
            this.onlineTopicsCounter.className = 'text-[11px] font-black px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40';
        }

        if (this.btnDoCreateRoom) {
            this.btnDoCreateRoom.disabled = false;
            this.btnDoCreateRoom.classList.remove('opacity-50', 'cursor-not-allowed', 'grayscale');
            this.btnDoCreateRoom.classList.add('cursor-pointer');
            this.btnDoCreateRoom.innerHTML = '<span>✨</span><span>Crear Sala y Obtener Código</span>';
        }
    }

    // =========================================================================
    // CREAR SALA (HOST)
    // =========================================================================
    async handleCreateRoom() {
        const name = this.hostNameInput ? this.hostNameInput.value.trim() || 'Cami' : 'Cami';
        this.playerName = name;
        this.isHost = true;
        this.myPlayerId = 'p_' + Math.random().toString(36).substring(2, 9);
        this.roomCode = this.generateRoomCode();

        // Verificar si Firebase está activo
        if (typeof realtimeDb !== 'undefined' && realtimeDb) {
            try {
                this.roomRef = realtimeDb.ref(`trivia_fana_rooms/${this.roomCode}`);
                
                const roomData = {
                    code: this.roomCode,
                    topics: [...this.selectedTopics],
                    targetPlayers: this.targetPlayers || 2,
                    hostId: this.myPlayerId,
                    status: 'waiting',
                    createdAt: firebase.database.ServerValue.TIMESTAMP,
                    players: {
                        [this.myPlayerId]: {
                            id: this.myPlayerId,
                            name: this.playerName,
                            clubId: this.hostClubId || 'boca',
                            isHost: true,
                            joinedAt: firebase.database.ServerValue.TIMESTAMP,
                            position: 0,
                            badges: [],
                            score: 0,
                            online: true
                        }
                    }
                };

                await this.roomRef.set(roomData);

                // Configurar onDisconnect para que se elimine o marque offline
                this.roomRef.child(`players/${this.myPlayerId}`).onDisconnect().remove();

                // Escuchar cambios de la sala en tiempo real
                this.listenToRoom();

                console.log(`🟢 Sala ${this.roomCode} creada en Firebase.`);
            } catch (err) {
                console.error("Error creando sala en Firebase:", err);
                alert("Hubo un error con la conexión a Firebase. Revisa la configuración.");
                return;
            }
        } else {
            // Modo Demo / Simulación local si Firebase aún no fue configurado
            console.log("ℹ️ Creando sala en modo Demo (Firebase no configurado aún)");
            this.playersInRoom = [
                { id: this.myPlayerId, name: this.playerName, clubId: this.hostClubId || 'boca', isHost: true }
            ];
            this.showFirebaseNotice();
        }

        this.updateWaitingRoomUI();
        this.switchOnlineTab('waiting');
    }

    // =========================================================================
    // UNIRME A UNA SALA EXISTENTE (GUEST)
    // =========================================================================
    async handleJoinRoom() {
        const code = this.joinCodeInput ? this.joinCodeInput.value.trim().toUpperCase() : '';
        const name = this.guestNameInput ? this.guestNameInput.value.trim() || 'Amigo' : 'Amigo';
        
        if (!code || code.length < 3) {
            alert('Por favor ingresá un código de sala válido.');
            if (this.joinCodeInput) this.joinCodeInput.focus();
            return;
        }

        this.roomCode = code;
        this.playerName = name;
        this.isHost = false;
        this.myPlayerId = 'p_' + Math.random().toString(36).substring(2, 9);

        if (typeof realtimeDb !== 'undefined' && realtimeDb) {
            try {
                this.roomRef = realtimeDb.ref(`trivia_fana_rooms/${this.roomCode}`);
                const snapshot = await this.roomRef.once('value');

                if (!snapshot.exists()) {
                    alert(`La sala "${this.roomCode}" no existe. Verificá el código con tu amigo.`);
                    return;
                }

                const room = snapshot.val();
                if (room.status !== 'waiting') {
                    alert('Esta partida ya comenzó o finalizó.');
                    return;
                }

                const currentPlayers = room.players ? Object.keys(room.players) : [];
                const maxAllowed = room.targetPlayers || 2;
                if (currentPlayers.length >= maxAllowed) {
                    alert(`La sala ya está completa (máximo ${maxAllowed} jugadores).`);
                    return;
                }

                if (Array.isArray(room.topics) && room.topics.length === 5) {
                    this.selectedTopics = [...room.topics];
                } else if (typeof DEFAULT_SELECTED_TOPICS !== 'undefined') {
                    this.selectedTopics = [...DEFAULT_SELECTED_TOPICS];
                }

                // Agregar jugador a la sala
                const playerData = {
                    id: this.myPlayerId,
                    name: this.playerName,
                    clubId: this.guestClubId || 'river',
                    isHost: false,
                    joinedAt: firebase.database.ServerValue.TIMESTAMP,
                    position: 0,
                    badges: [],
                    score: 0,
                    online: true
                };

                await this.roomRef.child(`players/${this.myPlayerId}`).set(playerData);
                this.roomRef.child(`players/${this.myPlayerId}`).onDisconnect().remove();

                // Escuchar cambios de la sala en tiempo real
                this.listenToRoom();
                console.log(`🟢 Te uniste a la sala ${this.roomCode} en Firebase.`);
            } catch (err) {
                console.error("Error uniéndose a la sala:", err);
                alert("No se pudo conectar a la sala: " + err.message);
                return;
            }
        } else {
            // Modo Demo
            this.playersInRoom = [
                { id: 'p_host', name: 'Cami', clubId: this.hostClubId || 'boca', isHost: true },
                { id: this.myPlayerId, name: this.playerName, clubId: this.guestClubId || 'river', isHost: false }
            ];
            this.showFirebaseNotice();
        }

        this.updateWaitingRoomUI();
        this.switchOnlineTab('waiting');
    }

    // =========================================================================
    // ESCUCHA EN TIEMPO REAL (LISTENERS)
    // =========================================================================
    listenToRoom() {
        if (!this.roomRef) return;

        this.roomRef.on('value', (snapshot) => {
            if (!snapshot.exists()) {
                alert('La sala fue cerrada por el anfitrión.');
                this.leaveRoom();
                return;
            }

            const room = snapshot.val();
            
            // 1. Actualizar lista de jugadores (siempre Anfitrión primero, luego por orden de llegada)
            if (room.players) {
                this.playersInRoom = Object.values(room.players).sort((a, b) => {
                    if (a.isHost && !b.isHost) return -1;
                    if (!a.isHost && b.isHost) return 1;
                    return (a.joinedAt || 0) - (b.joinedAt || 0) || String(a.id).localeCompare(String(b.id));
                });
                if (room.targetPlayers) this.roomTargetPlayers = room.targetPlayers;

                // Sincronizar jugadores de window.game en tiempo real durante la partida
                if (this.isOnlineGameActive && window.game && window.game.players) {
                    Object.values(room.players).forEach(rp => {
                        const localP = window.game.players.find(p => p.id === rp.id);
                        if (localP) {
                            if (rp.score !== undefined) localP.score = rp.score;
                            if (Array.isArray(rp.badges)) localP.badges = new Set(rp.badges);
                            // Sincronizar posicion sin adelantar ni pisar la animacion remota del dado
                            const isRemoteRolling = room.gameState && room.gameState.action === 'diceRoll' && room.gameState.rollerId === rp.id;
                            if (rp.position !== undefined && !window.game.isMoving && !isRemoteRolling) {
                                if (localP.id !== this.myPlayerId) {
                                    localP.position = rp.position;
                                } else if (rp.position !== localP.position && !window.game.isRolling) {
                                    localP.position = rp.position;
                                }
                            }
                        }
                    });
                    window.game.renderScoreboard();
                    if (!window.game.isMoving) {
                        window.game.updatePawnPositions();
                    }
                }
            } else {
                this.playersInRoom = [];
            }
            if (Array.isArray(room.topics) && room.topics.length === 5) {
                this.selectedTopics = [...room.topics];
            }
            this.updateWaitingRoomUI();

            // 2. Si el estado cambia a 'playing', iniciar el juego en todas las pantallas
            if (room.status === 'playing' && !this.isOnlineGameActive) {
                this.isOnlineGameActive = true;
                this.launchOnlineGame(room);
            }

            // 3. Si la partida está activa, sincronizar eventos en tiempo real
            if (this.isOnlineGameActive && room.gameState) {
                this.syncOnlineGameState(room.gameState);
            }
        });
    }

    // =========================================================================
    // INICIAR PARTIDA ONLINE (SOLO ANFITRIÓN)
    // =========================================================================
    async startOnlineGame() {
        if (!this.isHost) return;

        if (this.playersInRoom.length < 2) {
            alert('¡Esperá a que se una al menos un amigo para comenzar la partida!');
            return;
        }

        if (this.roomRef) {
            const playerOrder = this.playersInRoom.map(p => p.id);
            const initialGameState = {
                currentTurnIndex: 0,
                playerOrder: playerOrder,
                round: 1,
                diceValue: 5,
                isRolling: false,
                activeQuestion: null,
                lastAction: '¡Comienza la partida!'
            };

            await this.roomRef.update({
                status: 'playing',
                gameState: initialGameState
            });
        } else {
            // Modo local simulado
            this.isOnlineGameActive = true;
            this.launchOnlineGame({
                players: this.playersInRoom.reduce((acc, p) => ({ ...acc, [p.id]: p }), {}),
                gameState: { currentTurnIndex: 0, playerOrder: this.playersInRoom.map(p => p.id) }
            });
        }
    }

    // =========================================================================
    // LANZAR EL TABLERO Y ADAPTAR A MULTIJUGADOR ONLINE
    // =========================================================================
    launchOnlineGame(room) {
        console.log("🎮 Lanzando tablero en modo online...", room);

        if (!window.game) return;

        // Ocultar pantalla de setup
        const setup = document.getElementById('setup-screen');
        const game = document.getElementById('game-screen');
        if (setup) {
            setup.classList.add('screen-hidden', 'hidden');
            setup.style.display = 'none';
        }
        if (game) {
            game.classList.remove('screen-hidden', 'hidden');
            game.style.display = '';
        }
        const btnExit = document.getElementById('btn-exit-game');
        if (btnExit) {
            btnExit.classList.remove('hidden');
            btnExit.classList.add('flex');
        }

        // Configurar jugadores de Trivia Fana respetando playerOrder (Anfitrión primero) y asignando kits
        const orderIds = (room && room.gameState && Array.isArray(room.gameState.playerOrder))
            ? room.gameState.playerOrder
            : this.playersInRoom.map(p => p.id);
        const orderedPlayers = [...this.playersInRoom].sort((a, b) => {
            const ia = orderIds.indexOf(a.id);
            const ib = orderIds.indexOf(b.id);
            return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        });
        const allClubIds = orderedPlayers.map(p => p.clubId || 'boca');

        window.game.players = orderedPlayers.map((p, idx) => {
            const resolved = window.game.resolvePlayerClubData(idx, allClubIds[idx], allClubIds);
            const club = resolved ? resolved.club : null;
            const kit = resolved ? resolved.kit : null;
            return {
                id: p.id,
                name: p.name,
                clubId: club ? club.id : (p.clubId || 'boca'),
                clubName: club ? club.name : 'Club',
                clubShort: club ? club.shortName : 'Club',
                clubCrestSvg: club ? club.crestSvg : '⚽',
                clubColors: club ? club.colors : null,
                kit: kit,
                avatar: '⚽',
                position: p.position || 0,
                badges: new Set(p.badges || []),
                score: p.score || 0
            };
        });

        window.game.currentPlayerIndex = 0;
        window.game.round = 1;
        window.game.usedQuestions.clear();
        window.game.isOnline = true;
        window.game.myPlayerId = this.myPlayerId;
        window.game.onlineManager = this;

        const roomTopics = (room && Array.isArray(room.topics) && room.topics.length === 5)
            ? room.topics
            : this.selectedTopics;
        window.game.setSelectedTopics(roomTopics);

        window.game.renderScoreboard();
        window.game.updateTurnDisplay();
        window.game.updatePawnPositions();
        window.game.renderDiceFace(5);

        this.applyTurnPermissions();
    }

    canIRollDice() {
        if (!this.isOnlineGameActive && !this.roomCode) return true;
        if (!window.game) return false;
        if (window.game.isQuestionActive || window.game.isRolling || window.game.isMoving) return false;

        const currentTurnPlayer = window.game.players[window.game.currentPlayerIndex];
        const isMyTurn = currentTurnPlayer && currentTurnPlayer.id === this.myPlayerId;
        return !!isMyTurn;
    }

    applyTurnPermissions() {
        if (!window.game || !window.game.isOnline) return;

        const currentTurnPlayer = window.game.players[window.game.currentPlayerIndex];
        const isMyTurn = currentTurnPlayer && currentTurnPlayer.id === this.myPlayerId;
        const isQuestionActive = !!window.game.isQuestionActive;

        const rollBtn = document.getElementById('rollDiceBtn');
        const diceArea = document.getElementById('diceClickArea');
        const btnText = document.getElementById('btnText');
        const helperMsg = document.getElementById('helperMessage');

        const canRoll = isMyTurn && !isQuestionActive && !window.game.isRolling && !window.game.isMoving;

        if (diceArea) {
            if (canRoll) {
                diceArea.classList.remove('pointer-events-none', 'opacity-50', 'cursor-not-allowed');
                diceArea.classList.add('cursor-pointer');
                diceArea.setAttribute('title', '¡Haz click para tirar el dado!');
            } else {
                diceArea.classList.add('pointer-events-none', 'opacity-50', 'cursor-not-allowed');
                diceArea.classList.remove('cursor-pointer');
                diceArea.setAttribute('title', isQuestionActive ? 'Pregunta en curso...' : 'Esperando tu turno...');
            }
        }

        if (rollBtn) {
            rollBtn.disabled = !canRoll;
            if (canRoll) {
                rollBtn.classList.remove('opacity-60', 'cursor-not-allowed');
                if (btnText) btnText.textContent = '¡TIRAR DADO!';
                if (helperMsg) helperMsg.textContent = `¡Es tu turno, ${this.playerName}! Tirá el dado para avanzar.`;
            } else {
                rollBtn.classList.add('opacity-60', 'cursor-not-allowed');
                if (isQuestionActive) {
                    if (btnText) btnText.textContent = 'Pregunta en curso...';
                    if (helperMsg) {
                        helperMsg.textContent = isMyTurn
                            ? 'Respondé la pregunta para continuar la partida.'
                            : `Esperando a que ${currentTurnPlayer ? currentTurnPlayer.name : 'tu rival'} responda su pregunta...`;
                    }
                } else {
                    if (btnText) btnText.textContent = `Turno de ${currentTurnPlayer ? currentTurnPlayer.name : 'tu rival'}...`;
                    if (helperMsg) {
                        helperMsg.textContent = `Esperando a que ${currentTurnPlayer ? currentTurnPlayer.name : 'tu rival'} tire el dado...`;
                    }
                }
            }
        }
    }

    // =========================================================================
    // ACCIONES SINCRONIZADAS CON FIREBASE (ONLINE REAL-TIME SYNC)
    // =========================================================================
    sendDiceRoll(diceValue) {
        if (!this.roomRef) return;
        const roller = window.game ? window.game.players[window.game.currentPlayerIndex] : null;
        const startPos = roller ? roller.position : 0;
        const targetPos = (startPos + diceValue) % 26;

        // Transmitir el tiro sin adelantar la posición final antes de que termine la animación
        this.roomRef.child('gameState').update({
            action: 'diceRoll',
            diceValue: diceValue,
            startPosition: startPos,
            targetPosition: targetPos,
            rollerId: roller ? roller.id : this.myPlayerId,
            rollerName: roller ? roller.name : this.playerName,
            rollTimestamp: firebase.database.ServerValue.TIMESTAMP
        });
    }

    updatePlayerPosition(playerId, position) {
        if (!this.roomRef) return;
        this.roomRef.child(`players/${playerId}`).update({
            position: position
        });
    }

    sendQuestionOpened(tile, question) {
        if (!this.roomRef) return;
        const player = window.game ? window.game.players[window.game.currentPlayerIndex] : null;
        this.roomRef.child('gameState').update({
            action: 'questionActive',
            activeQuestion: {
                playerId: this.myPlayerId,
                playerName: player ? player.name : this.playerName,
                clubId: player ? player.clubId : (this.isHost ? this.hostClubId : this.guestClubId),
                clubName: player ? player.clubName : 'Club',
                kitLabel: player && player.kit ? player.kit.label : 'Titular',
                category: tile.cat,
                categoryLabel: tile.label,
                categoryIcon: tile.icon,
                difficulty: question.difficulty || 'media',
                media: question.media || null,
                questionText: question.question,
                star: !!tile.star,
                status: 'answering',
                questionTimestamp: firebase.database.ServerValue.TIMESTAMP
            }
        });
    }

    sendAnswer(isCorrect, newPosition, badgesArray, score, categoryLabel, wonMedal, explanation) {
        if (!this.roomRef) return;
        
        // 1. Actualizar el jugador en la base de datos
        this.roomRef.child(`players/${this.myPlayerId}`).update({
            position: newPosition,
            badges: badgesArray,
            score: score
        });

        // 2. Notificar a todas las pantallas el resultado para el modo espectador
        this.roomRef.child('gameState').update({
            action: 'questionAnswered',
            lastResult: {
                playerId: this.myPlayerId,
                playerName: this.playerName,
                isCorrect: isCorrect,
                categoryLabel: categoryLabel || '',
                wonMedal: !!wonMedal,
                score: score,
                explanation: explanation || '',
                answerTimestamp: firebase.database.ServerValue.TIMESTAMP
            }
        });
    }

    advanceTurn() {
        if (!this.roomRef) return;
        const nextTurnIndex = (window.game.currentPlayerIndex + 1) % window.game.players.length;
        this.roomRef.child('gameState').update({
            action: 'turnAdvance',
            activeQuestion: null,
            lastResult: null,
            currentTurnIndex: nextTurnIndex,
            isRolling: false,
            turnTimestamp: firebase.database.ServerValue.TIMESTAMP
        });
    }

    syncOnlineGameState(gameState) {
        if (!window.game) return;

        // 1. EVENTO: Tirada remota de dado
        if (gameState.action === 'diceRoll' && gameState.rollTimestamp && gameState.rollTimestamp !== this.lastHandledRollTimestamp) {
            this.lastHandledRollTimestamp = gameState.rollTimestamp;
            if (gameState.rollerId !== this.myPlayerId) {
                console.log(`Jugador remoto (${gameState.rollerName}) tiró el dado: ${gameState.diceValue}`);
                window.game.showRemoteRoll(gameState.rollerId, gameState.diceValue, gameState.startPosition);
            }
        }

        // 2. EVENTO: Casillero Comodín activo
        if (gameState.action === 'comodinActive') {
            window.game.isQuestionActive = true;
            this.applyTurnPermissions();
            if (gameState.activePlayerId !== this.myPlayerId) {
                const hud = document.getElementById('spectator-hud');
                if (hud) {
                    hud.classList.remove('hidden');
                    hud.classList.add('flex');
                }
                const status = document.getElementById('spectator-hud-status');
                if (status) {
                    status.innerHTML = `<span class="flex items-center gap-1.5 font-black text-indigo-700"><span>🃏</span> <span>¡${gameState.activePlayerName} cayó en COMODÍN y está eligiendo temática...!</span></span>`;
                }
            }
        }

        // 3. EVENTO: Medalla canjeada por 300 puntos (Opción A)
        if (gameState.action === 'medalRedeemed' && gameState.lastResult && gameState.lastResult.playerId !== this.myPlayerId) {
            const status = document.getElementById('spectator-hud-status');
            if (status) {
                status.innerHTML = `<span class="flex items-center gap-1.5 font-black text-amber-700 text-xs sm:text-sm"><span>🏆</span> <span>¡${gameState.lastResult.playerName} sumó 300 pts y canjeó la medalla de ${gameState.lastResult.catName}! 🎖️</span></span>`;
            }
            window.game.audio.playBadgeWon();
        }

        // 4. EVENTO: Pregunta abierta (Modo Espectador en vivo)
        if (gameState.action === 'questionActive' && gameState.activeQuestion) {
            window.game.isQuestionActive = true;
            this.applyTurnPermissions();
            if (gameState.activeQuestion.playerId !== this.myPlayerId && gameState.activeQuestion.questionTimestamp !== this.lastHandledQuestionTimestamp) {
                this.lastHandledQuestionTimestamp = gameState.activeQuestion.questionTimestamp;
                console.log("Modo Espectador activado: otro jugador respondiendo pregunta");
                window.game.showSpectatorQuestion(gameState.activeQuestion);
            }
        }

        // 5. EVENTO: Pregunta respondida (Resultado en Modo Espectador)
        if (gameState.action === 'questionAnswered' && gameState.lastResult) {
            if (gameState.lastResult.playerId !== this.myPlayerId && gameState.lastResult.answerTimestamp !== this.lastHandledAnswerTimestamp) {
                this.lastHandledAnswerTimestamp = gameState.lastResult.answerTimestamp;
                console.log("Resultado de pregunta recibido:", gameState.lastResult);
                window.game.showSpectatorResult(gameState.lastResult);
            }
        }

        // 6. EVENTO: Cambio de turno
        if (gameState.action === 'turnAdvance' || (gameState.currentTurnIndex !== undefined && gameState.currentTurnIndex !== window.game.currentPlayerIndex)) {
            window.game.isQuestionActive = false;
            if (gameState.currentTurnIndex !== undefined) {
                window.game.currentPlayerIndex = gameState.currentTurnIndex;
            }
            window.game.hideSpectatorHUD();
            window.game.updateTurnDisplay();
            window.game.updatePawnPositions();
            this.applyTurnPermissions();
        }
    }

    leaveRoom() {
        if (this.roomRef && this.myPlayerId) {
            this.roomRef.child(`players/${this.myPlayerId}`).remove();
            this.roomRef.off();
            this.roomRef = null;
        }
        this.roomCode = '';
        this.isHost = false;
        this.playersInRoom = [];
        this.isOnlineGameActive = false;
        this.switchOnlineTab('create');
        if (window.game) {
            window.game.showSetupScreen();
        }
        const btnExit = document.getElementById('btn-exit-game');
        if (btnExit) {
            btnExit.classList.add('hidden');
            btnExit.classList.remove('flex');
        }
    }

    updateWaitingRoomUI() {
        if (this.displayRoomCode) this.displayRoomCode.textContent = this.roomCode;
        if (this.waitingCount) this.waitingCount.textContent = this.playersInRoom.length;
        if (this.waitingTopicsBadges && typeof TOPICS_CATALOG !== 'undefined') {
            this.waitingTopicsBadges.innerHTML = this.selectedTopics.map(id => {
                const t = TOPICS_CATALOG[id];
                if (!t) return '';
                return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black text-white shadow-2xs" style="background: linear-gradient(135deg, ${t.gradientFrom}, ${t.gradientTo});" title="${t.name}"><span>${t.emoji}</span><span>${t.short}</span></span>`;
            }).join('');
        }

        // Update WhatsApp link
        if (this.btnShareWhatsApp) {
            const currentURL = window.location.origin + window.location.pathname;
            const inviteURL = `${currentURL}?sala=${this.roomCode}`;
            const msg = encodeURIComponent(`¡Hola! Te invito a jugar a Trivia Fana ⚽🎲\nUnite desde este link: ${inviteURL}\nO ingresá el código de sala: ${this.roomCode}`);
            this.btnShareWhatsApp.href = `https://api.whatsapp.com/send?text=${msg}`;
        }

        // Render slots in grid
        const maxSlots = this.roomTargetPlayers || this.targetPlayers || 2;
        const maxBadge = document.getElementById('waiting-max-count');
        if (maxBadge) maxBadge.textContent = maxSlots;

        if (this.waitingPlayersGrid) {
            let html = '';
            // Adapt grid columns according to maxSlots
            if (maxSlots === 2) {
                this.waitingPlayersGrid.className = 'grid grid-cols-1 sm:grid-cols-2 gap-3';
            } else if (maxSlots === 3) {
                this.waitingPlayersGrid.className = 'grid grid-cols-1 sm:grid-cols-3 gap-3';
            } else {
                this.waitingPlayersGrid.className = 'grid grid-cols-1 sm:grid-cols-2 gap-3';
            }

            const allClubIds = this.playersInRoom.map(p => p.clubId || 'boca');

            for (let i = 0; i < maxSlots; i++) {
                const player = this.playersInRoom[i];
                if (player) {
                    const resolved = (window.game && typeof window.game.resolvePlayerClubData === 'function')
                        ? window.game.resolvePlayerClubData(i, player.clubId || 'boca', allClubIds)
                        : null;
                    const club = resolved ? resolved.club : null;
                    const kit = resolved ? resolved.kit : null;
                    const ringHex = kit && kit.playerRing ? kit.playerRing.ringHex : '#38bdf8';
                    const slotLabel = kit && kit.playerRing ? kit.playerRing.slotLabel : `J${i + 1}`;
                    const crestHtml = club ? club.crestSvg : '⚽';
                    const kitBg = kit ? kit.gradient : 'linear-gradient(135deg,#4f46e5,#3730a3)';
                    const clubTag = club ? `${club.name} · ${kit ? kit.label : 'Titular'}` : 'Club';

                    html += `
                        <div class="p-3.5 rounded-2xl bg-slate-50 border-2 flex items-center gap-3" style="border-color:${ringHex};">
                            <div class="w-12 h-12 rounded-xl p-1.5 flex items-center justify-center shadow-xs relative shrink-0" style="background:${kitBg}; border: 2px solid ${ringHex};">
                                <span class="w-8 h-8 flex items-center justify-center">${crestHtml}</span>
                                <span class="absolute -top-1.5 -left-1.5 px-1 rounded-full text-[8px] font-black text-slate-950" style="background:${ringHex};">${slotLabel}</span>
                            </div>
                            <div class="flex flex-col flex-1 min-w-0">
                                <div class="flex items-center gap-1.5 flex-wrap">
                                    <span class="font-black text-slate-800 text-sm truncate">${player.name}</span>
                                    ${player.isHost ? '<span class="text-[9px] font-black uppercase bg-indigo-200 text-indigo-800 px-1.5 py-0.5 rounded-md">Anfitrión</span>' : ''}
                                    ${player.id === this.myPlayerId ? '<span class="text-[9px] font-bold text-slate-500">(Vos)</span>' : ''}
                                </div>
                                <span class="text-[11px] font-extrabold text-slate-600 truncate">${clubTag}</span>
                                <span class="text-[10px] font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                                    <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Conectado
                                </span>
                            </div>
                        </div>
                    `;
                } else {
                    html += `
                        <div class="p-3.5 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex items-center gap-3 text-slate-400">
                            <div class="w-12 h-12 rounded-xl bg-slate-200 text-slate-400 flex items-center justify-center text-2xl">
                                ⏳
                            </div>
                            <div class="flex flex-col">
                                <span class="font-bold text-slate-500 text-sm">Esperando amigo...</span>
                                <span class="text-[11px] text-slate-400">Pasa el código '${this.roomCode}'</span>
                            </div>
                        </div>
                    `;
                }
            }
            this.waitingPlayersGrid.innerHTML = html;
        }

        // Toggle start button state according to host & player count
        if (this.btnStartOnlineGame) {
            if (this.isHost) {
                this.btnStartOnlineGame.classList.remove('hidden');
                if (this.playersInRoom.length >= 2) {
                    this.btnStartOnlineGame.disabled = false;
                    this.btnStartOnlineGame.className = 'w-full sm:w-auto px-10 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-base md:text-lg shadow-3d-btn active:shadow-3d-btn-active active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase';
                    this.btnStartOnlineGame.innerHTML = `<span>🎮</span><span>¡Comenzar la Partida!</span>`;
                } else {
                    this.btnStartOnlineGame.disabled = true;
                    this.btnStartOnlineGame.className = 'w-full sm:w-auto px-10 py-3.5 rounded-2xl bg-slate-300 text-slate-500 font-black text-base md:text-lg flex items-center justify-center gap-2 cursor-not-allowed uppercase';
                    this.btnStartOnlineGame.innerHTML = `<span>⏳</span><span>Esperando al menos 1 amigo...</span>`;
                }
            } else {
                this.btnStartOnlineGame.classList.add('hidden');
            }
        }
    }

    showFirebaseNotice() {
        if (this.waitingRoomNotice) {
            this.waitingRoomNotice.classList.remove('hidden');
        }
    }

    copyInviteLink() {
        const currentURL = window.location.origin + window.location.pathname;
        const inviteURL = `${currentURL}?sala=${this.roomCode}`;
        
        navigator.clipboard.writeText(inviteURL).then(() => {
            if (this.copyBtnText) {
                const orig = this.copyBtnText.textContent;
                this.copyBtnText.textContent = '¡Copiado! ✅';
                setTimeout(() => {
                    this.copyBtnText.textContent = orig;
                }, 2000);
            }
        }).catch(() => {
            alert(`Enlace copiado: ${inviteURL}`);
        });
    }

    checkURLParams() {
        const params = new URLSearchParams(window.location.search);
        const sala = params.get('sala');
        if (sala) {
            this.switchMode('online');
            this.switchOnlineTab('join');
            if (this.joinCodeInput) {
                this.joinCodeInput.value = sala.toUpperCase();
            }
        }
    }

    sendComodinActive(tile, player) {
        if (!this.roomRef) return;
        this.roomRef.child('gameState').update({
            action: 'comodinActive',
            activePlayerId: player ? player.id : this.myPlayerId,
            activePlayerName: player ? player.name : this.playerName,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        });
    }

    sendMedalRedeemed(catKey, catName, position, badgesArray, score) {
        if (!this.roomRef) return;
        const nextTurnIndex = (window.game.currentPlayerIndex + 1) % window.game.players.length;

        // Actualizar datos del jugador
        this.roomRef.child(`players/${this.myPlayerId}`).update({
            position: position,
            badges: badgesArray,
            score: score
        });

        // Registrar canje y pasar turno
        this.roomRef.child('gameState').update({
            action: 'medalRedeemed',
            lastResult: {
                playerId: this.myPlayerId,
                playerName: this.playerName,
                catName: catName,
                score: score,
                timestamp: firebase.database.ServerValue.TIMESTAMP
            },
            currentTurnIndex: nextTurnIndex,
            isRolling: false
        });
    }
}

// Inicializar cuando el DOM esté listo
window.addEventListener('DOMContentLoaded', () => {
    window.multiplayerManager = new MultiplayerManager();
});
