// ==========================================================================
// TRIVIA FANA - RACING CLUB
// ==========================================================================

registerClub({
    id: 'racing',
    name: 'Racing Club',
    shortName: 'Racing',
    nickname: 'La Academia',
    founded: 1903,
    stadium: 'El Cilindro',
    colors: {
        primary: '#009fe3',
        secondary: '#ffffff',
        accent: '#38bdf8',
        headerBg: '#0284c7',
        cardBg: '#072235',
        cardBorder: '#38bdf8',
        textOnPrimary: '#ffffff',
        gradient: 'linear-gradient(135deg, #009fe3 0%, #0369a1 100%)'
    },
    kits: [
        {
            id: 'titular',
            label: 'Titular',
            primary: '#009fe3',
            secondary: '#ffffff',
            textColor: '#ffffff',
            gradient: 'linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)',
            stripeBg: 'repeating-linear-gradient(90deg, #38bdf8 0px, #38bdf8 10px, #ffffff 10px, #ffffff 20px)'
        },
        {
            id: 'suplente',
            label: 'Suplente',
            primary: '#0f172a',
            secondary: '#38bdf8',
            textColor: '#38bdf8',
            gradient: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)',
            stripeBg: 'repeating-linear-gradient(90deg, #0f172a 0px, #0f172a 10px, #38bdf8 10px, #38bdf8 20px)'
        },
        {
            id: 'tercera',
            label: 'Alternativa',
            primary: '#ffffff',
            secondary: '#0284c7',
            textColor: '#0369a1',
            gradient: 'linear-gradient(135deg, #ffffff 0%, #e0f2fe 100%)',
            stripeBg: 'linear-gradient(135deg, #ffffff 70%, #0284c7 70%)'
        },
        {
            id: 'especial',
            label: 'Especial',
            primary: '#164e63',
            secondary: '#fde047',
            textColor: '#fef08a',
            gradient: 'linear-gradient(135deg, #164e63 0%, #083344 100%)',
            stripeBg: 'repeating-linear-gradient(90deg, #164e63 0px, #164e63 10px, #38bdf8 10px, #38bdf8 20px)'
        }
    ],
    crestSvg: `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="rcClip"><path d="M10 10 H54 V34 C54 48 32 58 32 58 C32 58 10 48 10 34 Z"/></clipPath></defs><path d="M10 10 H54 V34 C54 48 32 58 32 58 C32 58 10 48 10 34 Z" fill="#ffffff" stroke="#009fe3" stroke-width="4"/><g clip-path="url(#rcClip)"><rect x="12" y="10" width="8" height="48" fill="#38bdf8"/><rect x="28" y="10" width="8" height="48" fill="#38bdf8"/><rect x="44" y="10" width="8" height="48" fill="#38bdf8"/></g><rect x="12" y="24" width="40" height="14" fill="#0c4a6e" opacity="0.92"/><text x="32" y="34" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffffff" font-family="sans-serif">RACING</text></svg>`,
    questions: [
        // HISTORIA Y TÍTULOS (5)
        {
            id: 'rac_hist_1',
            category: 'historia',
            difficulty: 'facil',
            question: '¿En qué año se fundó Racing Club en Avellaneda (entonces Barracas al Sud)?',
            options: ['1901', '1903', '1905', '1908'],
            correct: 1,
            explanation: 'Racing Club se fundó el 25 de marzo de 1903, siendo el primero de los cinco grandes en nacer como club estrictamente futbolístico.'
        },
        {
            id: 'rac_hist_2',
            category: 'historia',
            difficulty: 'facil',
            question: '¿Qué hito histórico logró Racing Club en 1967 tras vencer al Celtic de Escocia?',
            options: [
                'Ser el primer club argentino campeón del mundo',
                'Ganar su tercera Libertadores seguida',
                'Ganar la Copa Sudamericana',
                'Jugar 50 partidos invicto en Europa'
            ],
            correct: 0,
            explanation: 'El 4 de noviembre de 1967, en Montevideo, Racing se convirtió en el primer campeón mundial argentino al conquistar la Copa Intercontinental.'
        },
        {
            id: 'rac_hist_3',
            category: 'historia',
            difficulty: 'media',
            question: '¿Por qué proeza de 1949, 1950 y 1951 es recordado Racing en el profesionalismo argentino?',
            options: [
                'Fue el primer tricampeón consecutivo del profesionalismo',
                'Ganó tres Copas Argentina seguidas',
                'No perdió ningún clásico en 10 años',
                'Logró tres ascensos al hilo'
            ],
            correct: 0,
            explanation: 'Con Guillermo Stábile como técnico y figuras como Llamil Simes y Tucho Méndez, Racing fue el primer tricampeón profesional (1949–1951).'
        },
        {
            id: 'rac_hist_4',
            category: 'historia',
            difficulty: 'media',
            question: '¿Qué DT encabezó el Apertura 2001 que cortó 35 años sin títulos locales con la frase "Paso a paso"?',
            options: ['Gustavo Costas', 'Reinaldo "Mostaza" Merlo', 'Diego Cocca', 'Alfio Basile'],
            correct: 1,
            explanation: 'Mostaza Merlo condujo a la Academia al título del Apertura 2001, consagrándose en cancha de Vélez el 27 de diciembre.'
        },
        {
            id: 'rac_hist_5',
            category: 'historia',
            difficulty: 'dificil',
            question: '¿Cuántos campeonatos de Primera División consecutivos ganó Racing en el amateurismo (1913–1919), récord absoluto de "La Academia"?',
            options: ['5 seguidos', '6 seguidos', '7 seguidos', '8 seguidos'],
            correct: 2,
            explanation: 'Racing logró un heptacampeonato irrepetible entre 1913 y 1919, hazaña que dio origen al apodo de "La Academia".'
        },

        // ÍDOLOS Y JUGADORES (5)
        {
            id: 'rac_idol_1',
            category: 'idolos',
            difficulty: 'facil',
            question: '¿Quién anotó el inolvidable zurdazo desde afuera del área ante Celtic en la final de 1967?',
            options: ['Humberto Maschio', 'Juan Carlos "Chango" Cárdenas', 'Norberto Raffo', 'Roberto Perfumo'],
            correct: 1,
            explanation: 'El "Chango" Cárdenas clavó un remate histórico al ángulo de Ronnie Simpson para el 1-0 definitivo en el Centenario de Montevideo.'
        },
        {
            id: 'rac_idol_2',
            category: 'idolos',
            difficulty: 'facil',
            question: '¿Qué ídolo volvió de Europa en 2014 para ser campeón ese mismo año tras haber ganado también el Apertura 2001?',
            options: ['Lisandro López', 'Diego Milito', 'Maxi Moralez', 'Rodrigo De Paul'],
            correct: 1,
            explanation: 'Diego "El Príncipe" Milito regresó en 2014 y lideró al equipo de Diego Cocca al título del Torneo Transición 2014.'
        },
        {
            id: 'rac_idol_3',
            category: 'idolos',
            difficulty: 'media',
            question: '¿Qué emblemático puntero derecho de Racing fue conocido como "El Loco" y "El dueño de la raya"?',
            options: ['Oreste Omar Corbatta', 'Rubén Paz', 'Enrique Wolff', 'Evaristo Barrera'],
            correct: 0,
            explanation: 'Oreste Omar Corbatta fue uno de los mejores wing derechos de la historia argentina, campeón con Racing en 1958 y 1961.'
        },
        {
            id: 'rac_idol_4',
            category: 'idolos',
            difficulty: 'media',
            question: '¿Qué delantero y capitán ganó la Superliga 2018-19 siendo goleador del torneo con 17 tantos?',
            options: ['Lautaro Martínez', 'Lisandro López', 'Darío Cvitanich', 'Gustavo Bou'],
            correct: 1,
            explanation: '"Licha" Lisandro López fue el máximo artillero y gran bandera del Racing campeón de Eduardo Coudet.'
        },
        {
            id: 'rac_idol_5',
            category: 'idolos',
            difficulty: 'dificil',
            question: '¿Qué símbolo del club ganó la Supercopa 1988 como jugador y la Copa Sudamericana 2024 como entrenador?',
            options: ['Néstor Fabbri', 'Gustavo Costas', 'Claudio Úbeda', 'Ubaldo Fillol'],
            correct: 1,
            explanation: 'Gustavo Costas, hincha y referente histórico de Racing, levantó la Supercopa 88 en la cancha y la Sudamericana 2024 desde el banco.'
        },

        // CLÁSICOS Y PARTIDOS MEMORABLES (5)
        {
            id: 'rac_clas_1',
            category: 'clasicos',
            difficulty: 'facil',
            question: '¿Contra qué club brasileño ganó Racing tanto la Supercopa 1988 como la Copa Sudamericana 2024?',
            options: ['Flamengo', 'Cruzeiro', 'Atlético Mineiro', 'Palmeiras'],
            correct: 1,
            explanation: 'Cruzeiro fue el rival derrotado por Racing en ambas finales internacionales: 1988 (en Belo Horizonte) y 2024 (3-1 en Asunción).'
        },
        {
            id: 'rac_clas_2',
            category: 'clasicos',
            difficulty: 'facil',
            question: '¿A qué equipo uruguayo venció Racing en la final de la Copa Libertadores 1967?',
            options: ['Peñarol', 'Nacional', 'Danubio', 'Wanderers'],
            correct: 1,
            explanation: 'Tras dos empates 0-0, Racing derrotó 2-1 a Nacional de Montevideo en el desempate jugado en Santiago de Chile.'
        },
        {
            id: 'rac_clas_3',
            category: 'clasicos',
            difficulty: 'media',
            question: '¿Qué técnico dirigía al histórico "Equipo de José" que estuvo 39 partidos invicto entre 1966 y 1967?',
            options: ['Juan José Pizzuti', 'José Dellacha', 'Guillermo Stábile', 'Carlos Cavagnaro'],
            correct: 0,
            explanation: 'Juan José Pizzuti armó el célebre "Equipo de José", campeón de Argentina, de América y del Mundo.'
        },
        {
            id: 'rac_clas_4',
            category: 'clasicos',
            difficulty: 'media',
            question: '¿Quién marcó el gol de cabeza de Racing en el recordado empate 1-1 ante Vélez en 2001 que selló el campeonato?',
            options: ['Maximiliano Estévez', 'Gabriel Loeschbor', 'Diego Milito', 'Gustavo Barros Schelotto'],
            correct: 1,
            explanation: 'El defensor Gabriel Loeschbor anotó de cabeza en Liniers el 27 de diciembre de 2001 para desatar el festejo académico.'
        },
        {
            id: 'rac_clas_5',
            category: 'clasicos',
            difficulty: 'dificil',
            question: '¿En qué recordado clásico de 2020 Racing venció 1-0 a Independiente jugando con 9 hombres durante todo el segundo tiempo?',
            options: ['Con gol de Marcelo Díaz', 'Con gol de Lisandro López', 'Con gol de Matías Zaracho', 'Con gol de Darío Cvitanich'],
            correct: 0,
            explanation: 'El 9 de febrero de 2020 en el Cilindro, con dos expulsados (Arias y Sigali), el chileno Marcelo "Chelo" Díaz marcó el 1-0 a los 86 minutos.'
        },

        // ESTADIO Y MÍSTICA (5)
        {
            id: 'rac_mist_1',
            category: 'mistica',
            difficulty: 'facil',
            media: {
                type: 'image',
                src: 'assets/media/racing_cilindro.svg',
                alt: 'Silueta circular del Estadio Presidente Perón'
            },
            question: 'Esta silueta circular corresponde al Estadio Presidente Perón ("El Cilindro"). ¿En qué año fue inaugurado?',
            options: ['1938', '1945', '1950', '1958'],
            correct: 2,
            explanation: 'El Cilindro de Avellaneda fue inaugurado el 3 de septiembre de 1950 con un triunfo 1-0 sobre Vélez Sarsfield.'
        },
        {
            id: 'rac_mist_2',
            category: 'mistica',
            difficulty: 'facil',
            question: '¿Qué símbolo femenino tan querido da su nombre al predio de fútbol juvenil de Racing Club?',
            options: ['Tita Mattiussi', 'Elisa de Avellaneda', 'Juana Azurduy', 'Rosa Pizzuti'],
            correct: 0,
            explanation: 'Elena Margarita "Tita" Mattiussi dedicó toda su vida a cuidar la pensión y la ropa de los juveniles, y hoy el predio lleva su nombre.'
        },
        {
            id: 'rac_mist_3',
            category: 'mistica',
            difficulty: 'media',
            question: '¿En honor a qué acontecimiento adoptó Racing en 1910 su definitiva camiseta a bastones celestes y blancos?',
            options: [
                'El Centenario de la Revolución de Mayo (25 de Mayo de 1910)',
                'El ascenso a Primera División',
                'La visita de un club inglés',
                'La fundación de Avellaneda'
            ],
            correct: 0,
            explanation: 'Luego de probar varios diseños (entre ellos azul con raya horizontal y rosa), en 1910 adoptó los colores patrios por el Centenario.'
        },
        {
            id: 'rac_mist_4',
            category: 'mistica',
            difficulty: 'media',
            question: '¿Cuál es el histórico lema de la hinchada académica respecto a la cancha de su rival?',
            options: [
                'Llenar las dos canchas el mismo día',
                'La Guardia Imperial',
                'El Día del Hincha de Racing (7 de marzo)',
                'El Cilindro Mágico'
            ],
            correct: 2,
            explanation: 'Cada 7 de marzo se celebra el Día del Hincha de Racing en recuerdo de 1999, cuando la gente llenó el estadio pese a la quiebra sin partido programado.'
        },
        {
            id: 'rac_mist_5',
            category: 'mistica',
            difficulty: 'dificil',
            question: '¿Qué futbolista anotó el primer gol oficial en la inauguración del Cilindro de Avellaneda en 1950?',
            options: ['Norberto Méndez', 'Llamil Simes', 'Rubén Bravo', 'Ezra Sued'],
            correct: 1,
            explanation: 'El cordobés Llamil Simes marcó el único tanto del 1-0 frente a Vélez en la inauguración del estadio.'
        },

        // OJO DE HINCHA / DATOS RAROS (5)
        {
            id: 'rac_dato_1',
            category: 'datos',
            difficulty: 'facil',
            question: '¿De dónde tomó Germán Vidaillac el nombre "Racing" para bautizar al club en 1903?',
            options: [
                'De una revista francesa de automovilismo llamada Racing',
                'De un club inglés llamado Racing FC',
                'De un caballo de carreras',
                'De un equipo de remo de Tigre'
            ],
            correct: 0,
            explanation: 'Germán Vidaillac llevó una revista francesa de deportes mecánicos que decía "Racing" en su portada, y la propuesta fue aprobada.'
        },
        {
            id: 'rac_dato_2',
            category: 'datos',
            difficulty: 'media',
            question: '¿Qué récord histórico del fútbol argentino ostenta Racing en la Copa Libertadores de 1967 en cuanto a partidos jugados?',
            options: [
                'Disputó 20 partidos, la campaña más larga de un campeón',
                'No recibió goles de visitante',
                'Ganó todos los partidos por 3 goles',
                'Usó solo 11 jugadores en toda la copa'
            ],
            correct: 0,
            explanation: 'En el formato extenso de 1967 Racing disputó 20 partidos para consagrarse campeón por primera vez.'
        },
        {
            id: 'rac_dato_3',
            category: 'datos',
            difficulty: 'media',
            question: '¿Qué jugador de Racing tiene el récord de haber sido el último argentino en ganar el Mundial de Qatar 2022 surgido de las inferiores académicas?',
            options: ['Rodrigo De Paul y Lautaro Martínez', 'Solo Diego Milito', 'Ángel Di María', 'Julián Álvarez'],
            correct: 0,
            explanation: 'Tanto Rodrigo De Paul como Lautaro Martínez (y Marcos Acuña con paso previo por el club) fueron formados o consagrados en Avellaneda.'
        },
        {
            id: 'rac_dato_4',
            category: 'datos',
            difficulty: 'facil',
            question: '¿Qué estadio tiene una calle oficial que lleva el nombre "Mozart y Corbatta"?',
            options: ['El Cilindro de Avellaneda', 'La Bombonera', 'El Monumental', 'El Nuevo Gasómetro'],
            correct: 0,
            explanation: 'La esquina emblemática de acceso al Estadio Presidente Perón combina el nombre del compositor con el de Oreste Omar Corbatta.'
        },
        {
            id: 'rac_dato_5',
            category: 'datos',
            difficulty: 'dificil',
            question: '¿Qué camiseta alternativa curiosa usó Racing en 1904 antes de definir sus colores definitivos?',
            options: ['Color salmón/rosa con cuello blanco', 'Verde a cuadros', 'Naranja completo', 'Violeta y negro'],
            correct: 0,
            explanation: 'Entre sus primeros modelos de 1904 Racing utilizó una casaca rosa (luego sustituida por celeste y rosa a cuadros y finalmente albiceleste en 1910).'
        }
    ]
});
