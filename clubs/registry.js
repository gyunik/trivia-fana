// ==========================================================================
// TRIVIA FANA - REGISTRO CENTRAL DE CLUBES, CATEGORÍAS Y VARIANTES DE EQUIPO
// Permite agregar nuevos clubes en clubs/*.js sin modificar el motor del juego.
// ==========================================================================

const FANA_CATEGORIES = {
    historia: {
        id: 'historia',
        name: 'Historia y Títulos',
        short: 'Hist',
        subtitle: 'Fundación, campeonatos, copas e hitos',
        emoji: '🏆',
        color: '#d97706',
        gradientFrom: '#f59e0b',
        gradientTo: '#b45309',
        badgeBg: '#b45309',
        neonHex: '#fbbf24',
        activeRing: 'bg-amber-950/90 border-amber-400 text-amber-300'
    },
    idolos: {
        id: 'idolos',
        name: 'Ídolos y Jugadores',
        short: 'Ídol',
        subtitle: 'Goleadores, referentes, DTs y cracks',
        emoji: '⭐',
        color: '#2563eb',
        gradientFrom: '#3b82f6',
        gradientTo: '#1d4ed8',
        badgeBg: '#1d4ed8',
        neonHex: '#60a5fa',
        activeRing: 'bg-blue-950/90 border-blue-400 text-blue-300'
    },
    clasicos: {
        id: 'clasicos',
        name: 'Clásicos y Partidos',
        short: 'Clás',
        subtitle: 'Goles inolvidables, finales y rivalidades',
        emoji: '⚔️',
        color: '#dc2626',
        gradientFrom: '#ef4444',
        gradientTo: '#b91c1c',
        badgeBg: '#b91c1c',
        neonHex: '#f87171',
        activeRing: 'bg-rose-950/90 border-rose-400 text-rose-300'
    },
    mistica: {
        id: 'mistica',
        name: 'Estadio y Mística',
        short: 'Míst',
        subtitle: 'Cancha, camiseta, apodos e hinchada',
        emoji: '🏟️',
        color: '#16a34a',
        gradientFrom: '#22c55e',
        gradientTo: '#15803d',
        badgeBg: '#15803d',
        neonHex: '#4ade80',
        activeRing: 'bg-emerald-950/90 border-emerald-400 text-emerald-300'
    },
    datos: {
        id: 'datos',
        name: 'Ojo de Hincha',
        short: 'Ojo',
        subtitle: 'Datos raros, camisetas y curiosidades',
        emoji: '🔍',
        color: '#9333ea',
        gradientFrom: '#a855f7',
        gradientTo: '#7e22ce',
        badgeBg: '#7e22ce',
        neonHex: '#c084fc',
        activeRing: 'bg-purple-950/90 border-purple-400 text-purple-300'
    }
};

const DEFAULT_FANA_CATEGORIES = ['historia', 'idolos', 'clasicos', 'mistica', 'datos'];

// Niveles de dificultad etiquetados para cada pregunta
const FANA_DIFFICULTIES = {
    facil: { id: 'facil', label: 'Fácil', badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50' },
    media: { id: 'media', label: 'Media', badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/50' },
    dificil: { id: 'dificil', label: 'Difícil', badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-400/50' }
};

// Aros distintivos por índice de jugador (garantiza diferenciación incluso si los 4 eligen el mismo club)
const PLAYER_DISTINCT_RINGS = [
    { slotLabel: 'J1', ringHex: '#38bdf8', ringName: 'Celeste' },
    { slotLabel: 'J2', ringHex: '#f59e0b', ringName: 'Dorado' },
    { slotLabel: 'J3', ringHex: '#ec4899', ringName: 'Magenta' },
    { slotLabel: 'J4', ringHex: '#22c55e', ringName: 'Verde' }
];

// Registro global extensible de clubes y preguntas
const CLUBS_CATALOG = {};
const CLUBS_LIST = [];
const QUESTIONS_DATA = [];

// Puente de compatibilidad con el tablero/modal mientras migra la UI
const TOPICS_CATALOG = FANA_CATEGORIES;
const TOPICS_LIST = Object.values(FANA_CATEGORIES);
const DEFAULT_SELECTED_TOPICS = [...DEFAULT_FANA_CATEGORIES];

function registerClub(clubConfig) {
    if (!clubConfig || !clubConfig.id) {
        console.warn('Club inválido al intentar registrar:', clubConfig);
        return;
    }

    const normalizedQuestions = (clubConfig.questions || []).map((q, idx) => ({
        ...q,
        id: q.id || `${clubConfig.id}_${q.category}_${idx + 1}`,
        club: clubConfig.id,
        difficulty: FANA_DIFFICULTIES[q.difficulty] ? q.difficulty : 'media'
    }));

    const clubEntry = {
        ...clubConfig,
        questions: normalizedQuestions
    };

    if (!CLUBS_CATALOG[clubConfig.id]) {
        CLUBS_LIST.push(clubEntry);
    } else {
        const existingIdx = CLUBS_LIST.findIndex(c => c.id === clubConfig.id);
        if (existingIdx >= 0) CLUBS_LIST[existingIdx] = clubEntry;
    }

    CLUBS_CATALOG[clubConfig.id] = clubEntry;
    normalizedQuestions.forEach(q => QUESTIONS_DATA.push(q));
}

function getClubById(clubId) {
    return CLUBS_CATALOG[clubId] || CLUBS_LIST[0] || null;
}

function getClubKitForPlayer(clubId, sameClubOccurrenceIndex = 0, playerSlotIndex = 0) {
    const club = getClubById(clubId);
    if (!club) return null;

    const kits = Array.isArray(club.kits) && club.kits.length > 0 ? club.kits : [{
        id: 'titular',
        label: 'Titular',
        primary: club.colors.primary,
        secondary: club.colors.secondary,
        textColor: club.colors.textOnPrimary || '#ffffff',
        gradient: club.colors.gradient || `linear-gradient(135deg, ${club.colors.primary}, ${club.colors.secondary})`
    }];

    const kit = kits[sameClubOccurrenceIndex % kits.length];
    const playerRing = PLAYER_DISTINCT_RINGS[playerSlotIndex % PLAYER_DISTINCT_RINGS.length];

    return {
        ...kit,
        occurrenceIndex: sameClubOccurrenceIndex,
        playerRing
    };
}

// Exponer en entorno Node para scripts de validación
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        FANA_CATEGORIES,
        DEFAULT_FANA_CATEGORIES,
        FANA_DIFFICULTIES,
        PLAYER_DISTINCT_RINGS,
        CLUBS_CATALOG,
        CLUBS_LIST,
        QUESTIONS_DATA,
        registerClub,
        getClubById,
        getClubKitForPlayer
    };
}
