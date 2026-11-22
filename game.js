// ==========================================================================
// CARRERA DEL SABER - MOTOR PRINCIPAL DEL JUEGO
// Rediseño Google Stitch 100% Interactivo:
// Física 3D de Dados, Efectos de Partículas, Síntesis de Audio Web,
// Tablero Perimetral Curricular y Banco Oficial de 600 Preguntas
// ==========================================================================

// --- SINTETIZADOR DE AUDIO WEB (Efectos Acústicos Sintetizados) ---
class AudioFX {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                this.ctx = new AudioContext();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        return this.ctx;
    }

    playClack(freq = 320, duration = 0.04) {
        if (!this.enabled) return;
        try {
            const ctx = this.init();
            if (!ctx) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq + Math.random() * 70 - 35, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + duration);
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch (e) {}
    }

    playDingSuccess() {
        if (!this.enabled) return;
        try {
            const ctx = this.init();
            if (!ctx) return;
            // Acorde alegre de tres notas (E5, G#5, B5)
            const notes = [659.25, 830.61, 987.77];
            notes.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                const startTime = ctx.currentTime + idx * 0.05;
                osc.frequency.setValueAtTime(freq, startTime);
                gain.gain.setValueAtTime(0.18, startTime);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.45);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(startTime);
                osc.stop(startTime + 0.5);
            });
        } catch (e) {}
    }

    playPawnHop() {
        if (!this.enabled) return;
        try {
            const ctx = this.init();
            if (!ctx) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(460, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.08);
            gain.gain.setValueAtTime(0.22, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.09);
        } catch (e) {}
    }

    playCorrect() {
        if (!this.enabled) return;
        try {
            const ctx = this.init();
            if (!ctx) return;
            [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                const startTime = ctx.currentTime + idx * 0.09;
                osc.frequency.setValueAtTime(freq, startTime);
                gain.gain.setValueAtTime(0.22, startTime);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.28);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(startTime);
                osc.stop(startTime + 0.3);
            });
        } catch (e) {}
    }

    playWrong() {
        if (!this.enabled) return;
        try {
            const ctx = this.init();
            if (!ctx) return;
            [220, 164].forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sawtooth';
                const startTime = ctx.currentTime + idx * 0.12;
                osc.frequency.setValueAtTime(freq, startTime);
                gain.gain.setValueAtTime(0.2, startTime);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.25);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(startTime);
                osc.stop(startTime + 0.26);
            });
        } catch (e) {}
    }

    playBadgeWon() {
        if (!this.enabled) return;
        try {
            const ctx = this.init();
            if (!ctx) return;
            [523, 659, 784, 1046, 1318].forEach((f, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                const startTime = ctx.currentTime + i * 0.08;
                osc.frequency.setValueAtTime(f, startTime);
                gain.gain.setValueAtTime(0.25, startTime);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(startTime);
                osc.stop(startTime + 0.38);
            });
        } catch (e) {}
    }

    playVictory() {
        if (!this.enabled) return;
        try {
            const ctx = this.init();
            if (!ctx) return;
            const melody = [523, 659, 784, 1046, 1046, 1046, 1318];
            melody.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                const startTime = ctx.currentTime + idx * 0.16;
                osc.frequency.setValueAtTime(freq, startTime);
                gain.gain.setValueAtTime(0.28, startTime);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.45);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(startTime);
                osc.stop(startTime + 0.5);
            });
        } catch (e) {}
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}

