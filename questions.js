// ==========================================================================
// DESAFÍO POP - CATÁLOGO DE 10 TEMÁTICAS POPULARES Y BANCO DE 500 PREGUNTAS
// 10 temáticas × 50 preguntas cada una (4 opciones + explicación curiosa)
// ==========================================================================

const DEFAULT_SELECTED_TOPICS = ['futbol', 'f1', 'musica', 'cine', 'gaming'];

const TOPICS_CATALOG = {
    futbol: {
        id: 'futbol',
        name: 'Fútbol & Mundial',
        short: 'Fút',
        subtitle: 'Historia, figuras, torneos y anécdotas',
        emoji: '⚽',
        color: '#16a34a',
        gradientFrom: '#22c55e',
        gradientTo: '#15803d',
        badgeBg: '#15803d',
        neonHex: '#4ade80',
        activeRing: 'bg-emerald-950/90 border-emerald-400 text-emerald-300'
    },
    f1: {
        id: 'f1',
        name: 'Fórmula 1 & Motores',
        short: 'F1',
        subtitle: 'Carreras, pilotos, escuderías y récords',
        emoji: '🏎️',
        color: '#dc2626',
        gradientFrom: '#ef4444',
        gradientTo: '#b91c1c',
        badgeBg: '#b91c1c',
        neonHex: '#f87171',
        activeRing: 'bg-rose-950/90 border-rose-400 text-rose-300'
    },
    musica: {
        id: 'musica',
        name: 'Música & Hits',
        short: 'Mús',
        subtitle: 'Rock, pop, trap y leyendas musicales',
        emoji: '🎵',
        color: '#9333ea',
        gradientFrom: '#a855f7',
        gradientTo: '#7e22ce',
        badgeBg: '#7e22ce',
        neonHex: '#c084fc',
        activeRing: 'bg-purple-950/90 border-purple-400 text-purple-300'
    },
    cine: {
        id: 'cine',
        name: 'Cine & Series',
        short: 'Cine',
        subtitle: 'Taquilleras, clásicos, Netflix y streaming',
        emoji: '🎬',
        color: '#2563eb',
        gradientFrom: '#3b82f6',
        gradientTo: '#1d4ed8',
        badgeBg: '#1d4ed8',
        neonHex: '#60a5fa',
        activeRing: 'bg-blue-950/90 border-blue-400 text-blue-300'
    },
    gaming: {
        id: 'gaming',
        name: 'Gaming & Videojuegos',
        short: 'Game',
        subtitle: 'PlayStation, Nintendo, retro y PC',
        emoji: '🎮',
        color: '#0891b2',
        gradientFrom: '#06b6d4',
        gradientTo: '#0e7490',
        badgeBg: '#0e7490',
        neonHex: '#22d3ee',
        activeRing: 'bg-cyan-950/90 border-cyan-400 text-cyan-300'
    },
    deportes: {
        id: 'deportes',
        name: 'Deportes Globales',
        short: 'Dep',
        subtitle: 'Básquet, tenis, rugby y olimpíadas',
        emoji: '🏀',
        color: '#ea580c',
        gradientFrom: '#f97316',
        gradientTo: '#c2410c',
        badgeBg: '#c2410c',
        neonHex: '#fb923c',
        activeRing: 'bg-orange-950/90 border-orange-400 text-orange-300'
    },
    ciencia: {
        id: 'ciencia',
        name: 'Ciencia & Tecnología',
        short: 'Tech',
        subtitle: 'Espacio, internet, inventos e IA',
        emoji: '🚀',
        color: '#4f46e5',
        gradientFrom: '#6366f1',
        gradientTo: '#4338ca',
        badgeBg: '#4338ca',
        neonHex: '#818cf8',
        activeRing: 'bg-indigo-950/90 border-indigo-400 text-indigo-300'
    },
    hitos: {
        id: 'hitos',
        name: 'Hitos & Curiosidades',
        short: 'Hito',
        subtitle: 'Momentos históricos y récords insólitos',
        emoji: '🏛️',
        color: '#d97706',
        gradientFrom: '#f59e0b',
        gradientTo: '#b45309',
        badgeBg: '#b45309',
        neonHex: '#fbbf24',
        activeRing: 'bg-amber-950/90 border-amber-400 text-amber-300'
    },
    culturapop: {
        id: 'culturapop',
        name: 'Cultura Pop & Memes',
        short: 'Pop',
        subtitle: 'Televisión, virales y espectáculos',
        emoji: '📱',
        color: '#db2777',
        gradientFrom: '#ec4899',
        gradientTo: '#be185d',
        badgeBg: '#be185d',
        neonHex: '#f472b6',
        activeRing: 'bg-pink-950/90 border-pink-400 text-pink-300'
    },
    gastronomia: {
        id: 'gastronomia',
        name: 'Gastronomía & Sabores',
        short: 'Food',
        subtitle: 'Comidas del mundo, bebidas y tradiciones',
        emoji: '🍕',
        color: '#0d9488',
        gradientFrom: '#14b8a6',
        gradientTo: '#0f766e',
        badgeBg: '#0f766e',
        neonHex: '#2dd4bf',
        activeRing: 'bg-teal-950/90 border-teal-400 text-teal-300'
    }
};

const TOPICS_LIST = Object.values(TOPICS_CATALOG);

