// ==========================================================================
// TRIVIA FANA - CLUB ATLÉTICO SAN LORENZO DE ALMAGRO
// ==========================================================================

registerClub({
    id: 'sanlorenzo',
    name: 'San Lorenzo',
    shortName: 'CASLA',
    nickname: 'El Ciclón',
    founded: 1908,
    stadium: 'Nuevo Gasómetro',
    colors: {
        primary: '#1d3575',
        secondary: '#c8102e',
        accent: '#ef4444',
        headerBg: '#16285a',
        cardBg: '#101834',
        cardBorder: '#c8102e',
        textOnPrimary: '#ffffff',
        gradient: 'linear-gradient(135deg, #1d3575 0%, #c8102e 100%)'
    },
    kits: [
        {
            id: 'titular',
            label: 'Titular',
            primary: '#1d3575',
            secondary: '#c8102e',
            textColor: '#ffffff',
            gradient: 'linear-gradient(135deg, #1d3575 0%, #c8102e 100%)',
            stripeBg: 'repeating-linear-gradient(90deg, #1d3575 0px, #1d3575 10px, #c8102e 10px, #c8102e 20px)'
        },
        {
            id: 'suplente',
            label: 'Suplente',
            primary: '#ffffff',
            secondary: '#1d3575',
            textColor: '#1d3575',
            gradient: 'linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%)',
            stripeBg: 'linear-gradient(180deg, #ffffff 40%, #1d3575 40%, #1d3575 50%, #c8102e 50%, #c8102e 60%, #ffffff 60%)'
        },
        {
            id: 'tercera',
            label: 'Alternativa',
            primary: '#c8102e',
            secondary: '#1d3575',
            textColor: '#ffffff',
            gradient: 'linear-gradient(135deg, #c8102e 0%, #881337 100%)',
            stripeBg: 'linear-gradient(135deg, #c8102e 70%, #1d3575 70%)'
        },
        {
            id: 'especial',
            label: 'Especial',
            primary: '#0f172a',
            secondary: '#c8102e',
            textColor: '#f8fafc',
            gradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
            stripeBg: 'repeating-linear-gradient(90deg, #0f172a 0px, #0f172a 10px, #c8102e 10px, #c8102e 20px)'
        }
    ],
    crestSvg: `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="slClip"><path d="M10 10 H54 V34 C54 48 32 58 32 58 C32 58 10 48 10 34 Z"/></clipPath></defs><path d="M10 10 H54 V34 C54 48 32 58 32 58 C32 58 10 48 10 34 Z" fill="#1d3575" stroke="#ffffff" stroke-width="3.5"/><g clip-path="url(#slClip)"><rect x="18" y="10" width="9" height="48" fill="#c8102e"/><rect x="37" y="10" width="9" height="48" fill="#c8102e"/></g><circle cx="32" cy="31" r="11" fill="#0f172a" stroke="#ffffff" stroke-width="2"/><text x="32" y="34.5" text-anchor="middle" font-size="7.5" font-weight="900" fill="#ffffff" font-family="sans-serif">CASLA</text></svg>`,
    questions: [
        // HISTORIA Y TÍTULOS (5)
        {
            id: 'sl_hist_1',
            category: 'historia',
            difficulty: 'facil',
            question: '¿Qué sacerdote salesiano ayudó a los jóvenes fundadores de San Lorenzo el 1 de abril de 1908?',
            options: ['Padre Lorenzo Massa', 'Padre Juan Bosco', 'Padre Jorge Bergoglio', 'Padre Carlos Mugica'],
            correct: 0,
            explanation: 'El Padre Lorenzo Massa les cedió el patio del Oratorio San Antonio en Almagro para sacarlos de los peligros de la calle, y el club tomó el nombre en su honor.'
        },
        {
            id: 'sl_hist_2',
            category: 'historia',
            difficulty: 'facil',
            question: '¿En qué año conquistó San Lorenzo su primera Copa Libertadores de América?',
            options: ['2001', '2007', '2014', '2016'],
            correct: 2,
            explanation: 'En agosto de 2014, dirigido por Edgardo Bauza, San Lorenzo venció a Nacional de Paraguay y levantó la Copa Libertadores.'
        },
        {
            id: 'sl_hist_3',
            category: 'historia',
            difficulty: 'media',
            question: '¿Qué equipo de San Lorenzo de 1968 fue el primer campeón invicto en la historia del profesionalismo argentino?',
            options: ['Los Carasucias', 'Los Matadores', 'Los Camboyanos', 'La Cicloneta'],
            correct: 1,
            explanation: '"Los Matadores", dirigidos por el brasileño Tim, ganaron el Metropolitano 1968 de manera invicta venciendo 2-1 a Estudiantes en la final.'
        },
        {
            id: 'sl_hist_4',
            category: 'historia',
            difficulty: 'media',
            question: '¿Cuál fue el primer título internacional oficial de San Lorenzo, ganado en 2001?',
            options: ['Copa Sudamericana', 'Copa Mercosur', 'Copa Conmebol', 'Recopa Sudamericana'],
            correct: 1,
            explanation: 'Bajo la dirección de Manuel Pellegrini, San Lorenzo derrotó por penales a Flamengo en enero de 2002 por la Copa Mercosur 2001.'
        },
        {
            id: 'sl_hist_5',
            category: 'historia',
            difficulty: 'dificil',
            question: '¿Con qué torneo cortó San Lorenzo 21 años sin títulos en Primera División en 1995?',
            options: ['Apertura 1995', 'Clausura 1995', 'Nacional 1994', 'Copa Centenario'],
            correct: 1,
            explanation: 'El 25 de junio de 1995, con Héctor "Bambino" Veira como DT, venció 1-0 a Rosario Central en Arroyito y ganó el Clausura 1995.'
        },

        // ÍDOLOS Y JUGADORES (5)
        {
            id: 'sl_idol_1',
            category: 'idolos',
            difficulty: 'facil',
            question: '¿Quién es el máximo goleador histórico de San Lorenzo con 207 goles oficiales?',
            options: ['Rodolfo Fischer', 'José Sanfilippo', 'Bernardo Romeo', 'Alberto Acosta'],
            correct: 1,
            explanation: '"El Nene" José Sanfilippo anotó 207 goles oficiales en el Ciclón y fue goleador del fútbol argentino cuatro años seguidos (1958–1961).'
        },
        {
            id: 'sl_idol_2',
            category: 'idolos',
            difficulty: 'facil',
            question: '¿Qué enganche es el jugador con más títulos ganados en la historia de San Lorenzo (6 títulos)?',
            options: ['Néstor Gorosito', 'Leandro "Pipi" Romagnoli', 'Walter Erviti', 'Pablo Barrientos'],
            correct: 1,
            explanation: 'El Pipi Romagnoli ganó Clausura 2001, Mercosur 2001, Sudamericana 2002, Torneo Inicial 2013, Libertadores 2014 y Supercopa 2015.'
        },
        {
            id: 'sl_idol_3',
            category: 'idolos',
            difficulty: 'media',
            question: '¿Quién es el futbolista con más presencias oficiales en la historia de San Lorenzo (446 partidos)?',
            options: ['Roberto Telch', 'Sergio "Sapo" Villar', 'Sebastián Torrico', 'Ángel Zubieta'],
            correct: 1,
            explanation: 'El lateral izquierdo Sergio Villar disputó 446 partidos entre 1968 y 1981 y fue campeón de cuatro títulos con el club.'
        },
        {
            id: 'sl_idol_4',
            category: 'idolos',
            difficulty: 'media',
            question: '¿Qué mediocampista ejecutó con frialdad el penal decisivo para ganar la Copa Libertadores 2014?',
            options: ['Juan Mercier', 'Néstor Ortigoza', 'Julio Buffarini', 'Ignacio Piatti'],
            correct: 1,
            explanation: 'Néstor Ortigoza convirtió el penal al minuto 36 ante Nacional de Paraguay para el 1-0 definitivo en el Nuevo Gasómetro.'
        },
        {
            id: 'sl_idol_5',
            category: 'idolos',
            difficulty: 'dificil',
            question: '¿Qué delantero misionero apodado "El Lobo" marcó el gol de oro suplementario en la final del Metropolitano 1968?',
            options: ['Héctor Veira', 'Rodolfo Fischer', 'Carlos Veglio', 'Narciso Doval'],
            correct: 1,
            explanation: 'Rodolfo "El Lobo" Fischer anotó el 2-1 frente a Estudiantes en el estadio Monumental para coronar invictos a Los Matadores.'
        },

        // CLÁSICOS Y PARTIDOS MEMORABLES (5)
        {
            id: 'sl_clas_1',
            category: 'clasicos',
            difficulty: 'facil',
            question: '¿Cuál es el rival histórico de San Lorenzo en el tradicional "Clásico Porteño" / de barrio?',
            options: ['Ferro', 'Huracán', 'Vélez', 'Argentinos Juniors'],
            correct: 1,
            explanation: 'San Lorenzo vs. Huracán es uno de los clásicos barriales más tradicionales y pasionales del fútbol argentino.'
        },
        {
            id: 'sl_clas_2',
            category: 'clasicos',
            difficulty: 'facil',
            question: '¿Quién anotó de cabeza el gol en Rosario para ganar el Clausura 1995 ante Rosario Central?',
            options: ['Claudio Biaggio', 'Esteban "Gallego" González', 'Paulo Silas', 'Oscar Ruggeri'],
            correct: 1,
            explanation: 'El "Gallego" Esteban González conectó de cabeza un centro en el Gigante de Arroyito para sellar el 1-0 inolvidable.'
        },
        {
            id: 'sl_clas_3',
            category: 'clasicos',
            difficulty: 'media',
            question: '¿Contra qué club colombiano ganó San Lorenzo la primera edición de la Copa Sudamericana en 2002?',
            options: ['América de Cali', 'Atlético Nacional', 'Once Caldas', 'Millonarios'],
            correct: 1,
            explanation: 'San Lorenzo goleó 4-0 en Medellín y empató 0-0 en Buenos Aires frente a Atlético Nacional para levantar la Sudamericana 2002.'
        },
        {
            id: 'sl_clas_4',
            category: 'clasicos',
            difficulty: 'media',
            question: '¿Qué arquero fue figura clave con atajadas memorables en Vélez (2013) y en la Libertadores 2014?',
            options: ['Sebastián Saja', 'Sebastián Torrico', 'Agustín Orión', 'Pablo Migliore'],
            correct: 1,
            explanation: 'El "Cóndor" Sebastián Torrico atajó una pelota imposible a Agustín Allione en el último minuto ante Vélez para ganar el Inicial 2013.'
        },
        {
            id: 'sl_clas_5',
            category: 'clasicos',
            difficulty: 'dificil',
            question: '¿Qué recordado partido en la Libertadores 2008 ante River en el Monumental remontó San Lorenzo con 9 jugadores (de 0-2 a 2-2)?',
            options: ['Octavos de final (con doblete de Gonzalo Bergessio)', 'Cuartos de final', 'Fase de grupos', 'Semifinal'],
            correct: 0,
            explanation: 'El 8 de mayo de 2008, por octavos de final y con dos hombres menos, Gonzalo Bergessio marcó dos goles para el 2-2 que clasificó al Ciclón.'
        },

        // ESTADIO Y MÍSTICA (5)
        {
            id: 'sl_mist_1',
            category: 'mistica',
            difficulty: 'facil',
            question: '¿En qué histórica avenida de Boedo estuvo ubicado el mítico "Viejo Gasómetro"?',
            options: ['Avenida Corrientes', 'Avenida La Plata', 'Avenida Rivadavia', 'Avenida San Juan'],
            correct: 1,
            explanation: 'El Viejo Gasómetro estaba en Avenida La Plata 1700, en el barrio de Boedo, tierra santa de la hinchada azulgrana.'
        },
        {
            id: 'sl_mist_2',
            category: 'mistica',
            difficulty: 'facil',
            question: '¿Qué nombre oficial lleva el actual estadio de San Lorenzo ("Nuevo Gasómetro")?',
            options: ['Estadio Lorenzo Massa', 'Estadio Pedro Bidegain', 'Estadio José Sanfilippo', 'Estadio Boedo'],
            correct: 1,
            explanation: 'Inaugurado el 16 de diciembre de 1993, lleva el nombre del ex presidente Pedro Bidegain.'
        },
        {
            id: 'sl_mist_3',
            category: 'mistica',
            difficulty: 'media',
            question: '¿En qué año se jugó el último partido oficial en el Viejo Gasómetro de Avenida La Plata?',
            options: ['1975', '1979', '1982', '1985'],
            correct: 1,
            explanation: 'El 2 de diciembre de 1979 San Lorenzo empató 0-0 frente a Boca en la despedida del Viejo Gasómetro.'
        },
        {
            id: 'sl_mist_4',
            category: 'mistica',
            difficulty: 'media',
            question: '¿Por qué a los hinchas y jugadores de San Lorenzo se los apoda "Cuervos"?',
            options: [
                'Por el color negro de la sotana del Padre Lorenzo Massa',
                'Por una mascota del estadio',
                'Por un club inglés homónimo',
                'Por el nombre de una tribuna'
            ],
            correct: 0,
            explanation: 'El apodo nació en alusión a las sotanas negras que vestía el Padre Lorenzo Massa, fundador espiritual de la institución.'
        },
        {
            id: 'sl_mist_5',
            category: 'mistica',
            difficulty: 'dificil',
            question: '¿Qué histórico equipo de San Lorenzo realizó entre 1946 y 1947 una inolvidable gira por España y Portugal donde goleó 6-1 a la Selección española?',
            options: ['El campeón de 1946 (Farro, Pontoni y Martino)', 'Los Matadores de 1968', 'Los Carasucias de 1964', 'El plantel de 1995'],
            correct: 0,
            explanation: 'El campeón de 1946 (con Farro, Pontoni y Martino) brilló en España goleando a Barcelona, Real Madrid y a la propia selección española.'
        },

        // OJO DE HINCHA / DATOS RAROS (5)
        {
            id: 'sl_dato_1',
            category: 'datos',
            difficulty: 'facil',
            media: {
                type: 'image',
                src: 'assets/media/sanlorenzo_camiseta.svg',
                alt: 'Camiseta a bastones verticales azules y rojos'
            },
            question: '¿De dónde tomó San Lorenzo los colores azul y rojo de su camiseta tradicional?',
            options: [
                'Del manto de María Auxiliadora, patrona del Oratorio San Antonio',
                'De la bandera de Francia',
                'Del uniforme del Barcelona',
                'De un equipo de rugby británico'
            ],
            correct: 0,
            explanation: 'El Padre Lorenzo Massa propuso el azul y el rojo inspirándose en los colores del manto de María Auxiliadora del oratorio salesiano.'
        },
        {
            id: 'sl_dato_2',
            category: 'datos',
            difficulty: 'facil',
            question: '¿Qué personalidad mundialmente famosa es socio e hincha confeso de San Lorenzo desde niño?',
            options: ['El Papa Francisco (Jorge Bergoglio)', 'Lionel Messi', 'Rafael Nadal', 'Carlos Sainz'],
            correct: 0,
            explanation: 'Jorge Mario Bergoglio (Papa Francisco) es socio número 88.235 de San Lorenzo e hincha desde su infancia junto a su padre.'
        },
        {
            id: 'sl_dato_3',
            category: 'datos',
            difficulty: 'media',
            question: '¿Qué récord histórico del profesionalismo argentino consiguió el San Lorenzo de Manuel Pellegrini en 2001?',
            options: [
                '11 victorias consecutivas en Primera División (marca luego igualada a 13)',
                '10 partidos sin goles en contra',
                'Mayor cantidad de empates en un torneo',
                'Más goles de arquero'
            ],
            correct: 0,
            explanation: 'En el Clausura 2001 San Lorenzo encadenó 11 triunfos seguidos en el torneo local (y alcanzó 13 incluyendo el inicio del Apertura).'
        },
        {
            id: 'sl_dato_4',
            category: 'datos',
            difficulty: 'media',
            question: '¿Cómo se llamaba originalmente el grupo de pibes de Almagro que fundó el club antes de conocer al Padre Massa?',
            options: ['Los Forzosos de Almagro', 'Los Guapos de Boedo', 'Los Invencibles del Sur', 'Los Pibes del Oratorio'],
            correct: 0,
            explanation: 'Los jóvenes liderados por Federico Monti y Antonio Scaramusso se hacían llamar "Los Forzosos de Almagro".'
        },
        {
            id: 'sl_dato_5',
            category: 'datos',
            difficulty: 'dificil',
            question: '¿Cuál es el nombre que recibió el equipo juvenil de San Lorenzo en 1964 por su juego vistoso y atrevido?',
            options: ['Los Carasucias', 'Los Bambinos', 'Los Forzosos', 'Los Invictos'],
            correct: 0,
            explanation: '"Los Carasucias" de 1964 (Veira, Doval, Areán, Casa y Telch) marcaron una época por su fútbol ofensivo y desfachatado.'
        }
    ]
});