// --- GENERADOR DE CONFETI DE PANTALLA COMPLETA ---
class ConfettiCannon {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (this.canvas) {
            this.ctx = this.canvas.getContext('2d');
            this.particles = [];
            this.animating = false;
            this.resize();
            window.addEventListener('resize', () => this.resize());
        }
    }

    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    fire() {
        if (!this.canvas) return;
        this.particles = [];
        const colors = ['#3B82F6', '#EF4444', '#22C55E', '#F97316', '#A855F7', '#FACC15', '#1D4ED8'];
        for (let i = 0; i < 150; i++) {
            this.particles.push({
                x: this.canvas.width / 2,
                y: this.canvas.height / 2,
                vx: (Math.random() - 0.5) * 18,
                vy: (Math.random() - 0.8) * 18,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                vRot: (Math.random() - 0.5) * 10
            });
        }
        if (!this.animating) {
            this.animating = true;
            this.loop();
        }
    }

    loop() {
        if (!this.animating) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.35;
            p.rotation += p.vRot;

            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate((p.rotation * Math.PI) / 180);
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            this.ctx.restore();
        }

        this.particles = this.particles.filter(p => p.y < this.canvas.height + 50);

        if (this.particles.length > 0) {
            requestAnimationFrame(() => this.loop());
        } else {
            this.animating = false;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

// --- METADATOS DE CASILLEROS (1 AL 26 EN ORDEN DE PISTA, MAPEADOS A 5 SLOTS DINÁMICOS) ---
const TILES_METADATA = [
    { id: 1,  slot: 0, cat: 'futbol',  label: 'Fútbol & Mundial',     icon: '⚽', star: false },
    { id: 2,  slot: 1, cat: 'f1',      label: 'Fórmula 1 & Motores',  icon: '🏎️', star: false },
    { id: 3,  slot: 0, cat: 'futbol',  label: 'Fútbol & Mundial',     icon: '⚽', star: true  },
    { id: 4,  slot: 3, cat: 'cine',    label: 'Cine & Series',        icon: '🎬', star: false },
    { id: 5,  slot: null, cat: 'comodin', label: 'Comodín',           icon: '🃏', star: false },
    { id: 6,  slot: 0, cat: 'futbol',  label: 'Fútbol & Mundial',     icon: '⚽', star: false },
    { id: 7,  slot: 1, cat: 'f1',      label: 'Fórmula 1 & Motores',  icon: '🏎️', star: false },
    { id: 8,  slot: 2, cat: 'musica',  label: 'Música & Hits',        icon: '🎵', star: false },
    { id: 9,  slot: 1, cat: 'f1',      label: 'Fórmula 1 & Motores',  icon: '🏎️', star: true  },
    { id: 10, slot: 1, cat: 'f1',      label: 'Fórmula 1 & Motores',  icon: '🏎️', star: false },
    { id: 11, slot: 0, cat: 'futbol',  label: 'Fútbol & Mundial',     icon: '⚽', star: false },
    { id: 12, slot: 4, cat: 'gaming',  label: 'Gaming & Videojuegos', icon: '🎮', star: false },
    { id: 13, slot: 2, cat: 'musica',  label: 'Música & Hits',        icon: '🎵', star: false },
    { id: 14, slot: 2, cat: 'musica',  label: 'Música & Hits',        icon: '🎵', star: false },
    { id: 15, slot: 0, cat: 'futbol',  label: 'Fútbol & Mundial',     icon: '⚽', star: false },
    { id: 16, slot: 3, cat: 'cine',    label: 'Cine & Series',        icon: '🎬', star: false },
    { id: 17, slot: 0, cat: 'futbol',  label: 'Fútbol & Mundial',     icon: '⚽', star: true  },
    { id: 18, slot: null, cat: 'comodin', label: 'Comodín',           icon: '🃏', star: false },
    { id: 19, slot: 1, cat: 'f1',      label: 'Fórmula 1 & Motores',  icon: '🏎️', star: false },
    { id: 20, slot: 4, cat: 'gaming',  label: 'Gaming & Videojuegos', icon: '🎮', star: false },
    { id: 21, slot: 4, cat: 'gaming',  label: 'Gaming & Videojuegos', icon: '🎮', star: false },
    { id: 22, slot: 1, cat: 'f1',      label: 'Fórmula 1 & Motores',  icon: '🏎️', star: false },
    { id: 23, slot: 3, cat: 'cine',    label: 'Cine & Series',        icon: '🎬', star: false },
    { id: 24, slot: 0, cat: 'futbol',  label: 'Fútbol & Mundial',     icon: '⚽', star: false },
    { id: 25, slot: 4, cat: 'gaming',  label: 'Gaming & Videojuegos', icon: '🎮', star: true  },
    { id: 26, slot: 3, cat: 'cine',    label: 'Cine & Series',        icon: '🎬', star: false }
];

const COMODIN_THEME = {
    id: 'comodin',
    headerBg: '#6366f1',
    color: '#6366f1',
    name: 'Comodín',
    short: 'Com',
    emoji: '🃏',
    subtitle: 'Elegí la temática que prefieras',
    activeRing: 'bg-indigo-950/90 border-indigo-400 text-indigo-300'
};

// --- CATÁLOGO DE AVATARES DISPONIBLES (ESTILO POP / ADULTO) ---
const AVAILABLE_AVATARS = [
    { emoji: '😎', name: 'Cool', bg: 'bg-amber-100', border: 'border-amber-300', gradient: 'from-amber-500 to-yellow-400' },
    { emoji: '🎸', name: 'Rockstar', bg: 'bg-rose-100', border: 'border-rose-300', gradient: 'from-rose-500 to-pink-500' },
    { emoji: '🔥', name: 'On Fire', bg: 'bg-orange-100', border: 'border-orange-300', gradient: 'from-orange-500 to-red-500' },
    { emoji: '👑', name: 'VIP', bg: 'bg-yellow-100', border: 'border-yellow-400', gradient: 'from-yellow-400 to-amber-500' },
    { emoji: '🎧', name: 'DJ', bg: 'bg-purple-100', border: 'border-purple-300', gradient: 'from-purple-500 to-indigo-500' },
    { emoji: '🏆', name: 'Campeón', bg: 'bg-amber-100', border: 'border-amber-400', gradient: 'from-amber-500 to-yellow-500' },
    { emoji: '⚡', name: 'Rayo', bg: 'bg-cyan-100', border: 'border-cyan-300', gradient: 'from-cyan-500 to-sky-400' },
    { emoji: '🥷', name: 'Ninja', bg: 'bg-slate-200', border: 'border-slate-400', gradient: 'from-slate-700 to-slate-500' },
    { emoji: '🏎️', name: 'Piloto', bg: 'bg-red-100', border: 'border-red-300', gradient: 'from-red-600 to-rose-500' },
    { emoji: '🎯', name: 'Crack', bg: 'bg-emerald-100', border: 'border-emerald-300', gradient: 'from-emerald-500 to-teal-400' },
    { emoji: '🎬', name: 'Cineasta', bg: 'bg-blue-100', border: 'border-blue-300', gradient: 'from-blue-500 to-indigo-500' },
    { emoji: '🕹️', name: 'Gamer', bg: 'bg-violet-100', border: 'border-violet-300', gradient: 'from-violet-500 to-purple-500' },
    { emoji: '⚽', name: 'Goleador', bg: 'bg-green-100', border: 'border-green-300', gradient: 'from-green-500 to-emerald-500' },
    { emoji: '🚀', name: 'Astro', bg: 'bg-sky-100', border: 'border-sky-300', gradient: 'from-sky-500 to-blue-500' },
    { emoji: '🕶️', name: 'Agente', bg: 'bg-zinc-200', border: 'border-zinc-400', gradient: 'from-zinc-700 to-zinc-500' },
    { emoji: '👽', name: 'Alien', bg: 'bg-lime-100', border: 'border-lime-400', gradient: 'from-lime-500 to-emerald-500' }
];

function getAvatarMetadata(emoji) {
    return AVAILABLE_AVATARS.find(a => a.emoji === emoji) || {
        emoji: emoji || '🐻',
        name: 'Avatar',
        bg: 'bg-indigo-100',
        border: 'border-indigo-300',
        gradient: 'from-indigo-500 to-blue-400'
    };
}

// --- CONTROLADOR PRINCIPAL DEL JUEGO ---
class CarreraDelSaberApp {
    constructor() {
        this.audio = new AudioFX();
        this.confetti = new ConfettiCannon('confetti-canvas');

        // Estado de Configuración
        this.selectedTopics = (typeof DEFAULT_SELECTED_TOPICS !== 'undefined')
            ? [...DEFAULT_SELECTED_TOPICS]
            : ['futbol', 'f1', 'musica', 'cine', 'gaming'];
        this.mode = 'individual'; // 'individual' o 'teams'
        this.playerCount = 2;
        this.winGoal = 'badges'; // 'badges' (4) o 'fast' (2)
        this.questionTimeLimit = 25; // 15, 25, 40 o 0 (sin límite)
        this.playerAvatars = []; // Avatares personalizados por jugador

        // Estado de Partida
        this.players = [];
        this.currentPlayerIndex = 0;
        this.round = 1;
        this.isRolling = false;
        this.isMoving = false;
        this.currentTile = null;
        this.currentQuestion = null;
        this.timer = null;
        this.timerSeconds = 25;
        this.usedQuestions = new Set();

        // Referencias a los 9 puntos del dado
        this.diceDots = {
            tl: document.getElementById('dot-tl'),
            tc: document.getElementById('dot-tc'),
            tr: document.getElementById('dot-tr'),
            ml: document.getElementById('dot-ml'),
            mc: document.getElementById('dot-mc'),
            mr: document.getElementById('dot-mr'),
            bl: document.getElementById('dot-bl'),
            bc: document.getElementById('dot-bc'),
            br: document.getElementById('dot-br'),
        };

        this.dicePatterns = {
            1: ['mc'],
            2: ['tr', 'bl'],
            3: ['tr', 'mc', 'bl'],
            4: ['tl', 'tr', 'bl', 'br'],
            5: ['tl', 'tr', 'mc', 'bl', 'br'],
            6: ['tl', 'tr', 'ml', 'mr', 'bl', 'br']
        };

        if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
        }

        this.isQuestionActive = false;
        this.bindEvents();
        this.renderLocalTopicsGrid();
        this.renderSetupPlayers();
        this.renderDiceFace(5);
        this.updateGradeLabels();
        this.showSetupScreen();
    }

    speakQuestion(text) {
        if (!('speechSynthesis' in window)) return;

        if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
            const speakBtn = document.getElementById('btn-speak-question');
            if (speakBtn) speakBtn.classList.remove('ring-2', 'ring-indigo-400', 'bg-indigo-100', 'animate-pulse');
            return;
        }

        const cleanedText = text.replace(/_{2,}/g, ' ... ');
        const utterance = new SpeechSynthesisUtterance(cleanedText);
        const voices = window.speechSynthesis.getVoices();

        utterance.lang = 'es-AR';
        utterance.rate = 0.96;
        utterance.pitch = 1.0;
        const esVoice = voices.find(v => v.lang === 'es-AR' || v.lang === 'es_AR')
                     || voices.find(v => v.lang === 'es-US' || v.lang === 'es-MX' || v.lang === 'es-419')
                     || voices.find(v => v.lang.startsWith('es'))
                     || null;
        if (esVoice) utterance.voice = esVoice;

        const speakBtn = document.getElementById('btn-speak-question');
        if (speakBtn) {
            speakBtn.classList.add('ring-2', 'ring-indigo-400', 'bg-indigo-100', 'animate-pulse');
            utterance.onend = () => {
                speakBtn.classList.remove('ring-2', 'ring-indigo-400', 'bg-indigo-100', 'animate-pulse');
            };
            utterance.onerror = () => {
                speakBtn.classList.remove('ring-2', 'ring-indigo-400', 'bg-indigo-100', 'animate-pulse');
            };
        }

        window.speechSynthesis.speak(utterance);
    }

    getSubjectTheme(catKey) {
        if (catKey === 'comodin') return COMODIN_THEME;
        if (typeof TOPICS_CATALOG !== 'undefined' && TOPICS_CATALOG[catKey]) {
            const t = TOPICS_CATALOG[catKey];
            return {
                ...t,
                headerBg: t.color,
                icon: `<span class="text-base leading-none">${t.emoji}</span>`
            };
        }
        return COMODIN_THEME;
    }

    setSelectedTopics(topicsArray) {
        if (Array.isArray(topicsArray) && topicsArray.length === 5) {
            const valid = topicsArray.filter(id => typeof TOPICS_CATALOG !== 'undefined' && TOPICS_CATALOG[id]);
            if (valid.length === 5) {
                this.selectedTopics = [...valid];
            }
        }
        this.renderLocalTopicsGrid();
        this.updateGradeLabels();
        this.updateBoardCategoryLabels();
    }

    toggleLocalTopic(topicId) {
        const idx = this.selectedTopics.indexOf(topicId);
        if (idx !== -1) {
            this.selectedTopics.splice(idx, 1);
            this.audio.playClack(260, 0.03);
        } else {
            if (this.selectedTopics.length >= 5) {
                const counter = document.getElementById('local-topics-counter');
                if (counter) {
                    counter.classList.add('animate-bounce');
                    setTimeout(() => counter.classList.remove('animate-bounce'), 500);
                }
                return;
            }
            this.selectedTopics.push(topicId);
            this.audio.playClack(420, 0.035);
        }
        this.renderLocalTopicsGrid();
        this.updateGradeLabels();
    }

    randomizeLocalTopics() {
        if (typeof TOPICS_LIST === 'undefined') return;
        const pool = [...TOPICS_LIST].map(t => t.id);
        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        this.selectedTopics = pool.slice(0, 5);
        this.audio.playDingSuccess();
        this.renderLocalTopicsGrid();
        this.updateGradeLabels();
    }

    renderLocalTopicsGrid() {
        const grid = document.getElementById('local-topics-grid');
        if (!grid || typeof TOPICS_LIST === 'undefined') return;

        const count = this.selectedTopics.length;
        const isReady = count === 5;

        grid.innerHTML = '';
        TOPICS_LIST.forEach(topic => {
            const selected = this.selectedTopics.includes(topic.id);
            const isMaxedOut = !selected && count >= 5;

            const card = document.createElement('button');
            card.type = 'button';
            card.dataset.topicId = topic.id;
            card.style.setProperty('--topic-neon', topic.neonHex);
            card.style.setProperty('--topic-glow', `${topic.neonHex}88`);
            card.className = `topic-card ${selected ? 'is-selected' : ''} ${isMaxedOut ? 'opacity-50 hover:opacity-80' : ''} rounded-2xl p-3 sm:p-3.5 text-left relative cursor-pointer flex flex-col justify-between gap-2 select-none`;

            card.innerHTML = `
                <div class="flex items-start justify-between gap-2">
                    <span class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-2xl shadow-inner shrink-0" style="background: linear-gradient(135deg, ${topic.gradientFrom}, ${topic.gradientTo});">
                        ${topic.emoji}
                    </span>
                    <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black transition-all shrink-0 ${selected ? 'text-slate-950 shadow-md scale-105' : 'bg-slate-800 text-slate-500 border border-slate-700'}" style="${selected ? `background:${topic.neonHex};` : ''}">
                        ${selected ? '✓' : '+'}
                    </span>
                </div>
                <div class="min-w-0">
                    <div class="font-black text-xs sm:text-sm text-white leading-tight">${topic.name}</div>
                    <div class="text-[10px] sm:text-[11px] font-semibold text-slate-400 leading-snug mt-0.5 line-clamp-2">${topic.subtitle}</div>
                </div>
            `;

            card.addEventListener('click', () => this.toggleLocalTopic(topic.id));
            grid.appendChild(card);
        });

        // Actualizar contador visual interactivo: Seleccionadas: X / 5
        const counter = document.getElementById('local-topics-counter');
        if (counter) {
            counter.textContent = `Seleccionadas: ${count} / 5`;
            if (isReady) {
                counter.className = 'text-xs font-black uppercase px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 tracking-wider shadow-xs';
            } else {
                counter.className = 'text-xs font-black uppercase px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/50 tracking-wider shadow-xs';
            }
        }

        // Habilitar / deshabilitar botón Comenzar según exactamente 5 temáticas
        const startBtn = document.getElementById('btn-start-game');
        const startLabel = document.getElementById('btn-start-game-label');
        const startHint = document.getElementById('start-game-hint');
        if (startBtn) {
            startBtn.disabled = !isReady;
            if (isReady) {
                startBtn.classList.remove('opacity-50', 'cursor-not-allowed', 'grayscale');
                startBtn.classList.add('cursor-pointer', 'hover:scale-[1.01]');
                if (startLabel) startLabel.textContent = '¡Comenzar el Desafío!';
                if (startHint) startHint.textContent = 'Tablero oficial de 26 casilleros con tus 5 temáticas populares listas para jugar.';
            } else {
                startBtn.classList.add('opacity-50', 'cursor-not-allowed', 'grayscale');
                startBtn.classList.remove('cursor-pointer', 'hover:scale-[1.01]');
                const missing = 5 - count;
                if (startLabel) startLabel.textContent = `Elegí ${missing} temática${missing === 1 ? '' : 's'} más (${count}/5)`;
                if (startHint) startHint.textContent = 'Seleccioná exactamente 5 temáticas arriba para habilitar el tablero.';
            }
        }
    }

    bindEvents() {
        // 1. Botón "Al azar (5)" para temáticas locales
        const btnRandomTopics = document.getElementById('btn-local-random-topics');
        if (btnRandomTopics) {
            btnRandomTopics.addEventListener('click', () => this.randomizeLocalTopics());
        }

        // 2. Selector de Modo
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.mode-btn').forEach(b => {
                    b.classList.remove('active', 'border-blue-500', 'bg-blue-50/50', 'shadow-sm');
                    b.classList.add('border-slate-200', 'bg-slate-50/60');
                    const t = b.querySelector('span.font-black');
                    if (t) {
                        t.classList.remove('text-blue-700');
                        t.classList.add('text-slate-800');
                    }
                });

                btn.classList.add('active', 'border-blue-500', 'bg-blue-50/50', 'shadow-sm');
                btn.classList.remove('border-slate-200', 'bg-slate-50/60');
                const activeT = btn.querySelector('span.font-black');
                if (activeT) {
                    activeT.classList.add('text-blue-700');
                    activeT.classList.remove('text-slate-800');
                }

                this.mode = btn.dataset.mode;
                this.renderSetupPlayers();
            });
        });

        // 3. Cantidad de Participantes
        document.querySelectorAll('.count-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.count-btn').forEach(b => {
                    b.classList.remove('active', 'border-2', 'border-blue-600', 'bg-blue-600', 'text-white', 'shadow-sm');
                    b.classList.add('border', 'border-slate-200', 'bg-white', 'text-slate-700');
                });

                btn.classList.add('active', 'border-2', 'border-blue-600', 'bg-blue-600', 'text-white', 'shadow-sm');
                btn.classList.remove('border', 'border-slate-200', 'bg-white', 'text-slate-700');

                this.playerCount = parseInt(btn.dataset.count);
                const infoLabel = document.getElementById('count-info-label');
                if (infoLabel) {
                    infoLabel.textContent = `${this.playerCount} ${this.mode === 'teams' ? 'Equipos' : 'Participantes'} en circuito`;
                }
                const regTag = document.getElementById('registered-badge-tag');
                if (regTag) {
                    regTag.textContent = `${this.playerCount} Registrados`;
                }
                const sideCount = document.getElementById('sidebar-players-count');
                if (sideCount) {
                    sideCount.textContent = `${this.playerCount} Jugadores`;
                }
                this.renderSetupPlayers();
            });
        });

        // 4. Selector de Objetivo
        document.querySelectorAll('.goal-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.goal-btn').forEach(b => {
                    b.classList.remove('active', 'border-blue-500', 'bg-blue-50/50', 'shadow-sm');
                    b.classList.add('border-slate-200', 'bg-slate-50/60');
                    const c = b.querySelector('.goal-check');
                    if (c) {
                        c.className = 'goal-check text-xs bg-slate-300 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0';
                        c.textContent = '+';
                    }
                    const title = b.querySelector('span.font-black');
                    if (title) {
                        title.classList.remove('text-blue-700');
                        title.classList.add('text-slate-800');
                    }
                });

                btn.classList.add('active', 'border-blue-500', 'bg-blue-50/50', 'shadow-sm');
                btn.classList.remove('border-slate-200', 'bg-slate-50/60');
                const activeC = btn.querySelector('.goal-check');
                if (activeC) {
                    activeC.className = 'goal-check text-xs bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center';
                    activeC.textContent = '✓';
                }
                const activeTitle = btn.querySelector('span.font-black');
                if (activeTitle) {
                    activeTitle.classList.add('text-blue-700');
                    activeTitle.classList.remove('text-slate-800');
                }

                this.winGoal = btn.dataset.goal;
            });
        });

        // 5. Selector de Tiempo para Responder
        document.querySelectorAll('.timer-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.timer-btn').forEach(b => {
                    b.classList.remove('active', 'border-blue-600', 'bg-blue-50/50', 'bg-gradient-to-r', 'from-white', 'to-blue-50/50', 'shadow-md');
                    b.classList.add('border-slate-200/80', 'bg-slate-50/70');
                    const c = b.querySelector('.timer-check');
                    if (c) {
                        c.className = 'timer-check w-5 h-5 rounded-full bg-white text-slate-400 border border-slate-200 flex items-center justify-center font-bold text-xs shadow-2xs opacity-0';
                        c.textContent = '+';
                    }
                    const title = b.querySelector('div.font-black');
                    if (title) {
                        title.classList.remove('text-blue-700');
                        title.classList.add('text-slate-800');
                    }
                });

                btn.classList.add('active', 'border-blue-600', 'bg-gradient-to-r', 'from-white', 'to-blue-50/50', 'shadow-md');
                btn.classList.remove('border-slate-200/80', 'bg-slate-50/70');
                const activeCheck = btn.querySelector('.timer-check');
                if (activeCheck) {
                    activeCheck.className = 'timer-check w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-xs shadow-xs';
                    activeCheck.textContent = '✓';
                }
                const activeTitle = btn.querySelector('div.font-black');
                if (activeTitle) {
                    activeTitle.classList.add('text-blue-700');
                    activeTitle.classList.remove('text-slate-800');
                }

                this.questionTimeLimit = parseInt(btn.dataset.seconds, 10);
            });
        });

        // Botón Iniciar Carrera
        const startBtn = document.getElementById('btn-start-game');
        if (startBtn) startBtn.addEventListener('click', () => this.startGame());

        // Atajo Enter (solo en modo local y con 5 temáticas seleccionadas)
        window.addEventListener('keydown', (e) => {
            const setup = document.getElementById('setup-screen');
            const localCont = document.getElementById('local-setup-container');
            if (e.key === 'Enter' && setup && !setup.classList.contains('hidden') && localCont && !localCont.classList.contains('hidden')) {
                if (this.selectedTopics.length === 5) {
                    this.startGame();
                }
            }
        });

        // Dado y tirada interactiva
        const rollBtn = document.getElementById('rollDiceBtn');
        if (rollBtn) rollBtn.addEventListener('click', () => this.rollDice());

        const diceClick = document.getElementById('diceClickArea');
        if (diceClick) diceClick.addEventListener('click', () => this.rollDice());

        // Botón Siguiente Turno
        const nextTurnBtn = document.getElementById('btn-next-turn');
        if (nextTurnBtn) nextTurnBtn.addEventListener('click', () => this.nextTurn());

        // Alternar Sonido
        const soundBtn = document.getElementById('soundToggleBtn');
        if (soundBtn) {
            soundBtn.addEventListener('click', () => {
                const active = this.audio.toggle();
                soundBtn.textContent = active ? '🔊' : '🔇';
                soundBtn.setAttribute('title', active ? 'Sonido activado' : 'Sonido silenciado');
                if (!active && 'speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                    const speakBtn = document.getElementById('btn-speak-question');
                    if (speakBtn) speakBtn.classList.remove('ring-2', 'ring-indigo-400', 'bg-indigo-100', 'animate-pulse');
                }
            });
        }

        // Modales de Reglas
        const rulesBtn = document.getElementById('rulesToggleBtn');
        if (rulesBtn) {
            rulesBtn.addEventListener('click', () => {
                const modal = document.getElementById('rules-modal');
                if (modal) modal.classList.remove('hidden'), modal.classList.add('flex');
            });
        }

        const closeRulesBtns = [document.getElementById('btn-close-rules'), document.getElementById('btn-rules-got-it')];
        closeRulesBtns.forEach(b => {
            if (b) b.addEventListener('click', () => {
                const modal = document.getElementById('rules-modal');
                if (modal) modal.classList.add('hidden'), modal.classList.remove('flex');
            });
        });

        // Salir / Reiniciar Partida con Modal
        const btnExitGame = document.getElementById('btn-exit-game');
        const modalConfirmExit = document.getElementById('modal-confirm-exit');
        const btnCancelExit = document.getElementById('btn-cancel-exit');
        const btnConfirmExit = document.getElementById('btn-confirm-exit');

        if (btnExitGame && modalConfirmExit) {
            btnExitGame.addEventListener('click', () => {
                modalConfirmExit.classList.remove('hidden');
                modalConfirmExit.classList.add('flex');
            });
        }
        if (btnCancelExit && modalConfirmExit) {
            btnCancelExit.addEventListener('click', () => {
                modalConfirmExit.classList.add('hidden');
                modalConfirmExit.classList.remove('flex');
            });
        }
        if (btnConfirmExit && modalConfirmExit) {
            btnConfirmExit.addEventListener('click', () => {
                modalConfirmExit.classList.add('hidden');
                modalConfirmExit.classList.remove('flex');
                if (window.multiplayer && (window.multiplayer.isOnlineGameActive || window.multiplayer.roomCode)) {
                    window.multiplayer.leaveRoom();
                }
                this.showSetupScreen();
            });
        }

        const footerRestart = document.getElementById('footer-restart');
        if (footerRestart && modalConfirmExit) {
            footerRestart.addEventListener('click', () => {
                modalConfirmExit.classList.remove('hidden');
                modalConfirmExit.classList.add('flex');
            });
        }

        const playAgainBtn = document.getElementById('btn-play-again');
        if (playAgainBtn) {
            playAgainBtn.addEventListener('click', () => {
                const victory = document.getElementById('victory-modal');
                if (victory) victory.classList.add('hidden'), victory.classList.remove('flex');
                this.showSetupScreen();
            });
        }

        // Pantalla Completa
        const fsBtn = document.getElementById('footer-fullscreen');
        if (fsBtn) {
            fsBtn.addEventListener('click', () => {
                if (!document.fullscreenElement) {
                    document.documentElement.requestFullscreen().catch(() => {});
                } else {
                    if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
                }
            });
        }

        const brandLink = document.getElementById('header-brand-link');
        if (brandLink) {
            brandLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showSetupScreen();
            });
        }

        this.initShareModal();
    }

    initShareModal() {
        const shareModal = document.getElementById('share-game-modal');
        const openBtns = [
            document.getElementById('btn-share-header'),
            document.getElementById('btn-share-header-mobile'),
            document.getElementById('btn-share-setup'),
            document.getElementById('btn-share-victory')
        ];
        const closeBtn = document.getElementById('btn-close-share-modal');
        const copyBtn = document.getElementById('btn-copy-share-link');
        const copyText = document.getElementById('btn-copy-share-text');
        const copyIcon = document.getElementById('btn-copy-share-icon');
        const linkInput = document.getElementById('share-link-input');
        const whatsappBtn = document.getElementById('btn-share-whatsapp-direct');
        const qrImage = document.getElementById('share-qr-image');
        const nativeShareBtn = document.getElementById('btn-native-share');

        const getGameUrl = () => {
            const loc = window.location;
            return `${loc.origin}${loc.pathname}`;
        };

        const updateShareData = () => {
            const url = getGameUrl();
            if (linkInput) linkInput.value = url;
            if (qrImage) {
                qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(url)}&bgcolor=FFFFFF&color=0F172A&margin=2`;
            }
            if (whatsappBtn) {
                const text = encodeURIComponent(
                    `¡Hola! ⚡🎲 Te invito a jugar a Desafío Pop, la trivia interactiva de fútbol, F1, música, cine, gaming y mucho más.\n\nJugá gratis acá:\n${url}`
                );
                whatsappBtn.href = `https://api.whatsapp.com/send?text=${text}`;
            }
        };

        const openModal = () => {
            updateShareData();
            if (shareModal) {
                shareModal.classList.remove('hidden');
                shareModal.classList.add('flex');
            }
        };

        const closeModal = () => {
            if (shareModal) {
                shareModal.classList.add('hidden');
                shareModal.classList.remove('flex');
            }
        };

        openBtns.forEach(btn => {
            if (btn) btn.addEventListener('click', openModal);
        });

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (shareModal) {
            shareModal.addEventListener('click', (e) => {
                if (e.target === shareModal) closeModal();
            });
        }

        if (copyBtn && linkInput) {
            copyBtn.addEventListener('click', async () => {
                const url = linkInput.value || getGameUrl();
                try {
                    await navigator.clipboard.writeText(url);
                    if (copyText) copyText.textContent = '¡Copiado!';
                    if (copyIcon) copyIcon.textContent = '✅';
                    setTimeout(() => {
                        if (copyText) copyText.textContent = 'Copiar';
                        if (copyIcon) copyIcon.textContent = '📋';
                    }, 2500);
                } catch (err) {
                    linkInput.select();
                    document.execCommand('copy');
                    if (copyText) copyText.textContent = '¡Copiado!';
                    setTimeout(() => {
                        if (copyText) copyText.textContent = 'Copiar';
                    }, 2500);
                }
            });
        }

        if (nativeShareBtn) {
            if (navigator.share) {
                nativeShareBtn.classList.remove('hidden');
                nativeShareBtn.addEventListener('click', async () => {
                    try {
                        await navigator.share({
                            title: 'Desafío Pop',
                            text: '¡Trivia interactiva de cultura pop, deportes, cine, música y gaming!',
                            url: getGameUrl()
                        });
                    } catch (e) {
                        // Usuario canceló compartir
                    }
                });
            } else {
                nativeShareBtn.classList.add('hidden');
            }
        }
    }

    updateGradeLabels() {
        const gradePill = document.getElementById('header-grade-pill');
        if (gradePill) {
            gradePill.textContent = `${this.selectedTopics.length} TEMÁTICAS`;
        }

        const winnerSub = document.getElementById('winner-grade-sub');
        if (winnerSub) {
            winnerSub.textContent = '¡Conquistó las temáticas de Desafío Pop!';
        }

        this.updateSetupSubjectsPreview();
        this.updateBoardCategoryLabels();
    }

    updateSetupSubjectsPreview() {
        const bubblesContainer = document.getElementById('setup-subjects-bubbles');
        if (!bubblesContainer) return;

        bubblesContainer.innerHTML = '';
        if (this.selectedTopics.length === 0) {
            bubblesContainer.innerHTML = '<span class="text-xs font-bold text-slate-400 italic">Elegí 5 temáticas abajo...</span>';
            return;
        }

        this.selectedTopics.forEach(topicId => {
            const theme = this.getSubjectTheme(topicId);
            if (!theme) return;
            const pill = document.createElement('span');
            pill.className = 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black text-white shadow-xs';
            pill.style.background = `linear-gradient(135deg, ${theme.gradientFrom}, ${theme.gradientTo})`;
            pill.title = theme.name;
            pill.innerHTML = `<span>${theme.emoji}</span><span class="hidden sm:inline">${theme.short}</span>`;
            bubblesContainer.appendChild(pill);
        });
    }

    updateBoardCategoryLabels() {
        if (this.selectedTopics.length !== 5) return;

        TILES_METADATA.forEach(tile => {
            if (tile.slot === null || tile.cat === 'comodin') return;

            const topicId = this.selectedTopics[tile.slot];
            const theme = this.getSubjectTheme(topicId);
            if (!theme) return;

            // Actualizar metadatos en vivo del casillero
            tile.cat = topicId;
            tile.label = theme.name;
            tile.icon = theme.emoji;

            const tileEl = document.getElementById(`tile-${tile.id}`);
            if (!tileEl) return;

            // Color de fondo dinámico según la temática elegida
            tileEl.style.background = `linear-gradient(to bottom, ${theme.gradientFrom}, ${theme.gradientTo})`;

            // Color del badge numérico en la esquina superior izquierda
            const numBadge = tileEl.querySelector('div.rounded-full');
            if (numBadge) {
                numBadge.style.backgroundColor = theme.badgeBg;
            }

            // Asegurar corona flotante en casilleros de medalla (star: true)
            if (tile.star && !tileEl.querySelector('.tile-crown-badge')) {
                const existingCrown = Array.from(tileEl.children).find(el => el.textContent.trim() === '👑' && el.classList.contains('-top-3.5'));
                if (!existingCrown) {
                    const crown = document.createElement('div');
                    crown.className = 'tile-crown-badge absolute -top-3.5 left-1/2 transform -translate-x-1/2 text-lg sm:text-xl drop-shadow-md pointer-events-none';
                    crown.textContent = '👑';
                    tileEl.insertBefore(crown, tileEl.firstChild);
                }
            }

            // Etiqueta de texto en desktop
            const span = tileEl.querySelector('span.hidden.md\\:inline');
            if (span) {
                span.textContent = theme.name;
            }

            // Ocultar SVG escolar o emoji estático de corona central y mostrar emoji de la temática
            const svg = tileEl.querySelector('svg');
            if (svg) svg.style.display = 'none';

            Array.from(tileEl.children).forEach(el => {
                if (el.tagName === 'DIV' && el.textContent.trim() === '👑' && !el.classList.contains('-top-3.5') && !el.classList.contains('tile-crown-badge')) {
                    el.style.display = 'none';
                }
            });

            let emojiSpan = tileEl.querySelector('.tile-emoji-icon');
            if (!emojiSpan) {
                emojiSpan = document.createElement('span');
                emojiSpan.className = 'tile-emoji-icon text-xl sm:text-2xl md:text-3xl my-0.5 filter drop-shadow select-none leading-none';
                if (span) {
                    tileEl.insertBefore(emojiSpan, span);
                } else {
                    tileEl.appendChild(emojiSpan);
                }
            }
            emojiSpan.textContent = theme.emoji;
            emojiSpan.style.display = 'inline-block';
        });
    }

    renderSetupPlayers() {
        const container = document.getElementById('players-config-list');
        if (!container) return;

        const defaultTeams = [
            { name: "Equipo Rayo", avatar: "⚡" },
            { name: "Los Cracks", avatar: "🔥" },
            { name: "Team Nova", avatar: "🚀" },
            { name: "Squad Pop", avatar: "👑" }
        ];

        const defaultIndividuals = [
            { name: "Ger", avatar: "😎" },
            { name: "Cami", avatar: "🎸" },
            { name: "Santi", avatar: "🔥" },
            { name: "Valen", avatar: "👑" }
        ];

        const defaults = this.mode === 'teams' ? defaultTeams : defaultIndividuals;

        // Inicializar o ajustar array this.playerAvatars si cambió el conteo o el modo
        if (!this.playerAvatars) this.playerAvatars = [];
        while (this.playerAvatars.length < this.playerCount) {
            const idx = this.playerAvatars.length;
            const defEmoji = defaults[idx % defaults.length].avatar;
            this.playerAvatars.push(getAvatarMetadata(defEmoji));
        }

        // Preservar nombres que el usuario ya haya tipeado en los inputs
        const currentNames = [];
        for (let i = 0; i < this.playerCount; i++) {
            const inp = document.getElementById(`player-input-${i}`);
            currentNames.push(inp && inp.value.trim() ? inp.value.trim() : defaults[i % defaults.length].name);
        }

        container.innerHTML = '';

        for (let i = 0; i < this.playerCount; i++) {
            const avatarObj = this.playerAvatars[i];
            const playerName = currentNames[i];

            const row = document.createElement('div');
            row.className = 'flex flex-col gap-1.5 bg-slate-50 p-2 sm:p-2.5 rounded-2xl border border-slate-200/80 shadow-xs focus-within:ring-2 focus-within:ring-blue-500 transition-all';
            row.innerHTML = `
                <div class="flex items-center gap-2.5">
                    <button type="button" class="avatar-select-btn w-11 h-11 rounded-xl ${avatarObj.bg} border-2 ${avatarObj.border} hover:scale-105 active:scale-95 transition-transform flex items-center justify-center text-xl shrink-0 shadow-xs cursor-pointer relative group" data-player-index="${i}" title="Tocá para cambiar avatar de ${playerName}">
                        <span id="player-avatar-icon-${i}">${avatarObj.emoji}</span>
                        <span class="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[9px] text-slate-600 shadow-2xs group-hover:bg-blue-600 group-hover:text-white transition-colors">✏️</span>
                    </button>
                    <div class="flex-1 min-w-0">
                        <input type="text" id="player-input-${i}" class="w-full bg-white px-3 py-1.5 rounded-xl font-bold text-sm text-slate-800 border border-slate-200 focus:outline-none shadow-inner" 
                               value="${playerName}" maxlength="24" 
                               placeholder="Nombre de ${this.mode === 'teams' ? 'equipo' : 'jugador'}">
                    </div>
                    <button type="button" class="btn-toggle-avatar-picker text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer shrink-0 flex items-center gap-1" data-player-index="${i}">
                        <span>Elegir</span>
                        <span class="text-[10px]">▾</span>
                    </button>
                    <div class="hidden sm:flex items-center pr-1 text-slate-400">
                        <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span class="text-[10px] font-extrabold ml-1 uppercase text-emerald-700">Listo</span>
                    </div>
                </div>

                <!-- Selector de Avatares desplegable (16 personajes) -->
                <div id="avatar-drawer-${i}" class="hidden flex-col gap-2 pt-2.5 pb-1 px-1 border-t border-slate-200/80 mt-1 animate-fadeIn">
                    <div class="flex items-center justify-between">
                        <span class="text-[11px] font-black uppercase tracking-wider text-slate-600">Elegí tu avatar favorito:</span>
                        <button type="button" class="btn-close-avatar-drawer text-[11px] text-slate-400 hover:text-slate-600 font-bold px-1.5 py-0.5 rounded cursor-pointer" data-player-index="${i}">✕ Cerrar</button>
                    </div>
                    <div class="grid grid-cols-8 gap-1.5 sm:gap-2">
                        ${AVAILABLE_AVATARS.map(av => `
                            <button type="button" class="avatar-option-btn w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${av.bg} border ${av.border} ${av.emoji === avatarObj.emoji ? 'ring-2 ring-blue-600 scale-105 shadow-sm' : 'hover:scale-110 opacity-90 hover:opacity-100'} flex items-center justify-center text-lg sm:text-xl transition-all cursor-pointer" data-player-index="${i}" data-emoji="${av.emoji}" title="${av.name}">
                                ${av.emoji}
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
            container.appendChild(row);
        }

        // Delegar eventos para abrir y cerrar el selector de avatares
        container.querySelectorAll('.avatar-select-btn, .btn-toggle-avatar-picker').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = btn.dataset.playerIndex;
                const drawer = document.getElementById(`avatar-drawer-${idx}`);
                if (drawer) {
                    const isClosed = drawer.classList.contains('hidden');
                    container.querySelectorAll('[id^="avatar-drawer-"]').forEach(d => {
                        d.classList.add('hidden');
                        d.classList.remove('flex');
                    });
                    if (isClosed) {
                        drawer.classList.remove('hidden');
                        drawer.classList.add('flex');
                    }
                }
            });
        });

        container.querySelectorAll('.btn-close-avatar-drawer').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = btn.dataset.playerIndex;
                const drawer = document.getElementById(`avatar-drawer-${idx}`);
                if (drawer) {
                    drawer.classList.add('hidden');
                    drawer.classList.remove('flex');
                }
            });
        });

        container.querySelectorAll('.avatar-option-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const pIdx = parseInt(btn.dataset.playerIndex, 10);
                const emoji = btn.dataset.emoji;
                const meta = getAvatarMetadata(emoji);
                this.playerAvatars[pIdx] = meta;

                // Actualizar ícono y colores en el botón del jugador
                const iconSpan = document.getElementById(`player-avatar-icon-${pIdx}`);
                if (iconSpan) iconSpan.textContent = meta.emoji;

                const avatarBtn = container.querySelector(`.avatar-select-btn[data-player-index="${pIdx}"]`);
                if (avatarBtn) {
                    avatarBtn.className = `avatar-select-btn w-11 h-11 rounded-xl ${meta.bg} border-2 ${meta.border} hover:scale-105 active:scale-95 transition-transform flex items-center justify-center text-xl shrink-0 shadow-xs cursor-pointer relative group`;
                }

                // Resaltar avatar elegido en el drawer
                const drawer = document.getElementById(`avatar-drawer-${pIdx}`);
                if (drawer) {
                    drawer.querySelectorAll('.avatar-option-btn').forEach(b => {
                        if (b.dataset.emoji === emoji) {
                            b.classList.add('ring-2', 'ring-blue-600', 'scale-105', 'shadow-sm');
                        } else {
                            b.classList.remove('ring-2', 'ring-blue-600', 'scale-105', 'shadow-sm');
                        }
                    });

                    setTimeout(() => {
                        drawer.classList.add('hidden');
                        drawer.classList.remove('flex');
                    }, 180);
                }

                if (this.audio) this.audio.playClack(380, 0.04);
            });
        });
    }

    showSetupScreen() {
        const setup = document.getElementById('setup-screen');
        const game = document.getElementById('game-screen');
        const btnExit = document.getElementById('btn-exit-game');
        if (setup) {
            setup.classList.remove('screen-hidden', 'hidden');
            setup.style.display = 'flex';
        }
        if (game) {
            game.classList.add('screen-hidden', 'hidden');
            game.style.display = 'none';
        }
        if (btnExit) {
            btnExit.classList.add('hidden');
            btnExit.classList.remove('flex');
        }
    }

    showGameScreen() {
        const setup = document.getElementById('setup-screen');
        const game = document.getElementById('game-screen');
        const btnExit = document.getElementById('btn-exit-game');
        if (setup) {
            setup.classList.add('screen-hidden', 'hidden');
            setup.style.display = 'none';
        }
        if (game) {
            game.classList.remove('screen-hidden', 'hidden');
            game.style.display = '';
        }
        if (btnExit) {
            btnExit.classList.remove('hidden');
            btnExit.classList.add('flex');
        }
    }

    renderDiceFace(val) {
        const diceCube = document.getElementById('diceCubeFace') || document.getElementById('diceCube');
        if (diceCube) {
            const diceFaces = [
                { value: 1, x: 0, y: 0 },
                { value: 2, x: 90, y: 0 },
                { value: 3, x: 0, y: -90 },
                { value: 4, x: 0, y: 90 },
                { value: 5, x: -90, y: 0 },
                { value: 6, x: 0, y: 180 }
            ];
            const selected = diceFaces.find(f => f.value === val) || diceFaces[0];
            this.fullRotations = (this.fullRotations || 2) + 2;
            const finalX = selected.x + (360 * this.fullRotations);
            const finalY = selected.y + (360 * this.fullRotations);
            diceCube.style.transform = `rotateX(${finalX}deg) rotateY(${finalY}deg)`;
        }
    }

    createBurst() {
        const container = document.getElementById('particlesLayer');
        const ring = document.getElementById('shockwaveRing');
        if (!container) return;

        container.innerHTML = '';
        const colors = ['#F59E0B', '#3B82F6', '#10B981', '#EC4899', '#8B5CF6', '#F97316'];
        const icons = ['⭐', '✨', '🎉', '🌟', '•'];
        const count = 18;

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'burst-particle text-sm select-none font-black';
            const isIcon = Math.random() > 0.45;
            if (isIcon) {
                particle.textContent = icons[Math.floor(Math.random() * icons.length)];
            } else {
                particle.style.width = `${Math.floor(Math.random() * 8 + 6)}px`;
                particle.style.height = `${Math.floor(Math.random() * 8 + 6)}px`;
                particle.style.borderRadius = '999px';
                particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            }

            const angle = (i / count) * 2 * Math.PI + (Math.random() * 0.3 - 0.15);
            const distance = Math.random() * 110 + 60;
            const dx = Math.cos(angle) * distance;
            const dy = Math.sin(angle) * distance;
            const rot = (Math.random() * 360 - 180) + 'deg';

            particle.style.setProperty('--dx', `${dx}px`);
            particle.style.setProperty('--dy', `${dy}px`);
            particle.style.setProperty('--rot', rot);
            particle.style.left = '50%';
            particle.style.top = '45%';
            container.appendChild(particle);
        }

        if (ring) {
            ring.classList.remove('opacity-0', 'shockwave-effect');
            void ring.offsetWidth;
            ring.classList.add('shockwave-effect');
        }

        setTimeout(() => {
            if (container) container.innerHTML = '';
        }, 1000);
    }

    startGame() {
        if (this.selectedTopics.length !== 5) {
            const counter = document.getElementById('local-topics-counter');
            if (counter) {
                counter.classList.add('animate-bounce');
                setTimeout(() => counter.classList.remove('animate-bounce'), 600);
            }
            return;
        }

        this.players = [];

        const defaultTeams = ['⚡', '🔥', '🚀', '👑'];
        const defaultIndividuals = ['😎', '🎸', '🔥', '👑'];
        const defaults = this.mode === 'teams' ? defaultTeams : defaultIndividuals;

        for (let i = 0; i < this.playerCount; i++) {
            const input = document.getElementById(`player-input-${i}`);
            const name = input && input.value.trim() ? input.value.trim() : (this.mode === 'teams' ? `Equipo ${i + 1}` : `Jugador ${i + 1}`);
            
            const avatarObj = (this.playerAvatars && this.playerAvatars[i])
                ? this.playerAvatars[i]
                : getAvatarMetadata(defaults[i % defaults.length]);

            this.players.push({
                id: i,
                name: name,
                avatar: avatarObj.emoji,
                avatarBg: `${avatarObj.bg} border-2 ${avatarObj.border}`,
                tokenGradient: avatarObj.gradient,
                position: 0,
                badges: new Set(),
                score: 0
            });
        }

        this.currentPlayerIndex = 0;
        this.round = 1;
        this.usedQuestions.clear();

        this.updateGradeLabels();
        this.updateBoardCategoryLabels();

        const sideCount = document.getElementById('sidebar-players-count');
        if (sideCount) sideCount.textContent = `${this.players.length} Jugadores`;

        this.showGameScreen();
        this.renderScoreboard();
        this.updateTurnDisplay();
        this.updatePawnPositions();
        this.renderDiceFace(5);

        const helperMsg = document.getElementById('helperMessage');
        const helperIcon = document.getElementById('helperIcon');
        if (helperMsg) {
            helperMsg.textContent = `Turno de ${this.players[0].name}. ¡Tirá el dado para avanzar por el tablero!`;
        }
        if (helperIcon) helperIcon.textContent = '🎯';
    }

    renderScoreboard() {
        const desktopContainer = document.getElementById('scoreboard-list');
        const mobileContainer = document.getElementById('mobile-players-hud');
        if (!desktopContainer && !mobileContainer) return;

        if (desktopContainer) desktopContainer.innerHTML = '';
        if (mobileContainer) {
            mobileContainer.innerHTML = '';
            if (this.players.length === 2) {
                mobileContainer.className = 'xl:hidden w-full max-w-md mx-auto grid grid-cols-2 gap-2 shrink-0';
            } else if (this.players.length === 3) {
                mobileContainer.className = 'xl:hidden w-full max-w-md mx-auto grid grid-cols-3 gap-1.5 shrink-0';
            } else {
                mobileContainer.className = 'xl:hidden w-full max-w-md mx-auto grid grid-cols-2 sm:grid-cols-4 gap-1.5 shrink-0';
            }
        }

        const badgeKeys = [...this.selectedTopics];

        this.players.forEach((p, idx) => {
            const isActive = this.isOnline ? (idx === this.currentPlayerIndex) : (p.id === this.currentPlayerIndex);

            // 1. Desktop card matching Stitch Redesign (compact proportional)
            if (desktopContainer) {
                const article = document.createElement('article');
                article.className = isActive
                    ? 'bg-gradient-to-r from-[#1e293b] via-[#1a2d48] to-[#1e293b] border-2 border-[#38bdf8] rounded-2xl p-3 sm:p-3.5 shadow-[0_0_20px_rgba(56,189,248,0.35)] relative transition-all ring-1 ring-[#38bdf8]/40'
                    : 'bg-[#1e293b] border border-[#334155] rounded-2xl p-3 sm:p-3.5 shadow-md relative transition-all';

                let badgesHtml = '';
                badgeKeys.forEach(k => {
                    const meta = this.getSubjectTheme(k);
                    const has = p.badges.has(k);
                    const badgeIcon = `<span class="text-base leading-none">${meta.emoji}</span>`;

                    if (has) {
                        badgesHtml += `
                            <div class="bg-[#0f172a] border-2 border-amber-400/90 rounded-xl py-1.5 px-0.5 flex flex-col items-center justify-center shadow-[0_0_12px_rgba(251,191,36,0.3)] hover:bg-[#1e293b] transition relative cursor-default" title="${meta.name} lograda">
                                ${badgeIcon}
                                <span class="text-[10px] font-black text-amber-300 leading-none mt-0.5">${meta.short}</span>
                                <span class="absolute -top-1.5 -right-1 text-[10px]">⭐</span>
                            </div>
                        `;
                    } else {
                        badgesHtml += `
                            <div class="bg-[#0f172a]/85 border border-[#334155] rounded-xl py-1.5 px-0.5 flex flex-col items-center justify-center shadow-inner opacity-85 hover:opacity-100 transition cursor-default" title="${meta.name} pendiente">
                                <div class="opacity-75 contrast-125 filter">${badgeIcon}</div>
                                <span class="text-[10px] font-bold text-slate-300 leading-none mt-0.5">${meta.short}</span>
                            </div>
                        `;
                    }
                });

                article.innerHTML = `
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-2.5">
                            <div class="w-11 h-11 rounded-xl ${p.avatarBg || 'bg-slate-800'} border-2 ${isActive ? 'border-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.5)]' : 'border-slate-700'} flex items-center justify-center text-xl shadow-inner relative shrink-0">
                                ${p.avatar}
                                ${isActive ? '<span class="absolute -bottom-1 -right-1 text-xs">⭐</span>' : ''}
                            </div>
                            <div class="min-w-0">
                                <h3 class="font-black text-white text-sm sm:text-base truncate max-w-[120px] leading-tight">${p.name}</h3>
                                <p class="text-xs font-extrabold ${isActive ? 'text-sky-400' : 'text-slate-400'} leading-tight">
                                    ${p.badges.size} / 5 Insignias
                                </p>
                            </div>
                        </div>
                        <div class="flex flex-col items-end gap-1 shrink-0">
                            ${isActive ? `
                            <span class="text-[9px] font-black tracking-wider bg-[#38bdf8] text-slate-950 px-2 py-0.5 rounded-full uppercase shadow-xs">TURNO</span>
                            ` : ''}
                            <span class="text-xs font-bold text-slate-400" id="player-tile-tag-${p.id}">
                                Casilla #${p.position + 1}
                            </span>
                        </div>
                    </div>

                    <!-- Barra de progreso hacia canje de 300 puntos -->
                    <div class="mt-2 flex flex-col gap-0.5 w-full">
                        <div class="flex items-center justify-between text-xs font-bold text-slate-300">
                            <span class="flex items-center gap-1">⭐ Puntos: <strong class="text-amber-400 font-extrabold text-xs sm:text-sm">${p.score}</strong></span>
                            <span class="text-amber-400 font-extrabold text-xs">${p.score % 300}/300 pts</span>
                        </div>
                        <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden border border-[#334155]">
                            <div class="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-300" style="width: ${Math.min(100, ((p.score % 300) / 300) * 100)}%"></div>
                        </div>
                    </div>

                    <!-- 5 Subject Insignia Medal Slots -->
                    <div class="mt-2.5 pt-2 border-t ${isActive ? 'border-[#38bdf8]/30' : 'border-[#334155]/60'} grid grid-cols-5 gap-1 text-center">
                        ${badgesHtml}
                    </div>
                `;
                desktopContainer.appendChild(article);
            }

            // 2. Mobile HUD Card
            if (mobileContainer) {
                const mobArticle = document.createElement('article');
                mobArticle.className = isActive
                    ? 'p-2 rounded-2xl border-2 border-[#38bdf8] bg-[#1e293b] shadow-[0_0_15px_rgba(56,189,248,0.3)] relative flex flex-col justify-between'
                    : 'p-2 rounded-2xl border border-[#334155] bg-[#1e293b] shadow-xs flex flex-col justify-between';

                let miniBadges = '';
                badgeKeys.forEach(k => {
                    const meta = this.getSubjectTheme(k);
                    const has = p.badges.has(k);
                    const miniIcon = `<span class="text-[11px] leading-none">${meta.emoji}</span>`;
                    if (has) {
                        miniBadges += `<span title="${meta.name}">⭐</span>`;
                    } else {
                        miniBadges += `<span class="opacity-75 contrast-125 flex items-center justify-center text-slate-300" title="${meta.name}">${miniIcon}</span>`;
                    }
                });

                mobArticle.innerHTML = `
                    ${isActive ? `
                    <div class="absolute -top-2 right-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-[9px] tracking-wider px-2 py-0.5 rounded-full uppercase turn-glow shadow-xs">
                        Turno
                    </div>` : ''}
                    <div class="flex items-center gap-1.5 mb-1">
                        <div class="w-7 h-7 rounded-lg ${p.avatarBg || 'bg-slate-800'} flex items-center justify-center text-sm shrink-0 shadow-inner">
                            ${p.avatar}
                        </div>
                        <div class="min-w-0">
                            <h3 class="font-extrabold text-[11px] text-white leading-none truncate">${p.name}</h3>
                            <span class="text-[9px] ${isActive ? 'text-cyan-400 font-black' : 'text-slate-400 font-bold'}">Casilla #${p.position + 1}</span>
                        </div>
                    </div>
                    <div class="flex items-center justify-between ${isActive ? 'bg-[#0f172a] border-cyan-500/40' : 'bg-[#0f172a]/70 border-[#334155]'} px-1 py-0.5 rounded-lg border text-[11px]">
                        ${miniBadges}
                    </div>
                `;
                mobileContainer.appendChild(mobArticle);
            }
        });
    }

    updateTurnDisplay() {
        const player = this.players[this.currentPlayerIndex];
        const turnPill = document.getElementById('turnPill');
        if (turnPill) {
            turnPill.innerHTML = `
                <span class="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8] animate-pulse"></span>
                Es el turno de <span class="text-[#38bdf8] font-black">${player.name}</span> (${player.avatar})
            `;
        }

        const roundInd = document.getElementById('round-indicator');
        if (roundInd) roundInd.textContent = `${this.round} / 10`;

        const helperMsg = document.getElementById('helperMessage');
        const helperIcon = document.getElementById('helperIcon');
        if (helperMsg) {
            helperMsg.textContent = `Turno de ${player.name}. ¡Tirá el dado para avanzar por el tablero!`;
        }
        if (helperIcon) helperIcon.textContent = '🎯';

        this.renderScoreboard();
    }

    updatePawnPositions() {
        // Limpiar todas las ranuras de fichas en los 26 casilleros
        for (let i = 1; i <= 26; i++) {
            const slot = document.getElementById(`pawns-tile-${i}`);
            if (slot) slot.innerHTML = '';
            const t = document.getElementById(`tile-${i}`);
            if (t) {
                t.classList.remove('tile-active-target', 'ring-4', 'ring-blue-500', 'scale-[1.03]');
                const oldTooltip = t.querySelector('.stitch-target-tooltip');
                if (oldTooltip) oldTooltip.remove();
            }
        }

        // Colocar cada jugador en su casillero
        this.players.forEach(p => {
            const tileNum = p.position + 1;
            const slot = document.getElementById(`pawns-tile-${tileNum}`);
            if (slot) {
                const token = document.createElement('div');
                const isActive = p.id === this.currentPlayerIndex;
                token.className = isActive
                    ? `bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-900 text-[10px] font-black px-1 sm:px-2 py-0.5 rounded-full shadow-lg border border-white sm:border-2 flex items-center gap-0.5 sm:gap-1 token-bouncing z-30 ring-2 ring-yellow-400 select-none`
                    : `bg-sky-400 text-slate-900 text-[10px] font-black px-1 sm:px-1.5 py-0.5 rounded-full shadow border border-white sm:border-2 flex items-center gap-0.5 select-none`;
                token.innerHTML = `<span class="text-[10px] sm:text-xs leading-none">${p.avatar}</span><span class="hidden sm:inline">${p.name}</span>`;
                token.title = `${p.name} (Casillero #${tileNum})`;
                slot.appendChild(token);
            }
        });

        // Resaltar casillero del jugador actual con estilo Stitch
        if (this.players && this.players[this.currentPlayerIndex]) {
            const activePlayer = this.players[this.currentPlayerIndex];
            const activeTileNum = activePlayer.position + 1;
            const activeTileEl = document.getElementById(`tile-${activeTileNum}`);
            if (activeTileEl) {
                activeTileEl.classList.add('tile-active-target');
            }
        }
    }

    rollDice() {
        if (this.isRolling || this.isMoving || this.isQuestionActive) return;
        if (this.isOnline && this.onlineManager && !this.onlineManager.canIRollDice()) return;
        this.isRolling = true;
        this.updateDiceInteractivity();

        this.audio.init();

        const rollBtn = document.getElementById('rollDiceBtn');
        const diceCube = document.getElementById('diceCubeFace') || document.getElementById('diceCube');
        const btnText = document.getElementById('btnText');
        const btnIcon = document.getElementById('btnIcon');
        const turnPill = document.getElementById('turnPill');
        const helperMsg = document.getElementById('helperMessage');
        const helperIcon = document.getElementById('helperIcon');
        const resultToast = document.getElementById('resultFloatingToast') || document.getElementById('resultToast');
        const toastValue = document.getElementById('toastValue') || document.getElementById('toastDiceHeader');
        const lastRollLog = document.getElementById('lastRollLog') || document.getElementById('toastSubtext');

        if (rollBtn) {
            rollBtn.disabled = true;
            rollBtn.classList.add('opacity-80', 'cursor-not-allowed', 'translate-y-1');
        }
        if (btnText) btnText.textContent = 'Tirando...';
        if (btnIcon) {
            btnIcon.innerHTML = `<svg class="animate-spin h-5 w-5 text-white inline-block mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>`;
        }

        if (turnPill) {
            turnPill.innerHTML = `<span class="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8] animate-ping"></span> Rodando el dado de la suerte...`;
        }
        if (helperIcon) helperIcon.textContent = '🎲';
        if (helperMsg) helperMsg.textContent = '¡El dado está en el aire! Crucemos los dedos...';

        if (resultToast) {
            resultToast.classList.add('hidden');
            resultToast.classList.remove('pop-in-toast');
        }

        // Animación 3D del cubo
        if (diceCube) {
            diceCube.classList.remove('dice-rolling');
            void diceCube.offsetWidth;
            diceCube.classList.add('dice-rolling');
        }

        let rollStep = 0;
        const totalSteps = 10;
        const shuffleInterval = setInterval(() => {
            rollStep++;
            this.audio.playClack(300 + rollStep * 20, 0.035);
            if (rollStep >= totalSteps) {
                clearInterval(shuffleInterval);
            }
        }, 85);

        setTimeout(() => {
            if (diceCube) {
                diceCube.classList.remove('dice-rolling');
            }

            // Quitar el cartel de "Tirando..." apenas el dado frena su movimiento
            if (btnText) btnText.textContent = '¡TIRAR DADO!';
            if (btnIcon) btnIcon.textContent = '🎲';

            const finalNumber = Math.floor(Math.random() * 6) + 1;
            if (helperIcon) helperIcon.textContent = '🎯';
            if (helperMsg) helperMsg.textContent = `¡${this.players[this.currentPlayerIndex].name} sacó un ${finalNumber}!`;
            this.renderDiceFace(finalNumber);

            this.audio.playDingSuccess();
            this.createBurst();

            const currPlayer = this.players[this.currentPlayerIndex];

            if (toastValue) {
                toastValue.textContent = `¡Sacaste un ${finalNumber}! Avanzas ${finalNumber} casillas`;
            }
            if (lastRollLog) {
                const targetTile = (currPlayer.position + finalNumber) % 26 + 1;
                const meta = TILES_METADATA[targetTile - 1];
                lastRollLog.innerHTML = `¡${currPlayer.name} avanza hacia <strong class="text-amber-300 font-extrabold">${meta.label} (Casilla #${meta.id})</strong>!`;
            }
            if (resultToast) {
                resultToast.classList.remove('hidden');
                resultToast.classList.remove('pop-in-toast');
                void resultToast.offsetWidth;
                resultToast.classList.add('pop-in-toast');
            }
            if (turnPill) {
                turnPill.innerHTML = `
                    <span class="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]"></span>
                    Es el turno de <span class="text-[#38bdf8] font-black">${currPlayer.name}</span> (${currPlayer.avatar})
                `;
            }

            if (this.isOnline && this.onlineManager) {
                this.onlineManager.sendDiceRoll(finalNumber);
            }

            setTimeout(() => {
                this.isRolling = false;
                this.updateDiceInteractivity();
                this.movePlayer(finalNumber);
            }, 600);

        }, 1100);
    }

    updateDiceInteractivity() {
        const diceArea = document.getElementById('diceClickArea');
        const rollBtn = document.getElementById('rollDiceBtn');
        const isOnlineBlocked = this.isOnline && this.onlineManager && !this.onlineManager.canIRollDice();
        const canRoll = !this.isRolling && !this.isMoving && !this.isQuestionActive && !isOnlineBlocked;

        if (diceArea) {
            if (canRoll) {
                diceArea.classList.remove('pointer-events-none', 'opacity-50', 'cursor-not-allowed');
                diceArea.classList.add('cursor-pointer');
                diceArea.setAttribute('title', '¡Haz click para tirar el dado!');
            } else {
                diceArea.classList.add('pointer-events-none', 'opacity-50', 'cursor-not-allowed');
                diceArea.classList.remove('cursor-pointer');
                diceArea.setAttribute('title', this.isQuestionActive ? 'Pregunta en curso...' : 'Esperando tu turno...');
            }
        }

        if (rollBtn) {
            rollBtn.disabled = !canRoll;
            if (canRoll) {
                rollBtn.classList.remove('opacity-60', 'cursor-not-allowed');
            } else {
                rollBtn.classList.add('opacity-60', 'cursor-not-allowed');
            }
        }
    }

    movePlayer(steps) {
        this.isMoving = true;
        const player = this.players[this.currentPlayerIndex];
        let remainingSteps = steps;

        const helperMsg = document.getElementById('helperMessage');
        const helperIcon = document.getElementById('helperIcon');
        if (helperMsg) {
            helperMsg.textContent = `${player.name} avanza ${steps} casilleros hacia su destino...`;
        }
        if (helperIcon) helperIcon.textContent = '🏃';

        const stepInterval = setInterval(() => {
            player.position = (player.position + 1) % 26;
            this.updatePawnPositions();
            this.audio.playPawnHop();
            remainingSteps--;

            const tag = document.getElementById(`player-tile-tag-${player.id}`);
            if (tag) tag.textContent = `Casillero #${player.position + 1}`;

            if (remainingSteps <= 0) {
                clearInterval(stepInterval);
                this.isMoving = false;
                this.onPlayerLanded();
            }
        }, 220);
    }

    onPlayerLanded() {
        this.isQuestionActive = true;
        this.updateDiceInteractivity();
        const player = this.players[this.currentPlayerIndex];
        const tile = TILES_METADATA[player.position];
        this.currentTile = tile;

        // Persistir inmediatamente la posicion final en Firebase al aterrizar
        if (this.isOnline && this.onlineManager && player.id === this.onlineManager.myPlayerId) {
            this.onlineManager.updatePlayerPosition(player.id, player.position);
        }

        // Si es casillero Comodín, permitir elegir materia
        if (tile.cat === 'comodin') {
            const turnPill = document.getElementById('turnPill');
            if (turnPill) {
                turnPill.innerHTML = `<span class="w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc] animate-pulse"></span> ¡${player.name} cayó en <strong class="text-purple-300 font-black text-sm ml-1">COMODÍN</strong> (Casilla #${tile.id})!`;
            }
            const helperMsg = document.getElementById('helperMessage');
            if (helperMsg) {
                helperMsg.textContent = `¡Casillero Comodín! ${player.name} elige sobre qué temática responder.`;
            }
            if (this.isOnline && this.onlineManager) {
                this.onlineManager.sendComodinActive(tile, player);
            }
            if (!this.isOnline || (this.onlineManager && player.id === this.onlineManager.myPlayerId)) {
                setTimeout(() => {
                    this.openComodinModal(player);
                }, 650);
            }
            return;
        }

        const turnPill = document.getElementById('turnPill');
        if (turnPill) {
            turnPill.innerHTML = `<span class="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]"></span> ¡${player.name} cayó en <strong class="text-cyan-300 font-black text-sm ml-1">${tile.label}</strong> (Casilla #${tile.id})!`;
        }

        const helperMsg = document.getElementById('helperMessage');
        const helperIcon = document.getElementById('helperIcon');
        if (helperMsg) {
            helperMsg.textContent = `¡Llegaste a la casilla #${tile.id}! Respondé la pregunta para sumar puntos y medallas.`;
        }
        if (helperIcon) helperIcon.textContent = '✨';

        const lastRollStatus = document.getElementById('lastRollStatus');
        if (lastRollStatus) {
            lastRollStatus.textContent = `¡En Casillero #${tile.id}!`;
        }

        setTimeout(() => {
            this.openQuestionModal(tile);
        }, 750);
    }

    openQuestionModal(tile) {
        this.isQuestionActive = true;
        this.updateDiceInteractivity();
        const player = this.players[this.currentPlayerIndex];
        const theme = this.getSubjectTheme(tile.cat);

        // Filtrar preguntas del banco temático por categoría
        let totalCategoryQuestions = QUESTIONS_DATA.filter(q => q.category === tile.cat);

        // Fallback seguro si no hubiera preguntas en esa categoría
        if (totalCategoryQuestions.length === 0) {
            totalCategoryQuestions = [...QUESTIONS_DATA];
        }

        let availableQuestions = totalCategoryQuestions.filter(q => 
            !this.usedQuestions.has(q.id || q.question)
        );

        if (availableQuestions.length === 0) {
            totalCategoryQuestions.forEach(q => this.usedQuestions.delete(q.id || q.question));
            availableQuestions = [...totalCategoryQuestions];
        }

        const randomIndex = Math.floor(Math.random() * availableQuestions.length);
        const question = availableQuestions[randomIndex];

        this.usedQuestions.add(question.id || question.question);
        this.currentQuestion = question;

        const remainingCount = availableQuestions.length - 1;

        // Header del modal
        const modalHeader = document.getElementById('modal-header');
        if (modalHeader && theme) modalHeader.style.backgroundColor = theme.headerBg;

        const catIcon = document.getElementById('q-category-icon');
        if (catIcon) catIcon.textContent = theme ? theme.emoji : tile.icon;

        const catLabel = theme ? theme.name : tile.label;
        const catName = document.getElementById('q-category-name');
        if (catName) catName.textContent = catLabel.toUpperCase();

        const badgeTag = document.getElementById('q-badge-indicator');
        if (badgeTag) {
            if (tile.star && !player.badges.has(tile.cat)) {
                badgeTag.style.display = 'inline-block';
                badgeTag.textContent = `⭐ ¡CASILLERO DE MEDALLA DE ${catLabel.toUpperCase()}!`;
            } else {
                badgeTag.style.display = 'none';
            }
        }

        const turnTag = document.getElementById('q-player-turn');
        if (turnTag) turnTag.innerHTML = `Turno de: <strong>${player.avatar} ${player.name}</strong>`;

        const gradeTag = document.getElementById('q-grade-tag');
        if (gradeTag) {
            gradeTag.textContent = `Desafío Pop · ${remainingCount} restantes`;
        }

        const questionText = document.getElementById('question-text');
        if (questionText) questionText.textContent = question.question;

        // Configurar botón de audio pronunciación y lectura en voz alta (Español e Inglés)
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        const speakBtn = document.getElementById('btn-speak-question');
        if (speakBtn) {
            speakBtn.classList.remove('ring-2', 'ring-indigo-400', 'bg-indigo-100', 'animate-pulse');
            speakBtn.classList.remove('hidden');
            speakBtn.classList.add('flex');
            speakBtn.onclick = (e) => {
                e.stopPropagation();
                this.speakQuestion(question.question);
            };

            // Reproducción automática SOLO si el sonido general está habilitado
            if (this.audio && this.audio.enabled) {
                setTimeout(() => {
                    const modal = document.getElementById('question-modal');
                    if (modal && !modal.classList.contains('hidden') && this.currentQuestion === question) {
                        this.speakQuestion(question.question);
                    }
                }, 350);
            }
        }

        // Opciones interactivas con barajado aleatorio (Fisher-Yates Shuffle)
        const optionsGrid = document.getElementById('options-grid');
        if (optionsGrid) {
            optionsGrid.innerHTML = '';
            const letters = ['A', 'B', 'C', 'D'];

            // Crear array mapeado identificando la opción correcta original
            const mappedOptions = question.options.map((optText, origIdx) => ({
                text: optText,
                isCorrect: origIdx === question.correct
            }));

            // Barajar aleatoriamente el orden de las opciones (A, B, C, D)
            for (let i = mappedOptions.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [mappedOptions[i], mappedOptions[j]] = [mappedOptions[j], mappedOptions[i]];
            }

            // Guardar el nuevo índice donde quedó la respuesta correcta
            this.currentCorrectOptionIndex = mappedOptions.findIndex(o => o.isCorrect);

            mappedOptions.forEach((opt, idx) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn flex items-center gap-2.5 py-2.5 px-3 sm:py-3 sm:px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 font-bold text-xs sm:text-sm text-left border-2 border-slate-700 hover:border-cyan-400 transition-all cursor-pointer shadow-xs active:translate-y-0.5 text-slate-100';
                btn.innerHTML = `
                    <span class="w-8 h-8 rounded-xl bg-slate-900 shadow-xs flex items-center justify-center font-black text-xs text-cyan-400 shrink-0 border border-slate-700">${letters[idx]}</span>
                    <span class="flex-1">${opt.text}</span>
                `;
                btn.addEventListener('click', () => this.handleAnswer(idx));
                optionsGrid.appendChild(btn);
            });
        }

        const feedbackBox = document.getElementById('feedback-box');
        const feedbackExp = document.getElementById('feedback-explanation');
        if (feedbackExp) feedbackExp.textContent = '';
        if (feedbackBox) {
            feedbackBox.classList.add('hidden');
            feedbackBox.className = 'hidden p-3 sm:p-3.5 rounded-2xl border flex flex-col gap-1.5 mt-1 shrink-0 bg-slate-800/90 border-slate-700';
        }

        const modal = document.getElementById('question-modal');
        if (modal) {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        if (this.isOnline && this.onlineManager) {
            this.onlineManager.sendQuestionOpened(tile, question);
        }

        this.startQuestionTimer();
    }

    startQuestionTimer() {
        if (this.timer) clearInterval(this.timer);

        const timerNum = document.getElementById('timer-number');
        const timerBar = document.getElementById('timer-bar');

        // Modo Sin Límite de Tiempo (Infinito)
        if (this.questionTimeLimit === 0) {
            if (timerNum) {
                timerNum.textContent = '♾️';
                timerNum.title = 'Sin límite de tiempo';
            }
            if (timerBar) {
                timerBar.style.width = '100%';
                timerBar.style.backgroundColor = '#10b981';
            }
            return;
        }

        const maxSecs = this.questionTimeLimit || 25;
        this.timerSeconds = maxSecs;

        if (timerNum) timerNum.textContent = this.timerSeconds;
        if (timerBar) {
            timerBar.style.width = '100%';
            timerBar.style.backgroundColor = '#10b981';
        }

        this.timer = setInterval(() => {
            this.timerSeconds--;
            if (timerNum) timerNum.textContent = this.timerSeconds;

            const percentage = Math.max(0, (this.timerSeconds / maxSecs) * 100);
            if (timerBar) {
                timerBar.style.width = `${percentage}%`;

                const dangerThreshold = Math.max(4, Math.floor(maxSecs * 0.25));
                const warningThreshold = Math.max(8, Math.floor(maxSecs * 0.5));

                if (this.timerSeconds <= dangerThreshold) {
                    timerBar.style.backgroundColor = '#ef4444';
                } else if (this.timerSeconds <= warningThreshold) {
                    timerBar.style.backgroundColor = '#f59e0b';
                }
            }

            if (this.timerSeconds <= 0) {
                clearInterval(this.timer);
                this.handleAnswer(-1);
            }
        }, 1000);
    }

    handleAnswer(selectedIndex) {
        clearInterval(this.timer);
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();

        const optionsBtns = document.querySelectorAll('.option-btn');
        optionsBtns.forEach(b => b.disabled = true);

        const isCorrect = selectedIndex === (this.currentCorrectOptionIndex !== undefined ? this.currentCorrectOptionIndex : this.currentQuestion.correct);
        const player = this.players[this.currentPlayerIndex];
        const tile = this.currentTile;
        const theme = tile ? this.getSubjectTheme(tile.cat) : null;

        if (selectedIndex >= 0 && optionsBtns[selectedIndex]) {
            if (isCorrect) {
                optionsBtns[selectedIndex].className = 'option-btn flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-950/80 border-2 border-emerald-400 font-bold text-sm text-emerald-200 shadow-[0_0_15px_rgba(52,211,153,0.3)]';
            } else {
                optionsBtns[selectedIndex].className = 'option-btn flex items-center gap-3 p-3.5 rounded-2xl bg-rose-950/80 border-2 border-rose-400 font-bold text-sm text-rose-200 shadow-[0_0_15px_rgba(244,63,94,0.3)]';
            }
        }

        const correctIdx = (this.currentCorrectOptionIndex !== undefined ? this.currentCorrectOptionIndex : this.currentQuestion.correct);
        if (optionsBtns[correctIdx]) {
            optionsBtns[correctIdx].className = 'option-btn flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-950/80 border-2 border-emerald-400 font-bold text-sm text-emerald-200 shadow-[0_0_15px_rgba(52,211,153,0.3)]';
        }

        const feedbackBox = document.getElementById('feedback-box');
        const feedbackTitle = document.getElementById('feedback-title');
        const feedbackExp = document.getElementById('feedback-explanation');

        if (feedbackBox) {
            feedbackBox.classList.remove('hidden');

            let wonMedal = false;
            if (isCorrect) {
                this.audio.playCorrect();
                const prevScore = player.score;
                player.score += 100;

                // Verificar si alcanzó múltiplo de 300 puntos y aún le faltan medallas
                const prevThreshold = Math.floor(prevScore / 300);
                const newThreshold = Math.floor(player.score / 300);
                if (newThreshold > prevThreshold && player.badges.size < 5) {
                    player.pendingMedalRedeem = true;
                }

                let extraMsg = '';
                if (tile.star && !player.badges.has(tile.cat)) {
                    player.badges.add(tile.cat);
                    wonMedal = true;
                    const catLabel = theme ? theme.name : tile.label;
                    extraMsg = ` ¡Ganaste la medalla de ${catLabel}! 🎖️`;
                    this.audio.playBadgeWon();
                    this.confetti.fire();
                }

                feedbackBox.className = 'p-3 sm:p-3.5 rounded-2xl border-2 border-emerald-500/60 bg-emerald-950/90 shadow-[0_0_20px_rgba(16,185,129,0.25)] flex flex-col gap-1.5 mt-1';
                if (feedbackTitle) {
                    feedbackTitle.className = 'font-black text-sm sm:text-base text-emerald-400';
                    feedbackTitle.textContent = `¡CORRECTO! 🎉${extraMsg}`;
                }
                if (feedbackExp) {
                    feedbackExp.className = 'text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed';
                }
            } else {
                this.audio.playWrong();
                feedbackBox.className = 'p-3 sm:p-3.5 rounded-2xl border-2 border-rose-500/60 bg-rose-950/90 shadow-[0_0_20px_rgba(244,63,94,0.25)] flex flex-col gap-1.5 mt-1';
                if (feedbackTitle) {
                    feedbackTitle.className = 'font-black text-sm sm:text-base text-rose-400';
                    feedbackTitle.textContent = selectedIndex === -1 ? '¡TIEMPO AGOTADO! ⏰' : '¡INCORRECTO! ❌';
                }
                if (feedbackExp) {
                    feedbackExp.className = 'text-xs sm:text-sm text-rose-100 font-medium leading-relaxed';
                }
            }

            if (feedbackExp) feedbackExp.textContent = this.currentQuestion.explanation;
        }

        this.renderScoreboard();

        if (this.isOnline && this.onlineManager) {
            this.onlineManager.sendAnswer(
                isCorrect,
                player.position,
                Array.from(player.badges),
                player.score,
                tile.label,
                wonMedal,
                this.currentQuestion.explanation
            );
        }

        const requiredBadges = this.winGoal === 'fast' ? 2 : 4;
        if (player.badges.size >= requiredBadges) {
            setTimeout(() => {
                const modal = document.getElementById('question-modal');
                if (modal) modal.classList.add('hidden'), modal.classList.remove('flex');
                this.triggerVictory(player);
            }, 2500);
        }
    }

    nextTurn() {
        this.isQuestionActive = false;
        this.updateDiceInteractivity();
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        const modal = document.getElementById('question-modal');
        if (modal) modal.classList.add('hidden'), modal.classList.remove('flex');

        const player = this.players[this.currentPlayerIndex];
        // Si el jugador sumó 300 puntos y tiene pendiente canjear su medalla (Opción A)
        if (player && player.pendingMedalRedeem) {
            if (!this.isOnline || (this.onlineManager && player.id === this.onlineManager.myPlayerId)) {
                this.openPointsRedeemModal(player);
                return;
            }
        }

        if (this.isOnline && this.onlineManager) {
            this.onlineManager.advanceTurn();
            return;
        }

        this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
        if (this.currentPlayerIndex === 0) {
            this.round++;
        }

        this.updateTurnDisplay();
        this.updatePawnPositions();

        const rollBtn = document.getElementById('rollDiceBtn');
        const btnText = document.getElementById('btnText');
        const btnIcon = document.getElementById('btnIcon');

        if (rollBtn) {
            rollBtn.disabled = false;
            rollBtn.classList.add('shadow-3d-btn');
            rollBtn.classList.remove('opacity-80', 'cursor-not-allowed', 'translate-y-1');
        }
        if (btnText) btnText.textContent = '¡TIRAR DADO!';
        if (btnIcon) btnIcon.textContent = '🎲';

        const nextPlayer = this.players[this.currentPlayerIndex];
        const helperMsg = document.getElementById('helperMessage');
        const helperIcon = document.getElementById('helperIcon');
        if (helperMsg) {
            helperMsg.textContent = `Turno de ${nextPlayer.name}. ¡Tirá el dado para avanzar!`;
        }
        if (helperIcon) helperIcon.textContent = '🎯';

        const lastRollStatus = document.getElementById('lastRollStatus');
        if (lastRollStatus) {
            lastRollStatus.textContent = '¡Listo para tirar!';
        }
    }

    triggerVictory(player) {
        this.audio.playVictory();
        this.confetti.fire();

        const winnerAvatar = document.getElementById('winner-avatar');
        if (winnerAvatar) winnerAvatar.textContent = player.avatar;

        const winnerName = document.getElementById('winner-name');
        if (winnerName) winnerName.textContent = player.name;

        const badgesContainer = document.getElementById('winner-badges-show');
        if (badgesContainer) {
            badgesContainer.innerHTML = '';
            if (player.badges && player.badges.size > 0) {
                player.badges.forEach(catKey => {
                    const theme = this.getSubjectTheme(catKey);
                    if (!theme) return;
                    const badgeIcon = `<span class="text-xl leading-none">${theme.emoji}</span>`;
                    const badgeCard = document.createElement('div');
                    badgeCard.className = `w-14 h-14 rounded-2xl flex flex-col items-center justify-center shadow-xs border-2 ${theme.activeRing} relative p-1`;
                    badgeCard.innerHTML = `
                        <div class="scale-110 flex items-center justify-center">${badgeIcon}</div>
                        <span class="text-[9px] font-black mt-0.5 leading-none">${theme.short}</span>
                        <span class="absolute -top-1 -right-1 text-[10px]">⭐</span>
                    `;
                    badgeCard.title = theme.name;
                    badgesContainer.appendChild(badgeCard);
                });
            } else {
                badgesContainer.innerHTML = '<span class="text-xs font-extrabold text-amber-700 bg-amber-100/80 border border-amber-300 px-3 py-1 rounded-full shadow-2xs">⭐ ¡Victoria por Puntos Acumulados!</span>';
            }
        }

        const victoryModal = document.getElementById('victory-modal');
        if (victoryModal) {
            victoryModal.classList.remove('hidden');
            victoryModal.classList.add('flex');
        }
    }

    // =========================================================================
    // MODO ESPECTADOR EN VIVO (ONLINE MULTIPLAYER REAL-TIME)
    // =========================================================================
    showRemoteRoll(rollerId, diceValue) {
        const roller = this.players.find(p => p.id === rollerId) || this.players[this.currentPlayerIndex];
        const turnPill = document.getElementById('turnPill');
        const helperMsg = document.getElementById('helperMessage');
        const resultToast = document.getElementById('resultFloatingToast') || document.getElementById('resultToast');
        const toastValue = document.getElementById('toastValue') || document.getElementById('toastDiceHeader');
        const lastRollLog = document.getElementById('lastRollLog') || document.getElementById('toastSubtext');

        if (turnPill) {
            turnPill.innerHTML = `<span class="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8] animate-ping"></span> ${roller.name} está tirando el dado...`;
        }
        if (helperMsg) {
            helperMsg.textContent = `${roller.name} está tirando el dado en vivo...`;
        }

        const diceCube = document.getElementById('diceCubeFace') || document.getElementById('diceCube');
        if (diceCube) {
            diceCube.classList.remove('dice-rolling');
            void diceCube.offsetWidth;
            diceCube.classList.add('dice-rolling');
        }

        setTimeout(() => {
            if (diceCube) {
                diceCube.classList.remove('dice-rolling');
            }

            this.renderDiceFace(diceValue);
            this.audio.playDingSuccess();
            this.createBurst();

            if (toastValue) {
                toastValue.textContent = `¡${roller.name} sacó un ${diceValue}! Avanza ${diceValue} casillas`;
            }
            if (lastRollLog) {
                const targetTile = (roller.position + diceValue) % 26 + 1;
                const meta = TILES_METADATA[targetTile - 1];
                lastRollLog.innerHTML = `¡${roller.name} avanza hacia <strong class="text-amber-300 font-extrabold">${meta.label} (Casilla #${meta.id})</strong>!`;
            }
            if (resultToast) {
                resultToast.classList.remove('hidden');
                resultToast.classList.remove('pop-in-toast');
                void resultToast.offsetWidth;
                resultToast.classList.add('pop-in-toast');
            }
            if (turnPill) {
                turnPill.innerHTML = `
                    <span class="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]"></span>
                    Es el turno de <span class="text-[#38bdf8] font-black">${roller.name}</span> (${roller.avatar})
                `;
            }

            setTimeout(() => {
                this.remoteMovePlayer(roller, diceValue);
            }, 600);
        }, 1100);
    }

    remoteMovePlayer(player, steps) {
        this.isMoving = true;
        let remainingSteps = steps;

        const helperMsg = document.getElementById('helperMessage');
        const helperIcon = document.getElementById('helperIcon');
        if (helperMsg) {
            helperMsg.textContent = `${player.name} avanza ${steps} casilleros por la pista...`;
        }
        if (helperIcon) helperIcon.textContent = '🏃';

        const stepInterval = setInterval(() => {
            player.position = (player.position + 1) % 26;
            this.updatePawnPositions();
            this.audio.playPawnHop();
            remainingSteps--;

            const tag = document.getElementById(`player-tile-tag-${player.id}`);
            if (tag) tag.textContent = `Casillero #${player.position + 1}`;

            if (remainingSteps <= 0) {
                clearInterval(stepInterval);
                this.isMoving = false;
                const tile = TILES_METADATA[player.position];
                const turnPill = document.getElementById('turnPill');
                if (turnPill) {
                    turnPill.innerHTML = `<span class="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]"></span> ¡${player.name} cayó en <strong class="text-cyan-300 font-black text-sm ml-1">${tile.label}</strong> (Casilla #${tile.id})!`;
                }
                if (helperMsg) {
                    helperMsg.textContent = `${player.name} cayó en ${tile.label}. Esperando que responda su pregunta...`;
                }
            }
        }, 220);
    }

    showSpectatorQuestion(qData) {
        this.isQuestionActive = true;
        this.updateDiceInteractivity();
        const hud = document.getElementById('spectator-hud');
        if (!hud) return;
        hud.classList.remove('hidden');
        hud.classList.add('flex');

        const title = document.getElementById('spectator-hud-title');
        const cat = document.getElementById('spectator-hud-category');
        const qText = document.getElementById('spectator-hud-question');
        const status = document.getElementById('spectator-hud-status');

        if (title) title.textContent = `EN VIVO · TURNO DE ${qData.playerName.toUpperCase()}`;
        if (cat) cat.textContent = `${qData.categoryIcon || '📚'} ${qData.categoryLabel}`;
        if (qText) qText.textContent = `"${qData.questionText}"`;
        if (status) {
            status.innerHTML = `<span class="flex items-center gap-1.5"><span class="animate-spin text-indigo-600">⏳</span> <span>${qData.playerName} está pensando la respuesta...</span></span>`;
        }

        const helperMsg = document.getElementById('helperMessage');
        if (helperMsg) helperMsg.textContent = `Observando la jugada de ${qData.playerName}...`;
    }

    showSpectatorResult(resData) {
        const hud = document.getElementById('spectator-hud');
        if (hud) {
            hud.classList.remove('hidden');
            hud.classList.add('flex');
        }

        const status = document.getElementById('spectator-hud-status');
        if (resData.isCorrect) {
            this.audio.playCorrect();
            if (resData.wonMedal) {
                this.audio.playBadgeWon();
                this.confetti.fire();
            }
            if (status) {
                status.innerHTML = `<span class="text-emerald-700 font-black flex items-center gap-1.5 text-xs sm:text-sm"><span>🎉</span> <span>¡${resData.playerName} acertó! (+100 pts)${resData.wonMedal ? ' 🎖️ ¡Ganó medalla!' : ''}</span></span>`;
            }
        } else {
            this.audio.playWrong();
            if (status) {
                status.innerHTML = `<span class="text-rose-600 font-black flex items-center gap-1.5 text-xs sm:text-sm"><span>❌</span> <span>${resData.playerName} no acertó. ¡Ahora es tu turno!</span></span>`;
            }
        }

        const qText = document.getElementById('spectator-hud-question');
        if (qText && resData.explanation) {
            qText.textContent = resData.explanation;
        }

        this.renderScoreboard();
    }

    hideSpectatorHUD() {
        this.isQuestionActive = false;
        this.updateDiceInteractivity();
        const hud = document.getElementById('spectator-hud');
        if (hud) {
            hud.classList.add('hidden');
            hud.classList.remove('flex');
        }
    }


    // =========================================================================
    // MODAL DE COMODÍN Y CANJE DE PUNTOS (OPCIÓN A)
    // =========================================================================
    openComodinModal(player) {
        this.isQuestionActive = true;
        this.updateDiceInteractivity();
        const modal = document.getElementById('comodin-modal');
        if (!modal) return;

        const grid = document.getElementById('comodin-options-grid');
        if (grid) {
            grid.innerHTML = '';
            this.selectedTopics.forEach((topicId, idx) => {
                const theme = this.getSubjectTheme(topicId);
                if (!theme) return;
                const isLast = idx === this.selectedTopics.length - 1;
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.dataset.category = topicId;
                btn.className = `comodin-subject-btn ${isLast ? 'sm:col-span-2' : ''} flex items-center gap-3 p-3.5 rounded-2xl border-2 border-slate-200 bg-slate-50/80 hover:bg-slate-100 text-left transition-all cursor-pointer shadow-xs active:translate-y-0.5 group`;
                btn.style.borderColor = `${theme.color}55`;
                btn.innerHTML = `
                    <span class="w-10 h-10 rounded-xl text-white flex items-center justify-center text-xl shadow-xs group-hover:scale-105 transition-transform shrink-0" style="background: linear-gradient(135deg, ${theme.gradientFrom}, ${theme.gradientTo});">${theme.emoji}</span>
                    <div class="flex flex-col min-w-0">
                        <span class="font-black text-slate-800 text-sm truncate">${theme.name}</span>
                        <span class="text-[10px] font-bold text-slate-500 truncate">${theme.subtitle || 'Temática en juego'}</span>
                    </div>
                `;
                btn.onclick = () => {
                    modal.classList.add('hidden');
                    modal.classList.remove('flex');

                    const chosenTile = {
                        id: this.currentTile ? this.currentTile.id : 5,
                        cat: topicId,
                        label: theme.name,
                        icon: theme.emoji,
                        star: false
                    };
                    this.currentTile = chosenTile;
                    this.openQuestionModal(chosenTile);
                };
                grid.appendChild(btn);
            });
        }

        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }

    openPointsRedeemModal(player) {
        const modal = document.getElementById('points-redeem-modal');
        if (!modal) return;

        const nameEl = document.getElementById('redeem-modal-player-name');
        if (nameEl) nameEl.textContent = `¡Felicitaciones ${player.name}! Sumaste ${player.score} puntos`;

        const list = document.getElementById('redeem-badges-list');
        if (list) {
            list.innerHTML = '';
            const allCats = this.selectedTopics.map(topicId => {
                const theme = this.getSubjectTheme(topicId);
                return {
                    cat: topicId,
                    name: theme.name,
                    icon: theme.emoji,
                    color: theme.color,
                    gradientFrom: theme.gradientFrom,
                    gradientTo: theme.gradientTo
                };
            });

            const available = allCats.filter(c => !player.badges.has(c.cat));

            available.forEach(item => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'p-3.5 rounded-2xl border-2 bg-slate-50 hover:bg-slate-100 text-slate-800 flex items-center gap-3 font-black text-sm text-left hover:scale-[1.02] active:scale-95 transition-all cursor-pointer shadow-xs';
                btn.style.borderColor = `${item.color}66`;
                btn.innerHTML = `
                    <span class="w-10 h-10 rounded-xl text-white shadow-xs flex items-center justify-center text-2xl shrink-0" style="background: linear-gradient(135deg, ${item.gradientFrom}, ${item.gradientTo});">${item.icon}</span>
                    <div class="flex flex-col min-w-0">
                        <span class="text-sm font-black truncate">${item.name}</span>
                        <span class="text-[10px] font-bold text-slate-500">Sumar medalla ⭐</span>
                    </div>
                `;
                btn.onclick = () => {
                    modal.classList.add('hidden');
                    modal.classList.remove('flex');
                    player.badges.add(item.cat);
                    player.pendingMedalRedeem = false;

                    this.audio.playBadgeWon();
                    this.confetti.fire();

                    this.renderScoreboard();

                    if (this.isOnline && this.onlineManager) {
                        this.onlineManager.sendMedalRedeemed(item.cat, item.name, player.position, Array.from(player.badges), player.score);
                    } else {
                        // Comprobar victoria o avanzar
                        const requiredBadges = this.winGoal === 'fast' ? 2 : 4;
                        if (player.badges.size >= requiredBadges) {
                            setTimeout(() => this.triggerVictory(player), 1200);
                        } else {
                            setTimeout(() => {
                                this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
                                if (this.currentPlayerIndex === 0) this.round++;
                                this.updateTurnDisplay();
                                this.updatePawnPositions();
                                const rollBtn = document.getElementById('rollDiceBtn');
                                if (rollBtn) {
                                    rollBtn.disabled = false;
                                    rollBtn.classList.remove('opacity-80', 'cursor-not-allowed', 'translate-y-1');
                                    rollBtn.classList.add('shadow-3d-btn');
                                }
                            }, 1000);
                        }
                    }
                };
                list.appendChild(btn);
            });
        }

        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

// Inicialización cuando carga la ventana
window.addEventListener('DOMContentLoaded', () => {
    window.game = new CarreraDelSaberApp();


});
