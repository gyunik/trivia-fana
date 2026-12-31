// ==========================================================================
// TRIVIA FANA - CLUB ATLÉTICO INDEPENDIENTE
// ==========================================================================

registerClub({
    id: 'independiente',
    name: 'Independiente',
    shortName: 'CAI',
    nickname: 'El Rojo',
    founded: 1905,
    stadium: 'Libertadores de América',
    colors: {
        primary: '#cc0000',
        secondary: '#ffffff',
        accent: '#f87171',
        headerBg: '#a60000',
        cardBg: '#2b0909',
        cardBorder: '#f87171',
        textOnPrimary: '#ffffff',
        gradient: 'linear-gradient(135deg, #cc0000 0%, #7f1d1d 100%)'
    },
    kits: [
        {
            id: 'titular',
            label: 'Titular',
            primary: '#cc0000',
            secondary: '#ffffff',
            textColor: '#ffffff',
            gradient: 'linear-gradient(135deg, #cc0000 0%, #991b1b 100%)',
            stripeBg: 'linear-gradient(135deg, #cc0000 75%, #ffffff 75%)'
        },
        {
            id: 'suplente',
            label: 'Suplente',
            primary: '#ffffff',
            secondary: '#cc0000',
            textColor: '#991b1b',
            gradient: 'linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%)',
            stripeBg: 'linear-gradient(135deg, #ffffff 75%, #cc0000 75%)'
        },
        {
            id: 'tercera',
            label: 'Alternativa',
            primary: '#1e3a8a',
            secondary: '#ffffff',
            textColor: '#ffffff',
            gradient: 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)',
            stripeBg: 'linear-gradient(135deg, #1e3a8a 75%, #cc0000 75%)'
        },
        {
            id: 'especial',
            label: 'Especial',
            primary: '#111827',
            secondary: '#ef4444',
            textColor: '#fca5a5',
            gradient: 'linear-gradient(135deg, #111827 0%, #450a0a 100%)',
            stripeBg: 'linear-gradient(135deg, #111827 75%, #ef4444 75%)'
        }
    ],
    crestSvg: `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><path d="M10 10 H54 V34 C54 48 32 58 32 58 C32 58 10 48 10 34 Z" fill="#cc0000" stroke="#ffffff" stroke-width="4"/><polygon points="12,12 32,12 12,32" fill="#ffffff" opacity="0.22"/><text x="32" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff" font-family="sans-serif">CAI</text></svg>`,
    questions: [
        // HISTORIA Y TÍTULOS (5)
        {
            id: 'ind_hist_1',
            category: 'historia',
            difficulty: 'facil',
            question: '¿Cuál es el apodo internacional más famoso de Independiente por sus conquistas continentales?',
            options: ['La Academia', 'El Rey de Copas', 'El Ciclón', 'El Decano'],
            correct: 1,
            explanation: 'Independiente es mundialmente reconocido como el "Rey de Copas" por sus 7 Copas Libertadores y 18 títulos internacionales.'
        },
        {
            id: 'ind_hist_2',
            category: 'historia',
            difficulty: 'facil',
            media: {
                type: 'image',
                src: 'assets/media/independiente_copas.svg',
                alt: 'Silueta de siete Copas Libertadores'
            },
            question: 'Independiente es el máximo ganador de la Copa Libertadores con 7 títulos. ¿En qué período ganó 4 de ellas de manera consecutiva?',
            options: ['1964–1967', '1972–1975', '1981–1984', '1977–1980'],
            correct: 1,
            explanation: 'El Rojo logró una marca única e irrepetible al ganar cuatro Copas Libertadores seguidas: 1972, 1973, 1974 y 1975.'
        },
        {
            id: 'ind_hist_3',
            category: 'historia',
            difficulty: 'media',
            question: '¿En qué año fue la asamblea fundacional oficial del Club Atlético Independiente?',
            options: ['1901', '1903', '1905', '1908'],
            correct: 2,
            explanation: 'Aunque la reunión inicial ocurrió el 4 de agosto de 1904, la fundación oficial se fijó el 1 de enero de 1905 con Arístides Langone como primer presidente.'
        },
        {
            id: 'ind_hist_4',
            category: 'historia',
            difficulty: 'media',
            question: '¿Contra qué dos gigantes europeos ganó Independiente sus dos Copas Intercontinentales (1973 y 1984)?',
            options: ['AC Milan y Bayern Múnich', 'Juventus y Liverpool', 'Ajax y Nottingham Forest', 'Inter y Real Madrid'],
            correct: 1,
            explanation: 'Independiente venció 1-0 a la Juventus en Roma (1973, gol de Bochini) y 1-0 al Liverpool en Tokio (1984, gol de Percudani).'
        },
        {
            id: 'ind_hist_5',
            category: 'historia',
            difficulty: 'dificil',
            question: '¿Contra qué equipo brasileño se consagró campeón Independiente de la Copa Sudamericana 2017 en el Maracanã?',
            options: ['Goiás', 'Flamengo', 'São Paulo', 'Chapecoense'],
            correct: 1,
            explanation: 'Tras ganar 2-1 en Avellaneda, el equipo dirigido por Ariel Holan empató 1-1 frente a Flamengo en el Maracanã con gol de penal de Ezequiel Barco.'
        },

        // ÍDOLOS Y JUGADORES (5)
        {
            id: 'ind_idol_1',
            category: 'idolos',
            difficulty: 'facil',
            question: '¿Quién es el máximo ídolo de la historia de Independiente, dueño del récord de 714 partidos jugando siempre en el club?',
            options: ['Daniel Bertoni', 'Ricardo Enrique Bochini', 'Jorge Burruchaga', 'Arsenio Erico'],
            correct: 1,
            explanation: 'El "Bocha" Bochini debutó en 1972 y jugó toda su carrera hasta 1991 en Independiente, ganando 4 Libertadores y 2 Intercontinentales.'
        },
        {
            id: 'ind_idol_2',
            category: 'idolos',
            difficulty: 'facil',
            question: '¿Qué delantero paraguayo que brilló en Independiente es el máximo goleador histórico de la Primera División argentina?',
            options: ['Arsenio Erico', 'Vicente de la Mata', 'Antonio Sastre', 'Ernesto Grillo'],
            correct: 0,
            explanation: 'Arsenio Erico ("El Saltarín Rojo") convirtió 295 goles oficiales en la Primera División argentina vistiendo la camiseta de Independiente.'
        },
        {
            id: 'ind_idol_3',
            category: 'idolos',
            difficulty: 'media',
            question: '¿Qué ídolo ganó la Libertadores 1972 como jugador y luego la Libertadores e Intercontinental 1984 como director técnico?',
            options: ['Roberto Ferreiro', 'José Omar Pastoriza', 'Pedro Dellacha', 'Manuel Giúdice'],
            correct: 1,
            explanation: 'El "Pato" José Omar Pastoriza fue referente en el campo y luego artífice desde el banco del equipo campeón de América y del mundo en 1984.'
        },
        {
            id: 'ind_idol_4',
            category: 'idolos',
            difficulty: 'media',
            question: '¿Qué delantero surgido de las inferiores debutó en Primera con apenas 15 años y 1 mes en 2003, siendo el más joven del profesionalismo argentino?',
            options: ['Gabriel Milito', 'Esteban Cambiasso', 'Sergio "Kun" Agüero', 'Diego Forlán'],
            correct: 2,
            explanation: 'El Kun Agüero debutó el 5 de julio de 2003 ante San Lorenzo con 15 años, 1 mes y 3 días, superando la marca de Diego Maradona.'
        },
        {
            id: 'ind_idol_5',
            category: 'idolos',
            difficulty: 'dificil',
            question: '¿Quién asistió en una pared memorable a Ricardo Bochini para el gol ante Juventus en Roma en 1973?',
            options: ['Eduardo Maglioni', 'Daniel Bertoni', 'Agustín Balbuena', 'Alejandro Semenewicz'],
            correct: 1,
            explanation: 'Daniel Bertoni y Bochini tiraron una pared perfecta a los 80 minutos para que el Bocha definiera por arriba de Dino Zoff.'
        },

        // CLÁSICOS Y PARTIDOS MEMORABLES (5)
        {
            id: 'ind_clas_1',
            category: 'clasicos',
            difficulty: 'facil',
            question: '¿Cómo se denomina el clásico que disputan Independiente y Racing Club?',
            options: ['Superclásico', 'Clásico de Avellaneda', 'Clásico del Sur', 'Clásico Porteño'],
            correct: 1,
            explanation: 'El Clásico de Avellaneda enfrenta a dos clubes gigantes cuyos estadios están separados por apenas unos 300 metros.'
        },
        {
            id: 'ind_clas_2',
            category: 'clasicos',
            difficulty: 'facil',
            question: '¿Qué jugador convirtió el gol de la victoria 1-0 frente al Liverpool en la final Intercontinental de 1984?',
            options: ['Jorge Burruchaga', 'José Percudani', 'Ricardo Giusti', 'Alejandro Barberón'],
            correct: 1,
            explanation: '"Mandinga" José Percudani anotó a los 6 minutos del primer tiempo tras un pase largo de Claudio Marangoni.'
        },
        {
            id: 'ind_clas_3',
            category: 'clasicos',
            difficulty: 'media',
            question: '¿Contra qué equipo cordobés logró Independiente la épica hazaña de empatar 2-2 con 8 jugadores en la final del Nacional 1977 (jugada en enero de 1978)?',
            options: ['Belgrano', 'Instituto', 'Talleres', 'Racing de Córdoba'],
            correct: 2,
            explanation: 'Tras tres expulsiones (Trossero, Galván y Larrosa), Bochini marcó el 2-2 cerca del final para darle a Independiente el título por goles de visitante.'
        },
        {
            id: 'ind_clas_4',
            category: 'clasicos',
            difficulty: 'media',
            question: '¿Cuál fue el rival brasileño al que Independiente venció en la final de la Copa Libertadores 1984?',
            options: ['Flamengo', 'Grêmio', 'Cruzeiro', 'Internacional'],
            correct: 1,
            explanation: 'Independiente ganó 1-0 en Porto Alegre con gol de Jorge Burruchaga y empató 0-0 en Avellaneda para alzar su séptima Libertadores.'
        },
        {
            id: 'ind_clas_5',
            category: 'clasicos',
            difficulty: 'dificil',
            question: '¿Contra qué club uruguayo consiguió Independiente en 1964 la primera Copa Libertadores para el fútbol argentino?',
            options: ['Peñarol', 'Nacional', 'Cerro', 'Defensor'],
            correct: 1,
            explanation: 'Independiente empató 0-0 en Montevideo y venció 1-0 a Nacional en Avellaneda con gol de Mario Rodríguez.'
        },

        // ESTADIO Y MÍSTICA (5)
        {
            id: 'ind_mist_1',
            category: 'mistica',
            difficulty: 'facil',
            question: '¿Cómo se llamaba popularmente el antiguo estadio de Independiente antes de la reconstrucción inaugurada en 2009?',
            options: ['El Cilindro', 'La Doble Visera', 'El Gasómetro', 'La Fortaleza'],
            correct: 1,
            explanation: '"La Doble Visera" fue inaugurada en 1928 como el primer estadio de cemento de Sudamérica y dio paso al actual Libertadores de América.'
        },
        {
            id: 'ind_mist_2',
            category: 'mistica',
            difficulty: 'facil',
            question: '¿Qué nombre oficial lleva actualmente el estadio de Independiente en Avellaneda?',
            options: [
                'Libertadores de América - Ricardo Enrique Bochini',
                'Estadio Arsenio Erico',
                'Estadio José Omar Pastoriza',
                'Estadio Rey de Copas'
            ],
            correct: 0,
            explanation: 'En diciembre de 2021 el Estadio Libertadores de América sumó oficialmente el nombre de Ricardo Enrique Bochini.'
        },
        {
            id: 'ind_mist_3',
            category: 'mistica',
            difficulty: 'media',
            question: '¿De qué equipo inglés se inspiró Independiente en 1908 para adoptar su camiseta roja?',
            options: ['Arsenal', 'Manchester United', 'Nottingham Forest', 'Liverpool'],
            correct: 2,
            explanation: 'El presidente Arístides Langone quedó maravillado con las camisetas rojas del Nottingham Forest tras su gira por Buenos Aires en 1905.'
        },
        {
            id: 'ind_mist_4',
            category: 'mistica',
            difficulty: 'media',
            question: '¿De qué color fue la primera camiseta original de Independiente en 1905 antes de pasarse al rojo?',
            options: ['Blanca con un bolsillo azul marino', 'Negra y amarilla', 'Verde y blanca', 'Celeste completa'],
            correct: 0,
            explanation: 'Entre 1905 y 1908 Independiente vistió camiseta blanca con un escudo/bolsillo azul oscuro con la cruz de San Andrés, diseño que aún inspira modelos alternativos.'
        },
        {
            id: 'ind_mist_5',
            category: 'mistica',
            difficulty: 'dificil',
            question: '¿Qué característico gesto hacía el plantel de Independiente antes de las grandes finales internacionales de los 70?',
            options: ['Saludar con los brazos en alto en el centro de la cancha', 'Salir sin número en la espalda', 'Tirar claveles rojos a la tribuna', 'Hacer una ronda en el área rival'],
            correct: 0,
            explanation: 'El famoso saludo en fila con los brazos en alto mirando a las cuatro tribunas se volvió un ícono místico del Rojo.'
        },

        // OJO DE HINCHA / DATOS RAROS (5)
        {
            id: 'ind_dato_1',
            category: 'datos',
            difficulty: 'facil',
            question: '¿Por qué el club se llamó "Independiente" en su fundación?',
            options: [
                'Porque sus jóvenes fundadores se separaron del club Maipú Banfield al no dejarlos jugar por ser menores',
                'En homenaje al 9 de Julio',
                'Porque no querían afiliarse a ninguna liga',
                'Por una tienda llamada La Independencia'
            ],
            correct: 0,
            explanation: 'Los cadetes de la tienda "A la Ciudad de Londres" se independizaron del Maipú Football Club porque los mayores solo los dejaban mirar y no jugar.'
        },
        {
            id: 'ind_dato_2',
            category: 'datos',
            difficulty: 'media',
            question: '¿Qué récord increíble mantiene Independiente en finales de Copa Libertadores disputadas?',
            options: [
                'Ganó las 7 finales que jugó (100% de efectividad)',
                'Ganó 7 de 9 finales',
                'Nunca jugó un alargue',
                'Ganó todas por penales'
            ],
            correct: 0,
            explanation: 'Independiente jugó 7 finales de Copa Libertadores y ganó absolutamente todas (1964, 65, 72, 73, 74, 75 y 84).'
        },
        {
            id: 'ind_dato_3',
            category: 'datos',
            difficulty: 'media',
            question: '¿En qué año debutó el primer estadio de cemento de Sudamérica ("La Doble Visera") en un empate frente a Peñarol?',
            options: ['1918', '1928', '1938', '1945'],
            correct: 1,
            explanation: 'El 4 de marzo de 1928 Independiente inauguró La Doble Visera igualando 2-2 frente a Peñarol de Uruguay.'
        },
        {
            id: 'ind_dato_4',
            category: 'datos',
            difficulty: 'facil',
            question: '¿Qué distancia aproximada separa los estadios de Independiente y Racing en Avellaneda?',
            options: ['Más de 5 kilómetros', 'Unos 300 metros', '2 kilómetros', 'Están en barrios distintos de CABA'],
            correct: 1,
            explanation: 'Es la menor distancia entre dos estadios de grandes rivales en el mundo: apenas unos 300 metros entre el Libertadores de América y el Cilindro.'
        },
        {
            id: 'ind_dato_5',
            category: 'datos',
            difficulty: 'dificil',
            question: '¿Qué delantero de Independiente marcó un récord mundial en el Metropolitano 1973 al convertir 3 goles en 1 minuto y 51 segundos ante Gimnasia?',
            options: ['Eduardo Maglioni', 'Carlos Bulla', 'Héctor Yazalde', 'Luis Artime'],
            correct: 0,
            explanation: 'Fue en el Metropolitano 1973 (18 de marzo de 1973) frente a Gimnasia: Eduardo Maglioni anotó tres goles en 1 minuto y 51 segundos.'
        }
    ]
});