const QUESTIONS_DATA = [
    {
        "id": "q_futbol_1",
        "category": "futbol",
        "question": "¿Qué selección ganó la primera Copa Mundial de la FIFA en 1930?",
        "options": [
            "Brasil",
            "Uruguay",
            "Argentina",
            "Italia"
        ],
        "correct": 1,
        "explanation": "Uruguay fue anfitrión y campeón en 1930 tras vencer 4-2 a Argentina en el Estadio Centenario."
    },
    {
        "id": "q_futbol_2",
        "category": "futbol",
        "question": "¿Quién es el máximo goleador histórico en Copas del Mundo masculinas?",
        "options": [
            "Ronaldo Nazário",
            "Lionel Messi",
            "Miroslav Klose",
            "Pelé"
        ],
        "correct": 2,
        "explanation": "El alemán Miroslav Klose anotó 16 goles en cuatro Mundiales (2002, 2006, 2010 y 2014)."
    },
    {
        "id": "q_futbol_3",
        "category": "futbol",
        "question": "¿En qué estadio marcó Diego Maradona el \"Gol del Siglo\" ante Inglaterra en 1986?",
        "options": [
            "Estadio Maracaná",
            "Estadio Azteca",
            "Estadio Monumental",
            "Estadio Wembley"
        ],
        "correct": 1,
        "explanation": "El histórico partido de cuartos de final se jugó en el Estadio Azteca de Ciudad de México el 22 de junio de 1986."
    },
    {
        "id": "q_futbol_4",
        "category": "futbol",
        "question": "¿Cuál es el único país que disputó todas las ediciones de la Copa del Mundo?",
        "options": [
            "Alemania",
            "Argentina",
            "Italia",
            "Brasil"
        ],
        "correct": 3,
        "explanation": "Brasil participó en todos los Mundiales desde 1930 y además es el máximo ganador con 5 títulos."
    },
    {
        "id": "q_futbol_5",
        "category": "futbol",
        "question": "¿Cuántos Balones de Oro ganó Lionel Messi a lo largo de su carrera?",
        "options": [
            "6",
            "7",
            "8",
            "9"
        ],
        "correct": 2,
        "explanation": "Lionel Messi ostenta el récord absoluto con 8 Balones de Oro, el último recibido en 2023."
    },
    {
        "id": "q_futbol_6",
        "category": "futbol",
        "question": "¿Qué club europeo tiene más títulos de la UEFA Champions League?",
        "options": [
            "AC Milan",
            "Bayern Múnich",
            "Liverpool",
            "Real Madrid"
        ],
        "correct": 3,
        "explanation": "El Real Madrid lidera cómodamente el historial con 15 Orejonas conquistadas."
    },
    {
        "id": "q_futbol_7",
        "category": "futbol",
        "question": "¿Qué jugador convirtió el penal decisivo para Argentina en la final de Qatar 2022?",
        "options": [
            "Lionel Messi",
            "Gonzalo Montiel",
            "Lautaro Martínez",
            "Julián Álvarez"
        ],
        "correct": 1,
        "explanation": "Gonzalo Montiel ejecutó el cuarto penal de la tanda ante Francia y selló la tercera estrella argentina."
    },
    {
        "id": "q_futbol_8",
        "category": "futbol",
        "question": "¿Quién es el único futbolista en ganar tres Copas del Mundo como jugador?",
        "options": [
            "Pelé",
            "Cafú",
            "Franz Beckenbauer",
            "Paolo Maldini"
        ],
        "correct": 0,
        "explanation": "Pelé levantó la copa con Brasil en Suecia 1958, Chile 1962 y México 1970."
    },
    {
        "id": "q_futbol_9",
        "category": "futbol",
        "question": "¿En qué Mundial se utilizó el VAR por primera vez de forma oficial?",
        "options": [
            "Brasil 2014",
            "Rusia 2018",
            "Sudáfrica 2010",
            "Qatar 2022"
        ],
        "correct": 1,
        "explanation": "El árbitro asistente de video debutó oficialmente en la Copa del Mundo de Rusia 2018."
    },
    {
        "id": "q_futbol_10",
        "category": "futbol",
        "question": "¿Qué selección europea es conocida popularmente como la \"Naranja Mecánica\"?",
        "options": [
            "Bélgica",
            "Países Bajos",
            "Dinamarca",
            "Suecia"
        ],
        "correct": 1,
        "explanation": "El apodo nació en Alemania 1974 por el fútbol total desplegado por la selección neerlandesa de Johan Cruyff."
    },
    {
        "id": "q_futbol_11",
        "category": "futbol",
        "question": "¿Qué arquero fue figura con sus atajadas y ganó el Guante de Oro en Qatar 2022?",
        "options": [
            "Thibaut Courtois",
            "Hugo Lloris",
            "Emiliano \"Dibu\" Martínez",
            "Dominik Livaković"
        ],
        "correct": 2,
        "explanation": "El \"Dibu\" Martínez brilló en las tandas de penales ante Países Bajos y Francia, y en su tapada a Kolo Muani."
    },
    {
        "id": "q_futbol_12",
        "category": "futbol",
        "question": "¿Cuál de estos países ganó la Copa del Mundo en 2010 con un gol de Andrés Iniesta?",
        "options": [
            "Portugal",
            "España",
            "Italia",
            "Francia"
        ],
        "correct": 1,
        "explanation": "España venció 1-0 a Países Bajos en el tiempo extra de Sudáfrica 2010 y sumó su primer Mundial."
    },
    {
        "id": "q_futbol_13",
        "category": "futbol",
        "question": "¿Qué futbolista anotó un hat-trick en la final del Mundial de Qatar 2022?",
        "options": [
            "Kylian Mbappé",
            "Lionel Messi",
            "Olivier Giroud",
            "Antoine Griezmann"
        ],
        "correct": 0,
        "explanation": "Kylian Mbappé se convirtió en el segundo jugador de la historia en marcar tres goles en una final mundialista, tras Geoff Hurst en 1966."
    },
    {
        "id": "q_futbol_14",
        "category": "futbol",
        "question": "¿En qué ciudad se jugó el famoso \"Maracanazo\" de 1950?",
        "options": [
            "San Pablo",
            "Montevideo",
            "Río de Janeiro",
            "Belo Horizonte"
        ],
        "correct": 2,
        "explanation": "Uruguay derrotó 2-1 a Brasil en el Estadio Maracaná de Río de Janeiro frente a casi 200.000 espectadores."
    },
    {
        "id": "q_futbol_15",
        "category": "futbol",
        "question": "¿Qué equipo sudamericano ostenta el récord de más Copas Libertadores ganadas?",
        "options": [
            "Boca Juniors",
            "Peñarol",
            "River Plate",
            "Independiente"
        ],
        "correct": 3,
        "explanation": "Independiente de Avellaneda ganó 7 Copas Libertadores y nunca perdió una final del torneo."
    },
    {
        "id": "q_futbol_16",
        "category": "futbol",
        "question": "¿Cuánto dura el tiempo reglamentario de un partido de fútbol profesional?",
        "options": [
            "80 minutos",
            "90 minutos",
            "100 minutos",
            "75 minutos"
        ],
        "correct": 1,
        "explanation": "Se disputan dos tiempos de 45 minutos cada uno, más el tiempo adicional que determine el árbitro."
    },
    {
        "id": "q_futbol_17",
        "category": "futbol",
        "question": "¿Qué número de camiseta inmortalizó Cristiano Ronaldo en el Manchester United y Real Madrid?",
        "options": [
            "10",
            "9",
            "7",
            "11"
        ],
        "correct": 2,
        "explanation": "El dorsal 7 se volvió su marca registrada (\"CR7\"), aunque en su primer año en el Real Madrid usó el 9."
    },
    {
        "id": "q_futbol_18",
        "category": "futbol",
        "question": "¿Qué país será uno de los tres anfitriones del Mundial 2026 junto a Estados Unidos y Canadá?",
        "options": [
            "Colombia",
            "México",
            "Costa Rica",
            "Brasil"
        ],
        "correct": 1,
        "explanation": "México se convertirá en el primer país en albergar partidos de tres Copas del Mundo masculinas (1970, 1986 y 2026)."
    },
    {
        "id": "q_futbol_19",
        "category": "futbol",
        "question": "¿Qué selección femenina ganó el Mundial de Australia-Nueva Zelanda 2023?",
        "options": [
            "Estados Unidos",
            "Inglaterra",
            "España",
            "Suecia"
        ],
        "correct": 2,
        "explanation": "España derrotó 1-0 a Inglaterra en Sídney con gol de Olga Carmona y logró su primera estrella femenina."
    },
    {
        "id": "q_futbol_20",
        "category": "futbol",
        "question": "¿En qué año se introdujeron por primera vez las tarjetas amarilla y roja en un Mundial?",
        "options": [
            "Inglaterra 1966",
            "México 1970",
            "Alemania 1974",
            "Argentina 1978"
        ],
        "correct": 1,
        "explanation": "El árbitro británico Ken Aston ideó el sistema inspirado en los semáforos y debutó en México 1970."
    },
    {
        "id": "q_futbol_21",
        "category": "futbol",
        "question": "¿Quién fue el director técnico de la Selección Argentina campeona del mundo en Qatar 2022?",
        "options": [
            "Jorge Sampaoli",
            "Lionel Scaloni",
            "Alejandro Sabella",
            "Marcelo Bielsa"
        ],
        "correct": 1,
        "explanation": "Lionel Scaloni asumió en 2018 y condujo a la \"Scaloneta\" a ganar la Copa América 2021, la Finalissima 2022, el Mundial 2022 y la Copa América 2024."
    },
    {
        "id": "q_futbol_22",
        "category": "futbol",
        "question": "¿Qué selección ganó el Mundial de Brasil 2014 tras vencer a Argentina en la final?",
        "options": [
            "España",
            "Francia",
            "Alemania",
            "Países Bajos"
        ],
        "correct": 2,
        "explanation": "Alemania se impuso 1-0 en tiempo suplementario con un gol de Mario Götze en el Estadio Maracaná."
    },
    {
        "id": "q_futbol_23",
        "category": "futbol",
        "question": "¿En qué club italiano es ídolo eterno Diego Maradona y el estadio lleva su nombre?",
        "options": [
            "Juventus",
            "Inter de Milán",
            "Napoli",
            "Roma"
        ],
        "correct": 2,
        "explanation": "Maradona llevó al Napoli a ganar sus primeros dos Scudettos (1987 y 1990) y la Copa UEFA 1989."
    },
    {
        "id": "q_futbol_24",
        "category": "futbol",
        "question": "¿Cuál es el nombre oficial del trofeo que se entrega al campeón de la UEFA Champions League?",
        "options": [
            "La Orejona",
            "La Copa Dorada",
            "La Ensaladera",
            "El Escudo Real"
        ],
        "correct": 0,
        "explanation": "Popularmente llamada \"La Orejona\" por sus grandes asas laterales, mide 73,5 cm y pesa unos 7,5 kg."
    },
    {
        "id": "q_futbol_25",
        "category": "futbol",
        "question": "¿Qué futbolista brasileño era apodado \"O Fenômeno\" y fue goleador del Mundial 2002?",
        "options": [
            "Ronaldinho",
            "Ronaldo Nazário",
            "Romário",
            "Kaká"
        ],
        "correct": 1,
        "explanation": "Ronaldo Nazário marcó 8 goles en Corea-Japón 2002, incluidos los dos tantos en la final frente a Alemania."
    },
    {
        "id": "q_futbol_26",
        "category": "futbol",
        "question": "¿Cuántos equipos participarán en la Copa Mundial de la FIFA 2026?",
        "options": [
            "32",
            "40",
            "48",
            "64"
        ],
        "correct": 2,
        "explanation": "El Mundial 2026 en Estados Unidos, México y Canadá será el primero en la historia con 48 selecciones."
    },
    {
        "id": "q_futbol_27",
        "category": "futbol",
        "question": "¿Qué jugador francés fue expulsado en la final del Mundial 2006 por un cabezazo a Marco Materazzi?",
        "options": [
            "Thierry Henry",
            "Zinedine Zidane",
            "Patrick Vieira",
            "Franck Ribéry"
        ],
        "correct": 1,
        "explanation": "Fue el último partido profesional de Zinedine Zidane, quien minutos antes había marcado de penal a lo Panenka."
    },
    {
        "id": "q_futbol_28",
        "category": "futbol",
        "question": "¿Qué estadio de Buenos Aires es conocido mundialmente como \"La Bombonera\"?",
        "options": [
            "Estadio Monumental",
            "Estadio Alberto J. Armando",
            "Estadio José Amalfitani",
            "Estadio Tomás A. Ducó"
        ],
        "correct": 1,
        "explanation": "El estadio de Boca Juniors fue inaugurado en 1940 y debe su apodo a su forma compacta similar a una caja de bombones."
    },
    {
        "id": "q_futbol_29",
        "category": "futbol",
        "question": "¿Qué selección africana hizo historia en Qatar 2022 al llegar por primera vez a semifinales de un Mundial?",
        "options": [
            "Senegal",
            "Ghana",
            "Marruecos",
            "Camerún"
        ],
        "correct": 2,
        "explanation": "Marruecos eliminó a España y Portugal para convertirse en el primer país africano y árabe entre los cuatro mejores del mundo."
    },
    {
        "id": "q_futbol_30",
        "category": "futbol",
        "question": "¿Cuántos jugadores de un mismo equipo pueden ser expulsados antes de que se suspenda el partido por inferioridad numérica?",
        "options": [
            "3",
            "4",
            "5",
            "6"
        ],
        "correct": 2,
        "explanation": "El reglamento exige un mínimo de 7 jugadores por equipo en cancha; si un equipo sufre 5 expulsiones (queda con 6), el partido se suspende."
    },
    {
        "id": "q_futbol_31",
        "category": "futbol",
        "question": "¿Qué goleador noruego rompió el récord de goles en una sola temporada de la Premier League con el Manchester City?",
        "options": [
            "Martin Ødegaard",
            "Erling Haaland",
            "Alexander Sørloth",
            "Ole Gunnar Solskjær"
        ],
        "correct": 1,
        "explanation": "Erling Haaland convirtió 36 goles en la Premier League 2022-23, superando la marca de Alan Shearer y Andy Cole."
    },
    {
        "id": "q_futbol_32",
        "category": "futbol",
        "question": "¿Qué selección sudamericana tiene el récord de más títulos de la Copa América?",
        "options": [
            "Uruguay",
            "Brasil",
            "Argentina",
            "Chile"
        ],
        "correct": 2,
        "explanation": "Con su bicampeonato en Estados Unidos 2024, Argentina alcanzó las 16 Copas América y quedó primera en soledad."
    },
    {
        "id": "q_futbol_33",
        "category": "futbol",
        "question": "¿Qué apodo recibe el clásico del fútbol español entre el Real Madrid y el FC Barcelona?",
        "options": [
            "El Derbi",
            "El Clásico",
            "El Superclásico",
            "La Gran Batalla"
        ],
        "correct": 1,
        "explanation": "\"El Clásico\" es uno de los partidos de clubes más vistos del planeta, con audiencias de cientos de millones de personas."
    },
    {
        "id": "q_futbol_34",
        "category": "futbol",
        "question": "¿Qué arquero alemán revolucionó el puesto de \"arquero-líbero\" y ganó el Mundial 2014?",
        "options": [
            "Oliver Kahn",
            "Manuel Neuer",
            "Marc-André ter Stegen",
            "Jens Lehmann"
        ],
        "correct": 1,
        "explanation": "Manuel Neuer ganó el Guante de Oro en 2014 y se destacó saliendo lejos de su área para cortar contragolpes."
    },
    {
        "id": "q_futbol_35",
        "category": "futbol",
        "question": "¿Qué delantero argentino marcó goles en la final de la Copa América 2021, la Finalissima 2022 y el Mundial 2022?",
        "options": [
            "Lautaro Martínez",
            "Ángel Di María",
            "Julián Álvarez",
            "Paulo Dybala"
        ],
        "correct": 1,
        "explanation": "Ángel \"Fideo\" Di María también había marcado el gol del oro olímpico en Pekín 2008, siendo el hombre de las finales."
    },
    {
        "id": "q_futbol_36",
        "category": "futbol",
        "question": "¿En qué país se disputó el Mundial de 1994, recordado por la final decidida por penales entre Brasil e Italia?",
        "options": [
            "Francia",
            "Estados Unidos",
            "Alemania",
            "Italia"
        ],
        "correct": 1,
        "explanation": "Estados Unidos 1994 aún mantiene el récord de mayor asistencia promedio por partido en la historia de los Mundiales."
    },
    {
        "id": "q_futbol_37",
        "category": "futbol",
        "question": "¿Cuál fue la mascota oficial del Mundial de Francia 1998?",
        "options": [
            "Naranjito",
            "Footix",
            "Zakumi",
            "Fuleco"
        ],
        "correct": 1,
        "explanation": "Footix era un simpático gallo azul con cresta roja, símbolo tradicional de Francia."
    },
    {
        "id": "q_futbol_38",
        "category": "futbol",
        "question": "¿Qué entrenador ganó la Champions League con el FC Barcelona (2009 y 2011) y con el Manchester City (2023)?",
        "options": [
            "Carlo Ancelotti",
            "Pep Guardiola",
            "Jürgen Klopp",
            "José Mourinho"
        ],
        "correct": 1,
        "explanation": "Pep Guardiola es el único técnico en conseguir dos tripletes (Liga, Copa y Champions) en el fútbol europeo."
    },
    {
        "id": "q_futbol_39",
        "category": "futbol",
        "question": "¿Cómo se llama el premio anual de la FIFA al mejor gol del año?",
        "options": [
            "Premio Pelé",
            "Premio Puskás",
            "Premio Cruyff",
            "Premio Yashin"
        ],
        "correct": 1,
        "explanation": "Lleva el nombre de la leyenda húngara Ferenc Puskás y premia al gol más espectacular de cada temporada."
    },
    {
        "id": "q_futbol_40",
        "category": "futbol",
        "question": "¿Qué selección europea ganó la Eurocopa 2024 celebrada en Alemania?",
        "options": [
            "Inglaterra",
            "Francia",
            "España",
            "Portugal"
        ],
        "correct": 2,
        "explanation": "España venció 2-1 a Inglaterra en Berlín y se convirtió en la selección más ganadora de la Eurocopa con 4 títulos."
    },
    {
        "id": "q_futbol_41",
        "category": "futbol",
        "question": "¿Qué joven extremo español brilló en la Eurocopa 2024 con apenas 16 y 17 años?",
        "options": [
            "Pedri",
            "Gavi",
            "Lamine Yamal",
            "Nico Williams"
        ],
        "correct": 2,
        "explanation": "Lamine Yamal batió récords como el jugador y goleador más joven en la historia de la Eurocopa."
    },
    {
        "id": "q_futbol_42",
        "category": "futbol",
        "question": "¿Qué club inglés es conocido como los \"Reds\" y juega de local en el mítico estadio Anfield?",
        "options": [
            "Manchester United",
            "Arsenal",
            "Liverpool",
            "Chelsea"
        ],
        "correct": 2,
        "explanation": "En Anfield suena antes de cada partido el himno \"You'll Never Walk Alone\", uno de los momentos más emocionantes del fútbol."
    },
    {
        "id": "q_futbol_43",
        "category": "futbol",
        "question": "¿Cómo se llama la jugada en la que un futbolista hace pasar la pelota por entre las piernas del rival?",
        "options": [
            "Chilena",
            "Caño (Túnel)",
            "Rabona",
            "Sombrero"
        ],
        "correct": 1,
        "explanation": "El caño o túnel es uno de los lujos más festejados por el público en canchas y potreros de todo el mundo."
    },
    {
        "id": "q_futbol_44",
        "category": "futbol",
        "question": "¿Qué futbolista croata ganó el Balón de Oro en 2018 rompiendo una década de dominio de Messi y Cristiano?",
        "options": [
            "Ivan Rakitić",
            "Luka Modrić",
            "Mario Mandžukić",
            "Mateo Kovačić"
        ],
        "correct": 1,
        "explanation": "Luka Modrić lideró a Croacia hasta la final de Rusia 2018 y ganó la Champions con el Real Madrid ese mismo año."
    },
    {
        "id": "q_futbol_45",
        "category": "futbol",
        "question": "¿Qué marca deportiva diseñó el icónico balón \"Telstar\" de pentágonos negros y hexágonos blancos de 1970?",
        "options": [
            "Nike",
            "Puma",
            "Adidas",
            "Umbro"
        ],
        "correct": 2,
        "explanation": "Adidas diseñó el Telstar para que se viera mejor en los televisores en blanco y negro de la época."
    },
    {
        "id": "q_futbol_46",
        "category": "futbol",
        "question": "¿En qué país nació el delantero Zlatan Ibrahimović?",
        "options": [
            "Croacia",
            "Suecia",
            "Bosnia",
            "Noruega"
        ],
        "correct": 1,
        "explanation": "Zlatan nació en Malmö, Suecia, y es el máximo goleador histórico de la selección sueca."
    },
    {
        "id": "q_futbol_47",
        "category": "futbol",
        "question": "¿Cómo se llama el tiro libre directo ejecutado con efecto por afuera de la barrera que hizo famoso Roberto Carlos?",
        "options": [
            "Tiro de hoja seca / Tres dedos",
            "Volea olímpica",
            "Tiro de escorpión",
            "Palomita"
        ],
        "correct": 0,
        "explanation": "Su famoso tiro libre contra Francia en 1997 desafió las leyes de la física con un efecto Magnus impresionante."
    },
    {
        "id": "q_futbol_48",
        "category": "futbol",
        "question": "¿Qué futbolista colombiano es recordado por su famosa atajada \"El Escorpión\" en Wembley en 1995?",
        "options": [
            "Faryd Mondragón",
            "René Higuita",
            "Óscar Córdoba",
            "David Ospina"
        ],
        "correct": 1,
        "explanation": "René Higuita despejó un remate de Jamie Redknapp lanzándose hacia adelante y golpeando la pelota con ambos tacos."
    },
    {
        "id": "q_futbol_49",
        "category": "futbol",
        "question": "¿Qué selección fue la primera campeona del mundo en ganar un Mundial jugando en su propio país en 1966 con su único título?",
        "options": [
            "Inglaterra",
            "Suecia",
            "Suiza",
            "Chile"
        ],
        "correct": 0,
        "explanation": "Inglaterra venció 4-2 a Alemania Occidental en Wembley y desde entonces busca su segunda estrella."
    },
    {
        "id": "q_futbol_50",
        "category": "futbol",
        "question": "¿Qué se cobra cuando la pelota ingresa directamente al arco desde un tiro de esquina sin que nadie la toque?",
        "options": [
            "Gol de oro",
            "Gol olímpico",
            "Gol fantasma",
            "Gol de rabona"
        ],
        "correct": 1,
        "explanation": "El nombre \"gol olímpico\" nació en 1924 cuando el argentino Cesáreo Onzari se lo marcó a Uruguay, reciente campeón olímpico."
    },
    {
        "id": "q_f1_1",
        "category": "f1",
        "question": "¿Qué dos pilotos comparten el récord histórico de 7 campeonatos mundiales de Fórmula 1?",
        "options": [
            "Ayrton Senna y Alain Prost",
            "Michael Schumacher y Lewis Hamilton",
            "Juan Manuel Fangio y Sebastian Vettel",
            "Niki Lauda y Max Verstappen"
        ],
        "correct": 1,
        "explanation": "Michael Schumacher (7) y Lewis Hamilton (7) lideran la tabla histórica de títulos de pilotos."
    },
    {
        "id": "q_f1_2",
        "category": "f1",
        "question": "¿Cuál es la escudería más antigua y con más títulos de Constructores en la Fórmula 1?",
        "options": [
            "McLaren",
            "Williams",
            "Ferrari",
            "Mercedes"
        ],
        "correct": 2,
        "explanation": "Scuderia Ferrari participa desde la primera temporada en 1950 y suma 16 campeonatos de Constructores."
    },
    {
        "id": "q_f1_3",
        "category": "f1",
        "question": "¿Qué circuito callejero es famoso por su túnel y la curva Loews Hairpin?",
        "options": [
            "Singapur",
            "Bakú",
            "Mónaco",
            "Las Vegas"
        ],
        "correct": 2,
        "explanation": "El Gran Premio de Mónaco en Montecarlo es una de las joyas de la Triple Corona del automovilismo."
    },
    {
        "id": "q_f1_4",
        "category": "f1",
        "question": "¿Cuántos títulos mundiales de Fórmula 1 ganó el argentino Juan Manuel Fangio?",
        "options": [
            "3",
            "4",
            "5",
            "6"
        ],
        "correct": 2,
        "explanation": "Fangio conquistó 5 títulos en la década de 1950 con cuatro escuderías distintas (Alfa Romeo, Maserati, Mercedes y Ferrari)."
    },
    {
        "id": "q_f1_5",
        "category": "f1",
        "question": "¿Qué significan las siglas DRS en un monoplaza de Fórmula 1?",
        "options": [
            "Dynamic Racing System",
            "Drag Reduction System",
            "Direct Rear Suspension",
            "Drive Recovery Speed"
        ],
        "correct": 1,
        "explanation": "El Drag Reduction System abre el alerón trasero en zonas habilitadas para reducir la resistencia al aire y facilitar adelantamientos."
    },
    {
        "id": "q_f1_6",
        "category": "f1",
        "question": "¿En qué país se encuentra el mítico circuito de Monza, conocido como \"El Templo de la Velocidad\"?",
        "options": [
            "España",
            "Francia",
            "Italia",
            "Bélgica"
        ],
        "correct": 2,
        "explanation": "El Autodromo Nazionale di Monza está en Italia y es la casa espiritual de los \"tifosi\" de Ferrari."
    },
    {
        "id": "q_f1_7",
        "category": "f1",
        "question": "¿Qué piloto neerlandés dominó la temporada 2023 ganando 19 de las 22 carreras?",
        "options": [
            "Nyck de Vries",
            "Max Verstappen",
            "Jos Verstappen",
            "Lando Norris"
        ],
        "correct": 1,
        "explanation": "Max Verstappen rompió numerosos récords con Red Bull en 2023, incluyendo 10 victorias consecutivas."
    },
    {
        "id": "q_f1_8",
        "category": "f1",
        "question": "¿De qué color es la banda de los neumáticos \"blandos\" (Soft) de Pirelli en Fórmula 1?",
        "options": [
            "Amarillo",
            "Blanco",
            "Rojo",
            "Verde"
        ],
        "correct": 2,
        "explanation": "Rojo identifica al compuesto blando (más agarre, menor duración), amarillo al medio y blanco al duro."
    },
    {
        "id": "q_f1_9",
        "category": "f1",
        "question": "¿Qué famosa curva del circuito de Spa-Francorchamps es una de las más icónicas del mundo?",
        "options": [
            "Parabolica",
            "Eau Rouge / Raidillon",
            "130R",
            "Copse"
        ],
        "correct": 1,
        "explanation": "La subida enlazada de Eau Rouge y Raidillon en Bélgica pone a prueba la valentía de todos los pilotos."
    },
    {
        "id": "q_f1_10",
        "category": "f1",
        "question": "¿Qué leyenda brasileña ganó tres títulos de F1 con McLaren y era apodado \"Magic\"?",
        "options": [
            "Nelson Piquet",
            "Emerson Fittipaldi",
            "Ayrton Senna",
            "Rubens Barrichello"
        ],
        "correct": 2,
        "explanation": "Ayrton Senna ganó los campeonatos de 1988, 1990 y 1991 y es recordado por su maestría bajo la lluvia y en clasificación."
    },
    {
        "id": "q_f1_11",
        "category": "f1",
        "question": "¿Qué elemento de titanio protege la cabeza de los pilotos sobre el cockpit desde 2018?",
        "options": [
            "El Halo",
            "El Difusor",
            "El Alerón",
            "El Chasis"
        ],
        "correct": 0,
        "explanation": "El Halo salvó numerosas vidas desde su implementación obligatoria en 2018, como en los accidentes de Grosjean y Zhou."
    },
    {
        "id": "q_f1_12",
        "category": "f1",
        "question": "¿Qué piloto argentino debutó en la Fórmula 1 con el equipo Williams en 2024?",
        "options": [
            "José María López",
            "Franco Colapinto",
            "Esteban Guerrieri",
            "Agustín Canapino"
        ],
        "correct": 1,
        "explanation": "Franco Colapinto devolvió la bandera argentina a la grilla de F1 tras 23 años y sumó puntos en su segunda carrera en Bakú."
    },
    {
        "id": "q_f1_13",
        "category": "f1",
        "question": "¿Qué carrera de resistencia dura exactamente 24 horas en Francia?",
        "options": [
            "24 Horas de Daytona",
            "24 Horas de Le Mans",
            "24 Horas de Nürburgring",
            "Rally Dakar"
        ],
        "correct": 1,
        "explanation": "Las 24 Horas de Le Mans se disputan desde 1923 en el circuito de la Sarthe y son parte de la Triple Corona."
    },
    {
        "id": "q_f1_14",
        "category": "f1",
        "question": "¿Cuántos puntos recibe actualmente el ganador de un Gran Premio tradicional de F1 (sin vuelta rápida)?",
        "options": [
            "10 puntos",
            "20 puntos",
            "25 puntos",
            "30 puntos"
        ],
        "correct": 2,
        "explanation": "Desde 2010, el vencedor de una carrera principal suma 25 puntos, el segundo 18 y el tercero 15."
    },
    {
        "id": "q_f1_15",
        "category": "f1",
        "question": "¿Qué bandera agitan los comisarios para indicar que una carrera fue suspendida inmediatamente?",
        "options": [
            "Bandera amarilla",
            "Bandera azul",
            "Bandera roja",
            "Bandera negra"
        ],
        "correct": 2,
        "explanation": "La bandera roja detiene la sesión por peligro en pista o clima extremo, obligando a los autos a volver a boxes."
    },
    {
        "id": "q_f1_16",
        "category": "f1",
        "question": "¿Qué piloto italiano de MotoGP es conocido como \"Il Dottore\" y usaba el número 46?",
        "options": [
            "Giacomo Agostini",
            "Valentino Rossi",
            "Francesco Bagnaia",
            "Andrea Dovizioso"
        ],
        "correct": 1,
        "explanation": "Valentino Rossi ganó 9 títulos mundiales de motociclismo (7 en la categoría reina) y es un ícono global del deporte."
    },
    {
        "id": "q_f1_17",
        "category": "f1",
        "question": "¿En qué circuito se disputó el primer Gran Premio oficial de la historia de la Fórmula 1 en 1950?",
        "options": [
            "Silverstone",
            "Monza",
            "Mónaco",
            "Interlagos"
        ],
        "correct": 0,
        "explanation": "El 13 de mayo de 1950 se corrió el GP de Gran Bretaña en Silverstone, ganado por Giuseppe Farina con Alfa Romeo."
    },
    {
        "id": "q_f1_18",
        "category": "f1",
        "question": "¿Qué escudería logró el récord de la parada en boxes (pit stop) más rápida de la F1, por debajo de 1,85 segundos?",
        "options": [
            "Ferrari",
            "McLaren",
            "Mercedes",
            "Alpine"
        ],
        "correct": 1,
        "explanation": "McLaren registró una parada récord de 1,80 segundos en el Gran Premio de Qatar 2023 con Lando Norris."
    },
    {
        "id": "q_f1_19",
        "category": "f1",
        "question": "¿Qué marca de autos deportivos tiene como emblema un toro dorado sobre fondo negro?",
        "options": [
            "Ferrari",
            "Porsche",
            "Lamborghini",
            "Maserati"
        ],
        "correct": 2,
        "explanation": "Ferruccio Lamborghini era de signo Tauro y fanático de la tauromaquia, por eso eligió el toro y bautizó varios modelos como toros célebres."
    },
    {
        "id": "q_f1_20",
        "category": "f1",
        "question": "¿Qué famoso piloto español ganó dos títulos de F1 con Renault en 2005 y 2006?",
        "options": [
            "Carlos Sainz Jr.",
            "Fernando Alonso",
            "Pedro de la Rosa",
            "Marc Gené"
        ],
        "correct": 1,
        "explanation": "Fernando Alonso rompió la racha de cinco títulos seguidos de Michael Schumacher al coronarse bicampeón con Renault."
    },
    {
        "id": "q_f1_21",
        "category": "f1",
        "question": "¿Cómo se llama la serie documental de Netflix que disparó la popularidad mundial de la Fórmula 1?",
        "options": [
            "Fast & Formula",
            "Drive to Survive",
            "Grid Zero",
            "Full Throttle"
        ],
        "correct": 1,
        "explanation": "\"Formula 1: Drive to Survive\" se estrenó en 2019 y acercó el detrás de escena del paddock a millones de nuevos fans."
    },
    {
        "id": "q_f1_22",
        "category": "f1",
        "question": "¿Qué piloto monegasco compite para la Scuderia Ferrari y ganó su Gran Premio de casa en Mónaco en 2024?",
        "options": [
            "Carlos Sainz",
            "Charles Leclerc",
            "Pierre Gasly",
            "Esteban Ocon"
        ],
        "correct": 1,
        "explanation": "Charles Leclerc rompió la \"maldición de Mónaco\" en 2024 y se convirtió en el primer monegasco en ganar su GP local en la era F1."
    },
    {
        "id": "q_f1_23",
        "category": "f1",
        "question": "¿Qué piloto británico anunció su histórico pase de Mercedes a Ferrari para la temporada 2025?",
        "options": [
            "George Russell",
            "Lando Norris",
            "Lewis Hamilton",
            "Oliver Bearman"
        ],
        "correct": 2,
        "explanation": "Tras 12 temporadas y 6 títulos con Mercedes, Lewis Hamilton cumplió el sueño de vestir el rojo de Maranello."
    },
    {
        "id": "q_f1_24",
        "category": "f1",
        "question": "¿Qué bandera con cuadros blancos y negros indica el final de una carrera de automovilismo?",
        "options": [
            "Bandera de salida",
            "Bandera a cuadros",
            "Bandera de boxes",
            "Bandera neutra"
        ],
        "correct": 1,
        "explanation": "La bandera a cuadros (chequered flag) señala el cruce de meta del ganador y el cierre de la competencia."
    },
    {
        "id": "q_f1_25",
        "category": "f1",
        "question": "¿En qué circuito brasileño de San Pablo se corre tradicionalmente el Gran Premio de Brasil?",
        "options": [
            "Jacarepaguá",
            "Interlagos",
            "Curitiba",
            "Goiânia"
        ],
        "correct": 1,
        "explanation": "El Autódromo José Carlos Pace, conocido como Interlagos, gira en sentido antihorario y suele regalar carreras memorables bajo lluvia."
    },
    {
        "id": "q_f1_26",
        "category": "f1",
        "question": "¿Qué significan las siglas \"SC\" que aparecen en pantalla durante un incidente en pista de F1?",
        "options": [
            "Speed Control",
            "Safety Car",
            "Soft Compound",
            "Sector Clear"
        ],
        "correct": 1,
        "explanation": "El Safety Car (Auto de Seguridad) entra a pista para neutralizar la velocidad y agrupar a los autos mientras los auxiliares limpian el circuito."
    },
    {
        "id": "q_f1_27",
        "category": "f1",
        "question": "¿Qué piloto austriaco sobrevivió a un grave incendio en Nürburgring 1976 y volvió a correr apenas 42 días después?",
        "options": [
            "Gerhard Berger",
            "Niki Lauda",
            "Jochen Rindt",
            "Helmut Marko"
        ],
        "correct": 1,
        "explanation": "La rivalidad de Niki Lauda con James Hunt en 1976 fue retratada en la aclamada película \"Rush\"."
    },
    {
        "id": "q_f1_28",
        "category": "f1",
        "question": "¿De qué color son los neumáticos de Pirelli pensados para lluvia extrema en Fórmula 1?",
        "options": [
            "Verde",
            "Azul",
            "Amarillo",
            "Violeta"
        ],
        "correct": 1,
        "explanation": "Los neumáticos azules (Full Wet) desalojan decenas de litros de agua por segundo, mientras los verdes son intermedios."
    },
    {
        "id": "q_f1_29",
        "category": "f1",
        "question": "¿Qué tres carreras conforman la mítica \"Triple Corona del Automovilismo\"?",
        "options": [
            "Monza, Spa y Silverstone",
            "GP de Mónaco, 500 Millas de Indianápolis y 24 Horas de Le Mans",
            "Dakar, Le Mans y Daytona",
            "Mónaco, Suzuka y Nürburgring"
        ],
        "correct": 1,
        "explanation": "Hasta hoy, el británico Graham Hill es el único piloto de la historia que logró ganar las tres competencias."
    },
    {
        "id": "q_f1_30",
        "category": "f1",
        "question": "¿Qué marca alemana fabrica el icónico deportivo 911?",
        "options": [
            "BMW",
            "Audi",
            "Porsche",
            "Mercedes-Benz"
        ],
        "correct": 2,
        "explanation": "Presentado en 1963, el Porsche 911 mantiene su silueta inconfundible y su motor bóxer trasero desde hace más de 60 años."
    },
    {
        "id": "q_f1_31",
        "category": "f1",
        "question": "¿Qué piloto alemán ganó cuatro campeonatos consecutivos de F1 con Red Bull entre 2010 y 2013?",
        "options": [
            "Nico Rosberg",
            "Sebastian Vettel",
            "Ralf Schumacher",
            "Nico Hülkenberg"
        ],
        "correct": 1,
        "explanation": "Sebastian Vettel es además el campeón mundial más joven de la historia de la F1, coronándose con 23 años en 2010."
    },
    {
        "id": "q_f1_32",
        "category": "f1",
        "question": "¿Cómo se llama el circuito japonés en forma de \"8\" famoso por sus curvas rápidas enlazadas?",
        "options": [
            "Fuji",
            "Suzuka",
            "Motegi",
            "Okayama"
        ],
        "correct": 1,
        "explanation": "Suzuka es el único circuito del calendario de Fórmula 1 que cuenta con un paso a desnivel formando un ocho."
    },
    {
        "id": "q_f1_33",
        "category": "f1",
        "question": "¿Qué famoso rally de resistencia atravesó durante años el desierto africano, luego Sudamérica y hoy se corre en Arabia Saudita?",
        "options": [
            "WRC Montecarlo",
            "Rally Dakar",
            "Baja 1000",
            "Rally de Finlandia"
        ],
        "correct": 1,
        "explanation": "El Rally Dakar reúne autos, motos, camiones y cuatriciclos en la prueba off-road más exigente del planeta."
    },
    {
        "id": "q_f1_34",
        "category": "f1",
        "question": "¿Cuántas sesiones eliminatorias (Q1, Q2, Q3) tiene la clasificación tradicional de un Gran Premio de F1?",
        "options": [
            "2",
            "3",
            "4",
            "5"
        ],
        "correct": 1,
        "explanation": "En Q1 se eliminan los 5 más lentos, en Q2 otros 5, y los 10 mejores pelean en Q3 por la Pole Position."
    },
    {
        "id": "q_f1_35",
        "category": "f1",
        "question": "¿Qué significa lograr la \"Pole Position\" en automovilismo?",
        "options": [
            "Ganar la carrera con lluvia",
            "Largar desde el primer puesto de la grilla",
            "Hacer la parada más rápida en boxes",
            "Dar la vuelta más lenta"
        ],
        "correct": 1,
        "explanation": "El término proviene de las carreras de caballos, donde el competidor del carril interno largaba junto al poste (\"pole\")."
    },
    {
        "id": "q_f1_36",
        "category": "f1",
        "question": "¿Qué color tradicional caracteriza a los monoplazas de la escudería McLaren en la actualidad?",
        "options": [
            "Verde británico",
            "Naranja papaya",
            "Azul marino",
            "Plateado"
        ],
        "correct": 1,
        "explanation": "El \"Papaya Orange\" es un homenaje a los colores originales usados por el fundador Bruce McLaren en los años 60."
    },
    {
        "id": "q_f1_37",
        "category": "f1",
        "question": "¿Qué piloto mexicano fue compañero de Max Verstappen en Red Bull y ganó el GP de Mónaco 2022?",
        "options": [
            "Esteban Gutiérrez",
            "Sergio \"Checo\" Pérez",
            "Pato O'Ward",
            "Pedro Rodríguez"
        ],
        "correct": 1,
        "explanation": "Checo Pérez es el piloto mexicano más exitoso en la historia de la F1, con múltiples victorias y podios."
    },
    {
        "id": "q_f1_38",
        "category": "f1",
        "question": "¿Qué significa que un piloto logre un \"Undercut\" en una estrategia de Fórmula 1?",
        "options": [
            "Chocar levemente al rival",
            "Parar antes en boxes para usar neumáticos nuevos y adelantar al rival cuando este pare",
            "No cambiar neumáticos en toda la carrera",
            "Cortar una chicana"
        ],
        "correct": 1,
        "explanation": "Con gomas frescas se gira más rápido en la vuelta de salida, logrando salir por delante cuando el adversario entra a boxes."
    },
    {
        "id": "q_f1_39",
        "category": "f1",
        "question": "¿Qué escudería de Fórmula 1 tiene su sede en Maranello, Italia, y su símbolo es el \"Cavallino Rampante\"?",
        "options": [
            "AlphaTauri",
            "Alfa Romeo",
            "Ferrari",
            "Maserati"
        ],
        "correct": 2,
        "explanation": "Enzo Ferrari adoptó el caballo encabritado como amuleto de buena suerte tras recibirlo de los padres del aviador Francesco Baracca."
    },
    {
        "id": "q_f1_40",
        "category": "f1",
        "question": "¿En qué ciudad se corre el Gran Premio nocturno inaugural de la era de carreras con luz artificial desde 2008?",
        "options": [
            "Las Vegas",
            "Singapur",
            "Yeda",
            "Baréin"
        ],
        "correct": 1,
        "explanation": "El circuito urbano de Marina Bay en Singapur inauguró en 2008 las carreras nocturnas en la Fórmula 1."
    },
    {
        "id": "q_f1_41",
        "category": "f1",
        "question": "¿Qué bebida se descorcha tradicionalmente en el podio de la Fórmula 1 (salvo en países sin alcohol)?",
        "options": [
            "Cerveza artesanal",
            "Champagne / Espumante",
            "Sidra",
            "Vino tinto"
        ],
        "correct": 1,
        "explanation": "La tradición de rociar el espumante nació en Le Mans 1967 cuando Dan Gurney agitó la botella espontáneamente en el podio."
    },
    {
        "id": "q_f1_42",
        "category": "f1",
        "question": "¿Qué piloto británico de McLaren ganó su primera carrera de F1 en el GP de Miami 2024?",
        "options": [
            "Oscar Piastri",
            "Lando Norris",
            "Alex Albon",
            "George Russell"
        ],
        "correct": 1,
        "explanation": "Lando Norris consiguió en Miami su tan esperada primera victoria tras acumular 15 podios previos."
    },
    {
        "id": "q_f1_43",
        "category": "f1",
        "question": "¿Cuál es el campeonato mundial de autos eléctricos de monoplazas avalado por la FIA?",
        "options": [
            "Fórmula 2",
            "Fórmula E",
            "IndyCar",
            "NASCAR"
        ],
        "correct": 1,
        "explanation": "La Fórmula E nació en 2014 y compite principalmente en circuitos callejeros en el corazón de grandes ciudades."
    },
    {
        "id": "q_f1_44",
        "category": "f1",
        "question": "¿Qué famosa categoría de automovilismo estadounidense es célebre por sus óvalos y los \"stock cars\"?",
        "options": [
            "DTM",
            "NASCAR",
            "Turismo Carretera",
            "WEC"
        ],
        "correct": 1,
        "explanation": "NASCAR tiene como prueba reina las 500 Millas de Daytona y autos corriendo a más de 300 km/h a centímetros unos de otros."
    },
    {
        "id": "q_f1_45",
        "category": "f1",
        "question": "¿Cuál es la categoría de automovilismo en actividad más antigua del mundo, nacida en Argentina en 1937?",
        "options": [
            "TC2000",
            "Turismo Carretera",
            "Top Race",
            "Fórmula 1"
        ],
        "correct": 1,
        "explanation": "El Turismo Carretera (TC) argentino figura en el Libro Guinness como la categoría de automovilismo más antigua aún vigente."
    },
    {
        "id": "q_f1_46",
        "category": "f1",
        "question": "¿Qué legendario ingeniero británico es considerado el mayor genio aerodinámico de la historia de la F1?",
        "options": [
            "Ross Brawn",
            "Adrian Newey",
            "Toto Wolff",
            "Christian Horner"
        ],
        "correct": 1,
        "explanation": "Los autos diseñados por Adrian Newey ganaron más de 12 campeonatos de Constructores con Williams, McLaren y Red Bull."
    },
    {
        "id": "q_f1_47",
        "category": "f1",
        "question": "¿Qué bandera azul se le muestra a un piloto rezagado en Fórmula 1?",
        "options": [
            "Que debe entrar a boxes",
            "Que debe ceder el paso a un auto más rápido que está por sacarle una vuelta",
            "Que hay aceite en pista",
            "Que ganó un punto extra"
        ],
        "correct": 1,
        "explanation": "Si un piloto ignora tres banderas azules seguidas sin dejar pasar al líder, recibe una penalización de tiempo."
    },
    {
        "id": "q_f1_48",
        "category": "f1",
        "question": "¿Qué famoso piloto español de MotoGP usa el número 93 y ganó 8 títulos mundiales?",
        "options": [
            "Jorge Lorenzo",
            "Marc Márquez",
            "Dani Pedrosa",
            "Joan Mir"
        ],
        "correct": 1,
        "explanation": "Marc Márquez es célebre por sus increíbles salvadas inclinando la moto a más de 65 grados."
    },
    {
        "id": "q_f1_49",
        "category": "f1",
        "question": "¿Qué significan las siglas \"FIA\", el organismo rector de la Fórmula 1?",
        "options": [
            "Federación Internacional del Automóvil",
            "Fórmula Internacional Asociada",
            "Fondo de Ingeniería Automotriz",
            "Frente Internacional de Aceleración"
        ],
        "correct": 0,
        "explanation": "Fundada en 1904 en París, la FIA regula la Fórmula 1, el WRC, el WEC y la Fórmula E, entre otros."
    },
    {
        "id": "q_f1_50",
        "category": "f1",
        "question": "¿Qué velocidad máxima aproximada puede alcanzar un Fórmula 1 moderno al final de una recta larga con DRS?",
        "options": [
            "220 km/h",
            "280 km/h",
            "350 km/h",
            "480 km/h"
        ],
        "correct": 2,
        "explanation": "En circuitos veloces como Monza, Bakú o México, un F1 supera los 345–360 km/h con rebufo y DRS."
    },
    {
        "id": "q_musica_1",
        "category": "musica",
        "question": "¿Qué banda británica lanzó el legendario álbum \"Abbey Road\" en 1969?",
        "options": [
            "The Rolling Stones",
            "The Beatles",
            "Pink Floyd",
            "Led Zeppelin"
        ],
        "correct": 1,
        "explanation": "Su portada con John, Paul, George y Ringo cruzando la senda peatonal frente a los estudios Abbey Road es una de las más imitadas de la historia."
    },
    {
        "id": "q_musica_2",
        "category": "musica",
        "question": "¿Cuál es el álbum más vendido de todos los tiempos a nivel mundial?",
        "options": [
            "Back in Black (AC/DC)",
            "The Dark Side of the Moon (Pink Floyd)",
            "Thriller (Michael Jackson)",
            "Rumours (Fleetwood Mac)"
        ],
        "correct": 2,
        "explanation": "\"Thriller\" (1982) de Michael Jackson vendió más de 70 millones de copias y revolucionó los videoclips musicales."
    },
    {
        "id": "q_musica_3",
        "category": "musica",
        "question": "¿Quién fue el líder y vocalista de la banda argentina Soda Stereo?",
        "options": [
            "Charly García",
            "Gustavo Cerati",
            "Andrés Calamaro",
            "Indio Solari"
        ],
        "correct": 1,
        "explanation": "Gustavo Cerati, junto a Zeta Bosio y Charly Alberti, llevó el rock en español a estadios de toda Latinoamérica."
    },
    {
        "id": "q_musica_4",
        "category": "musica",
        "question": "¿Qué cantante pop batió récords mundiales con su gira \"The Eras Tour\"?",
        "options": [
            "Dua Lipa",
            "Billie Eilish",
            "Taylor Swift",
            "Ariana Grande"
        ],
        "correct": 2,
        "explanation": "The Eras Tour de Taylor Swift se convirtió en la primera gira de la historia en superar los mil millones de dólares de recaudación."
    },
    {
        "id": "q_musica_5",
        "category": "musica",
        "question": "¿Qué canción de Queen combina balada, ópera y hard rock en casi 6 minutos?",
        "options": [
            "We Will Rock You",
            "Don't Stop Me Now",
            "Bohemian Rhapsody",
            "Somebody to Love"
        ],
        "correct": 2,
        "explanation": "Escrita por Freddie Mercury en 1975, \"Bohemian Rhapsody\" no tiene estribillo tradicional y fue un éxito mundial."
    },
    {
        "id": "q_musica_6",
        "category": "musica",
        "question": "¿Qué productor argentino se volvió fenómeno global con sus \"Music Sessions\" numeradas?",
        "options": [
            "Duki",
            "Bizarrap",
            "Nicki Nicole",
            "Trueno"
        ],
        "correct": 1,
        "explanation": "Bizarrap colaboró con artistas como Shakira, Quevedo, Residente y Peso Pluma, rompiendo récords de reproducciones en Spotify y YouTube."
    },
    {
        "id": "q_musica_7",
        "category": "musica",
        "question": "¿De qué país es originario el grupo de K-Pop BTS?",
        "options": [
            "Japón",
            "China",
            "Corea del Sur",
            "Tailandia"
        ],
        "correct": 2,
        "explanation": "BTS debutó en Seúl en 2013 y llevó el K-Pop al primer puesto del ranking Billboard Hot 100."
    },
    {
        "id": "q_musica_8",
        "category": "musica",
        "question": "¿Qué artista puertorriqueño lanzó el exitoso álbum \"Un Verano Sin Ti\"?",
        "options": [
            "Daddy Yankee",
            "Bad Bunny",
            "Rauw Alejandro",
            "J Balvin"
        ],
        "correct": 1,
        "explanation": "Lanzado en 2022, \"Un Verano Sin Ti\" fue el primer álbum totalmente en español nominado a Álbum del Año en los Grammy."
    },
    {
        "id": "q_musica_9",
        "category": "musica",
        "question": "¿Cuántas cuerdas tiene una guitarra eléctrica o acústica estándar?",
        "options": [
            "4",
            "5",
            "6",
            "8"
        ],
        "correct": 2,
        "explanation": "Una guitarra estándar tiene 6 cuerdas afinadas tradicionalmente en Mi, La, Re, Sol, Si y Mi."
    },
    {
        "id": "q_musica_10",
        "category": "musica",
        "question": "¿Qué banda de rock grunge popularizó el himno generacional \"Smells Like Teen Spirit\"?",
        "options": [
            "Pearl Jam",
            "Nirvana",
            "Soundgarden",
            "Foo Fighters"
        ],
        "correct": 1,
        "explanation": "El sencillo de 1991 incluido en \"Nevermind\" catapultó a Kurt Cobain y Nirvana al estrellato mundial."
    },
    {
        "id": "q_musica_11",
        "category": "musica",
        "question": "¿Qué cantante colombiana interpretó la canción oficial \"Waka Waka\" del Mundial 2010?",
        "options": [
            "Karol G",
            "Shakira",
            "Fanny Lu",
            "Greeicy"
        ],
        "correct": 1,
        "explanation": "\"Waka Waka (This Time for Africa)\" fue interpretada por Shakira junto a la banda sudafricana Freshlyground."
    },
    {
        "id": "q_musica_12",
        "category": "musica",
        "question": "¿Qué dúo electrónico francés era famoso por actuar siempre con cascos de robot?",
        "options": [
            "The Chemical Brothers",
            "Daft Punk",
            "Disclosure",
            "Justice"
        ],
        "correct": 1,
        "explanation": "Thomas Bangalter y Guy-Manuel de Homem-Christo crearon hits como \"Around the World\" y \"Get Lucky\" antes de separarse en 2021."
    },
    {
        "id": "q_musica_13",
        "category": "musica",
        "question": "¿Quién compuso el clásico del rock argentino \"De Música Ligera\"?",
        "options": [
            "Soda Stereo",
            "Los Fabulosos Cadillacs",
            "Enanitos Verdes",
            "Sumo"
        ],
        "correct": 0,
        "explanation": "Incluida en el álbum \"Canción Animal\" (1990), es uno de los temas más emblemáticos del rock latinoamericano."
    },
    {
        "id": "q_musica_14",
        "category": "musica",
        "question": "¿Cuál es el nombre artístico de Stefani Joanne Angelina Germanotta?",
        "options": [
            "Katy Perry",
            "Miley Cyrus",
            "Lady Gaga",
            "Madonna"
        ],
        "correct": 2,
        "explanation": "Su apodo \"Lady Gaga\" surgió como referencia a la canción \"Radio Ga Ga\" de Queen."
    },
    {
        "id": "q_musica_15",
        "category": "musica",
        "question": "¿Qué canción de Luis Fonsi y Daddy Yankee superó los 8.000 millones de vistas en YouTube?",
        "options": [
            "Bailando",
            "Despacito",
            "Gasolina",
            "Danza Kuduro"
        ],
        "correct": 1,
        "explanation": "\"Despacito\" (2017) fue durante años el video más visto de toda la historia de YouTube."
    },
    {
        "id": "q_musica_16",
        "category": "musica",
        "question": "¿Qué famosa cantante británica lanzó los discos titulados \"19\", \"21\", \"25\" y \"30\"?",
        "options": [
            "Amy Winehouse",
            "Adele",
            "Dua Lipa",
            "Jessie J"
        ],
        "correct": 1,
        "explanation": "Adele nombró sus cuatro álbumes de estudio según la edad que tenía cuando comenzó a escribirlos."
    },
    {
        "id": "q_musica_17",
        "category": "musica",
        "question": "¿Qué instrumento toca principalmente el músico británico Elton John en el escenario?",
        "options": [
            "Batería",
            "Saxofón",
            "Piano",
            "Bajo"
        ],
        "correct": 2,
        "explanation": "Elton John es célebre por su virtuosismo al piano y sus excéntricos trajes y anteojos."
    },
    {
        "id": "q_musica_18",
        "category": "musica",
        "question": "¿Qué banda irlandesa liderada por Bono compuso \"With or Without You\"?",
        "options": [
            "The Cranberries",
            "U2",
            "Coldplay",
            "Oasis"
        ],
        "correct": 1,
        "explanation": "U2 lanzó \"With or Without You\" en 1987 dentro de su aclamado álbum \"The Joshua Tree\"."
    },
    {
        "id": "q_musica_19",
        "category": "musica",
        "question": "¿Qué artista argentino del género urbano llenó el estadio de River Plate y el Santiago Bernabéu?",
        "options": [
            "Duki",
            "Wos",
            "Paulo Londra",
            "Tiago PZK"
        ],
        "correct": 0,
        "explanation": "Duki se convirtió en el primer artista urbano argentino en agotar el estadio Santiago Bernabéu en Madrid en 2024."
    },
    {
        "id": "q_musica_20",
        "category": "musica",
        "question": "¿En qué ciudad estadounidense nació el género musical del Hip-Hop en la década de 1970?",
        "options": [
            "Los Ángeles",
            "Chicago",
            "Nueva York (El Bronx)",
            "Miami"
        ],
        "correct": 2,
        "explanation": "Se considera que el Hip-Hop nació el 11 de agosto de 1973 en una fiesta organizada por DJ Kool Herc en el Bronx, Nueva York."
    },
    {
        "id": "q_musica_21",
        "category": "musica",
        "question": "¿Qué banda británica de rock alternativo compuso \"Yellow\", \"Fix You\" y \"Viva la Vida\"?",
        "options": [
            "Radiohead",
            "Coldplay",
            "Muse",
            "Arctic Monkeys"
        ],
        "correct": 1,
        "explanation": "Coldplay batió el récord en Argentina al realizar 10 conciertos consecutivos con entradas agotadas en el Estadio River Plate en 2022."
    },
    {
        "id": "q_musica_22",
        "category": "musica",
        "question": "¿Qué artista canadiense lanzó el megaéxito \"Blinding Lights\", la canción más escuchada de la historia en Spotify?",
        "options": [
            "Justin Bieber",
            "Drake",
            "The Weeknd",
            "Shawn Mendes"
        ],
        "correct": 2,
        "explanation": "\"Blinding Lights\" superó los 4.000 millones de reproducciones en Spotify con su sonido synth-pop ochentoso."
    },
    {
        "id": "q_musica_23",
        "category": "musica",
        "question": "¿Qué banda estadounidense creó los clásicos del rock \"Sweet Child O' Mine\" y \"November Rain\"?",
        "options": [
            "Metallica",
            "Guns N' Roses",
            "Bon Jovi",
            "Aerosmith"
        ],
        "correct": 1,
        "explanation": "Axl Rose y Slash marcaron los años 80 y 90 con su álbum debut \"Appetite for Destruction\"."
    },
    {
        "id": "q_musica_24",
        "category": "musica",
        "question": "¿Cómo se llama el famoso festival de música y artes que se celebra cada abril en el desierto de California?",
        "options": [
            "Lollapalooza",
            "Coachella",
            "Tomorrowland",
            "Glastonbury"
        ],
        "correct": 1,
        "explanation": "Coachella es famoso tanto por su grilla de estrellas globales como por marcar tendencias de moda cada año."
    },
    {
        "id": "q_musica_25",
        "category": "musica",
        "question": "¿Qué cantante estadounidense ganó el Oscar por \"What Was I Made For?\" de Barbie y debutó con \"Bad Guy\"?",
        "options": [
            "Olivia Rodrigo",
            "Billie Eilish",
            "Sabrina Carpenter",
            "Lorde"
        ],
        "correct": 1,
        "explanation": "Billie Eilish compuso la mayoría de sus canciones junto a su hermano Finneas en el dormitorio de su casa."
    },
    {
        "id": "q_musica_26",
        "category": "musica",
        "question": "¿Qué banda británica encabezada por Mick Jagger tiene como logo una lengua roja sacada?",
        "options": [
            "The Who",
            "The Rolling Stones",
            "Queen",
            "The Kinks"
        ],
        "correct": 1,
        "explanation": "El famoso logo \"Tongue and Lips\" fue diseñado en 1970 por el estudiante de arte John Pasche por apenas 50 libras."
    },
    {
        "id": "q_musica_27",
        "category": "musica",
        "question": "¿Qué género musical popular en Argentina nació en Córdoba con figuras como La Mona Jiménez y Rodrigo?",
        "options": [
            "Chamamé",
            "Cuarteto",
            "Cumbia villera",
            "Folklore"
        ],
        "correct": 1,
        "explanation": "El cuarteto cordobés nació en 1943 con el Cuarteto Característico Leo y su inconfundible ritmo de \"tunga-tunga\"."
    },
    {
        "id": "q_musica_28",
        "category": "musica",
        "question": "¿Qué rapero estadounidense protagonizó la película semiautobiográfica \"8 Mile\" y cantó \"Lose Yourself\"?",
        "options": [
            "Snoop Dogg",
            "Eminem",
            "50 Cent",
            "Kendrick Lamar"
        ],
        "correct": 1,
        "explanation": "\"Lose Yourself\" de Eminem fue la primera canción de rap en ganar un premio Oscar a Mejor Canción Original."
    },
    {
        "id": "q_musica_29",
        "category": "musica",
        "question": "¿Qué ícono del rock nacional argentino compuso \"Seminare\", \"Demoliendo hoteles\" y \"Nos siguen pegando abajo\"?",
        "options": [
            "Luis Alberto Spinetta",
            "Charly García",
            "Fito Páez",
            "León Gieco"
        ],
        "correct": 1,
        "explanation": "Charly García fundó bandas fundamentales como Sui Generis, La Máquina de Hacer Pájaros y Serú Girán."
    },
    {
        "id": "q_musica_30",
        "category": "musica",
        "question": "¿Qué grupo sueco de los años 70 creó himnos pop como \"Dancing Queen\" y \"Mamma Mia\"?",
        "options": [
            "Roxette",
            "ABBA",
            "Ace of Base",
            "Bee Gees"
        ],
        "correct": 1,
        "explanation": "El nombre ABBA es un acrónimo formado por las iniciales de sus cuatro integrantes: Agnetha, Björn, Benny y Anni-Frid."
    },
    {
        "id": "q_musica_31",
        "category": "musica",
        "question": "¿Qué banda australiana de hard rock viste a su guitarrista Angus Young con uniforme escolar?",
        "options": [
            "INXS",
            "AC/DC",
            "Kiss",
            "Iron Maiden"
        ],
        "correct": 1,
        "explanation": "AC/DC creó \"Highway to Hell\" y \"Back in Black\", uno de los discos de rock más vendidos de la historia."
    },
    {
        "id": "q_musica_32",
        "category": "musica",
        "question": "¿Qué cantante británica de origen albanokosovar lanzó los hits \"Levitating\" y \"Don't Start Now\"?",
        "options": [
            "Rita Ora",
            "Dua Lipa",
            "Charli XCX",
            "Ellie Goulding"
        ],
        "correct": 1,
        "explanation": "Su álbum \"Future Nostalgia\" (2020) revitalizó el sonido disco-pop moderno en todo el mundo."
    },
    {
        "id": "q_musica_33",
        "category": "musica",
        "question": "¿Cuál es el festival de música electrónica más famoso del mundo, celebrado cada año en Bélgica?",
        "options": [
            "Ultra Music Festival",
            "Tomorrowland",
            "Creamfields",
            "Sónar"
        ],
        "correct": 1,
        "explanation": "Tomorrowland es reconocido por sus gigantescos escenarios de fantasía y reúne a más de 400.000 personas."
    },
    {
        "id": "q_musica_34",
        "category": "musica",
        "question": "¿Qué cantante rosarino lanzó en 1992 \"El amor después del amor\", el disco más vendido del rock argentino?",
        "options": [
            "Andrés Calamaro",
            "Fito Páez",
            "Vicentico",
            "Babasónicos"
        ],
        "correct": 1,
        "explanation": "El álbum incluye clásicos eternos como \"A rodar mi vida\", \"Mariposa tecknicolor\" fue posterior, y \"Un vestido y un amor\"."
    },
    {
        "id": "q_musica_35",
        "category": "musica",
        "question": "¿Qué banda de metal estadounidense lanzó \"Enter Sandman\" y \"Nothing Else Matters\"?",
        "options": [
            "Megadeth",
            "Metallica",
            "Black Sabbath",
            "Slipknot"
        ],
        "correct": 1,
        "explanation": "Metallica es incluso la única banda de la historia en haber tocado en los siete continentes, incluida la Antártida."
    },
    {
        "id": "q_musica_36",
        "category": "musica",
        "question": "¿Qué artista colombiana es apodada \"La Bichota\" y lanzó el exitoso álbum \"Mañana Será Bonito\"?",
        "options": [
            "Shakira",
            "Karol G",
            "Becky G",
            "Natti Natasha"
        ],
        "correct": 1,
        "explanation": "Karol G hizo historia al lograr el primer álbum femenino totalmente en español en alcanzar el #1 del Billboard 200."
    },
    {
        "id": "q_musica_37",
        "category": "musica",
        "question": "¿Qué famoso cantante jamaiquino llevó el reggae a todo el planeta con temas como \"No Woman, No Cry\"?",
        "options": [
            "Peter Tosh",
            "Bob Marley",
            "Jimmy Cliff",
            "Sean Paul"
        ],
        "correct": 1,
        "explanation": "Bob Marley & The Wailers convirtieron al reggae en un símbolo global de paz y unidad."
    },
    {
        "id": "q_musica_38",
        "category": "musica",
        "question": "¿Qué legendaria banda británica es famosa por la portada del prisma de luz en \"The Dark Side of the Moon\"?",
        "options": [
            "Led Zeppelin",
            "Pink Floyd",
            "Deep Purple",
            "Genesis"
        ],
        "correct": 1,
        "explanation": "El disco permaneció más de 900 semanas en la lista Billboard 200, un récord impresionante de permanencia."
    },
    {
        "id": "q_musica_39",
        "category": "musica",
        "question": "¿Qué premio internacional es considerado el \"Oscar de la música\"?",
        "options": [
            "MTV VMA",
            "Premios Grammy",
            "Billboard Awards",
            "Brit Awards"
        ],
        "correct": 1,
        "explanation": "El trofeo de los Grammy tiene la forma de un gramófono dorado y se entrega desde 1959."
    },
    {
        "id": "q_musica_40",
        "category": "musica",
        "question": "¿Qué banda de pop-rock británica liderada por los hermanos Gallagher compuso \"Wonderwall\"?",
        "options": [
            "Blur",
            "Oasis",
            "Pulp",
            "The Verve"
        ],
        "correct": 1,
        "explanation": "Tras 15 años separados, Liam y Noel Gallagher anunciaron en 2024 el histórico regreso de Oasis."
    },
    {
        "id": "q_musica_41",
        "category": "musica",
        "question": "¿Qué artista pop argentina protagonizó \"Violetta\" antes de consolidarse con hits como \"La Triple T\" y \"Cupido\"?",
        "options": [
            "Lali Espósito",
            "Tini Stoessel",
            "Emilia Mernes",
            "María Becerra"
        ],
        "correct": 1,
        "explanation": "Tini comenzó su carrera internacional en Disney Channel y luego llenó estadios en Latinoamérica y Europa."
    },
    {
        "id": "q_musica_42",
        "category": "musica",
        "question": "¿Qué instrumento de viento de metal es característico del jazz y fue inmortalizado por Louis Armstrong?",
        "options": [
            "Flauta traversa",
            "Trompeta",
            "Clarinete",
            "Oboe"
        ],
        "correct": 1,
        "explanation": "Louis Armstrong fue una de las figuras más influyentes del jazz, famoso por su trompeta y su voz rasposa en \"What a Wonderful World\"."
    },
    {
        "id": "q_musica_43",
        "category": "musica",
        "question": "¿Qué grupo de K-Pop femenino formado por Jisoo, Jennie, Rosé y Lisa batió récords en YouTube?",
        "options": [
            "TWICE",
            "BLACKPINK",
            "NewJeans",
            "Red Velvet"
        ],
        "correct": 1,
        "explanation": "BLACKPINK fue el primer grupo de K-Pop en encabezar el festival Coachella."
    },
    {
        "id": "q_musica_44",
        "category": "musica",
        "question": "¿Qué cantante estadounidense conocido como \"El Rey del Rock and Roll\" vivió en la mansión Graceland?",
        "options": [
            "Chuck Berry",
            "Elvis Presley",
            "Johnny Cash",
            "Frank Sinatra"
        ],
        "correct": 1,
        "explanation": "Elvis Presley revolucionó la cultura juvenil de los años 50 con su voz, su peinado y su forma de bailar."
    },
    {
        "id": "q_musica_45",
        "category": "musica",
        "question": "¿Qué cantante argentina apodada \"La Nena de Argentina\" llenó dos estadios de River Plate en 2024?",
        "options": [
            "Nicki Nicole",
            "María Becerra",
            "Cazzu",
            "Emilia Mernes"
        ],
        "correct": 1,
        "explanation": "María Becerra se convirtió en la primera artista femenina argentina en agotar dos fechas en el Estadio Monumental."
    },
    {
        "id": "q_musica_46",
        "category": "musica",
        "question": "¿Qué banda estadounidense de pop-rock liderada por Adam Levine lanzó \"Sugar\" y \"Moves Like Jagger\"?",
        "options": [
            "OneRepublic",
            "Maroon 5",
            "Imagine Dragons",
            "Fall Out Boy"
        ],
        "correct": 1,
        "explanation": "Maroon 5 debutó con \"Songs About Jane\" y ha mantenido múltiples números uno durante más de dos décadas."
    },
    {
        "id": "q_musica_47",
        "category": "musica",
        "question": "¿Cómo se llama el paso de baile deslizando los pies hacia atrás que inmortalizó Michael Jackson?",
        "options": [
            "Breakdance",
            "Moonwalk",
            "Shuffle",
            "Twerk"
        ],
        "correct": 1,
        "explanation": "Michael Jackson realizó el Moonwalk por primera vez en TV en 1983 durante el especial de los 25 años de Motown cantando \"Billie Jean\"."
    },
    {
        "id": "q_musica_48",
        "category": "musica",
        "question": "¿Qué compositor alemán escribió la famosa \"Novena Sinfonía\" estando prácticamente sordo?",
        "options": [
            "Wolfgang Amadeus Mozart",
            "Ludwig van Beethoven",
            "Johann Sebastian Bach",
            "Antonio Vivaldi"
        ],
        "correct": 1,
        "explanation": "El \"Himno a la Alegría\" de su Novena Sinfonía es hoy el himno oficial de la Unión Europea."
    },
    {
        "id": "q_musica_49",
        "category": "musica",
        "question": "¿Qué artista mexicano de boleros y pop es apodado \"El Sol de México\"?",
        "options": [
            "Alejandro Fernández",
            "Luis Miguel",
            "Cristian Castro",
            "Marco Antonio Solís"
        ],
        "correct": 1,
        "explanation": "Luis Miguel lanzó éxitos generacionales como \"La incondicional\", \"Ahora te puedes marchar\" y \"Suave\"."
    },
    {
        "id": "q_musica_50",
        "category": "musica",
        "question": "¿Qué banda estadounidense compuso los hits \"Believer\", \"Radioactive\" y \"Thunder\"?",
        "options": [
            "Twenty One Pilots",
            "Imagine Dragons",
            "Linkin Park",
            "Green Day"
        ],
        "correct": 1,
        "explanation": "Formada en Las Vegas, Imagine Dragons mezcla pop-rock con percusiones épicas de estadio."
    },
    {
        "id": "q_cine_1",
        "category": "cine",
        "question": "¿Cuál es la película más taquillera de la historia del cine (sin ajustar por inflación)?",
        "options": [
            "Avengers: Endgame",
            "Avatar",
            "Titanic",
            "Star Wars: El despertar de la Fuerza"
        ],
        "correct": 1,
        "explanation": "\"Avatar\" (2009), dirigida por James Cameron, recaudó más de 2.900 millones de dólares a nivel mundial."
    },
    {
        "id": "q_cine_2",
        "category": "cine",
        "question": "¿En qué serie de Netflix los personajes se enfrentan a criaturas del \"Upside Down\" (Otro Lado)?",
        "options": [
            "Dark",
            "Stranger Things",
            "Black Mirror",
            "The Umbrella Academy"
        ],
        "correct": 1,
        "explanation": "\"Stranger Things\" transcurre en el pueblo ficticio de Hawkins en los años 80 y rinde homenaje al cine clásico de ciencia ficción."
    },
    {
        "id": "q_cine_3",
        "category": "cine",
        "question": "¿Quién es el director de las películas \"Jurassic Park\", \"E.T.\" y \"La lista de Schindler\"?",
        "options": [
            "Christopher Nolan",
            "Steven Spielberg",
            "Martin Scorsese",
            "George Lucas"
        ],
        "correct": 1,
        "explanation": "Steven Spielberg es uno de los cineastas más influyentes y taquilleros de la historia de Hollywood."
    },
    {
        "id": "q_cine_4",
        "category": "cine",
        "question": "¿Qué actor interpreta a Tony Stark / Iron Man en el Universo Cinematográfico de Marvel?",
        "options": [
            "Chris Evans",
            "Chris Hemsworth",
            "Robert Downey Jr.",
            "Mark Ruffalo"
        ],
        "correct": 2,
        "explanation": "Robert Downey Jr. inició el UCM en 2008 con \"Iron Man\" y se despidió del personaje en \"Avengers: Endgame\" (2019)."
    },
    {
        "id": "q_cine_5",
        "category": "cine",
        "question": "¿Qué película surcoreana hizo historia en 2020 al ganar el Oscar a Mejor Película en idioma no inglés?",
        "options": [
            "Oldboy",
            "Estación Zombie",
            "Parásitos (Parasite)",
            "Minari"
        ],
        "correct": 2,
        "explanation": "Dirigida por Bong Joon-ho, \"Parásitos\" arrasó en los premios Oscar con 4 estatuillas, incluyendo Mejor Película y Mejor Dirección."
    },
    {
        "id": "q_cine_6",
        "category": "cine",
        "question": "¿Cómo se llama el profesor de química protagonista de la serie \"Breaking Bad\"?",
        "options": [
            "Jesse Pinkman",
            "Saul Goodman",
            "Walter White",
            "Hank Schrader"
        ],
        "correct": 2,
        "explanation": "Walter White, interpretado por Bryan Cranston, adopta el alias de \"Heisenberg\" a lo largo de la serie."
    },
    {
        "id": "q_cine_7",
        "category": "cine",
        "question": "¿Qué estudio de animación japonés creó \"El viaje de Chihiro\" y \"Mi vecino Totoro\"?",
        "options": [
            "Toei Animation",
            "Studio Ghibli",
            "Pixar",
            "DreamWorks"
        ],
        "correct": 1,
        "explanation": "Studio Ghibli, cofundado por Hayao Miyazaki, ganó el Oscar a Mejor Película Animada con \"El viaje de Chihiro\" y \"El niño y la garza\"."
    },
    {
        "id": "q_cine_8",
        "category": "cine",
        "question": "¿Cómo se llama el planeta desértico natal de Luke Skywalker en \"Star Wars\"?",
        "options": [
            "Coruscant",
            "Naboo",
            "Tatooine",
            "Endor"
        ],
        "correct": 2,
        "explanation": "Tatooine es famoso por sus dos soles gemelos y sus extensos desiertos donde se filmaron escenas en Túnez."
    },
    {
        "id": "q_cine_9",
        "category": "cine",
        "question": "¿Qué película argentina ganó el Oscar a Mejor Película Extranjera en 2010?",
        "options": [
            "Relatos Salvajes",
            "El secreto de sus ojos",
            "Argentina, 1985",
            "Nueve Reinas"
        ],
        "correct": 1,
        "explanation": "Dirigida por Juan José Campanella y protagonizada por Ricardo Darín, fue el segundo Oscar para Argentina tras \"La historia oficial\"."
    },
    {
        "id": "q_cine_10",
        "category": "cine",
        "question": "¿En la saga \"Harry Potter\", a qué casa de Hogwarts pertenece Draco Malfoy?",
        "options": [
            "Gryffindor",
            "Ravenclaw",
            "Hufflepuff",
            "Slytherin"
        ],
        "correct": 3,
        "explanation": "Slytherin es la casa fundada por Salazar Slytherin, representada por la serpiente y los colores verde y plata."
    },
    {
        "id": "q_cine_11",
        "category": "cine",
        "question": "¿Cuál es el nombre de la ciudad ficticia donde vive y combate Batman?",
        "options": [
            "Metrópolis",
            "Gotham City",
            "Star City",
            "Central City"
        ],
        "correct": 1,
        "explanation": "Gotham City (Ciudad Gótica) es el sombrío escenario protegido por Bruce Wayne, mientras que Metrópolis es la ciudad de Superman."
    },
    {
        "id": "q_cine_12",
        "category": "cine",
        "question": "¿Qué famoso juguete vaquero protagoniza la saga \"Toy Story\" junto a Buzz Lightyear?",
        "options": [
            "Rex",
            "Woody",
            "Forky",
            "Jessie"
        ],
        "correct": 1,
        "explanation": "\"Toy Story\" (1995) fue el primer largometraje de la historia animado completamente por computadora, creado por Pixar."
    },
    {
        "id": "q_cine_13",
        "category": "cine",
        "question": "¿Qué serie española de Netflix tiene a atracadores con nombres de ciudades y máscaras de Dalí?",
        "options": [
            "Élite",
            "Vis a Vis",
            "La Casa de Papel",
            "Berlín"
        ],
        "correct": 2,
        "explanation": "Tokio, Río, Denver, Nairobi y compañía, liderados por El Profesor, convirtieron a \"La Casa de Papel\" en un fenómeno mundial."
    },
    {
        "id": "q_cine_14",
        "category": "cine",
        "question": "¿Qué vehículo se convierte en máquina del tiempo en \"Volver al Futuro\"?",
        "options": [
            "Un Ford Mustang",
            "Un DeLorean DMC-12",
            "Un Chevrolet Camaro",
            "Un Volkswagen Beetle"
        ],
        "correct": 1,
        "explanation": "El Doc Brown eligió el DeLorean DMC-12 por su carrocería de acero inoxidable y puertas \"alas de gaviota\"."
    },
    {
        "id": "q_cine_15",
        "category": "cine",
        "question": "¿Qué actor protagonizó \"El lobo de Wall Street\", \"Titanic\" y \"El origen (Inception)\"?",
        "options": [
            "Brad Pitt",
            "Matt Damon",
            "Leonardo DiCaprio",
            "Johnny Depp"
        ],
        "correct": 2,
        "explanation": "Leonardo DiCaprio ganó finalmente su primer premio Oscar en 2016 por \"El renacido\" (The Revenant)."
    },
    {
        "id": "q_cine_16",
        "category": "cine",
        "question": "¿En \"El Señor de los Anillos\", dónde debe ser destruido el Anillo Único?",
        "options": [
            "En Rivendel",
            "En el Monte del Destino",
            "En Minas Tirith",
            "En la Comarca"
        ],
        "correct": 1,
        "explanation": "El anillo solo podía fundirse en el fuego del Monte del Destino en Mordor, el mismo volcán donde Sauron lo forjó."
    },
    {
        "id": "q_cine_17",
        "category": "cine",
        "question": "¿Cómo se llama el simpático ogro verde creado por DreamWorks que vive en un pantano?",
        "options": [
            "Hulk",
            "Shrek",
            "Sulley",
            "Mike Wazowski"
        ],
        "correct": 1,
        "explanation": "\"Shrek\" (2001) fue la primera película en ganar el recién creado Oscar a Mejor Película de Animación."
    },
    {
        "id": "q_cine_18",
        "category": "cine",
        "question": "¿Qué serie de HBO está basada en las novelas \"Canción de hielo y fuego\" de George R. R. Martin?",
        "options": [
            "The Witcher",
            "Game of Thrones",
            "Vikings",
            "The Last of Us"
        ],
        "correct": 1,
        "explanation": "\"Game of Thrones\" (Juego de Tronos) ganó 59 premios Emmy a lo largo de sus ocho temporadas."
    },
    {
        "id": "q_cine_19",
        "category": "cine",
        "question": "¿Qué película de 2023 protagonizada por Margot Robbie se convirtió en el mayor éxito del año?",
        "options": [
            "Oppenheimer",
            "Barbie",
            "Super Mario Bros.",
            "Dune"
        ],
        "correct": 1,
        "explanation": "Dirigida por Greta Gerwig, \"Barbie\" superó los 1.440 millones de dólares y desató el fenómeno cultural \"Barbenheimer\"."
    },
    {
        "id": "q_cine_20",
        "category": "cine",
        "question": "¿Cómo se llama la cafetería donde se reúnen los seis protagonistas de la serie \"Friends\"?",
        "options": [
            "Starbucks",
            "Central Perk",
            "Monk's Café",
            "MacLaren's"
        ],
        "correct": 1,
        "explanation": "El famoso sillón naranja de Central Perk fue el centro de cientos de charlas de Rachel, Monica, Phoebe, Joey, Chandler y Ross."
    },
    {
        "id": "q_cine_21",
        "category": "cine",
        "question": "¿Qué película animada de Pixar se desarrolla dentro de la mente de una niña llamada Riley con emociones como Alegría y Ansiedad?",
        "options": [
            "Soul",
            "Intensamente (Inside Out)",
            "Coco",
            "Elementos"
        ],
        "correct": 1,
        "explanation": "\"Intensamente 2\" (2024) se convirtió en la película animada más taquillera de la historia del cine."
    },
    {
        "id": "q_cine_22",
        "category": "cine",
        "question": "¿Qué serie surcoreana de Netflix puso de moda el juego \"Luz roja, luz verde\" con una muñeca gigante?",
        "options": [
            "All of Us Are Dead",
            "El Juego del Calamar (Squid Game)",
            "Alice in Borderland",
            "Sweet Home"
        ],
        "correct": 1,
        "explanation": "\"El Juego del Calamar\" se convirtió en la serie más vista de toda la historia de Netflix en su estreno de 2021."
    },
    {
        "id": "q_cine_23",
        "category": "cine",
        "question": "¿Quién es el famoso arqueólogo aventurero que usa sombrero fedora y látigo en el cine?",
        "options": [
            "Nathan Drake",
            "Indiana Jones",
            "Han Solo",
            "Jack Sparrow"
        ],
        "correct": 1,
        "explanation": "Interpretado por Harrison Ford y dirigido por Steven Spielberg, debutó en 1981 en \"Los cazadores del arca perdida\"."
    },
    {
        "id": "q_cine_24",
        "category": "cine",
        "question": "¿En qué película de Disney suena la icónica canción \"Libre Soy\" (Let It Go)?",
        "options": [
            "Enredados",
            "Frozen",
            "Moana",
            "Encanto"
        ],
        "correct": 1,
        "explanation": "\"Frozen\" (2013) ganó dos premios Oscar, incluidos Mejor Película Animada y Mejor Canción Original."
    },
    {
        "id": "q_cine_25",
        "category": "cine",
        "question": "¿Cómo se llama el famoso capitán pirata excéntrico interpretado por Johnny Depp?",
        "options": [
            "Capitán Garfio",
            "Capitán Jack Sparrow",
            "Capitán Barbossa",
            "Barbanegra"
        ],
        "correct": 1,
        "explanation": "Johnny Depp se inspiró en Keith Richards (guitarrista de los Rolling Stones) para crear los gestos de Jack Sparrow."
    },
    {
        "id": "q_cine_26",
        "category": "cine",
        "question": "¿Qué director británico-estadounidense dirigió \"El caballero de la noche\", \"Interstellar\" y \"Oppenheimer\"?",
        "options": [
            "Denis Villeneuve",
            "Christopher Nolan",
            "Ridley Scott",
            "Quentin Tarantino"
        ],
        "correct": 1,
        "explanation": "Christopher Nolan ganó sus primeros premios Oscar (Mejor Director y Mejor Película) con \"Oppenheimer\" en 2024."
    },
    {
        "id": "q_cine_27",
        "category": "cine",
        "question": "¿En \"Matrix\", qué pastilla elige Neo para descubrir la verdad sobre el mundo real?",
        "options": [
            "La pastilla azul",
            "La pastilla roja",
            "La pastilla verde",
            "La pastilla blanca"
        ],
        "correct": 1,
        "explanation": "Morfeo le ofrece la azul para seguir en la ilusión o la roja para ver qué tan profunda es la madriguera."
    },
    {
        "id": "q_cine_28",
        "category": "cine",
        "question": "¿Qué famoso león protagoniza la película clásica de Disney \"El Rey León\"?",
        "options": [
            "Scar",
            "Simba",
            "Mufasa",
            "Timón"
        ],
        "correct": 1,
        "explanation": "La historia de Simba está libremente inspirada en la tragedia \"Hamlet\" de William Shakespeare."
    },
    {
        "id": "q_cine_29",
        "category": "cine",
        "question": "¿Cómo se llama el joven mago con cicatriz en forma de rayo en la frente?",
        "options": [
            "Ron Weasley",
            "Harry Potter",
            "Neville Longbottom",
            "Percy Jackson"
        ],
        "correct": 1,
        "explanation": "La saga cinematográfica de Harry Potter abarcó 8 películas entre 2001 y 2011 basadas en los libros de J. K. Rowling."
    },
    {
        "id": "q_cine_30",
        "category": "cine",
        "question": "¿Qué comedia de oficina estadounidense es famosa por el jefe Michael Scott interpretado por Steve Carell?",
        "options": [
            "Brooklyn Nine-Nine",
            "The Office",
            "Parks and Recreation",
            "Modern Family"
        ],
        "correct": 1,
        "explanation": "La versión estadounidense de \"The Office\" transcurre en la papelera Dunder Mifflin y generó cientos de memes icónicos."
    },
    {
        "id": "q_cine_31",
        "category": "cine",
        "question": "¿Qué superhéroe de Marvel fue picado por una araña radiactiva y repite \"Un gran poder conlleva una gran responsabilidad\"?",
        "options": [
            "Ant-Man",
            "Spider-Man",
            "Daredevil",
            "Doctor Strange"
        ],
        "correct": 1,
        "explanation": "Peter Parker fue interpretado en el cine en acción real por Tobey Maguire, Andrew Garfield y Tom Holland."
    },
    {
        "id": "q_cine_32",
        "category": "cine",
        "question": "¿Qué película de Pixar está inspirada en el Día de Muertos de México y presenta a Miguel y su guitarra?",
        "options": [
            "Encanto",
            "Coco",
            "Luca",
            "Up"
        ],
        "correct": 1,
        "explanation": "\"Coco\" (2017) conquistó al público mundial con su homenaje a la música y la memoria familiar, y su tema \"Recuérdame\"."
    },
    {
        "id": "q_cine_33",
        "category": "cine",
        "question": "¿Cómo se llama el simpático extraterrestre que dice \"Mi casa, teléfono\" en la película de 1982?",
        "options": [
            "ALF",
            "E.T.",
            "Yoda",
            "Stitch"
        ],
        "correct": 1,
        "explanation": "La escena de las bicicletas volando frente a la luna llena en \"E.T.\" es una de las imágenes más famosas de la historia del cine."
    },
    {
        "id": "q_cine_34",
        "category": "cine",
        "question": "¿Qué actriz protagoniza la serie de Netflix \"Merlina\" (Wednesday) dirigida por Tim Burton?",
        "options": [
            "Millie Bobby Brown",
            "Jenna Ortega",
            "Zendaya",
            "Anya Taylor-Joy"
        ],
        "correct": 1,
        "explanation": "El baile de Jenna Ortega como Merlina Addams se volvió un fenómeno viral masivo en TikTok."
    },
    {
        "id": "q_cine_35",
        "category": "cine",
        "question": "¿Qué película de 1997 dirigida por James Cameron ganó 11 premios Oscar, empatando el récord histórico?",
        "options": [
            "Gladiador",
            "Titanic",
            "Forrest Gump",
            "Parque Jurásico"
        ],
        "correct": 1,
        "explanation": "\"Titanic\" comparte el récord de 11 estatuillas con \"Ben-Hur\" (1959) y \"El Señor de los Anillos: El retorno del Rey\" (2003)."
    },
    {
        "id": "q_cine_36",
        "category": "cine",
        "question": "¿Cuál es el nombre del simpático muñeco de nieve que sueña con el verano en \"Frozen\"?",
        "options": [
            "Sven",
            "Olaf",
            "Kristoff",
            "Baymax"
        ],
        "correct": 1,
        "explanation": "Olaf fue creado mágicamente por Elsa y es famoso por su frase \"¡Hola, soy Olaf y adoro los abrazos cálidos!\"."
    },
    {
        "id": "q_cine_37",
        "category": "cine",
        "question": "¿Qué saga de películas de acción está protagonizada por Vin Diesel como Dominic Toretto y gira en torno a \"la familia\" y los autos?",
        "options": [
            "Mad Max",
            "Rápidos y Furiosos (Fast & Furious)",
            "Misión Imposible",
            "John Wick"
        ],
        "correct": 1,
        "explanation": "Comenzó en 2001 con carreras callejeras en Los Ángeles y evolucionó hasta misiones de espionaje global."
    },
    {
        "id": "q_cine_38",
        "category": "cine",
        "question": "¿Cómo se llama el pez payaso padre que cruza todo el océano buscando a su hijo en Pixar?",
        "options": [
            "Nemo",
            "Marlin",
            "Dory",
            "Crush"
        ],
        "correct": 1,
        "explanation": "Marlin cuenta con la ayuda de la inolvidable pez cirujano azul Dory para encontrar a Nemo en Sídney."
    },
    {
        "id": "q_cine_39",
        "category": "cine",
        "question": "¿Qué serie de ciencia ficción animada sigue las aventuras locas de un abuelo científico alcohólico y su nieto?",
        "options": [
            "Futurama",
            "Rick and Morty",
            "Gravity Falls",
            "BoJack Horseman"
        ],
        "correct": 1,
        "explanation": "Rick Sánchez viaja por el multiverso usando su icónica pistola de portales verdes junto a Morty."
    },
    {
        "id": "q_cine_40",
        "category": "cine",
        "question": "¿Qué actor interpreta al invencible asesino a sueldo John Wick?",
        "options": [
            "Tom Cruise",
            "Keanu Reeves",
            "Liam Neeson",
            "Jason Statham"
        ],
        "correct": 1,
        "explanation": "Keanu Reeves realiza la gran mayoría de sus propias escenas de acción, artes marciales y conducción táctica."
    },
    {
        "id": "q_cine_41",
        "category": "cine",
        "question": "¿Qué famoso boxeador ficticio de Filadelfia fue creado y protagonizado por Sylvester Stallone?",
        "options": [
            "Apollo Creed",
            "Rocky Balboa",
            "Jake LaMotta",
            "Adonis Creed"
        ],
        "correct": 1,
        "explanation": "Stallone escribió el guion de \"Rocky\" en apenas tres días y la película ganó el Oscar a Mejor Película en 1977."
    },
    {
        "id": "q_cine_42",
        "category": "cine",
        "question": "¿Qué película de Disney-Pixar muestra a un anciano que hace volar su casa atando miles de globos de colores?",
        "options": [
            "WALL-E",
            "Up: Una aventura de altura",
            "Ratatouille",
            "Bichos"
        ],
        "correct": 1,
        "explanation": "Los primeros 10 minutos sin diálogos de Carl y Ellie en \"Up\" son considerados una obra maestra emotiva del cine."
    },
    {
        "id": "q_cine_43",
        "category": "cine",
        "question": "¿Qué actor argentino protagonizó \"Nueve Reinas\", \"Relatos Salvajes\" y \"Argentina, 1985\"?",
        "options": [
            "Guillermo Francella",
            "Ricardo Darín",
            "Rodrigo de la Serna",
            "Leonardo Sbaraglia"
        ],
        "correct": 1,
        "explanation": "Ricardo Darín es el actor más reconocido del cine argentino contemporáneo a nivel internacional."
    },
    {
        "id": "q_cine_44",
        "category": "cine",
        "question": "¿En qué planeta desértico se desarrolla la épica saga de ciencia ficción \"Dune\" (Duna)?",
        "options": [
            "Pandora",
            "Arrakis",
            "Krypton",
            "Hoth"
        ],
        "correct": 1,
        "explanation": "Arrakis es la única fuente de la valiosa \"especia melange\" y está habitado por los gigantescos gusanos de arena."
    },
    {
        "id": "q_cine_45",
        "category": "cine",
        "question": "¿Cómo se llama el agente secreto británico 007 creado por Ian Fleming?",
        "options": [
            "Ethan Hunt",
            "James Bond",
            "Jason Bourne",
            "Austin Powers"
        ],
        "correct": 1,
        "explanation": "Sean Connery, Roger Moore, Pierce Brosnan y Daniel Craig son algunos de los actores que dieron vida a James Bond."
    },
    {
        "id": "q_cine_46",
        "category": "cine",
        "question": "¿Qué serie de HBO basada en un videojuego de PlayStation está protagonizada por Pedro Pascal y Bella Ramsey?",
        "options": [
            "Fallout",
            "The Last of Us",
            "Halo",
            "Arcane"
        ],
        "correct": 1,
        "explanation": "\"The Last of Us\" fue aclamada como una de las mejores adaptaciones de un videojuego a la televisión."
    },
    {
        "id": "q_cine_47",
        "category": "cine",
        "question": "¿Qué ratoncito soñador se convierte en chef en París en la película \"Ratatouille\"?",
        "options": [
            "Stuart",
            "Remy",
            "Jerry",
            "Speedy"
        ],
        "correct": 1,
        "explanation": "Remy sigue el lema del chef Gusteau: \"Cualquiera puede cocinar\", guiando a Linguini debajo de su gorro."
    },
    {
        "id": "q_cine_48",
        "category": "cine",
        "question": "¿Qué famosa frase dice Forrest Gump sobre la vida mientras está sentado en un banco de plaza?",
        "options": [
            "\"La vida es un viaje largo\"",
            "\"La vida es como una caja de bombones\"",
            "\"La vida es una carrera\"",
            "\"La vida es un libro abierto\""
        ],
        "correct": 1,
        "explanation": "\"Mi mamá siempre decía que la vida es como una caja de bombones: nunca sabés lo que te va a tocar.\""
    },
    {
        "id": "q_cine_49",
        "category": "cine",
        "question": "¿Qué villano morado busca reunir las seis Gemas del Infinito en \"Avengers: Infinity War\"?",
        "options": [
            "Loki",
            "Thanos",
            "Ultrón",
            "Kang"
        ],
        "correct": 1,
        "explanation": "Con un solo chasquido del Guantelete del Infinito, Thanos hizo desaparecer a la mitad de los seres vivos del universo."
    },
    {
        "id": "q_cine_50",
        "category": "cine",
        "question": "¿Qué clásico de terror y comedia de 1984 tiene la pegadiza canción \"¿A quién vas a llamar?\"?",
        "options": [
            "Gremlins",
            "Los Cazafantasmas (Ghostbusters)",
            "Beetlejuice",
            "Poltergeist"
        ],
        "correct": 1,
        "explanation": "El tema principal de Ray Parker Jr. y el auto Ecto-1 convirtieron a \"Ghostbusters\" en un ícono de los años 80."
    },
    {
        "id": "q_gaming_1",
        "category": "gaming",
        "question": "¿Cuál es el videojuego más vendido de todos los tiempos?",
        "options": [
            "Grand Theft Auto V",
            "Tetris",
            "Minecraft",
            "Wii Sports"
        ],
        "correct": 2,
        "explanation": "Minecraft, creado por Markus \"Notch\" Persson en 2009, superó las 300 millones de copias vendidas en todas las plataformas."
    },
    {
        "id": "q_gaming_2",
        "category": "gaming",
        "question": "¿Cuál es el oficio original de Mario, la mascota más famosa de Nintendo?",
        "options": [
            "Panadero",
            "Plomero (Fontanero)",
            "Electricista",
            "Mecánico"
        ],
        "correct": 1,
        "explanation": "Aunque en su debut en \"Donkey Kong\" (1981) era carpintero (\"Jumpman\"), desde \"Mario Bros.\" (1983) se consagró como plomero."
    },
    {
        "id": "q_gaming_3",
        "category": "gaming",
        "question": "¿Qué consola de Sony es la más vendida de toda la historia de los videojuegos?",
        "options": [
            "PlayStation 1",
            "PlayStation 2",
            "PlayStation 4",
            "PlayStation 5"
        ],
        "correct": 1,
        "explanation": "Lanzada en el año 2000, la PlayStation 2 vendió más de 155 millones de unidades gracias a su enorme catálogo y reproductor de DVD."
    },
    {
        "id": "q_gaming_4",
        "category": "gaming",
        "question": "¿Cómo se llama el protagonista silencioso que viste de verde en \"The Legend of Zelda\"?",
        "options": [
            "Zelda",
            "Link",
            "Ganondorf",
            "Epona"
        ],
        "correct": 1,
        "explanation": "Muchos los confunden, pero Zelda es la princesa de Hyrule y Link es el héroe que controlamos."
    },
    {
        "id": "q_gaming_5",
        "category": "gaming",
        "question": "¿Qué videojuego tipo Battle Royale se volvió famoso por sus bailes y construcciones rápidas?",
        "options": [
            "PUBG",
            "Fortnite",
            "Apex Legends",
            "Call of Duty: Warzone"
        ],
        "correct": 1,
        "explanation": "Desarrollado por Epic Games, Fortnite se convirtió en un fenómeno cultural con conciertos en vivo y colaboraciones de todo tipo."
    },
    {
        "id": "q_gaming_6",
        "category": "gaming",
        "question": "¿De qué color es el erizo súper veloz mascota de SEGA?",
        "options": [
            "Rojo",
            "Amarillo",
            "Azul",
            "Verde"
        ],
        "correct": 2,
        "explanation": "Sonic the Hedgehog debutó en 1991 para competir directamente contra Mario y conquistar la era de los 16 bits."
    },
    {
        "id": "q_gaming_7",
        "category": "gaming",
        "question": "¿Cuál es el nombre del Pokémon eléctrico número 25 en la Pokédex nacional?",
        "options": [
            "Charmander",
            "Bulbasaur",
            "Pikachu",
            "Eevee"
        ],
        "correct": 2,
        "explanation": "Pikachu es el compañero inseparable de Ash Ketchum y uno de los personajes más reconocibles del planeta."
    },
    {
        "id": "q_gaming_8",
        "category": "gaming",
        "question": "¿Qué clásico juego de arcade consiste en comer puntos en un laberinto escapando de cuatro fantasmas?",
        "options": [
            "Space Invaders",
            "Pac-Man",
            "Galaga",
            "Frogger"
        ],
        "correct": 1,
        "explanation": "Creado por Toru Iwatani en 1980, el diseño de Pac-Man se inspiró en una pizza a la que le faltaba una porción."
    },
    {
        "id": "q_gaming_9",
        "category": "gaming",
        "question": "¿En qué ciudad ficticia basada en Los Ángeles transcurre \"Grand Theft Auto V\"?",
        "options": [
            "Liberty City",
            "Vice City",
            "Los Santos",
            "San Fierro"
        ],
        "correct": 2,
        "explanation": "Los Santos es el escenario principal donde se cruzan las historias de Michael, Franklin y Trevor."
    },
    {
        "id": "q_gaming_10",
        "category": "gaming",
        "question": "¿Qué famoso guerrero espartano protagoniza la saga \"God of War\"?",
        "options": [
            "Atreus",
            "Kratos",
            "Zeus",
            "Ares"
        ],
        "correct": 1,
        "explanation": "Kratos comenzó enfrentando a los dioses griegos y luego dio un giro memorable hacia la mitología nórdica."
    },
    {
        "id": "q_gaming_11",
        "category": "gaming",
        "question": "¿Qué juego multijugador popularizado en 2020 consiste en descubrir al \"Impostor\" dentro de una nave?",
        "options": [
            "Fall Guys",
            "Among Us",
            "Roblox",
            "Rocket League"
        ],
        "correct": 1,
        "explanation": "Aunque Among Us se lanzó en 2018, explotó en 2020 gracias a streamers de Twitch y YouTube."
    },
    {
        "id": "q_gaming_12",
        "category": "gaming",
        "question": "¿Cómo se llama el juego de fútbol de EA Sports que reemplazó al histórico nombre \"FIFA\"?",
        "options": [
            "Pro Evolution Soccer",
            "EA Sports FC",
            "eFootball",
            "World Soccer"
        ],
        "correct": 1,
        "explanation": "Tras 30 años de alianza, EA Sports y la FIFA terminaron su acuerdo en 2023 y la saga pasó a llamarse EA Sports FC."
    },
    {
        "id": "q_gaming_13",
        "category": "gaming",
        "question": "¿Cuál es el icónico grito de ataque de Ryu y Ken en el juego \"Street Fighter\"?",
        "options": [
            "Fatality!",
            "Hadouken!",
            "Finish Him!",
            "Falcon Punch!"
        ],
        "correct": 1,
        "explanation": "El movimiento \"Hadouken\" se ejecuta haciendo un cuarto de círculo hacia adelante más puño, y es un símbolo de los juegos de pelea."
    },
    {
        "id": "q_gaming_14",
        "category": "gaming",
        "question": "¿Qué criatura verde de Minecraft se acerca en silencio y explota si estás demasiado cerca?",
        "options": [
            "Enderman",
            "Creeper",
            "Zombie",
            "Ghast"
        ],
        "correct": 1,
        "explanation": "El Creeper nació por un error de programación al intentar modelar un cerdo en vertical, ¡y terminó siendo la mascota del juego!"
    },
    {
        "id": "q_gaming_15",
        "category": "gaming",
        "question": "¿Qué videojuego combina partidos de fútbol con autos propulsados por cohetes?",
        "options": [
            "Need for Speed",
            "Rocket League",
            "Mario Kart",
            "Gran Turismo"
        ],
        "correct": 1,
        "explanation": "Desarrollado por Psyonix, Rocket League se consolidó como uno de los esports más espectaculares."
    },
    {
        "id": "q_gaming_16",
        "category": "gaming",
        "question": "¿Qué significan las siglas \"NPC\" en el mundo de los videojuegos?",
        "options": [
            "New Player Control",
            "Non-Playable Character",
            "Next Power Combo",
            "Network Play Center"
        ],
        "correct": 1,
        "explanation": "Los NPC (Personajes No Jugables) son controlados por la computadora para dar misiones, vender ítems o poblar el mundo."
    },
    {
        "id": "q_gaming_17",
        "category": "gaming",
        "question": "¿En qué consola híbrida de Nintendo podés jugar tanto en la TV como en modo portátil?",
        "options": [
            "Nintendo Wii",
            "Nintendo Switch",
            "GameCube",
            "Nintendo 64"
        ],
        "correct": 1,
        "explanation": "Lanzada en 2017, la Nintendo Switch revolucionó el mercado con sus controles desmontables Joy-Con."
    },
    {
        "id": "q_gaming_18",
        "category": "gaming",
        "question": "¿Qué famoso juego de cartas y estrategia de Riot Games se basa en partidas 5 vs 5 en la Grieta del Invocador?",
        "options": [
            "Dota 2",
            "League of Legends",
            "Valorant",
            "Overwatch"
        ],
        "correct": 1,
        "explanation": "League of Legends (LoL) es uno de los títulos MOBA más jugados y vistos en torneos mundiales."
    },
    {
        "id": "q_gaming_19",
        "category": "gaming",
        "question": "¿Cómo se llama el legendario juego de rompecabezas con piezas que caen, creado en Rusia en 1984?",
        "options": [
            "Arkanoid",
            "Tetris",
            "Candy Crush",
            "Minesweeper"
        ],
        "correct": 1,
        "explanation": "Alexey Pajitnov creó Tetris usando tetrominós (piezas de 4 bloques); su nombre mezcla \"tetra\" (cuatro) y \"tenis\"."
    },
    {
        "id": "q_gaming_20",
        "category": "gaming",
        "question": "¿Quién es la famosa arqueóloga y aventurera protagonista de la saga \"Tomb Raider\"?",
        "options": [
            "Jill Valentine",
            "Lara Croft",
            "Aloy",
            "Ellie"
        ],
        "correct": 1,
        "explanation": "Lara Croft debutó en 1996 y se convirtió en una de las heroínas más icónicas de la historia del gaming."
    },
    {
        "id": "q_gaming_21",
        "category": "gaming",
        "question": "¿Qué plataforma online de creación y juegos millones de chicos usan para crear mundos y jugar con sus avatares cuadrados?",
        "options": [
            "Steam",
            "Roblox",
            "Epic Games",
            "Discord"
        ],
        "correct": 1,
        "explanation": "Roblox permite a los usuarios diseñar y compartir millones de experiencias creadas por la propia comunidad."
    },
    {
        "id": "q_gaming_22",
        "category": "gaming",
        "question": "¿Cuál es el nombre del hermano menor de Mario, que viste gorra y remera verde?",
        "options": [
            "Wario",
            "Luigi",
            "Toad",
            "Waluigi"
        ],
        "correct": 1,
        "explanation": "Luigi debutó en 1983 como el jugador 2 y luego protagonizó su propia saga de terror cómico, \"Luigi's Mansion\"."
    },
    {
        "id": "q_gaming_23",
        "category": "gaming",
        "question": "¿Qué juego de carreras de Nintendo es famoso por el temido \"Caparazón Azul\" que persigue al que va primero?",
        "options": [
            "Need for Speed",
            "Mario Kart",
            "Crash Team Racing",
            "Forza Horizon"
        ],
        "correct": 1,
        "explanation": "El Caparazón Azul de Mario Kart ha arruinado más amistades en la última curva que cualquier otro objeto de los videojuegos."
    },
    {
        "id": "q_gaming_24",
        "category": "gaming",
        "question": "¿Qué empresa desarrolló \"Grand Theft Auto\" y \"Red Dead Redemption\"?",
        "options": [
            "Ubisoft",
            "Rockstar Games",
            "Electronic Arts",
            "Activision"
        ],
        "correct": 1,
        "explanation": "Rockstar Games es famosa por crear mundos abiertos hiperdetallados y narrativas cinematográficas."
    },
    {
        "id": "q_gaming_25",
        "category": "gaming",
        "question": "¿Qué famoso juego de simulación te permite construir casas y controlar la vida diaria de personajes que hablan \"Simlish\"?",
        "options": [
            "Animal Crossing",
            "Los Sims (The Sims)",
            "Stardew Valley",
            "SimCity"
        ],
        "correct": 1,
        "explanation": "El idioma ficticio \"Simlish\" fue inventado improvisando sonidos para que los jugadores imaginaran lo que dicen sus Sims."
    },
    {
        "id": "q_gaming_26",
        "category": "gaming",
        "question": "¿Cómo se llama el marsupial naranja loco por las frutas Wumpa que fue mascota no oficial de la primera PlayStation?",
        "options": [
            "Spyro",
            "Crash Bandicoot",
            "Rayman",
            "Ratchet"
        ],
        "correct": 1,
        "explanation": "Creado por Naughty Dog en 1996, Crash gira como un tornado para romper cajas y derrotar al Dr. Neo Cortex."
    },
    {
        "id": "q_gaming_27",
        "category": "gaming",
        "question": "¿Qué juego de supervivencia y construcción tiene bloques de tierra, diamantes, el Nether y el Dragón del End?",
        "options": [
            "Terraria",
            "Minecraft",
            "Subnautica",
            "Valheim"
        ],
        "correct": 1,
        "explanation": "En Minecraft podés jugar en modo Supervivencia, Creativo o construir máquinas lógicas reales con Redstone."
    },
    {
        "id": "q_gaming_28",
        "category": "gaming",
        "question": "¿Qué mítica saga de peleas es famosa por sus \"Fatalities\" y personajes como Scorpion y Sub-Zero?",
        "options": [
            "Tekken",
            "Mortal Kombat",
            "Super Smash Bros.",
            "King of Fighters"
        ],
        "correct": 1,
        "explanation": "Mortal Kombat debutó en 1992 y su realismo motivó la creación del sistema de clasificación por edades ESRB."
    },
    {
        "id": "q_gaming_29",
        "category": "gaming",
        "question": "¿Qué significan las siglas \"FPS\" cuando hablamos del rendimiento visual de un videojuego?",
        "options": [
            "Fast Play System",
            "Frames Per Second (Cuadros por segundo)",
            "Final Player Score",
            "Full Pixel Screen"
        ],
        "correct": 1,
        "explanation": "Cuantos más FPS (por ejemplo 60 o 120 FPS), más fluida y suave se ve la imagen en movimiento."
    },
    {
        "id": "q_gaming_30",
        "category": "gaming",
        "question": "¿Qué juego de disparos táctico 5 vs 5 de Valve enfrenta a Terroristas y Antiterroristas desde 1999?",
        "options": [
            "Overwatch",
            "Counter-Strike",
            "Halo",
            "Doom"
        ],
        "correct": 1,
        "explanation": "Counter-Strike nació como un mod de Half-Life y mapas como Dust II son legendarios en los esports."
    },
    {
        "id": "q_gaming_31",
        "category": "gaming",
        "question": "¿Cómo se llama el famoso juego indie de granja creado por una sola persona (ConcernedApe)?",
        "options": [
            "Harvest Moon",
            "Stardew Valley",
            "Minecraft",
            "Hollow Knight"
        ],
        "correct": 1,
        "explanation": "Eric Barone programó, dibujó y compuso toda la música de Stardew Valley él solo durante cuatro años."
    },
    {
        "id": "q_gaming_32",
        "category": "gaming",
        "question": "¿Qué consola portátil de Nintendo lanzada en 1989 popularizó Tetris y Pokémon en todo el mundo?",
        "options": [
            "Game Boy",
            "PSP",
            "Game Gear",
            "Nintendo DS"
        ],
        "correct": 0,
        "explanation": "La Game Boy original tenía pantalla monocromática verdosa y vendió casi 119 millones de unidades junto a Game Boy Color."
    },
    {
        "id": "q_gaming_33",
        "category": "gaming",
        "question": "¿Qué famoso juego de disparos de Blizzard o Riot Games mezcla habilidades de agentes con disparos precisos en rondas de plantar la \"Spike\"?",
        "options": [
            "Valorant",
            "Apex Legends",
            "Battlefield",
            "Splatoon"
        ],
        "correct": 0,
        "explanation": "Valorant, creado por Riot Games en 2020, se convirtió rápidamente en uno de los shooters competitivos más jugados."
    },
    {
        "id": "q_gaming_34",
        "category": "gaming",
        "question": "¿Qué épico juego de rol de acción de FromSoftware ganó el GOTY 2022 y contó con la colaboración de George R. R. Martin?",
        "options": [
            "Dark Souls III",
            "Elden Ring",
            "Skyrim",
            "The Witcher 3"
        ],
        "correct": 1,
        "explanation": "Elden Ring llevó la exigente fórmula \"soulslike\" a un gigantesco mundo abierto llamado las Tierras Intermedias."
    },
    {
        "id": "q_gaming_35",
        "category": "gaming",
        "question": "¿Cómo se llama el simpático dinosaurio verde que acompaña a Mario y puede comerse enemigos con su lengua?",
        "options": [
            "Bowser",
            "Yoshi",
            "Koopa",
            "Kirby"
        ],
        "correct": 1,
        "explanation": "Yoshi debutó en \"Super Mario World\" (1990) para Super Nintendo y se volvió uno de los favoritos del público."
    },
    {
        "id": "q_gaming_36",
        "category": "gaming",
        "question": "¿Qué clásico juego móvil de 2009 consiste en lanzar pájaros furiosos con una gomera contra cerdos verdes?",
        "options": [
            "Clash of Clans",
            "Angry Birds",
            "Fruit Ninja",
            "Cut the Rope"
        ],
        "correct": 1,
        "explanation": "Desarrollado por Rovio en Finlandia, Angry Birds fue el primer juego móvil en superar los mil millones de descargas."
    },
    {
        "id": "q_gaming_37",
        "category": "gaming",
        "question": "¿Qué famoso soldado cibernético con armadura verde protagoniza la saga \"Halo\" de Xbox?",
        "options": [
            "Doomguy",
            "Master Chief (Jefe Maestro)",
            "Marcus Fenix",
            "Samus Aran"
        ],
        "correct": 1,
        "explanation": "El Jefe Maestro (John-117) es el gran ícono de la marca Xbox desde el lanzamiento de la consola en 2001."
    },
    {
        "id": "q_gaming_38",
        "category": "gaming",
        "question": "¿Qué tienda digital de videojuegos para PC fue creada por Valve en 2003?",
        "options": [
            "Origin",
            "Steam",
            "Battle.net",
            "GOG"
        ],
        "correct": 1,
        "explanation": "Steam es la plataforma líder del gaming en PC, famosa por sus rebajas de temporada y la consola portátil Steam Deck."
    },
    {
        "id": "q_gaming_39",
        "category": "gaming",
        "question": "¿Qué juego de carreras y obstáculos estilo \"programa de TV\" enfrenta a 60 frijolitos coloridos hasta que quede uno?",
        "options": [
            "Human: Fall Flat",
            "Fall Guys",
            "Gang Beasts",
            "Mario Party"
        ],
        "correct": 1,
        "explanation": "Fall Guys explotó en 2020 combinando pruebas caóticas tipo \"Wipeout\" con formato Battle Royale."
    },
    {
        "id": "q_gaming_40",
        "category": "gaming",
        "question": "¿Qué bolita rosada de Nintendo puede inhalar a sus enemigos para copiar sus poderes?",
        "options": [
            "Jigglypuff",
            "Kirby",
            "Ditto",
            "Pac-Man"
        ],
        "correct": 1,
        "explanation": "Creado por Masahiro Sakurai en 1992, Kirby protagonizó decenas de juegos y es un clásico de Super Smash Bros."
    },
    {
        "id": "q_gaming_41",
        "category": "gaming",
        "question": "¿Cuál es el famoso código truco clásico de Konami que empieza con \"Arriba, Arriba, Abajo, Abajo...\"?",
        "options": [
            "El Código Mario",
            "El Código Konami",
            "El Código Sega",
            "El Código Arcade"
        ],
        "correct": 1,
        "explanation": "Arriba, Arriba, Abajo, Abajo, Izquierda, Derecha, Izquierda, Derecha, B, A daba 30 vidas en \"Contra\" y hoy es un guiño cultural."
    },
    {
        "id": "q_gaming_42",
        "category": "gaming",
        "question": "¿Qué juego de terror indie te pone a vigilar cámaras de seguridad en una pizzería llena de animatrónicos?",
        "options": [
            "Poppy Playtime",
            "Five Nights at Freddy's (FNAF)",
            "Outlast",
            "Resident Evil"
        ],
        "correct": 1,
        "explanation": "Creado por Scott Cawthon en 2014, FNAF se volvió un fenómeno gigante con libros, secuelas y película propia."
    },
    {
        "id": "q_gaming_43",
        "category": "gaming",
        "question": "¿Qué significa \"GG\" en el chat al finalizar una partida online?",
        "options": [
            "Great Goal",
            "Good Game (Buena partida)",
            "Game Gone",
            "Go Gaming"
        ],
        "correct": 1,
        "explanation": "Escribir \"GG\" (o \"GG WP\", Good Game Well Played) es la señal clásica de deportividad al terminar una partida."
    },
    {
        "id": "q_gaming_44",
        "category": "gaming",
        "question": "¿Qué legendaria saga de supervivencia y zombis de Capcom transcurre inicialmente en Raccoon City?",
        "options": [
            "Silent Hill",
            "Resident Evil",
            "Left 4 Dead",
            "Dead Space"
        ],
        "correct": 1,
        "explanation": "Resident Evil (Biohazard en Japón) popularizó el género \"survival horror\" en 1996."
    },
    {
        "id": "q_gaming_45",
        "category": "gaming",
        "question": "¿Qué juego de cartas y estrategia móvil de Supercell enfrenta torres con tropas como el Montapuercos y el P.E.K.K.A.?",
        "options": [
            "Brawl Stars",
            "Clash Royale",
            "Hearthstone",
            "Plantas contra Zombis"
        ],
        "correct": 1,
        "explanation": "Clash Royale combina cartas coleccionables, defensa de torres y batallas rápidas en tiempo real de 3 minutos."
    },
    {
        "id": "q_gaming_46",
        "category": "gaming",
        "question": "¿Cómo se llama el juego de pelea de Nintendo donde se enfrentan Mario, Pikachu, Link, Sonic y decenas de estrellas del gaming?",
        "options": [
            "Street Fighter",
            "Super Smash Bros.",
            "Mortal Kombat",
            "Brawlhalla"
        ],
        "correct": 1,
        "explanation": "Super Smash Bros. Ultimate en Switch reúne el mayor crossover de personajes de la historia de los videojuegos."
    },
    {
        "id": "q_gaming_47",
        "category": "gaming",
        "question": "¿Qué juego clásico de defensa de jardín te hace plantar girasoles y lanzaguisantes para frenar una invasión?",
        "options": [
            "FarmVille",
            "Plantas contra Zombis (Plants vs. Zombies)",
            "Bloons TD",
            "Clash of Clans"
        ],
        "correct": 1,
        "explanation": "Creado por PopCap Games en 2009, se volvió un clásico querido por jugadores de todas las edades."
    },
    {
        "id": "q_gaming_48",
        "category": "gaming",
        "question": "¿Qué evento anual conducido por Geoff Keighley entrega el premio al \"Juego del Año\" (GOTY)?",
        "options": [
            "E3 Awards",
            "The Game Awards",
            "Gamescom Prize",
            "Pixel Oscars"
        ],
        "correct": 1,
        "explanation": "The Game Awards se celebra cada diciembre y combina premiaciones con anuncios mundiales de nuevos juegos."
    },
    {
        "id": "q_gaming_49",
        "category": "gaming",
        "question": "¿En qué año se lanzó \"Pokémon GO\", el juego de realidad aumentada que sacó a millones a caminar por las calles?",
        "options": [
            "2014",
            "2016",
            "2018",
            "2020"
        ],
        "correct": 1,
        "explanation": "El verano de 2016 estuvo marcado por plazas llenas de entrenadores buscando Pikachu y Charizard con sus celulares."
    },
    {
        "id": "q_gaming_50",
        "category": "gaming",
        "question": "¿Qué juego de ritmo en realidad virtual consiste en cortar cubos luminosos con sables láser al compás de la música?",
        "options": [
            "Guitar Hero",
            "Beat Saber",
            "Just Dance",
            "osu!"
        ],
        "correct": 1,
        "explanation": "Beat Saber es uno de los juegos más vendidos y populares de la realidad virtual."
    },
    {
        "id": "q_deportes_1",
        "category": "deportes",
        "question": "¿Cuántos anillos entrelazados tiene la bandera olímpica?",
        "options": [
            "4",
            "5",
            "6",
            "7"
        ],
        "correct": 1,
        "explanation": "Los cinco anillos (azul, amarillo, negro, verde y rojo) representan la unión de los cinco continentes habitados."
    },
    {
        "id": "q_deportes_2",
        "category": "deportes",
        "question": "¿Quién es el máximo anotador histórico de puntos en la NBA?",
        "options": [
            "Michael Jordan",
            "Kareem Abdul-Jabbar",
            "LeBron James",
            "Kobe Bryant"
        ],
        "correct": 2,
        "explanation": "LeBron James superó el histórico récord de Kareem Abdul-Jabbar en febrero de 2023 y pasó la barrera de los 40.000 puntos."
    },
    {
        "id": "q_deportes_3",
        "category": "deportes",
        "question": "¿En qué superficie se juega el torneo de tenis de Roland Garros en París?",
        "options": [
            "Césped",
            "Cancha dura",
            "Polvo de ladrillo (Tierra batida)",
            "Moqueta"
        ],
        "correct": 2,
        "explanation": "El polvo de ladrillo hace que la pelota pique más lento y alto; Rafael Nadal ganó allí un récord de 14 títulos."
    },
    {
        "id": "q_deportes_4",
        "category": "deportes",
        "question": "¿Qué velocista jamaiquino posee el récord mundial de los 100 metros llanos (9,58 segundos)?",
        "options": [
            "Carl Lewis",
            "Yohan Blake",
            "Usain Bolt",
            "Justin Gatlin"
        ],
        "correct": 2,
        "explanation": "Usain Bolt estableció el récord en el Mundial de Berlín 2009 y ganó 8 medallas de oro olímpicas."
    },
    {
        "id": "q_deportes_5",
        "category": "deportes",
        "question": "¿Cuántos jugadores de un mismo equipo están en cancha al mismo tiempo en un partido de básquet?",
        "options": [
            "5",
            "6",
            "7",
            "11"
        ],
        "correct": 0,
        "explanation": "Cada equipo juega con 5 jugadores en pista (base, escolta, alero, ala-pívot y pívot)."
    },
    {
        "id": "q_deportes_6",
        "category": "deportes",
        "question": "¿Cómo se llama la danza maorí que realiza la selección de rugby de Nueva Zelanda antes de cada partido?",
        "options": [
            "Siva Tau",
            "Haka",
            "Cibi",
            "Capoeira"
        ],
        "correct": 1,
        "explanation": "Los All Blacks ejecutan el Haka como señal de desafío, respeto y orgullo cultural maorí."
    },
    {
        "id": "q_deportes_7",
        "category": "deportes",
        "question": "¿Qué nadador estadounidense es el deportista con más medallas olímpicas de la historia (28)?",
        "options": [
            "Ian Thorpe",
            "Mark Spitz",
            "Michael Phelps",
            "Caeleb Dressel"
        ],
        "correct": 2,
        "explanation": "El \"Tiburón de Baltimore\" ganó 23 medallas de oro, 3 de plata y 2 de bronce entre Atenas 2004 y Río 2016."
    },
    {
        "id": "q_deportes_8",
        "category": "deportes",
        "question": "¿Cuál es el único Grand Slam de tenis que se disputa sobre césped?",
        "options": [
            "US Open",
            "Australian Open",
            "Wimbledon",
            "Roland Garros"
        ],
        "correct": 2,
        "explanation": "Wimbledon se juega en Londres desde 1877 y exige a todos los tenistas vestir casi completamente de blanco."
    },
    {
        "id": "q_deportes_9",
        "category": "deportes",
        "question": "¿Qué basquetbolista argentino ganó 4 anillos de la NBA con los San Antonio Spurs y el oro olímpico en 2004?",
        "options": [
            "Luis Scola",
            "Manu Ginóbili",
            "Facundo Campazzo",
            "Andrés Nocioni"
        ],
        "correct": 1,
        "explanation": "Manu Ginóbili popularizó el \"Eurostep\" en la NBA y fue ingresado al Salón de la Fama del Baloncesto en 2022."
    },
    {
        "id": "q_deportes_10",
        "category": "deportes",
        "question": "¿Qué ciudad fue sede de los Juegos Olímpicos de Verano de 2024?",
        "options": [
            "Tokio",
            "Los Ángeles",
            "París",
            "Londres"
        ],
        "correct": 2,
        "explanation": "París albergó los Juegos Olímpicos por tercera vez (1900, 1924 y 2024), con la ceremonia inaugural sobre el río Sena."
    },
    {
        "id": "q_deportes_11",
        "category": "deportes",
        "question": "¿Qué tenista serbio posee el récord masculino de más títulos de Grand Slam ganados?",
        "options": [
            "Roger Federer",
            "Rafael Nadal",
            "Novak Djokovic",
            "Pete Sampras"
        ],
        "correct": 2,
        "explanation": "Novak Djokovic alcanzó los 24 títulos de Grand Slam y además ganó el oro olímpico en París 2024."
    },
    {
        "id": "q_deportes_12",
        "category": "deportes",
        "question": "¿Cuántos puntos vale un \"try\" (ensayo) en el rugby union?",
        "options": [
            "3 puntos",
            "5 puntos",
            "6 puntos",
            "7 puntos"
        ],
        "correct": 1,
        "explanation": "Un try vale 5 puntos, y si luego el equipo acierta la patada de conversión suma 2 puntos adicionales (7 en total)."
    },
    {
        "id": "q_deportes_13",
        "category": "deportes",
        "question": "¿Cuál es la distancia oficial de una maratón olímpica?",
        "options": [
            "21,097 km",
            "35,5 km",
            "42,195 km",
            "50 km"
        ],
        "correct": 2,
        "explanation": "La distancia exacta de 42,195 km se fijó en los Juegos de Londres 1908 para ir desde el Castillo de Windsor hasta el estadio olímpico."
    },
    {
        "id": "q_deportes_14",
        "category": "deportes",
        "question": "¿Con qué equipo de la NBA ganó Michael Jordan sus 6 campeonatos?",
        "options": [
            "Los Angeles Lakers",
            "Boston Celtics",
            "Chicago Bulls",
            "Miami Heat"
        ],
        "correct": 2,
        "explanation": "Jordan logró dos \"three-peats\" (1991-1993 y 1996-1998) con los Bulls y fue MVP de las Finales las 6 veces."
    },
    {
        "id": "q_deportes_15",
        "category": "deportes",
        "question": "¿Cómo se llama el apodo de la selección femenina argentina de hockey sobre césped?",
        "options": [
            "Las Panteras",
            "Las Leonas",
            "Las Pumas",
            "Las Gigantes"
        ],
        "correct": 1,
        "explanation": "El apodo \"Las Leonas\" nació en los Juegos Olímpicos de Sídney 2000 y se convirtieron en potencia mundial."
    },
    {
        "id": "q_deportes_16",
        "category": "deportes",
        "question": "¿En qué deporte se entrega la famosa \"Chaqueta Verde\" al campeón en Augusta?",
        "options": [
            "Tenis",
            "Polo",
            "Golf",
            "Esgrima"
        ],
        "correct": 2,
        "explanation": "El Masters de Augusta es uno de los cuatro torneos Majors del golf y premia al ganador con la icónica chaqueta verde."
    },
    {
        "id": "q_deportes_17",
        "category": "deportes",
        "question": "¿Cuántos toques máximos puede dar un equipo antes de pasar la pelota al otro lado en vóley?",
        "options": [
            "2 toques",
            "3 toques",
            "4 toques",
            "5 toques"
        ],
        "correct": 1,
        "explanation": "Un equipo dispone de hasta 3 toques (sin contar el bloqueo) para devolver la pelota por encima de la red."
    },
    {
        "id": "q_deportes_18",
        "category": "deportes",
        "question": "¿Qué legendario boxeador se autodenominaba \"The Greatest\" y decía \"flota como mariposa, pica como abeja\"?",
        "options": [
            "Mike Tyson",
            "Muhammad Ali",
            "Floyd Mayweather",
            "George Foreman"
        ],
        "correct": 1,
        "explanation": "Muhammad Ali (nacido Cassius Clay) fue tres veces campeón mundial de los pesos pesados y un referente social."
    },
    {
        "id": "q_deportes_19",
        "category": "deportes",
        "question": "¿Qué gimnasta estadounidense es considerada una de las mejores de la historia con más de 30 medallas entre Mundiales y JJ. OO.?",
        "options": [
            "Nadia Comăneci",
            "Simone Biles",
            "Suni Lee",
            "Rebeca Andrade"
        ],
        "correct": 1,
        "explanation": "Simone Biles revolucionó la gimnasia artística y tiene varios elementos acrobáticos bautizados oficialmente con su apellido."
    },
    {
        "id": "q_deportes_20",
        "category": "deportes",
        "question": "¿Qué gran evento deportivo estadounidense es famoso por su show musical de medio tiempo?",
        "options": [
            "La Serie Mundial de Béisbol",
            "El Super Bowl (NFL)",
            "El All-Star de la NBA",
            "Las 500 Millas de Indianápolis"
        ],
        "correct": 1,
        "explanation": "El Super Bowl es la final de la liga de fútbol americano (NFL) y es el evento televisivo más visto del año en Estados Unidos."
    },
    {
        "id": "q_deportes_21",
        "category": "deportes",
        "question": "¿Qué jugador de la NBA revolucionó el básquet moderno con sus triples desde larguísima distancia en los Golden State Warriors?",
        "options": [
            "Kevin Durant",
            "Stephen Curry",
            "James Harden",
            "Luka Dončić"
        ],
        "correct": 1,
        "explanation": "Stephen Curry es el máximo triplero de toda la historia de la NBA y ganó 4 campeonatos con Golden State."
    },
    {
        "id": "q_deportes_22",
        "category": "deportes",
        "question": "¿En qué ciudad se celebrarán los próximos Juegos Olímpicos de Verano de 2028?",
        "options": [
            "Brisbane",
            "Los Ángeles",
            "Madrid",
            "Seúl"
        ],
        "correct": 1,
        "explanation": "Los Ángeles será sede olímpica por tercera vez en su historia (1932, 1984 y 2028)."
    },
    {
        "id": "q_deportes_23",
        "category": "deportes",
        "question": "¿Cómo se llama el apodo de la selección masculina argentina de rugby?",
        "options": [
            "Los Cóndores",
            "Los Pumas",
            "Los Teros",
            "Los Jaguares"
        ],
        "correct": 1,
        "explanation": "El apodo nació en 1965 durante una gira por Sudáfrica cuando un periodista confundió el yaguareté del escudo con un puma."
    },
    {
        "id": "q_deportes_24",
        "category": "deportes",
        "question": "¿Qué tenista suizo ganó 20 títulos de Grand Slam y es recordado por su elegante revés a una mano?",
        "options": [
            "Stan Wawrinka",
            "Roger Federer",
            "Andy Murray",
            "Stefan Edberg"
        ],
        "correct": 1,
        "explanation": "Roger Federer ganó 8 veces Wimbledon y protagonizó rivalidades inolvidables frente a Nadal y Djokovic."
    },
    {
        "id": "q_deportes_25",
        "category": "deportes",
        "question": "¿Cuántos puntos vale un lanzamiento encestado desde detrás del arco exterior en el básquet?",
        "options": [
            "1 punto",
            "2 puntos",
            "3 puntos",
            "4 puntos"
        ],
        "correct": 2,
        "explanation": "Un tiro libre vale 1 punto, un lanzamiento dentro del arco vale 2 y desde fuera de la línea de tres puntos vale 3."
    },
    {
        "id": "q_deportes_26",
        "category": "deportes",
        "question": "¿Qué tenista argentino ganó el US Open 2009 venciendo a Roger Federer en la final?",
        "options": [
            "Guillermo Vilas",
            "Juan Martín del Potro",
            "David Nalbandian",
            "Gastón Gaudio"
        ],
        "correct": 1,
        "explanation": "La \"Torre de Tandil\" también ganó dos medallas olímpicas (bronce en Londres 2012 y plata en Río 2016) y la Copa Davis 2016."
    },
    {
        "id": "q_deportes_27",
        "category": "deportes",
        "question": "¿Cómo se llama el trofeo que se entrega al campeón de la NBA?",
        "options": [
            "Trofeo Stanley",
            "Trofeo Larry O'Brien",
            "Trofeo Vince Lombardi",
            "Copa Naismith"
        ],
        "correct": 1,
        "explanation": "El Trofeo Larry O'Brien mide unos 60 cm, está recubierto de oro de 24 quilates y muestra una pelota entrando al aro."
    },
    {
        "id": "q_deportes_28",
        "category": "deportes",
        "question": "¿Qué tenista estadounidense ganó 23 títulos de Grand Slam individuales en la Era Abierta?",
        "options": [
            "Venus Williams",
            "Serena Williams",
            "Maria Sharapova",
            "Steffi Graf"
        ],
        "correct": 1,
        "explanation": "Serena Williams dominó el tenis femenino durante más de dos décadas y ganó 4 medallas de oro olímpicas."
    },
    {
        "id": "q_deportes_29",
        "category": "deportes",
        "question": "¿Qué deporte de raqueta se juega en una cancha cerrada con paredes de vidrio y es furor en Argentina y España?",
        "options": [
            "Squash",
            "Pádel",
            "Bádminton",
            "Ping-pong"
        ],
        "correct": 1,
        "explanation": "El pádel nació en Acapulco en 1969 y hoy es uno de los deportes de mayor crecimiento en el mundo."
    },
    {
        "id": "q_deportes_30",
        "category": "deportes",
        "question": "¿Qué país es la potencia histórica del tenis de mesa (ping-pong) en los Juegos Olímpicos?",
        "options": [
            "Japón",
            "China",
            "Corea del Sur",
            "Alemania"
        ],
        "correct": 1,
        "explanation": "China ha ganado la gran mayoría de las medallas de oro olímpicas desde que el tenis de mesa debutó en Seúl 1988."
    },
    {
        "id": "q_deportes_31",
        "category": "deportes",
        "question": "¿Qué ciclista es reconocido por la mítica carrera \"Tour de Francia\" donde el líder viste un maillot de qué color?",
        "options": [
            "Rojo",
            "Amarillo",
            "Verde",
            "Blanco"
        ],
        "correct": 1,
        "explanation": "El \"Maillot Jaune\" (camiseta amarilla) identifica al líder de la clasificación general del Tour de Francia desde 1919."
    },
    {
        "id": "q_deportes_32",
        "category": "deportes",
        "question": "¿Cuántos hoyos se juegan tradicionalmente en una ronda completa de golf?",
        "options": [
            "9 hoyos",
            "12 hoyos",
            "18 hoyos",
            "24 hoyos"
        ],
        "correct": 2,
        "explanation": "Los torneos profesionales suelen constar de 4 rondas de 18 hoyos (72 hoyos en total)."
    },
    {
        "id": "q_deportes_33",
        "category": "deportes",
        "question": "¿Qué leyenda de Los Angeles Lakers usaba los números 8 y 24 y era apodado \"Black Mamba\"?",
        "options": [
            "Shaquille O'Neal",
            "Kobe Bryant",
            "Magic Johnson",
            "Pau Gasol"
        ],
        "correct": 1,
        "explanation": "Kobe Bryant jugó sus 20 temporadas en los Lakers, ganó 5 anillos de la NBA y anotó 81 puntos en un solo partido."
    },
    {
        "id": "q_deportes_34",
        "category": "deportes",
        "question": "¿Qué país ha ganado más Copas Mundiales de Rugby (4 títulos)?",
        "options": [
            "Nueva Zelanda",
            "Sudáfrica",
            "Australia",
            "Inglaterra"
        ],
        "correct": 1,
        "explanation": "Los Springboks de Sudáfrica lograron su cuarto título en Francia 2023, superando los 3 de los All Blacks."
    },
    {
        "id": "q_deportes_35",
        "category": "deportes",
        "question": "¿Cómo se llama el empate 40-40 en un game de tenis?",
        "options": [
            "Match point",
            "Deuce (Iguales)",
            "Tie-break",
            "Ace"
        ],
        "correct": 1,
        "explanation": "Cuando el marcador llega a 40-40 (Deuce), el jugador necesita ganar dos puntos seguidos (Ventaja y Juego) para cerrar el game."
    },
    {
        "id": "q_deportes_36",
        "category": "deportes",
        "question": "¿Qué deporte acuático combina natación, ciclismo y carrera a pie en una misma competencia?",
        "options": [
            "Pentatlón",
            "Triatlón",
            "Decatlón",
            "Biatlón"
        ],
        "correct": 1,
        "explanation": "Su versión más extrema, el Ironman, incluye 3,86 km de natación, 180 km de ciclismo y una maratón completa."
    },
    {
        "id": "q_deportes_37",
        "category": "deportes",
        "question": "¿Qué joven tenista español ganó Roland Garros y Wimbledon consecutivamente en 2024?",
        "options": [
            "Jannik Sinner",
            "Carlos Alcaraz",
            "Alexander Zverev",
            "Casper Ruud"
        ],
        "correct": 1,
        "explanation": "Carlos Alcaraz se convirtió en el número 1 más joven en la historia del ranking ATP en 2022 con apenas 19 años."
    },
    {
        "id": "q_deportes_38",
        "category": "deportes",
        "question": "¿Qué atleta sueco rompió reiteradamente el récord mundial de salto con garrocha superando los 6,25 metros?",
        "options": [
            "Sergei Bubka",
            "Armand \"Mondo\" Duplantis",
            "Renaud Lavillenie",
            "Karsten Warholm"
        ],
        "correct": 1,
        "explanation": "Mondo Duplantis ganó el oro olímpico en Tokio 2020 y París 2024 batiendo su propia marca mundial."
    },
    {
        "id": "q_deportes_39",
        "category": "deportes",
        "question": "¿En qué deporte debutó oficialmente el \"Skateboarding\" en los Juegos Olímpicos de Tokio 2020?",
        "options": [
            "Deportes de invierno",
            "Juegos Olímpicos de Verano",
            "Juegos Paralímpicos únicamente",
            "Aún no es olímpico"
        ],
        "correct": 1,
        "explanation": "Junto al surf y la escalada deportiva, el skateboarding se incorporó al programa olímpico en Tokio 2020."
    },
    {
        "id": "q_deportes_40",
        "category": "deportes",
        "question": "¿Cómo se llama en béisbol el batazo que saca la pelota fuera de los límites del campo permitiendo anotar una carrera directa?",
        "options": [
            "Strike",
            "Home Run (Jonrón)",
            "Touchdown",
            "Smash"
        ],
        "correct": 1,
        "explanation": "Si las tres bases están llenas al conectar un Home Run, se llama \"Grand Slam\" y suma 4 carreras de golpe."
    },
    {
        "id": "q_deportes_41",
        "category": "deportes",
        "question": "¿Qué argentino ganó la medalla de oro olímpica en BMX Freestyle en París 2024?",
        "options": [
            "Santiago Lange",
            "José \"Maligno\" Torres",
            "Sebastián Crismanich",
            "Paula Pareto"
        ],
        "correct": 1,
        "explanation": "El \"Maligno\" Torres obtuvo un puntaje histórico de 94.82 en la final de BMX Freestyle en la Plaza de la Concordia."
    },
    {
        "id": "q_deportes_42",
        "category": "deportes",
        "question": "¿Cuántos rounds tiene una pelea de campeonato mundial de boxeo profesional masculino?",
        "options": [
            "8 rounds",
            "10 rounds",
            "12 rounds",
            "15 rounds"
        ],
        "correct": 2,
        "explanation": "Desde los años 80 las peleas por título mundial se pactan a 12 asaltos de 3 minutos cada uno."
    },
    {
        "id": "q_deportes_43",
        "category": "deportes",
        "question": "¿Qué país inventó el deporte del judo y el karate?",
        "options": [
            "China",
            "Japón",
            "Corea del Sur",
            "Tailandia"
        ],
        "correct": 1,
        "explanation": "El judo fue creado por Jigoro Kano en 1882 y debutó como deporte olímpico en Tokio 1964."
    },
    {
        "id": "q_deportes_44",
        "category": "deportes",
        "question": "¿Qué selección ganó la medalla de oro en básquet masculino en los Juegos Olímpicos de Atenas 2004?",
        "options": [
            "Estados Unidos",
            "Argentina",
            "España",
            "Italia"
        ],
        "correct": 1,
        "explanation": "La \"Generación Dorada\" argentina derrotó al Dream Team estadounidense en semifinales y a Italia en la final."
    },
    {
        "id": "q_deportes_45",
        "category": "deportes",
        "question": "¿Qué término se usa en tenis cuando un saque entra sin que el rival logre tocar la pelota con su raqueta?",
        "options": [
            "Let",
            "Ace",
            "Drop shot",
            "Volley"
        ],
        "correct": 1,
        "explanation": "Un \"Ace\" suma el punto de inmediato para el sacador; algunos servicios profesionales superan los 230 km/h."
    },
    {
        "id": "q_deportes_46",
        "category": "deportes",
        "question": "¿Qué deporte de invierno consiste en deslizar piedras pesadas de granito sobre hielo mientras compañeros barren con escobas?",
        "options": [
            "Bobsleigh",
            "Curling",
            "Hockey sobre hielo",
            "Luge"
        ],
        "correct": 1,
        "explanation": "Barrer el hielo delante de la piedra en curling reduce la fricción y controla su dirección y distancia."
    },
    {
        "id": "q_deportes_47",
        "category": "deportes",
        "question": "¿Qué jugador de tenis de mesa o ajedrez noruego dominó el ajedrez mundial durante una década?",
        "options": [
            "Garry Kasparov",
            "Magnus Carlsen",
            "Bobby Fischer",
            "Hikaru Nakamura"
        ],
        "correct": 1,
        "explanation": "Magnus Carlsen alcanzó el mayor rating Elo de la historia del ajedrez (2882) y fue campeón mundial de 2013 a 2023."
    },
    {
        "id": "q_deportes_48",
        "category": "deportes",
        "question": "¿Cuál es el nombre de la competencia internacional de tenis por equipos nacionales masculinos más antigua?",
        "options": [
            "Copa Laver",
            "Copa Davis",
            "United Cup",
            "Copa Hopman"
        ],
        "correct": 1,
        "explanation": "La Copa Davis se disputa desde el año 1900 y su trofeo es popularmente llamado \"La Ensaladera de Plata\"."
    },
    {
        "id": "q_deportes_49",
        "category": "deportes",
        "question": "¿En qué país se celebraron los primeros Juegos Olímpicos de la Era Moderna en 1896?",
        "options": [
            "Francia",
            "Grecia",
            "Reino Unido",
            "Italia"
        ],
        "correct": 1,
        "explanation": "Atenas albergó los Juegos de 1896 impulsados por el barón Pierre de Coubertin, retomando la tradición de la antigua Olimpia."
    },
    {
        "id": "q_deportes_50",
        "category": "deportes",
        "question": "¿Qué judoca argentina apodada \"La Peque\" ganó el oro olímpico en Río 2016?",
        "options": [
            "Luciana Aymar",
            "Paula Pareto",
            "Gabriela Sabatini",
            "Delfina Pignatiello"
        ],
        "correct": 1,
        "explanation": "Paula Pareto fue la primera mujer argentina en ganar una medalla de oro olímpica individual, además de ser médica traumatóloga."
    },
    {
        "id": "q_ciencia_1",
        "category": "ciencia",
        "question": "¿En qué año pisó el ser humano la Luna por primera vez en la misión Apolo 11?",
        "options": [
            "1965",
            "1969",
            "1972",
            "1961"
        ],
        "correct": 1,
        "explanation": "El 20 de julio de 1969, Neil Armstrong descendió del módulo lunar Eagle y pronunció su célebre frase."
    },
    {
        "id": "q_ciencia_2",
        "category": "ciencia",
        "question": "¿Qué significan las siglas \"IA\" en el mundo de la computación?",
        "options": [
            "Internet Avanzado",
            "Inteligencia Artificial",
            "Interfaz Automática",
            "Ingeniería Aplicada"
        ],
        "correct": 1,
        "explanation": "La Inteligencia Artificial desarrolla sistemas capaces de realizar tareas que normalmente requieren inteligencia humana."
    },
    {
        "id": "q_ciencia_3",
        "category": "ciencia",
        "question": "¿Cuál es el planeta más grande de nuestro Sistema Solar?",
        "options": [
            "Saturno",
            "Neptuno",
            "Júpiter",
            "Urano"
        ],
        "correct": 2,
        "explanation": "Júpiter es un gigante gaseoso tan enorme que en su interior cabrían más de 1.300 planetas Tierra."
    },
    {
        "id": "q_ciencia_4",
        "category": "ciencia",
        "question": "¿Quién es considerado el inventor de la World Wide Web (la Web) en 1989?",
        "options": [
            "Bill Gates",
            "Steve Jobs",
            "Tim Berners-Lee",
            "Mark Zuckerberg"
        ],
        "correct": 2,
        "explanation": "El científico británico Tim Berners-Lee creó HTTP, HTML y el primer navegador mientras trabajaba en el CERN."
    },
    {
        "id": "q_ciencia_5",
        "category": "ciencia",
        "question": "¿Qué telescopio espacial lanzado en diciembre de 2021 captura imágenes infrarrojas del universo profundo?",
        "options": [
            "Hubble",
            "James Webb",
            "Kepler",
            "Voyager"
        ],
        "correct": 1,
        "explanation": "El Telescopio Espacial James Webb (JWST) posee un espejo dorado de 6,5 metros formado por 18 hexágonos."
    },
    {
        "id": "q_ciencia_6",
        "category": "ciencia",
        "question": "¿Qué empresa presentó el primer iPhone en el año 2007?",
        "options": [
            "Samsung",
            "Nokia",
            "Apple",
            "Motorola"
        ],
        "correct": 2,
        "explanation": "Steve Jobs presentó el primer iPhone en enero de 2007 combinando teléfono, iPod y navegador táctil."
    },
    {
        "id": "q_ciencia_7",
        "category": "ciencia",
        "question": "¿Cuál es el símbolo químico del oro en la tabla periódica?",
        "options": [
            "Or",
            "Ag",
            "Au",
            "Fe"
        ],
        "correct": 2,
        "explanation": "\"Au\" proviene del latín \"aurum\", que significa \"amanecer brillante\"."
    },
    {
        "id": "q_ciencia_8",
        "category": "ciencia",
        "question": "¿Qué científico formuló la Teoría de la Relatividad y la ecuación E = mc²?",
        "options": [
            "Isaac Newton",
            "Nikola Tesla",
            "Albert Einstein",
            "Stephen Hawking"
        ],
        "correct": 2,
        "explanation": "Albert Einstein revolucionó la física moderna en 1905 (su \"año milagroso\") y recibió el Nobel de Física en 1921."
    },
    {
        "id": "q_ciencia_9",
        "category": "ciencia",
        "question": "¿Qué planeta es conocido como el \"Planeta Rojo\" debido al óxido de hierro en su superficie?",
        "options": [
            "Venus",
            "Marte",
            "Mercurio",
            "Saturno"
        ],
        "correct": 1,
        "explanation": "Marte es el principal objetivo de rovers exploradores como Curiosity y Perseverance de la NASA."
    },
    {
        "id": "q_ciencia_10",
        "category": "ciencia",
        "question": "¿Qué significan las siglas \"Wi-Fi\" o para qué sirve esta tecnología?",
        "options": [
            "Conexión inalámbrica de red local",
            "Cable de fibra óptica submarina",
            "Sistema de carga rápida solar",
            "Satélite de posicionamiento"
        ],
        "correct": 0,
        "explanation": "Wi-Fi permite conectar dispositivos a redes locales e internet mediante ondas de radio sin necesidad de cables."
    },
    {
        "id": "q_ciencia_11",
        "category": "ciencia",
        "question": "¿Cuántos bits conforman exactamente un byte en informática?",
        "options": [
            "4 bits",
            "8 bits",
            "16 bits",
            "100 bits"
        ],
        "correct": 1,
        "explanation": "Un byte está formado por 8 bits y puede representar 256 valores distintos (por ejemplo, un carácter de texto)."
    },
    {
        "id": "q_ciencia_12",
        "category": "ciencia",
        "question": "¿Qué empresa aeroespacial fabrica los cohetes reutilizables Falcon 9 y Starship?",
        "options": [
            "Blue Origin",
            "SpaceX",
            "Boeing",
            "Virgin Galactic"
        ],
        "correct": 1,
        "explanation": "SpaceX revolucionó los lanzamientos espaciales al lograr que las primeras etapas de sus cohetes aterricen verticalmente."
    },
    {
        "id": "q_ciencia_13",
        "category": "ciencia",
        "question": "¿Cuál es el gas más abundante en la atmósfera de la Tierra?",
        "options": [
            "Oxígeno",
            "Dióxido de carbono",
            "Nitrógeno",
            "Hidrógeno"
        ],
        "correct": 2,
        "explanation": "El aire que respiramos tiene aproximadamente un 78% de nitrógeno y un 21% de oxígeno."
    },
    {
        "id": "q_ciencia_14",
        "category": "ciencia",
        "question": "¿Qué inventora y científica ganó dos premios Nobel en disciplinas distintas (Física y Química)?",
        "options": [
            "Rosalind Franklin",
            "Marie Curie",
            "Ada Lovelace",
            "Jane Goodall"
        ],
        "correct": 1,
        "explanation": "Marie Curie fue pionera en el estudio de la radiactividad y descubrió los elementos polonio y radio."
    },
    {
        "id": "q_ciencia_15",
        "category": "ciencia",
        "question": "¿Qué lenguaje de programación es el motor interactivo estándar de casi todas las páginas web?",
        "options": [
            "JavaScript",
            "COBOL",
            "Fortran",
            "Pascal"
        ],
        "correct": 0,
        "explanation": "Creado en 1995 en solo 10 días por Brendan Eich, JavaScript corre hoy en prácticamente todos los navegadores del planeta."
    },
    {
        "id": "q_ciencia_16",
        "category": "ciencia",
        "question": "¿Aproximadamente cuánto tarda la luz del Sol en llegar hasta la Tierra?",
        "options": [
            "8 segundos",
            "8 minutos",
            "8 horas",
            "Es instantánea"
        ],
        "correct": 1,
        "explanation": "A 300.000 km/s, la luz solar tarda unos 8 minutos y 20 segundos en recorrer los 150 millones de kilómetros hasta nosotros."
    },
    {
        "id": "q_ciencia_17",
        "category": "ciencia",
        "question": "¿Quién es considerada la primera programadora de la historia por su algoritmo para la máquina de Babbage?",
        "options": [
            "Grace Hopper",
            "Ada Lovelace",
            "Katherine Johnson",
            "Margaret Hamilton"
        ],
        "correct": 1,
        "explanation": "En 1843, Ada Lovelace escribió el primer algoritmo destinado a ser procesado por una máquina mecánica."
    },
    {
        "id": "q_ciencia_18",
        "category": "ciencia",
        "question": "¿Qué significan las siglas \"HTML\" en el desarrollo web?",
        "options": [
            "HyperText Markup Language",
            "High Tech Modern Link",
            "Home Tool Management Line",
            "Hyper Transfer Media Loop"
        ],
        "correct": 0,
        "explanation": "HTML es el lenguaje de marcado que define la estructura básica de las páginas en la web."
    },
    {
        "id": "q_ciencia_19",
        "category": "ciencia",
        "question": "¿Cuál es el hueso más largo del cuerpo humano?",
        "options": [
            "Húmero",
            "Tibia",
            "Fémur",
            "Columna vertebral"
        ],
        "correct": 2,
        "explanation": "El fémur está ubicado en el muslo y representa aproximadamente una cuarta parte de la altura total de una persona."
    },
    {
        "id": "q_ciencia_20",
        "category": "ciencia",
        "question": "¿Qué tecnología inalámbrica de corto alcance lleva el nombre de un rey vikingo danés?",
        "options": [
            "NFC",
            "Bluetooth",
            "5G",
            "Infrarrojo"
        ],
        "correct": 1,
        "explanation": "Bluetooth homenajea al rey Harald \"Blåtand\" (Diente Azul), quien unificó tribus danesas, al igual que esta tecnología unifica dispositivos."
    },
    {
        "id": "q_ciencia_21",
        "category": "ciencia",
        "question": "¿Qué empresa de inteligencia artificial lanzó ChatGPT en noviembre de 2022?",
        "options": [
            "Meta",
            "OpenAI",
            "IBM",
            "Intel"
        ],
        "correct": 1,
        "explanation": "ChatGPT alcanzó 100 millones de usuarios activos en apenas dos meses, convirtiéndose en la app de más rápido crecimiento."
    },
    {
        "id": "q_ciencia_22",
        "category": "ciencia",
        "question": "¿Cuál es el planeta del Sistema Solar famoso por su espectacular sistema de anillos brillantes?",
        "options": [
            "Marte",
            "Saturno",
            "Mercurio",
            "Venus"
        ],
        "correct": 1,
        "explanation": "Los anillos de Saturno están compuestos por miles de millones de fragmentos de hielo y roca."
    },
    {
        "id": "q_ciencia_23",
        "category": "ciencia",
        "question": "¿Qué empresa tecnológica fue fundada en un garaje por Larry Page y Sergey Brin en 1998?",
        "options": [
            "Amazon",
            "Google",
            "Microsoft",
            "Netflix"
        ],
        "correct": 1,
        "explanation": "El nombre Google proviene del término matemático \"gúgol\" (un 1 seguido de 100 ceros), simbolizando la enorme cantidad de información."
    },
    {
        "id": "q_ciencia_24",
        "category": "ciencia",
        "question": "¿Cómo se llama la galaxia espiral en la que se encuentra nuestro Sistema Solar?",
        "options": [
            "Andrómeda",
            "Vía Láctea",
            "Sombrero",
            "Triángulo"
        ],
        "correct": 1,
        "explanation": "La Vía Láctea contiene entre 100.000 y 400.000 millones de estrellas."
    },
    {
        "id": "q_ciencia_25",
        "category": "ciencia",
        "question": "¿Qué molécula con forma de doble hélice almacena la información genética de los seres vivos?",
        "options": [
            "ATP",
            "ADN",
            "CO2",
            "H2O"
        ],
        "correct": 1,
        "explanation": "El ADN (Ácido Desoxirribonucleico) contiene las instrucciones biológicas que hacen único a cada organismo."
    },
    {
        "id": "q_ciencia_26",
        "category": "ciencia",
        "question": "¿Qué significan las siglas \"USB\" presentes en casi todos los cargadores y computadoras?",
        "options": [
            "Ultra Speed Battery",
            "Universal Serial Bus",
            "United System Base",
            "User Signal Bridge"
        ],
        "correct": 1,
        "explanation": "El estándar USB nació en 1996 para reemplazar decenas de conectores distintos por un único puerto universal."
    },
    {
        "id": "q_ciencia_27",
        "category": "ciencia",
        "question": "¿Quién fue el primer ser humano en viajar al espacio exterior en 1961?",
        "options": [
            "Neil Armstrong",
            "Yuri Gagarin",
            "Buzz Aldrin",
            "Alan Shepard"
        ],
        "correct": 1,
        "explanation": "El cosmonauta soviético Yuri Gagarin completó una órbita alrededor de la Tierra a bordo de la nave Vostok 1."
    },
    {
        "id": "q_ciencia_28",
        "category": "ciencia",
        "question": "¿Qué significan las siglas \"GPS\" que usan los celulares y autos para ubicarse en el mapa?",
        "options": [
            "Global Positioning System",
            "General Path Signal",
            "Geo Planet Scanner",
            "Ground Point Satellite"
        ],
        "correct": 0,
        "explanation": "El GPS utiliza una red de satélites en órbita que envían señales de tiempo ultra precisas para calcular tu posición exacta."
    },
    {
        "id": "q_ciencia_29",
        "category": "ciencia",
        "question": "¿Cuál es el elemento químico más ligero y abundante del universo?",
        "options": [
            "Oxígeno",
            "Hidrógeno",
            "Helio",
            "Carbono"
        ],
        "correct": 1,
        "explanation": "El hidrógeno (H) es el combustible principal de las estrellas como nuestro Sol."
    },
    {
        "id": "q_ciencia_30",
        "category": "ciencia",
        "question": "¿Qué inventó Alexander Fleming por accidente en 1928, salvando cientos de millones de vidas?",
        "options": [
            "La vacuna contra la polio",
            "La penicilina",
            "Los rayos X",
            "El estetoscopio"
        ],
        "correct": 1,
        "explanation": "Fleming notó que un hongo había contaminado una placa de cultivo y destruido las bacterias alrededor, descubriendo el primer antibiótico."
    },
    {
        "id": "q_ciencia_31",
        "category": "ciencia",
        "question": "¿Cómo se llama el fenómeno astronómico que ocurre cuando la Luna se interpone entre el Sol y la Tierra?",
        "options": [
            "Eclipse lunar",
            "Eclipse solar",
            "Solsticio",
            "Aurora boreal"
        ],
        "correct": 1,
        "explanation": "Por una asombrosa coincidencia cósmica, el Sol es 400 veces más grande que la Luna, pero está 400 veces más lejos, por lo que encajan exacto."
    },
    {
        "id": "q_ciencia_32",
        "category": "ciencia",
        "question": "¿Qué famoso físico y cosmólogo británico escribió \"Breve historia del tiempo\" y estudió los agujeros negros?",
        "options": [
            "Carl Sagan",
            "Stephen Hawking",
            "Richard Feynman",
            "Galileo Galilei"
        ],
        "correct": 1,
        "explanation": "Stephen Hawking predijo la \"radiación de Hawking\" y se convirtió en uno de los mayores divulgadores científicos."
    },
    {
        "id": "q_ciencia_33",
        "category": "ciencia",
        "question": "¿Qué significan las siglas \"QR\" en los códigos cuadrados que escaneamos con la cámara?",
        "options": [
            "Quick Response (Respuesta rápida)",
            "Quality Reader",
            "Quantum Register",
            "Quick Route"
        ],
        "correct": 0,
        "explanation": "El código QR fue inventado en 1994 por la empresa japonesa Denso Wave para rastrear piezas de autos a gran velocidad."
    },
    {
        "id": "q_ciencia_34",
        "category": "ciencia",
        "question": "¿Cuál es el satélite natural de la Tierra?",
        "options": [
            "Fobos",
            "La Luna",
            "Europa",
            "Titán"
        ],
        "correct": 1,
        "explanation": "La Luna regula las mareas oceánicas y estabiliza la inclinación del eje terrestre."
    },
    {
        "id": "q_ciencia_35",
        "category": "ciencia",
        "question": "¿Qué órgano del cuerpo humano consume aproximadamente el 20% de toda la energía del organismo?",
        "options": [
            "El corazón",
            "El cerebro",
            "El hígado",
            "Los pulmones"
        ],
        "correct": 1,
        "explanation": "Aunque representa solo el 2% del peso corporal, el cerebro humano consume alrededor de una quinta parte de nuestra energía."
    },
    {
        "id": "q_ciencia_36",
        "category": "ciencia",
        "question": "¿Qué sistema operativo móvil de código abierto impulsado por Google tiene como mascota a un robot verde?",
        "options": [
            "iOS",
            "Android",
            "Windows Phone",
            "Symbian"
        ],
        "correct": 1,
        "explanation": "Durante muchos años, cada versión de Android llevó el nombre de un postre en orden alfabético (Cupcake, Donut, KitKat, Oreo...)."
    },
    {
        "id": "q_ciencia_37",
        "category": "ciencia",
        "question": "¿Cuál es la unidad básica en la que se mide la frecuencia de un procesador moderno (como 3,5 GHz)?",
        "options": [
            "Watts",
            "Gigahercios (GHz)",
            "Volts",
            "Megabytes"
        ],
        "correct": 1,
        "explanation": "Un gigahercio equivale a mil millones de ciclos por segundo."
    },
    {
        "id": "q_ciencia_38",
        "category": "ciencia",
        "question": "¿Qué planeta es el más cercano al Sol en nuestro Sistema Solar?",
        "options": [
            "Venus",
            "Mercurio",
            "Marte",
            "Tierra"
        ],
        "correct": 1,
        "explanation": "Mercurio completa una vuelta alrededor del Sol en apenas 88 días terrestres."
    },
    {
        "id": "q_ciencia_39",
        "category": "ciencia",
        "question": "¿Qué inventor serbio-estadounidense impulsó la corriente alterna (CA) que lleva electricidad a nuestras casas?",
        "options": [
            "Thomas Edison",
            "Nikola Tesla",
            "Alexander Graham Bell",
            "Guglielmo Marconi"
        ],
        "correct": 1,
        "explanation": "Nikola Tesla registró unas 300 patentes y su apellido inspiró el nombre de la famosa marca de autos eléctricos."
    },
    {
        "id": "q_ciencia_40",
        "category": "ciencia",
        "question": "¿Qué significan las siglas \"CPU\" dentro de una computadora o celular?",
        "options": [
            "Central Processing Unit (Unidad Central de Procesamiento)",
            "Computer Power Utility",
            "Core Program User",
            "Control Panel Unit"
        ],
        "correct": 0,
        "explanation": "La CPU es el \"cerebro\" del dispositivo encargado de ejecutar las instrucciones de los programas."
    },
    {
        "id": "q_ciencia_41",
        "category": "ciencia",
        "question": "¿A qué temperatura hierve el agua pura al nivel del mar en la escala Celsius?",
        "options": [
            "50 °C",
            "90 °C",
            "100 °C",
            "120 °C"
        ],
        "correct": 2,
        "explanation": "A presión atmosférica normal, el agua se congela a 0 °C y entra en ebullición a 100 °C."
    },
    {
        "id": "q_ciencia_42",
        "category": "ciencia",
        "question": "¿Qué animal fue el primer mamífero clonado a partir de una célula adulta en 1996?",
        "options": [
            "Un ratón",
            "La oveja Dolly",
            "Un perro",
            "Un conejo"
        ],
        "correct": 1,
        "explanation": "Dolly nació en el Instituto Roslin de Escocia y marcó un antes y un después en la biotecnología."
    },
    {
        "id": "q_ciencia_43",
        "category": "ciencia",
        "question": "¿Qué significan las siglas \"URL\" en internet?",
        "options": [
            "Uniform Resource Locator",
            "Universal Radio Link",
            "User Remote Login",
            "Upload Read Line"
        ],
        "correct": 0,
        "explanation": "La URL es la dirección única que escribís en el navegador para llegar a una página web específica."
    },
    {
        "id": "q_ciencia_44",
        "category": "ciencia",
        "question": "¿Qué planeta dejó de ser considerado el noveno planeta del Sistema Solar en 2006 y pasó a ser \"planeta enano\"?",
        "options": [
            "Neptuno",
            "Plutón",
            "Urano",
            "Ceres"
        ],
        "correct": 1,
        "explanation": "La Unión Astronómica Internacional reclasificó a Plutón al definir nuevos criterios para ser planeta."
    },
    {
        "id": "q_ciencia_45",
        "category": "ciencia",
        "question": "¿Qué tipo de energía renovable aprovecha la fuerza del viento mediante aerogeneradores?",
        "options": [
            "Energía solar",
            "Energía eólica",
            "Energía geotérmica",
            "Energía mareomotriz"
        ],
        "correct": 1,
        "explanation": "La palabra \"eólica\" proviene de Eolo, el dios de los vientos en la mitología griega."
    },
    {
        "id": "q_ciencia_46",
        "category": "ciencia",
        "question": "¿Qué significan las siglas \"HTTP\" o \"HTTPS\" al inicio de una dirección web?",
        "options": [
            "HyperText Transfer Protocol",
            "High Tech Text Page",
            "Home Terminal Transfer Port",
            "Hyper Tool Type Path"
        ],
        "correct": 0,
        "explanation": "La \"S\" al final de HTTPS indica \"Seguro\", lo que significa que los datos viajan cifrados."
    },
    {
        "id": "q_ciencia_47",
        "category": "ciencia",
        "question": "¿Qué laboratorio espacial gigantesco orbita la Tierra a unos 400 km de altura habitado de forma continua desde el año 2000?",
        "options": [
            "Estación Mir",
            "Estación Espacial Internacional (EEI)",
            "Base Lunar Alfa",
            "Skylab"
        ],
        "correct": 1,
        "explanation": "La EEI viaja a unos 28.000 km/h y da una vuelta completa a la Tierra cada 90 minutos."
    },
    {
        "id": "q_ciencia_48",
        "category": "ciencia",
        "question": "¿Cuál es el mineral natural más duro conocido en la escala de Mohs?",
        "options": [
            "Cuarzo",
            "Diamante",
            "Titanio",
            "Obsidiana"
        ],
        "correct": 1,
        "explanation": "El diamante tiene la máxima calificación (10) en la escala de Mohs y está formado por átomos de carbono puro."
    },
    {
        "id": "q_ciencia_49",
        "category": "ciencia",
        "question": "¿Qué empresa fabrica las tarjetas gráficas GeForce y los chips líderes para inteligencia artificial?",
        "options": [
            "NVIDIA",
            "Dell",
            "HP",
            "Logitech"
        ],
        "correct": 0,
        "explanation": "NVIDIA comenzó diseñando GPUs para videojuegos 3D y hoy impulsa gran parte de los centros de datos de IA del mundo."
    },
    {
        "id": "q_ciencia_50",
        "category": "ciencia",
        "question": "¿Qué parte del ojo humano controla cuánta luz entra, agrandándose en la oscuridad y achicándose con luz intensa?",
        "options": [
            "La retina",
            "La pupila",
            "El cristalino",
            "El nervio óptico"
        ],
        "correct": 1,
        "explanation": "El iris (la parte de color del ojo) se contrae o dilata automáticamente para regular el tamaño de la pupila."
    },
    {
        "id": "q_hitos_1",
        "category": "hitos",
        "question": "¿Cuál es el edificio más alto del mundo en la actualidad?",
        "options": [
            "Torre Shanghái",
            "Burj Khalifa",
            "Empire State",
            "Torre Eiffel"
        ],
        "correct": 1,
        "explanation": "El Burj Khalifa en Dubái mide 828 metros de altura y cuenta con 163 pisos habitables."
    },
    {
        "id": "q_hitos_2",
        "category": "hitos",
        "question": "¿Qué famosa maravilla antigua es la única de las 7 Maravillas del Mundo Antiguo que sigue en pie?",
        "options": [
            "El Coloso de Rodas",
            "La Gran Pirámide de Guiza",
            "Los Jardines Colgantes",
            "El Faro de Alejandría"
        ],
        "correct": 1,
        "explanation": "Construida hace más de 4.500 años para el faraón Keops, la Gran Pirámide de Egipto fue la estructura más alta del mundo durante milenios."
    },
    {
        "id": "q_hitos_3",
        "category": "hitos",
        "question": "¿En qué año cayó el Muro de Berlín?",
        "options": [
            "1985",
            "1989",
            "1991",
            "1979"
        ],
        "correct": 1,
        "explanation": "El 9 de noviembre de 1989 cayó el muro que dividió Berlín durante 28 años, marcando un símbolo del fin de la Guerra Fría."
    },
    {
        "id": "q_hitos_4",
        "category": "hitos",
        "question": "¿Cuál es el país con mayor extensión territorial del planeta?",
        "options": [
            "Canadá",
            "China",
            "Estados Unidos",
            "Rusia"
        ],
        "correct": 3,
        "explanation": "Rusia abarca más de 17 millones de km² y atraviesa 11 husos horarios distintos entre Europa y Asia."
    },
    {
        "id": "q_hitos_5",
        "category": "hitos",
        "question": "¿En qué año se hundió el transatlántico RMS Titanic en su viaje inaugural?",
        "options": [
            "1905",
            "1912",
            "1918",
            "1924"
        ],
        "correct": 1,
        "explanation": "El Titanic chocó contra un iceberg en el Atlántico Norte la noche del 14 al 15 de abril de 1912."
    },
    {
        "id": "q_hitos_6",
        "category": "hitos",
        "question": "¿Qué animal terrestre es el más rápido del mundo en carreras cortas?",
        "options": [
            "León",
            "Guepardo (Chita)",
            "Antílope",
            "Caballo purasangre"
        ],
        "correct": 1,
        "explanation": "El guepardo puede acelerar de 0 a 100 km/h en apenas 3 segundos, superando a muchos autos deportivos."
    },
    {
        "id": "q_hitos_7",
        "category": "hitos",
        "question": "¿Cuál es el único mamífero capaz de realizar un vuelo sostenido y activo?",
        "options": [
            "Ardilla voladora",
            "Murciélago",
            "Lémur volador",
            "Ornitorrinco"
        ],
        "correct": 1,
        "explanation": "Mientras otros mamíferos solo planean, los murciélagos poseen alas membranosas que les permiten volar activamente."
    },
    {
        "id": "q_hitos_8",
        "category": "hitos",
        "question": "¿Qué monumento de París fue construido originalmente como una estructura temporal para la Exposición Universal de 1889?",
        "options": [
            "El Arco del Triunfo",
            "La Torre Eiffel",
            "La Catedral de Notre Dame",
            "El Museo del Louvre"
        ],
        "correct": 1,
        "explanation": "La Torre Eiffel iba a ser desmontada a los 20 años, pero se salvó gracias a su utilidad como antena de radio."
    },
    {
        "id": "q_hitos_9",
        "category": "hitos",
        "question": "¿Cuál es la montaña más alta del mundo medida desde el nivel del mar?",
        "options": [
            "Aconcagua",
            "K2",
            "Monte Everest",
            "Kilimanjaro"
        ],
        "correct": 2,
        "explanation": "El Monte Everest, en la cordillera del Himalaya, alcanza los 8.848,86 metros sobre el nivel del mar."
    },
    {
        "id": "q_hitos_10",
        "category": "hitos",
        "question": "¿Cuántos corazones tiene un pulpo?",
        "options": [
            "1",
            "2",
            "3",
            "4"
        ],
        "correct": 2,
        "explanation": "Los pulpos tienen 3 corazones: dos bombean sangre a las branquias y uno al resto del cuerpo. ¡Además tienen sangre azul!"
    },
    {
        "id": "q_hitos_11",
        "category": "hitos",
        "question": "¿Qué país le regaló la Estatua de la Libertad a Estados Unidos en 1886?",
        "options": [
            "Reino Unido",
            "España",
            "Francia",
            "Italia"
        ],
        "correct": 2,
        "explanation": "Fue diseñada por Frédéric Auguste Bartholdi y su estructura metálica interna fue obra de Gustave Eiffel."
    },
    {
        "id": "q_hitos_12",
        "category": "hitos",
        "question": "¿Qué ciudad peruana es el punto de partida más famoso hacia la ciudadela inca de Machu Picchu?",
        "options": [
            "Lima",
            "Arequipa",
            "Cusco",
            "Trujillo"
        ],
        "correct": 2,
        "explanation": "Cusco fue la capital del Imperio Inca y Machu Picchu fue declarada una de las Nuevas 7 Maravillas del Mundo Moderno en 2007."
    },
    {
        "id": "q_hitos_13",
        "category": "hitos",
        "question": "¿Cuál es el océano más grande y profundo de la Tierra?",
        "options": [
            "Océano Atlántico",
            "Océano Índico",
            "Océano Pacífico",
            "Océano Ártico"
        ],
        "correct": 2,
        "explanation": "El Pacífico cubre casi un tercio de la superficie terrestre y alberga la Fosa de las Marianas (casi 11 km de profundidad)."
    },
    {
        "id": "q_hitos_14",
        "category": "hitos",
        "question": "¿Qué pintor renacentista creó \"La Mona Lisa\" y \"La Última Cena\"?",
        "options": [
            "Miguel Ángel",
            "Leonardo da Vinci",
            "Rafael",
            "Donatello"
        ],
        "correct": 1,
        "explanation": "Leonardo da Vinci fue el arquetipo del genio renacentista: pintor, ingeniero, anatomista e inventor."
    },
    {
        "id": "q_hitos_15",
        "category": "hitos",
        "question": "¿Cuál es el único continente que no tiene reptiles ni serpientes nativas en estado salvaje?",
        "options": [
            "Oceanía",
            "Europa",
            "Antártida",
            "América del Norte"
        ],
        "correct": 2,
        "explanation": "Al ser animales de sangre fría, los reptiles no pueden sobrevivir a las temperaturas extremas de la Antártida."
    },
    {
        "id": "q_hitos_16",
        "category": "hitos",
        "question": "¿Qué famoso libro anual recopila los récords humanos y naturales más insólitos del mundo?",
        "options": [
            "Enciclopedia Británica",
            "Guinness World Records",
            "National Geographic",
            "Almanaque Mundial"
        ],
        "correct": 1,
        "explanation": "Nació en 1955 por iniciativa del director de la cervecería Guinness para resolver debates en los pubs."
    },
    {
        "id": "q_hitos_17",
        "category": "hitos",
        "question": "¿De qué color es realmente la piel de un oso polar debajo de su pelaje?",
        "options": [
            "Blanca",
            "Rosada",
            "Negra",
            "Gris claro"
        ],
        "correct": 2,
        "explanation": "Su piel es negra para absorber el calor del sol, y su pelo en realidad es translúcido y refleja la luz."
    },
    {
        "id": "q_hitos_18",
        "category": "hitos",
        "question": "¿Qué invento de Johannes Gutenberg hacia 1440 revolucionó la difusión del conocimiento?",
        "options": [
            "La máquina de vapor",
            "La imprenta de tipos móviles",
            "El telescopio",
            "La brújula"
        ],
        "correct": 1,
        "explanation": "La imprenta de Gutenberg permitió producir libros en serie de forma económica, acelerando el Renacimiento."
    },
    {
        "id": "q_hitos_19",
        "category": "hitos",
        "question": "¿Qué alimento natural prácticamente nunca se echa a perder si se conserva bien cerrado?",
        "options": [
            "El azúcar impalpable",
            "La miel pura",
            "La leche en polvo",
            "El aceite de oliva"
        ],
        "correct": 1,
        "explanation": "Se hallaron vasijas de miel de más de 3.000 años en tumbas egipcias que aún eran comestibles gracias a su baja humedad y acidez."
    },
    {
        "id": "q_hitos_20",
        "category": "hitos",
        "question": "¿Qué país tiene la mayor cantidad de pirámides antiguas en el mundo?",
        "options": [
            "Egipto",
            "México",
            "Sudán",
            "Perú"
        ],
        "correct": 2,
        "explanation": "Aunque las de Egipto son las más famosas y grandes, Sudán cuenta con más de 200 pirámides nubias, casi el doble."
    },
    {
        "id": "q_hitos_21",
        "category": "hitos",
        "question": "¿Cuál es el país más pequeño del mundo en superficie y población?",
        "options": [
            "Mónaco",
            "Ciudad del Vaticano",
            "San Marino",
            "Liechtenstein"
        ],
        "correct": 1,
        "explanation": "La Ciudad del Vaticano ocupa apenas 0,44 km² en el corazón de Roma."
    },
    {
        "id": "q_hitos_22",
        "category": "hitos",
        "question": "¿Qué famoso muro milenario de China supera los 21.000 kilómetros de longitud total contando todas sus ramificaciones?",
        "options": [
            "La Muralla de Adriano",
            "La Gran Muralla China",
            "El Muro Imperial",
            "La Muralla de Xian"
        ],
        "correct": 1,
        "explanation": "Se construyó a lo largo de varios siglos por distintas dinastías para proteger la frontera norte del imperio."
    },
    {
        "id": "q_hitos_23",
        "category": "hitos",
        "question": "¿Cuál es el animal más grande que ha existido jamás en la Tierra (incluso mayor que los dinosaurios)?",
        "options": [
            "Tiranosaurio Rex",
            "Ballena azul",
            "Elefante africano",
            "Megalodón"
        ],
        "correct": 1,
        "explanation": "La ballena azul puede alcanzar los 30 metros de largo y pesar más de 180 toneladas; solo su lengua pesa como un elefante."
    },
    {
        "id": "q_hitos_24",
        "category": "hitos",
        "question": "¿Qué famosa torre italiana comenzó a inclinarse durante su propia construcción en el siglo XII?",
        "options": [
            "Torre de Venecia",
            "Torre de Pisa",
            "Torre de Milán",
            "Torre de Bolonia"
        ],
        "correct": 1,
        "explanation": "El terreno blando y arcilloso hizo que cediera desde el tercer piso; trabajos de ingeniería modernos la estabilizaron."
    },
    {
        "id": "q_hitos_25",
        "category": "hitos",
        "question": "¿Cuál es el desierto cálido más grande del mundo?",
        "options": [
            "Desierto de Atacama",
            "Desierto del Sahara",
            "Desierto de Gobi",
            "Desierto de Kalahari"
        ],
        "correct": 1,
        "explanation": "El Sahara cubre más de 9 millones de km² en el norte de África, una superficie comparable a todo Estados Unidos."
    },
    {
        "id": "q_hitos_26",
        "category": "hitos",
        "question": "¿Qué famoso explorador italiano relató sus viajes a China y Asia en el siglo XIII?",
        "options": [
            "Cristóbal Colón",
            "Marco Polo",
            "Fernando de Magallanes",
            "Vasco da Gama"
        ],
        "correct": 1,
        "explanation": "El \"Libro de las Maravillas\" de Marco Polo dio a conocer en Europa el papel moneda, el carbón y las especias de Oriente."
    },
    {
        "id": "q_hitos_27",
        "category": "hitos",
        "question": "¿En qué país se encuentran las cataratas más altas del mundo, el Salto Ángel (979 metros)?",
        "options": [
            "Brasil",
            "Venezuela",
            "Argentina",
            "Perú"
        ],
        "correct": 1,
        "explanation": "Ubicado en el Parque Nacional Canaima, el agua cae desde tanta altura que gran parte se pulveriza en niebla antes de tocar el suelo."
    },
    {
        "id": "q_hitos_28",
        "category": "hitos",
        "question": "¿Qué ave es capaz de volar hacia atrás y batir sus alas hasta 80 veces por segundo?",
        "options": [
            "Águila",
            "Colibrí (Picaflor)",
            "Golondrina",
            "Martín pescador"
        ],
        "correct": 1,
        "explanation": "El colibrí es la única ave capaz de volar en todas direcciones, incluso hacia atrás y boca abajo por instantes."
    },
    {
        "id": "q_hitos_29",
        "category": "hitos",
        "question": "¿Qué famoso anfiteatro romano de casi 2.000 años podía albergar a más de 50.000 espectadores?",
        "options": [
            "El Partenón",
            "El Coliseo de Roma",
            "El Panteón",
            "El Circus Maximus"
        ],
        "correct": 1,
        "explanation": "Inaugurado en el año 80 d. C., el Coliseo tenía incluso un toldo retráctil gigante para proteger al público del sol."
    },
    {
        "id": "q_hitos_30",
        "category": "hitos",
        "question": "¿Cuál es la ciudad más poblada del mundo considerando su área metropolitana?",
        "options": [
            "Nueva York",
            "Tokio",
            "Londres",
            "Buenos Aires"
        ],
        "correct": 1,
        "explanation": "El Gran Tokio en Japón supera los 37 millones de habitantes y posee la red ferroviaria más puntual y transitada del planeta."
    },
    {
        "id": "q_hitos_31",
        "category": "hitos",
        "question": "¿En qué año se declaró oficialmente la Independencia de la República Argentina en Tucumán?",
        "options": [
            "1810",
            "1816",
            "1820",
            "1853"
        ],
        "correct": 1,
        "explanation": "El 9 de julio de 1816 los congresales reunidos en la Casa de Tucumán firmaron el Acta de la Independencia."
    },
    {
        "id": "q_hitos_32",
        "category": "hitos",
        "question": "¿Cuál es el río más caudaloso del mundo, ubicado en América del Sur?",
        "options": [
            "Río Nilo",
            "Río Amazonas",
            "Río Paraná",
            "Río Misisipi"
        ],
        "correct": 1,
        "explanation": "El Amazonas descarga en el océano Atlántico aproximadamente una quinta parte de toda el agua dulce fluvial del planeta."
    },
    {
        "id": "q_hitos_33",
        "category": "hitos",
        "question": "¿Qué famosa ciudad romana quedó sepultada y preservada bajo las cenizas del volcán Vesubio en el año 79 d. C.?",
        "options": [
            "Esparta",
            "Pompeya",
            "Troya",
            "Cartago"
        ],
        "correct": 1,
        "explanation": "Las cenizas volcánicas conservaron calles, casas, frescos e incluso panaderías casi intactas durante siglos."
    },
    {
        "id": "q_hitos_34",
        "category": "hitos",
        "question": "¿Qué famoso monumento de mármol blanco en la India fue construido por el emperador Shah Jahan en memoria de su esposa?",
        "options": [
            "Angkor Wat",
            "Taj Mahal",
            "Petra",
            "Palacio de Jaipur"
        ],
        "correct": 1,
        "explanation": "Ubicado en Agra, el Taj Mahal tardó más de 20 años en construirse y cambia sutilmente de tono según la luz del día."
    },
    {
        "id": "q_hitos_35",
        "category": "hitos",
        "question": "¿Cuánto tiempo dura aproximadamente un día completo en el planeta Venus comparado con su año?",
        "options": [
            "Dura menos de 5 horas",
            "Su día es más largo que su propio año",
            "Dura exactamente 24 horas",
            "Dura 7 días"
        ],
        "correct": 1,
        "explanation": "Venus rota tan lento sobre su eje (243 días terrestres) que tarda más en dar una vuelta sobre sí mismo que alrededor del Sol (225 días)."
    },
    {
        "id": "q_hitos_36",
        "category": "hitos",
        "question": "¿Qué país tiene la bandera nacional que NO es rectangular, sino formada por dos triángulos superpuestos?",
        "options": [
            "Suiza",
            "Nepal",
            "Bután",
            "Japón"
        ],
        "correct": 1,
        "explanation": "La bandera de Nepal es la única bandera nacional no cuadrilateral del mundo; sus dos puntas simbolizan el Himalaya."
    },
    {
        "id": "q_hitos_37",
        "category": "hitos",
        "question": "¿Qué famoso canal artificial inaugurado en 1914 conecta el océano Atlántico con el océano Pacífico?",
        "options": [
            "Canal de Suez",
            "Canal de Panamá",
            "Canal de la Mancha",
            "Canal de Beagle"
        ],
        "correct": 1,
        "explanation": "El Canal de Panamá acorta miles de kilómetros de navegación evitando rodear todo el extremo sur de Sudamérica."
    },
    {
        "id": "q_hitos_38",
        "category": "hitos",
        "question": "¿Qué animal puede dormir de pie y también es capaz de correr apenas horas después de nacer?",
        "options": [
            "El oso",
            "El caballo",
            "El tigre",
            "El lobo"
        ],
        "correct": 1,
        "explanation": "Los caballos tienen un mecanismo de bloqueo en sus patas que les permite descansar de pie sin caerse."
    },
    {
        "id": "q_hitos_39",
        "category": "hitos",
        "question": "¿Qué isla chilena en medio del Pacífico es famosa por sus gigantescas estatuas de piedra llamadas Moáis?",
        "options": [
            "Islas Galápagos",
            "Isla de Pascua (Rapa Nui)",
            "Chiloé",
            "Tahití"
        ],
        "correct": 1,
        "explanation": "Existen cerca de 900 moáis tallados en roca volcánica por el antiguo pueblo rapanui, muchos con cuerpos enterrados."
    },
    {
        "id": "q_hitos_40",
        "category": "hitos",
        "question": "¿En qué ciudad se encuentra el Cristo Redentor, una de las Nuevas 7 Maravillas del Mundo?",
        "options": [
            "San Pablo",
            "Río de Janeiro",
            "Salvador de Bahía",
            "Brasilia"
        ],
        "correct": 1,
        "explanation": "Inaugurado en 1931 en la cima del cerro Corcovado, mide 30 metros de altura (38 m con su pedestal)."
    },
    {
        "id": "q_hitos_41",
        "category": "hitos",
        "question": "¿Qué mamífero marino duerme con la mitad del cerebro despierta para poder salir a respirar?",
        "options": [
            "La foca",
            "El delfín",
            "La nutria",
            "El manatí"
        ],
        "correct": 1,
        "explanation": "Este fenómeno se llama sueño unihemisférico: un hemisferio descansa mientras el otro controla la respiración y vigila."
    },
    {
        "id": "q_hitos_42",
        "category": "hitos",
        "question": "¿Cuál es el idioma con más hablantes nativos en el mundo?",
        "options": [
            "Inglés",
            "Chino mandarín",
            "Español",
            "Hindi"
        ],
        "correct": 1,
        "explanation": "El chino mandarín supera los 900 millones de hablantes nativos, seguido por el español y el inglés."
    },
    {
        "id": "q_hitos_43",
        "category": "hitos",
        "question": "¿Qué famoso museo de París alberga la Mona Lisa y tiene una gran pirámide de cristal en su entrada?",
        "options": [
            "Museo de Orsay",
            "Museo del Louvre",
            "Museo del Prado",
            "Museo Británico"
        ],
        "correct": 1,
        "explanation": "El Louvre es el museo de arte más visitado del mundo y fue originalmente una fortaleza y palacio real."
    },
    {
        "id": "q_hitos_44",
        "category": "hitos",
        "question": "¿Qué famoso puente rojo colgante es el símbolo más fotografiado de San Francisco, California?",
        "options": [
            "Puente de Brooklyn",
            "Puente Golden Gate",
            "Tower Bridge",
            "Puente de la Mujer"
        ],
        "correct": 1,
        "explanation": "Su color oficial se llama \"Naranja Internacional\", elegido para que los barcos pudieran verlo entre la espesa niebla."
    },
    {
        "id": "q_hitos_45",
        "category": "hitos",
        "question": "¿Qué continente tiene la mayor cantidad de países soberanos (54)?",
        "options": [
            "Asia",
            "África",
            "Europa",
            "América"
        ],
        "correct": 1,
        "explanation": "África cuenta con 54 países reconocidos por la ONU y más de 2.000 lenguas vivas."
    },
    {
        "id": "q_hitos_46",
        "category": "hitos",
        "question": "¿Cuántas caras tiene un cubo de Rubik clásico 3×3?",
        "options": [
            "4",
            "6",
            "8",
            "9"
        ],
        "correct": 1,
        "explanation": "Inventado por el arquitecto húngaro Ernő Rubik en 1974, tiene más de 43 trillones de combinaciones posibles."
    },
    {
        "id": "q_hitos_47",
        "category": "hitos",
        "question": "¿Qué animal es famoso por tener las huellas dactilares casi idénticas a las de los seres humanos?",
        "options": [
            "El oso panda",
            "El koala",
            "El canguro",
            "El mapache"
        ],
        "correct": 1,
        "explanation": "Las huellas de los koalas son tan similares a las humanas que incluso bajo microscopio resultan difíciles de distinguir."
    },
    {
        "id": "q_hitos_48",
        "category": "hitos",
        "question": "¿Cuál es el país con más lagos naturales en todo el planeta (más de la mitad de los lagos del mundo)?",
        "options": [
            "Finlandia",
            "Canadá",
            "Rusia",
            "Estados Unidos"
        ],
        "correct": 1,
        "explanation": "Canadá posee millones de lagos formados tras el retroceso de los glaciares de la última Edad de Hielo."
    },
    {
        "id": "q_hitos_49",
        "category": "hitos",
        "question": "¿Qué antigua ciudad tallada directamente en piedra rosada se encuentra en Jordania?",
        "options": [
            "Palmira",
            "Petra",
            "Babilonia",
            "Alejandría"
        ],
        "correct": 1,
        "explanation": "Petra fue la capital del reino nabateo y su famosa fachada \"El Tesoro\" apareció en \"Indiana Jones y la última cruzada\"."
    },
    {
        "id": "q_hitos_50",
        "category": "hitos",
        "question": "¿Qué flor sigue la posición del Sol durante el día cuando es joven, fenómeno llamado heliotropismo?",
        "options": [
            "La rosa",
            "El girasol",
            "El tulipán",
            "La margarita"
        ],
        "correct": 1,
        "explanation": "Los girasoles jóvenes giran de este a oeste siguiendo la luz solar y, al madurar, quedan mirando permanentemente hacia el este."
    },
    {
        "id": "q_culturapop_1",
        "category": "culturapop",
        "question": "¿Qué famoso perrito de raza Shiba Inu se convirtió en el meme \"Doge\" e inspiró una criptomoneda?",
        "options": [
            "Cheems",
            "Kabosu",
            "Hachiko",
            "Scooby"
        ],
        "correct": 1,
        "explanation": "La foto de Kabosu mirando de reojo con expresión curiosa en 2010 dio origen al icónico meme \"Doge\" y a Dogecoin."
    },
    {
        "id": "q_culturapop_2",
        "category": "culturapop",
        "question": "¿Qué red social de videos cortos se llamó originalmente \"Musical.ly\" antes de fusionarse?",
        "options": [
            "Instagram Reels",
            "TikTok",
            "Snapchat",
            "Vine"
        ],
        "correct": 1,
        "explanation": "ByteDance adquirió Musical.ly y la fusionó con TikTok en 2018, transformándola en un fenómeno global."
    },
    {
        "id": "q_culturapop_3",
        "category": "culturapop",
        "question": "¿Cómo se llama la familia amarilla más famosa de la televisión creada por Matt Groening?",
        "options": [
            "Los Picapiedra",
            "Los Simpson",
            "Padre de Familia",
            "Los Supersónicos"
        ],
        "correct": 1,
        "explanation": "Desde 1989, Homero, Marge, Bart, Lisa y Maggie protagonizan la serie animada de horario estelar más longeva."
    },
    {
        "id": "q_culturapop_4",
        "category": "culturapop",
        "question": "¿Qué significan las siglas \"LOL\" muy usadas en chats y memes?",
        "options": [
            "Lots of Love",
            "Laughing Out Loud",
            "Live On Line",
            "Look Out Later"
        ],
        "correct": 1,
        "explanation": "\"Laughing Out Loud\" significa \"riendo a carcajadas\" y se usa en internet desde los años 80."
    },
    {
        "id": "q_culturapop_5",
        "category": "culturapop",
        "question": "¿Qué creador de contenido estadounidense es el YouTuber individual con más suscriptores del mundo?",
        "options": [
            "PewDiePie",
            "MrBeast",
            "Logan Paul",
            "Ibai Llanos"
        ],
        "correct": 1,
        "explanation": "Jimmy Donaldson (MrBeast) superó los 300 millones de suscriptores con retos extremos y producciones millonarias."
    },
    {
        "id": "q_culturapop_6",
        "category": "culturapop",
        "question": "¿Qué canción de Rick Astley de 1987 se usa en la clásica broma de internet llamada \"Rickrolling\"?",
        "options": [
            "Take On Me",
            "Never Gonna Give You Up",
            "Africa",
            "Sweet Dreams"
        ],
        "correct": 1,
        "explanation": "El \"Rickroll\" consiste en engañar a alguien para que haga clic en un enlace que lo lleva directo al videoclip de Rick Astley."
    },
    {
        "id": "q_culturapop_7",
        "category": "culturapop",
        "question": "¿Qué streamer español organiza anualmente el megaevento de boxeo amateur \"La Velada del Año\"?",
        "options": [
            "ElRubius",
            "AuronPlay",
            "Ibai Llanos",
            "TheGrefg"
        ],
        "correct": 2,
        "explanation": "Ibai Llanos batió múltiples récords históricos de audiencia simultánea en Twitch con La Velada del Año."
    },
    {
        "id": "q_culturapop_8",
        "category": "culturapop",
        "question": "¿Cuál fue el primer video subido a YouTube el 23 de abril de 2005?",
        "options": [
            "Charlie Bit My Finger",
            "Me at the zoo",
            "Gangnam Style",
            "Evolution of Dance"
        ],
        "correct": 1,
        "explanation": "\"Me at the zoo\" dura apenas 19 segundos y muestra al cofundador Jawed Karim frente a unos elefantes en San Diego."
    },
    {
        "id": "q_culturapop_9",
        "category": "culturapop",
        "question": "¿Qué famoso meme de Los Simpson muestra a Homero desapareciendo lentamente hacia atrás?",
        "options": [
            "Homero comiendo donas",
            "Homero metiéndose en los arbustos",
            "Homero gritando \"¡D'oh!\"",
            "Homero en el sillón"
        ],
        "correct": 1,
        "explanation": "La escena pertenece al episodio \"Homer Loves Flanders\" (temporada 5) y es uno de los GIFs más usados para escapar de situaciones incómodas."
    },
    {
        "id": "q_culturapop_10",
        "category": "culturapop",
        "question": "¿De qué color era el famoso vestido viral de 2015 que dividió a todo internet?",
        "options": [
            "Blanco y dorado",
            "Azul y negro",
            "Verde y plateado",
            "Rojo y blanco"
        ],
        "correct": 1,
        "explanation": "Aunque millones lo veían blanco y dorado por un efecto óptico de iluminación, el vestido real era azul y negro."
    },
    {
        "id": "q_culturapop_11",
        "category": "culturapop",
        "question": "¿Qué emoji fue elegido por el Diccionario Oxford como \"Palabra del Año\" en 2015?",
        "options": [
            "❤️ Corazón rojo",
            "😂 Cara llorando de risa",
            "🔥 Fuego",
            "👍 Pulgar arriba"
        ],
        "correct": 1,
        "explanation": "Fue la primera vez que un pictograma (😂) recibió esa distinción debido a su uso masivo en todo el mundo."
    },
    {
        "id": "q_culturapop_12",
        "category": "culturapop",
        "question": "¿Qué famosa frase dice Homero Simpson cuando algo sale mal?",
        "options": [
            "¡Ay caramba!",
            "¡D'oh! (¡Ou!)",
            "¡Excelente!",
            "¡Cowabunga!"
        ],
        "correct": 1,
        "explanation": "La expresión \"¡D'oh!\" se volvió tan popular que incluso fue agregada al diccionario inglés de Oxford."
    },
    {
        "id": "q_culturapop_13",
        "category": "culturapop",
        "question": "¿Qué fenómeno viral de 2014 consistía en tirarse un balde de agua helada para recaudar fondos contra la ELA?",
        "options": [
            "Mannequin Challenge",
            "Ice Bucket Challenge",
            "Harlem Shake",
            "Bottle Flip"
        ],
        "correct": 1,
        "explanation": "El Ice Bucket Challenge recaudó más de 115 millones de dólares para la investigación de la Esclerosis Lateral Amiotrófica."
    },
    {
        "id": "q_culturapop_14",
        "category": "culturapop",
        "question": "¿Cómo se llama el formato de competencia de fútbol 7 con reglas locas y cartas secretas creado por Gerard Piqué?",
        "options": [
            "Superliga",
            "Kings League",
            "Champions Pop",
            "Pro League"
        ],
        "correct": 1,
        "explanation": "La Kings League combina exfutbolistas con streamers como presidentes y reglas interactivas elegidas por el público."
    },
    {
        "id": "q_culturapop_15",
        "category": "culturapop",
        "question": "¿Qué personaje de anime grita \"¡Kamehameha!\" para lanzar su ataque de energía más famoso?",
        "options": [
            "Naruto Uzumaki",
            "Goku",
            "Monkey D. Luffy",
            "Ash Ketchum"
        ],
        "correct": 1,
        "explanation": "Goku aprendió el Kamehameha del Maestro Roshi en Dragon Ball, creado por Akira Toriyama."
    },
    {
        "id": "q_culturapop_16",
        "category": "culturapop",
        "question": "¿Cuál es el nombre del simpático personaje de Star Wars que internet apodó \"Baby Yoda\"?",
        "options": [
            "Yoda Jr.",
            "Grogu",
            "Mando",
            "Boba"
        ],
        "correct": 1,
        "explanation": "Su verdadero nombre, Grogu, se reveló en la segunda temporada de \"The Mandalorian\", aunque para muchos sigue siendo Baby Yoda."
    },
    {
        "id": "q_culturapop_17",
        "category": "culturapop",
        "question": "¿Qué famoso gato blanco sentado frente a un plato de ensalada protagoniza un meme junto a dos mujeres señalándolo?",
        "options": [
            "Grumpy Cat",
            "Smudge (el gato de la mesa)",
            "Nyan Cat",
            "Garfield"
        ],
        "correct": 1,
        "explanation": "El meme combina una escena dramática de \"The Real Housewives of Beverly Hills\" con la foto del gato canadiense Smudge."
    },
    {
        "id": "q_culturapop_18",
        "category": "culturapop",
        "question": "¿Qué red social cambió su icónico logo del pajarito azul por una \"X\" en 2023?",
        "options": [
            "Facebook",
            "Twitter",
            "Telegram",
            "Threads"
        ],
        "correct": 1,
        "explanation": "Tras ser adquirida por Elon Musk, Twitter pasó a llamarse X y reemplazó al pájaro azul Larry."
    },
    {
        "id": "q_culturapop_19",
        "category": "culturapop",
        "question": "¿Qué canción coreana de PSY fue el primer video en superar las mil millones de reproducciones en YouTube?",
        "options": [
            "Dynamite",
            "Gangnam Style",
            "Pink Venom",
            "Gentleman"
        ],
        "correct": 1,
        "explanation": "Lanzada en 2012, \"Gangnam Style\" incluso obligó a YouTube a actualizar su contador de vistas de 32 bits a 64 bits."
    },
    {
        "id": "q_culturapop_20",
        "category": "culturapop",
        "question": "¿Cómo se llama el meme del perrito en una habitación en llamas tomando café mientras dice que todo está bien?",
        "options": [
            "Bad Luck Brian",
            "This Is Fine",
            "Hide the Pain Harold",
            "Success Kid"
        ],
        "correct": 1,
        "explanation": "\"This Is Fine\" proviene de una tira cómica de 2013 del ilustrador KC Green y simboliza mantener la calma ante el caos."
    },
    {
        "id": "q_culturapop_21",
        "category": "culturapop",
        "question": "¿Qué plataforma de streaming morada es la casa principal de los streamers de gaming y charlas en vivo?",
        "options": [
            "Vimeo",
            "Twitch",
            "Spotify",
            "Pinterest"
        ],
        "correct": 1,
        "explanation": "Nacida en 2011 como un spin-off de Justin.tv, Twitch popularizó los emotes globales como Kappa y PogChamp."
    },
    {
        "id": "q_culturapop_22",
        "category": "culturapop",
        "question": "¿Cómo se llama el meme de dos hombres araña idénticos señalándose mutuamente?",
        "options": [
            "Spider-Dance",
            "Spider-Man Pointing (Los Spider-Man señalándose)",
            "Spider-Fail",
            "Spider-Wave"
        ],
        "correct": 1,
        "explanation": "La imagen proviene de un episodio de 1967 de la serie animada clásica y hasta fue recreada en \"Spider-Man: No Way Home\"."
    },
    {
        "id": "q_culturapop_23",
        "category": "culturapop",
        "question": "¿Qué significa la abreviatura \"POV\" que aparece en miles de videos de TikTok y Reels?",
        "options": [
            "Part of Video",
            "Point of View (Punto de vista)",
            "Play On Volume",
            "Power of Viral"
        ],
        "correct": 1,
        "explanation": "POV se usa para poner al espectador en primera persona dentro de una situación graciosa o cotidiana."
    },
    {
        "id": "q_culturapop_24",
        "category": "culturapop",
        "question": "¿Qué famoso empresario argentino apodado \"El Comandante\" se convirtió en leyenda eterna de los memes?",
        "options": [
            "Marcelo Tinelli",
            "Ricardo Fort",
            "Marley",
            "Guido Kaczka"
        ],
        "correct": 1,
        "explanation": "Frases de Ricardo Fort como \"¡Maiameee!\" y \"¡Basta chicos!\" siguen siendo parte del vocabulario pop argentino."
    },
    {
        "id": "q_culturapop_25",
        "category": "culturapop",
        "question": "¿Qué famoso perrito musculoso aparece en memes comparado con un perrito chiquito y llorón llamado Cheems?",
        "options": [
            "Swole Doge (Doge mamado)",
            "Scooby-Doo",
            "Pluto",
            "Brian Griffin"
        ],
        "correct": 0,
        "explanation": "El meme de \"Swole Doge vs. Cheems\" se usa para comparar con humor cómo eran las cosas antes versus ahora."
    },
    {
        "id": "q_culturapop_26",
        "category": "culturapop",
        "question": "¿Cómo se llama el famoso personaje de televisión mexicana que vivía en un barril y decía \"Fue sin querer queriendo\"?",
        "options": [
            "El Chapulín Colorado",
            "El Chavo del 8",
            "Quico",
            "Don Ramón"
        ],
        "correct": 1,
        "explanation": "Creado e interpretado por Roberto Gómez Bolaños (\"Chespirito\"), \"El Chavo del 8\" marcó a generaciones en toda Latinoamérica."
    },
    {
        "id": "q_culturapop_27",
        "category": "culturapop",
        "question": "¿Qué famosa frase de Lionel Messi en el Mundial de Qatar 2022 se volvió remera, taza y meme mundial?",
        "options": [
            "\"¡Vamos todavía!\"",
            "\"¿Qué mirás, bobo? Andá pa' allá\"",
            "\"¡Somos campeones!\"",
            "\"¡No puede ser!\""
        ],
        "correct": 1,
        "explanation": "Messi la dijo en vivo durante una entrevista tras el tenso partido de cuartos de final frente a Países Bajos."
    },
    {
        "id": "q_culturapop_28",
        "category": "culturapop",
        "question": "¿Qué significa la palabra \"Spoiler\" en el mundo de las series y películas?",
        "options": [
            "Un efecto especial",
            "Revelar datos clave de la trama a alguien que aún no la vio",
            "El tráiler oficial",
            "Una escena poscréditos"
        ],
        "correct": 1,
        "explanation": "Proviene del inglés \"to spoil\" (arruinar), porque arruina la sorpresa de quien todavía no vio el final."
    },
    {
        "id": "q_culturapop_29",
        "category": "culturapop",
        "question": "¿Qué caricatura de una esponja marina amarilla que vive en una piña debajo del mar dio origen a cientos de memes?",
        "options": [
            "Patricio Estrella",
            "Bob Esponja",
            "Calamardo",
            "Arenita"
        ],
        "correct": 1,
        "explanation": "Bob Esponja Pantalones Cuadrados nació en 1999 y tiene un meme para prácticamente cualquier emoción humana."
    },
    {
        "id": "q_culturapop_30",
        "category": "culturapop",
        "question": "¿Qué famoso cantante canadiense aparece rechazando algo arriba y aprobándolo abajo en uno de los memes más usados?",
        "options": [
            "Justin Bieber",
            "Drake",
            "The Weeknd",
            "Shawn Mendes"
        ],
        "correct": 1,
        "explanation": "Las dos capturas provienen de su videoclip \"Hotline Bling\" (2015) y forman la plantilla de comparación más popular de internet."
    },
    {
        "id": "q_culturapop_31",
        "category": "culturapop",
        "question": "¿Qué significan las siglas \"F\" en el chat cuando a alguien le pasa algo desafortunado?",
        "options": [
            "Fin de semana",
            "Presentar respetos (\"Press F to pay respects\")",
            "Falta grave",
            "Fuera de línea"
        ],
        "correct": 1,
        "explanation": "Nació de una escena de \"Call of Duty: Advanced Warfare\" (2014) donde el juego pedía apretar la tecla F en un funeral."
    },
    {
        "id": "q_culturapop_32",
        "category": "culturapop",
        "question": "¿Cómo se llama el famoso cómic argentino creado por Quino cuya protagonista odia la sopa?",
        "options": [
            "Condorito",
            "Mafalda",
            "Gaturro",
            "Clemente"
        ],
        "correct": 1,
        "explanation": "Mafalda debutó en 1964 y fue traducida a más de 30 idiomas por su humor inteligente y reflexivo."
    },
    {
        "id": "q_culturapop_33",
        "category": "culturapop",
        "question": "¿Qué popular aplicación de mensajería tiene un ícono verde con un teléfono blanco dentro de un globo de diálogo?",
        "options": [
            "Telegram",
            "WhatsApp",
            "Signal",
            "Messenger"
        ],
        "correct": 1,
        "explanation": "WhatsApp fue lanzada en 2009 y hoy cuenta con más de 2.000 millones de usuarios activos en el mundo."
    },
    {
        "id": "q_culturapop_34",
        "category": "culturapop",
        "question": "¿Qué expresión de internet se usa para describir algo que da \"vergüenza ajena\"?",
        "options": [
            "Hype",
            "Cringe",
            "Chill",
            "Flex"
        ],
        "correct": 1,
        "explanation": "\"Cringe\" describe esa sensación incómoda de encogerse por la vergüenza ajena que provoca una situación."
    },
    {
        "id": "q_culturapop_35",
        "category": "culturapop",
        "question": "¿Qué famosa muñeca de Mattel debutó en 1959 y tuvo más de 200 profesiones, incluida astronauta?",
        "options": [
            "Polly Pocket",
            "Barbie",
            "Bratz",
            "Monster High"
        ],
        "correct": 1,
        "explanation": "Su nombre completo es Barbara Millicent Roberts, bautizada así por su creadora Ruth Handler en honor a su hija."
    },
    {
        "id": "q_culturapop_36",
        "category": "culturapop",
        "question": "¿Qué famosa canción infantil de Pinkfong superó los 14.000 millones de vistas y es el video más visto de YouTube?",
        "options": [
            "La Vaca Lola",
            "Baby Shark Dance",
            "Despacito",
            "Gangnam Style"
        ],
        "correct": 1,
        "explanation": "\"Baby Shark\" superó a Despacito en 2020 y se mantuvo cómodamente en el #1 histórico de YouTube."
    },
    {
        "id": "q_culturapop_37",
        "category": "culturapop",
        "question": "¿Cómo se llama el gato azul del futuro con un bolsillo mágico en la panza en el famoso anime japonés?",
        "options": [
            "Hello Kitty",
            "Doraemon",
            "Garfield",
            "Tom"
        ],
        "correct": 1,
        "explanation": "Doraemon viaja desde el siglo XXII para ayudar a Nobita con inventos futuristas como el gorrocóptero y la puerta mágica."
    },
    {
        "id": "q_culturapop_38",
        "category": "culturapop",
        "question": "¿Qué significan las siglas \"ASMR\" en los videos relajantes de susurros y sonidos suaves?",
        "options": [
            "Audio Sound Music Radio",
            "Autonomous Sensory Meridian Response",
            "Automatic Sleep Mode Relax",
            "Acoustic Soft Melody Rhythm"
        ],
        "correct": 1,
        "explanation": "Describe la sensación placentera de cosquilleo y relajación que provocan ciertos sonidos delicados."
    },
    {
        "id": "q_culturapop_39",
        "category": "culturapop",
        "question": "¿Qué marca danesa de bloques encastrables de colores se convirtió en películas, videojuegos y parques temáticos?",
        "options": [
            "Playmobil",
            "LEGO",
            "Meccano",
            "Rasti"
        ],
        "correct": 1,
        "explanation": "El nombre LEGO viene del danés \"leg godt\", que significa \"jugar bien\"."
    },
    {
        "id": "q_culturapop_40",
        "category": "culturapop",
        "question": "¿Qué famoso meme muestra a un señor mayor sonriendo con una taza de café pero con expresión de dolor contenido?",
        "options": [
            "Distracted Boyfriend",
            "Hide the Pain Harold",
            "Roll Safe",
            "Disaster Girl"
        ],
        "correct": 1,
        "explanation": "Su nombre real es András Arató, un ingeniero eléctrico húngaro que posó para fotos de stock y se tomó su fama con gran humor."
    },
    {
        "id": "q_culturapop_41",
        "category": "culturapop",
        "question": "¿Cómo se llama el famoso programa de entrevistas y streaming argentino conducido por Nicolás Occhiato?",
        "options": [
            "Olga",
            "Luzu TV",
            "Blender",
            "Vorterix"
        ],
        "correct": 1,
        "explanation": "Luzu TV (con programas como \"Nadie Dice Nada\") impulsó el boom de los canales de streaming en YouTube en Argentina."
    },
    {
        "id": "q_culturapop_42",
        "category": "culturapop",
        "question": "¿Qué término de cultura pop significa \"entusiasmo o expectativa enorme\" antes de un estreno?",
        "options": [
            "Hype",
            "Lag",
            "Spam",
            "Troll"
        ],
        "correct": 0,
        "explanation": "Cuando una película, recital o videojuego genera muchísima expectativa en redes, se dice que tiene \"mucho hype\"."
    },
    {
        "id": "q_culturapop_43",
        "category": "culturapop",
        "question": "¿Qué famoso gato naranja gordo odia los lunes y ama la lasaña?",
        "options": [
            "Silvestre",
            "Garfield",
            "Félix",
            "Puss in Boots"
        ],
        "correct": 1,
        "explanation": "Creado por Jim Davis en 1978, Garfield tiene el récord Guinness como la tira cómica más sindicada del mundo."
    },
    {
        "id": "q_culturapop_44",
        "category": "culturapop",
        "question": "¿Qué famoso baile viral consiste en balancear los brazos de lado a lado pasando por delante y detrás de la cadera?",
        "options": [
            "La Macarena",
            "El Floss",
            "El Dab",
            "El Harlem Shake"
        ],
        "correct": 1,
        "explanation": "Popularizado por \"Backpack Kid\" y luego incluido como gesto en Fortnite, el Floss se volvió furor mundial."
    },
    {
        "id": "q_culturapop_45",
        "category": "culturapop",
        "question": "¿Cómo se llama la famosa gatita blanca japonesa con moño rojo creada por la empresa Sanrio?",
        "options": [
            "Kuromi",
            "Hello Kitty",
            "My Melody",
            "Cinnamoroll"
        ],
        "correct": 1,
        "explanation": "Hello Kitty nació en 1974 y es una de las franquicias de merchandising más exitosas de toda la historia."
    },
    {
        "id": "q_culturapop_46",
        "category": "culturapop",
        "question": "¿Qué palabra se usa para describir un contenido, foto o video que se difunde rapidísimo por internet?",
        "options": [
            "Trending",
            "Viral",
            "Pixelado",
            "Estático"
        ],
        "correct": 1,
        "explanation": "Se llama \"viral\" por analogía con la rapidez con la que se propaga de persona en persona en redes sociales."
    },
    {
        "id": "q_culturapop_47",
        "category": "culturapop",
        "question": "¿Qué popular canal de streaming argentino conducido por Migue Granados realiza \"Soñé que Volaba\"?",
        "options": [
            "Luzu TV",
            "Olga",
            "Urbana Play",
            "Gelatina"
        ],
        "correct": 1,
        "explanation": "Olga se volvió viral con entrevistas masivas (incluyendo a Lionel Messi en Miami) y recitales en vivo en el Movistar Arena."
    },
    {
        "id": "q_culturapop_48",
        "category": "culturapop",
        "question": "¿Cómo se llama el famoso ratón mascota oficial de The Walt Disney Company desde 1928?",
        "options": [
            "Jerry",
            "Mickey Mouse",
            "Stuart Little",
            "Speedy Gonzales"
        ],
        "correct": 1,
        "explanation": "Mickey Mouse debutó en \"Steamboat Willie\", uno de los primeros dibujos animados con sonido sincronizado."
    },
    {
        "id": "q_culturapop_49",
        "category": "culturapop",
        "question": "¿Qué famoso meme muestra a una nena sonriendo pícaramente a cámara mientras una casa arde detrás?",
        "options": [
            "Success Kid",
            "Disaster Girl",
            "Side-Eye Chloe",
            "Overly Attached Girlfriend"
        ],
        "correct": 1,
        "explanation": "La foto fue tomada durante un simulacro controlado de bomberos en 2005 y en 2021 su protagonista vendió el NFT por casi 500.000 dólares."
    },
    {
        "id": "q_culturapop_50",
        "category": "culturapop",
        "question": "¿Qué significan las siglas \"GOAT\" cuando los fans hablan de Messi, Michael Jordan o Taylor Swift?",
        "options": [
            "Good Old All Time",
            "Greatest Of All Time (El mejor de todos los tiempos)",
            "Gold Oscar Award Trophy",
            "Global Official Art Talent"
        ],
        "correct": 1,
        "explanation": "Por el juego de palabras en inglés (\"goat\" = cabra), suele acompañarse del emoji 🐐."
    },
    {
        "id": "q_gastronomia_1",
        "category": "gastronomia",
        "question": "¿De qué ciudad italiana es originaria la pizza Margarita clásica?",
        "options": [
            "Roma",
            "Milán",
            "Nápoles",
            "Venecia"
        ],
        "correct": 2,
        "explanation": "La pizza Margarita nació en Nápoles en honor a la reina Margarita, usando los colores de la bandera italiana: tomate, mozzarella y albahaca."
    },
    {
        "id": "q_gastronomia_2",
        "category": "gastronomia",
        "question": "¿Cuál es el ingrediente principal del guacamole mexicano?",
        "options": [
            "Tomate verde",
            "Palta (Aguacate)",
            "Jalapeño",
            "Maíz"
        ],
        "correct": 1,
        "explanation": "La palabra guacamole proviene del náhuatl \"ahuacamolli\", que literalmente significa \"salsa de aguacate\"."
    },
    {
        "id": "q_gastronomia_3",
        "category": "gastronomia",
        "question": "¿Qué país es famoso por el sushi, el ramen y la ceremonia del té matcha?",
        "options": [
            "China",
            "Corea del Sur",
            "Japón",
            "Vietnam"
        ],
        "correct": 2,
        "explanation": "La gastronomía japonesa (Washoku) fue declarada Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO."
    },
    {
        "id": "q_gastronomia_4",
        "category": "gastronomia",
        "question": "¿De qué planta se obtiene el chocolate?",
        "options": [
            "Café",
            "Cacao",
            "Vainilla",
            "Algarrobo"
        ],
        "correct": 1,
        "explanation": "Las semillas del árbol de cacao (Theobroma cacao) se fermentan, tuestan y muelen para elaborar el chocolate."
    },
    {
        "id": "q_gastronomia_5",
        "category": "gastronomia",
        "question": "¿Cuál es la infusión tradicional que se toma con bombilla en Argentina, Uruguay y Paraguay?",
        "options": [
            "Té chai",
            "Mate",
            "Café turco",
            "Matcha"
        ],
        "correct": 1,
        "explanation": "La yerba mate (Ilex paraguariensis) era consumida originalmente por el pueblo guaraní y hoy es un símbolo de encuentro social."
    },
    {
        "id": "q_gastronomia_6",
        "category": "gastronomia",
        "question": "¿Qué plato tradicional español lleva arroz, azafrán y se cocina en una sartén ancha de igual nombre?",
        "options": [
            "Tortilla de papas",
            "Paella",
            "Gazpacho",
            "Fabada"
        ],
        "correct": 1,
        "explanation": "La paella es originaria de Valencia y toma su nombre de la sartén grande y plana donde se prepara."
    },
    {
        "id": "q_gastronomia_7",
        "category": "gastronomia",
        "question": "¿Qué ingrediente dulce y cremoso se elabora cocinando lentamente leche y azúcar hasta caramelizar?",
        "options": [
            "Crema pastelera",
            "Dulce de leche",
            "Merengue",
            "Ganache"
        ],
        "correct": 1,
        "explanation": "El dulce de leche (o manjar/cajeta) es protagonista de alfajores, panqueques, chocotortas y helados en toda Sudamérica."
    },
    {
        "id": "q_gastronomia_8",
        "category": "gastronomia",
        "question": "¿Cuál es la especia más cara del mundo por peso, obtenida de los estigmas de una flor?",
        "options": [
            "Vainilla",
            "Cardamomo",
            "Azafrán",
            "Canela"
        ],
        "correct": 2,
        "explanation": "Se necesitan alrededor de 150.000 flores de Crocus sativus cosechadas a mano para producir un solo kilo de azafrán."
    },
    {
        "id": "q_gastronomia_9",
        "category": "gastronomia",
        "question": "¿De qué país es originario el famoso postre \"Tiramisú\"?",
        "options": [
            "Francia",
            "Italia",
            "Austria",
            "España"
        ],
        "correct": 1,
        "explanation": "Su nombre significa literalmente \"levántame el ánimo\" en italiano, en alusión a la energía del café y el cacao."
    },
    {
        "id": "q_gastronomia_10",
        "category": "gastronomia",
        "question": "¿Qué país sudamericano es reconocido mundialmente por su ceviche de pescado marinado en limón?",
        "options": [
            "Chile",
            "Perú",
            "Colombia",
            "Uruguay"
        ],
        "correct": 1,
        "explanation": "El ceviche peruano combina pescado fresco, jugo de lima/limón, cebolla morada, ají y cilantro, y es Patrimonio Cultural."
    },
    {
        "id": "q_gastronomia_11",
        "category": "gastronomia",
        "question": "¿Qué legumbre es la base principal del \"Hummus\" de Medio Oriente?",
        "options": [
            "Lentejas",
            "Garbanzos",
            "Porotos negros",
            "Arvejas"
        ],
        "correct": 1,
        "explanation": "El hummus se prepara triturando garbanzos cocidos con tahini (pasta de sésamo), limón, ajo y aceite de oliva."
    },
    {
        "id": "q_gastronomia_12",
        "category": "gastronomia",
        "question": "¿Qué famosa galleta francesa de merengue y almendra viene en muchos colores y lleva relleno cremoso?",
        "options": [
            "Croissant",
            "Macaron",
            "Éclair",
            "Crêpe"
        ],
        "correct": 1,
        "explanation": "Los macarons franceses tienen una corteza crujiente por fuera y suave por dentro, y se rellenan con ganache o crema."
    },
    {
        "id": "q_gastronomia_13",
        "category": "gastronomia",
        "question": "¿Qué queso italiano es imprescindible para hacer una auténtica salsa pesto genovesa?",
        "options": [
            "Roquefort",
            "Parmigiano Reggiano (Parmesano)",
            "Cheddar",
            "Brie"
        ],
        "correct": 1,
        "explanation": "El pesto tradicional combina albahaca fresca, piñones, ajo, aceite de oliva extra virgen y queso parmesano o pecorino."
    },
    {
        "id": "q_gastronomia_14",
        "category": "gastronomia",
        "question": "¿Qué fruta tropical es conocida popularmente como \"piña\" en muchos países y \"ananá\" en el Río de la Plata?",
        "options": [
            "Mango",
            "Ananá / Piña",
            "Papaya",
            "Maracuyá"
        ],
        "correct": 1,
        "explanation": "La palabra \"ananá\" proviene del guaraní \"naná\", que significa \"fruta exquisita\"."
    },
    {
        "id": "q_gastronomia_15",
        "category": "gastronomia",
        "question": "¿Qué técnica culinaria japonesa consiste en rebozar mariscos o vegetales en una masa muy ligera y freírlos rápidamente?",
        "options": [
            "Teriyaki",
            "Tempura",
            "Yakitori",
            "Gyoza"
        ],
        "correct": 1,
        "explanation": "La tempura fue introducida en Japón por misioneros portugueses en el siglo XVI y perfeccionada por cocineros japoneses."
    },
    {
        "id": "q_gastronomia_16",
        "category": "gastronomia",
        "question": "¿Cuál es el sabor básico descubierto en Japón que significa \"sabroso\" y se encuentra en el queso estacionado y el tomate?",
        "options": [
            "Ácido",
            "Amargo",
            "Umami",
            "Picante"
        ],
        "correct": 2,
        "explanation": "El umami es el quinto sabor básico (junto a dulce, salado, ácido y amargo), identificado en 1908 por el químico Kikunae Ikeda."
    },
    {
        "id": "q_gastronomia_17",
        "category": "gastronomia",
        "question": "¿De qué país es tradicional la salsa picante \"Chimichurri\" usada para acompañar asados?",
        "options": [
            "México",
            "Argentina y Uruguay",
            "España",
            "Brasil"
        ],
        "correct": 1,
        "explanation": "El chimichurri lleva perejil, ajo, orégano, ají molido, vinagre y aceite, y es el compañero infaltable de la parrilla rioplatense."
    },
    {
        "id": "q_gastronomia_18",
        "category": "gastronomia",
        "question": "¿Qué tipo de pasta italiana tiene forma de pequeños tubos cilíndricos con corte diagonal en los extremos?",
        "options": [
            "Spaghetti",
            "Penne",
            "Ravioli",
            "Farfalle"
        ],
        "correct": 1,
        "explanation": "Su nombre \"penne\" significa \"plumas\" en italiano, por su parecido con la punta biselada de una pluma estilográfica."
    },
    {
        "id": "q_gastronomia_19",
        "category": "gastronomia",
        "question": "¿Cuál es la bebida fermentada más antigua elaborada a partir de cebada malteada, agua, lúpulo y levadura?",
        "options": [
            "Vino",
            "Cerveza",
            "Sidra",
            "Sake"
        ],
        "correct": 1,
        "explanation": "Existen registros de elaboración de cerveza en la antigua Mesopotamia hace más de 5.000 años."
    },
    {
        "id": "q_gastronomia_20",
        "category": "gastronomia",
        "question": "¿Qué famoso pan francés se caracteriza por ser largo, delgado y tener una corteza muy crujiente?",
        "options": [
            "Ciabatta",
            "Baguette",
            "Focaccia",
            "Brioche"
        ],
        "correct": 1,
        "explanation": "La cultura y el saber hacer artesanal de la baguette francesa fueron declarados Patrimonio Cultural Inmaterial por la UNESCO en 2022."
    },
    {
        "id": "q_gastronomia_21",
        "category": "gastronomia",
        "question": "¿Qué famoso postre argentino sin horno se arma con galletitas de chocolate, dulce de leche y queso crema?",
        "options": [
            "Tiramisú",
            "Chocotorta",
            "Cheesecake",
            "Rogel"
        ],
        "correct": 1,
        "explanation": "La chocotorta fue inventada en 1982 por la publicista Marité Mabragaña y fue elegida entre los mejores postres del mundo por TasteAtlas."
    },
    {
        "id": "q_gastronomia_22",
        "category": "gastronomia",
        "question": "¿Cuál es el queso azul francés más famoso, madurado en cuevas naturales?",
        "options": [
            "Brie",
            "Roquefort",
            "Camembert",
            "Gruyère"
        ],
        "correct": 1,
        "explanation": "El auténtico Roquefort se elabora con leche de oveja y madura en las cuevas de Combalou en el sur de Francia."
    },
    {
        "id": "q_gastronomia_23",
        "category": "gastronomia",
        "question": "¿De qué país es originaria la bebida gaseosa \"Fernandito\" (Fernet con Coca), aunque el Fernet nació en Italia?",
        "options": [
            "Brasil",
            "Argentina (Córdoba)",
            "Uruguay",
            "Chile"
        ],
        "correct": 1,
        "explanation": "Aunque el fernet nació en Milán en 1845, Córdoba popularizó su mezcla con cola y hielo hasta convertirla en un clásico nacional."
    },
    {
        "id": "q_gastronomia_24",
        "category": "gastronomia",
        "question": "¿Qué país es famoso por los tacos al pastor, los burritos, los tamales y el mole?",
        "options": [
            "España",
            "México",
            "Colombia",
            "Ecuador"
        ],
        "correct": 1,
        "explanation": "La cocina tradicional mexicana fue la primera gastronomía nacional declarada Patrimonio Inmaterial de la Humanidad por la UNESCO."
    },
    {
        "id": "q_gastronomia_25",
        "category": "gastronomia",
        "question": "¿Cómo se llama el plato italiano de arroz cremoso cocinado lentamente agregando caldo de a poco?",
        "options": [
            "Paella",
            "Risotto",
            "Polenta",
            "Ñoquis"
        ],
        "correct": 1,
        "explanation": "El risotto se prepara tradicionalmente con arroz arborio o carnaroli, que libera almidón y logra su textura cremosa."
    },
    {
        "id": "q_gastronomia_26",
        "category": "gastronomia",
        "question": "¿Qué fruta seca o fruto seco es el ingrediente principal de la famosa crema untable \"Nutella\" junto al cacao?",
        "options": [
            "Almendras",
            "Avellanas",
            "Nueces",
            "Maní"
        ],
        "correct": 1,
        "explanation": "Pietro Ferrero creó su antecesora en Italia tras la Segunda Guerra Mundial usando avellanas del Piamonte porque el cacao escaseaba."
    },
    {
        "id": "q_gastronomia_27",
        "category": "gastronomia",
        "question": "¿Qué famoso plato japonés consiste en fideos en un caldo sabroso con cerdo, huevo marinado y cebolla de verdeo?",
        "options": [
            "Sushi",
            "Ramen",
            "Ceviche",
            "Pho"
        ],
        "correct": 1,
        "explanation": "El ramen tiene múltiples estilos regionales en Japón (shoyu, miso, tonkotsu) y es un emblema de la comida reconfortante."
    },
    {
        "id": "q_gastronomia_28",
        "category": "gastronomia",
        "question": "¿Qué día del mes es tradición comer ñoquis en Argentina y Uruguay, poniendo un billete debajo del plato?",
        "options": [
            "El 15",
            "El 29",
            "El 1",
            "El 31"
        ],
        "correct": 1,
        "explanation": "La costumbre de los \"ñoquis del 29\" recuerda a San Pantaleón y se asocia con desear prosperidad antes de fin de mes."
    },
    {
        "id": "q_gastronomia_29",
        "category": "gastronomia",
        "question": "¿Cuál es el ingrediente principal del clásico \"Sushi\" (más allá del pescado)?",
        "options": [
            "Fideos de arroz",
            "Arroz avinagrado",
            "Alga seca únicamente",
            "Salsa de soja"
        ],
        "correct": 1,
        "explanation": "La palabra \"sushi\" en japonés hace referencia justamente al arroz sazonado con vinagre de arroz, azúcar y sal."
    },
    {
        "id": "q_gastronomia_30",
        "category": "gastronomia",
        "question": "¿Qué país es célebre por sus waffles, sus papas fritas (frites) y sus bombones de chocolate artesanal?",
        "options": [
            "Alemania",
            "Bélgica",
            "Países Bajos",
            "Dinamarca"
        ],
        "correct": 1,
        "explanation": "Las \"Belgian fries\" se fríen dos veces para lograr un interior tierno y una corteza súper crocante."
    },
    {
        "id": "q_gastronomia_31",
        "category": "gastronomia",
        "question": "¿Cómo se llama la famosa carne empanada y frita o al horno que en Argentina suele servirse \"a la napolitana\"?",
        "options": [
            "Empanada",
            "Milanesa",
            "Matambre",
            "Choripán"
        ],
        "correct": 1,
        "explanation": "La milanesa a la napolitana (con salsa de tomate, jamón y mozzarella) nació en Buenos Aires en la década de 1940."
    },
    {
        "id": "q_gastronomia_32",
        "category": "gastronomia",
        "question": "¿De qué país es originario el plato callejero \"Kebab\" o \"Döner\" de carne asada en un pincho giratorio?",
        "options": [
            "Grecia",
            "Turquía",
            "Marruecos",
            "India"
        ],
        "correct": 1,
        "explanation": "El döner kebab turco se popularizó en toda Europa, especialmente en Alemania, como una de las comidas callejeras favoritas."
    },
    {
        "id": "q_gastronomia_33",
        "category": "gastronomia",
        "question": "¿Qué famoso café italiano lleva partes iguales de espresso, leche vaporizada y espuma de leche?",
        "options": [
            "Ristretto",
            "Cappuccino",
            "Americano",
            "Macchiato"
        ],
        "correct": 1,
        "explanation": "Su nombre alude al color marrón claro de los hábitos de los frailes capuchinos."
    },
    {
        "id": "q_gastronomia_34",
        "category": "gastronomia",
        "question": "¿Qué especia de color amarillo intenso es base fundamental del curry indio?",
        "options": [
            "Pimentón",
            "Cúrcuma",
            "Orégano",
            "Nuez moscada"
        ],
        "correct": 1,
        "explanation": "La cúrcuma pertenece a la misma familia que el jengibre y le otorga al curry su característico color dorado."
    },
    {
        "id": "q_gastronomia_35",
        "category": "gastronomia",
        "question": "¿Cuál es el nombre de la pasta fresca rellena típica de Italia con forma de pequeños cuadraditos o almohadillas?",
        "options": [
            "Fettuccine",
            "Ravioli",
            "Macarrones",
            "Fusilli"
        ],
        "correct": 1,
        "explanation": "Los ravioles pueden rellenarse de ricota y espinaca, carne, calabaza o quesos."
    },
    {
        "id": "q_gastronomia_36",
        "category": "gastronomia",
        "question": "¿Qué famosa golosina sudamericana consiste en dos tapas de masa unidas por dulce de leche y bañadas en chocolate o glaseado?",
        "options": [
            "Brownie",
            "Alfajor",
            "Churro",
            "Medialuna"
        ],
        "correct": 1,
        "explanation": "El alfajor tiene raíces árabes y españolas, pero en Argentina y Uruguay se perfeccionó hasta convertirse en ícono nacional."
    },
    {
        "id": "q_gastronomia_37",
        "category": "gastronomia",
        "question": "¿De qué país es tradicional la \"Feijoada\", un guiso sustancioso de porotos negros con carnes y arroz?",
        "options": [
            "Portugal",
            "Brasil",
            "Colombia",
            "Cuba"
        ],
        "correct": 1,
        "explanation": "La feijoada es el plato nacional de Brasil y tradicionalmente se disfruta los miércoles y sábados con farofa y naranja."
    },
    {
        "id": "q_gastronomia_38",
        "category": "gastronomia",
        "question": "¿Qué salsa verde picante japonesa se sirve habitualmente junto al sushi?",
        "options": [
            "Salsa teriyaki",
            "Wasabi",
            "Sriracha",
            "Pesto"
        ],
        "correct": 1,
        "explanation": "El wasabi real proviene de la raíz de una planta japonesa que crece en arroyos de agua fría y limpia."
    },
    {
        "id": "q_gastronomia_39",
        "category": "gastronomia",
        "question": "¿Qué país es el mayor productor mundial de café en la actualidad?",
        "options": [
            "Colombia",
            "Brasil",
            "Vietnam",
            "Etiopía"
        ],
        "correct": 1,
        "explanation": "Brasil lidera la producción mundial de café desde hace más de 150 años, aportando cerca de un tercio del total global."
    },
    {
        "id": "q_gastronomia_40",
        "category": "gastronomia",
        "question": "¿Cómo se llama el queso fresco típico de las pizzas napolitanas elaborado originalmente con leche de búfala?",
        "options": [
            "Provolone",
            "Mozzarella",
            "Cheddar",
            "Gouda"
        ],
        "correct": 1,
        "explanation": "La Mozzarella di Bufala Campana cuenta con Denominación de Origen Protegida en el sur de Italia."
    },
    {
        "id": "q_gastronomia_41",
        "category": "gastronomia",
        "question": "¿Qué famoso pan dulce en forma de media luna es un clásico infaltable del desayuno en Francia y Argentina?",
        "options": [
            "Brioche",
            "Croissant / Medialuna",
            "Pretzel",
            "Bagel"
        ],
        "correct": 1,
        "explanation": "Aunque todos lo asocian a Francia, el antepasado del croissant (el kipferl) nació en Viena, Austria."
    },
    {
        "id": "q_gastronomia_42",
        "category": "gastronomia",
        "question": "¿Qué sopa fría española de verano se prepara triturando tomate, pepino, pimiento, ajo, pan y aceite de oliva?",
        "options": [
            "Minestrone",
            "Gazpacho",
            "Vichyssoise",
            "Borscht"
        ],
        "correct": 1,
        "explanation": "El gazpacho andaluz es refrescante, nutritivo y se bebe o come bien frío en los días calurosos."
    },
    {
        "id": "q_gastronomia_43",
        "category": "gastronomia",
        "question": "¿Cuál es el plato típico de Venezuela y Colombia hecho con masa de harina de maíz cocida a la plancha y rellena?",
        "options": [
            "Pupusa",
            "Arepa",
            "Tamal",
            "Tostada"
        ],
        "correct": 1,
        "explanation": "Las arepas existen desde tiempos precolombinos y se disfrutan con infinitos rellenos como reina pepiada, queso o carne mechada."
    },
    {
        "id": "q_gastronomia_44",
        "category": "gastronomia",
        "question": "¿Qué famosa torta austriaca de chocolate lleva una fina capa de mermelada de damasco y glaseado brillante?",
        "options": [
            "Selva Negra",
            "Torta Sacher (Sachertorte)",
            "Red Velvet",
            "Opera"
        ],
        "correct": 1,
        "explanation": "Fue creada en 1832 por un joven aprendiz de 16 años, Franz Sacher, en Viena."
    },
    {
        "id": "q_gastronomia_45",
        "category": "gastronomia",
        "question": "¿Qué famoso cóctel cubano sin o con alcohol mezcla menta fresca, lima, azúcar, soda y ron?",
        "options": [
            "Margarita",
            "Mojito",
            "Caipirinha",
            "Daiquiri"
        ],
        "correct": 1,
        "explanation": "El mojito se popularizó mundialmente en La Habana, especialmente en el famoso bar La Bodeguita del Medio."
    },
    {
        "id": "q_gastronomia_46",
        "category": "gastronomia",
        "question": "¿Qué comida rápida estadounidense toma su nombre de la ciudad alemana de Hamburgo?",
        "options": [
            "Hot Dog",
            "Hamburguesa",
            "Nuggets",
            "Donut"
        ],
        "correct": 1,
        "explanation": "Los inmigrantes alemanes llevaron el \"filete estilo Hamburgo\" a Estados Unidos, donde alguien tuvo la genial idea de ponerlo entre dos panes."
    },
    {
        "id": "q_gastronomia_47",
        "category": "gastronomia",
        "question": "¿Cuál es el ingrediente principal del clásico plato suizo \"Fondue\" tradicional?",
        "options": [
            "Chocolate amargo únicamente",
            "Queso derretido con vino blanco",
            "Crema de leche con pimienta",
            "Manteca con hierbas"
        ],
        "correct": 1,
        "explanation": "La fondue clásica mezcla quesos suizos como Gruyère y Emmental derretidos en un caquelon para mojar trozos de pan."
    },
    {
        "id": "q_gastronomia_48",
        "category": "gastronomia",
        "question": "¿Qué famosa galleta redonda con centro de crema blanca se promociona con el ritual \"girá, lamé y mojá\"?",
        "options": [
            "Chips Ahoy",
            "Oreo",
            "Chocolinas",
            "Digestive"
        ],
        "correct": 1,
        "explanation": "Lanzada en 1912 en Nueva York, Oreo es la galleta envasada más vendida del mundo."
    },
    {
        "id": "q_gastronomia_49",
        "category": "gastronomia",
        "question": "¿Qué país es famoso por el \"Kimchi\", un plato tradicional de repollo fermentado y picante?",
        "options": [
            "Japón",
            "Corea del Sur",
            "Tailandia",
            "China"
        ],
        "correct": 1,
        "explanation": "El kimchi es un alimento probiótico esencial de la mesa coreana y existen cientos de variedades regionales."
    },
    {
        "id": "q_gastronomia_50",
        "category": "gastronomia",
        "question": "¿Qué corte clásico del asado argentino se caracteriza por ser una tira larga con huesitos cortados transversalmente?",
        "options": [
            "Vacío",
            "Asado de tira",
            "Bife de chorizo",
            "Entraña"
        ],
        "correct": 1,
        "explanation": "El asado de tira es uno de los cortes infaltables de la parrilla rioplatense gracias al sabor que aporta el hueso."
    }
];
