// ==========================================================================
// TRIVIA FANA - CLUB ATLÉTICO RIVER PLATE
// ==========================================================================

registerClub({
    id: 'river',
    name: 'River Plate',
    shortName: 'River',
    nickname: 'El Millonario',
    founded: 1901,
    stadium: 'Estadio Monumental',
    colors: {
        primary: '#d90429',
        secondary: '#ffffff',
        accent: '#ef4444',
        headerBg: '#b91c1c',
        cardBg: '#2b0a10',
        cardBorder: '#ef4444',
        textOnPrimary: '#ffffff',
        gradient: 'linear-gradient(135deg, #d90429 0%, #991b1b 100%)'
    },
    kits: [
        {
            id: 'titular',
            label: 'Titular',
            primary: '#ffffff',
            secondary: '#d90429',
            textColor: '#b91c1c',
            gradient: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)',
            stripeBg: 'linear-gradient(135deg, #ffffff 38%, #d90429 38%, #d90429 62%, #ffffff 62%)'
        },
        {
            id: 'suplente',
            label: 'Suplente',
            primary: '#d90429',
            secondary: '#0f172a',
            textColor: '#ffffff',
            gradient: 'linear-gradient(135deg, #d90429 0%, #991b1b 100%)',
            stripeBg: 'linear-gradient(135deg, #d90429 38%, #0f172a 38%, #0f172a 62%, #d90429 62%)'
        },
        {
            id: 'tercera',
            label: 'Alternativa',
            primary: '#0f172a',
            secondary: '#d90429',
            textColor: '#f8fafc',
            gradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            stripeBg: 'linear-gradient(135deg, #0f172a 38%, #d90429 38%, #d90429 62%, #0f172a 62%)'
        },
        {
            id: 'especial',
            label: 'Especial',
            primary: '#7f1d1d',
            secondary: '#fde047',
            textColor: '#fef08a',
            gradient: 'linear-gradient(135deg, #7f1d1d 0%, #450a0a 100%)',
            stripeBg: 'linear-gradient(135deg, #7f1d1d 38%, #ffffff 38%, #ffffff 62%, #7f1d1d 62%)'
        }
    ],
    crestSvg: `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="rpClip"><path d="M10 10 H54 V34 C54 48 32 58 32 58 C32 58 10 48 10 34 Z"/></clipPath></defs><path d="M10 10 H54 V34 C54 48 32 58 32 58 C32 58 10 48 10 34 Z" fill="#ffffff" stroke="#d90429" stroke-width="4"/><g clip-path="url(#rpClip)"><polygon points="8,10 22,10 56,56 42,56" fill="#d90429"/></g><path d="M10 10 H54 V34 C54 48 32 58 32 58 C32 58 10 48 10 34 Z" fill="none" stroke="#111827" stroke-width="2"/><text x="32" y="37" text-anchor="middle" font-size="11" font-weight="900" fill="#111827" stroke="#ffffff" stroke-width="0.6" font-family="sans-serif">CARP</text></svg>`,
    questions: [
        // HISTORIA Y TÍTULOS (5)
        {
            id: 'river_hist_1',
            category: 'historia',
            difficulty: 'facil',
            question: '¿En qué fecha se fundó el Club Atlético River Plate?',
            options: ['25 de mayo de 1901', '1 de enero de 1905', '25 de marzo de 1903', '9 de julio de 1904'],
            correct: 0,
            explanation: 'River Plate fue fundado el 25 de mayo de 1901 en el barrio de La Boca mediante la fusión de Santa Rosa y La Rosales.'
        },
        {
            id: 'river_hist_2',
            category: 'historia',
            difficulty: 'facil',
            question: '¿Cuántas Copas Libertadores de América ganó River Plate hasta 2024?',
            options: ['2', '3', '4', '5'],
            correct: 2,
            explanation: 'River conquistó 4 Copas Libertadores: 1986, 1996, 2015 y 2018.'
        },
        {
            id: 'river_hist_3',
            category: 'historia',
            difficulty: 'media',
            question: '¿Contra qué club europeo ganó River Plate la Copa Intercontinental 1986 en Tokio?',
            options: ['Juventus', 'Steaua Bucarest', 'Porto', 'PSV Eindhoven'],
            correct: 1,
            explanation: 'River derrotó 1-0 al Steaua Bucarest de Rumania el 14 de diciembre de 1986 con un gol de cabeza de Antonio Alzamendi.'
        },
        {
            id: 'river_hist_4',
            category: 'historia',
            difficulty: 'media',
            question: '¿Con qué torneo cortó River Plate en 1975 la racha de 18 años sin títulos locales?',
            options: ['Nacional 1975', 'Metropolitano 1975', 'Copa Argentina 1975', 'Libertadores 1975'],
            correct: 1,
            explanation: 'Dirigido por Ángel Labruna, River ganó el Metropolitano 1975 y luego sumó también el Nacional de ese mismo año.'
        },
        {
            id: 'river_hist_5',
            category: 'historia',
            difficulty: 'dificil',
            question: '¿Cuántos títulos oficiales ganó River Plate bajo la primera etapa de Marcelo Gallardo como DT (2014–2022)?',
            options: ['10 títulos', '12 títulos', '14 títulos', '16 títulos'],
            correct: 2,
            explanation: 'Marcelo Gallardo consiguió 14 títulos oficiales (7 locales y 7 internacionales), superando a Ramón Díaz y Ángel Labruna como el DT más ganador.'
        },

        // ÍDOLOS Y JUGADORES (5)
        {
            id: 'river_idol_1',
            category: 'idolos',
            difficulty: 'facil',
            question: '¿Quién es el máximo goleador histórico de River Plate?',
            options: ['Norberto Alonso', 'Ángel Labruna', 'Enzo Francescoli', 'Fernando Cavenaghi'],
            correct: 1,
            explanation: 'Ángel Labruna marcó 317 goles oficiales con River Plate entre 1939 y 1959, además de ser símbolo como técnico.'
        },
        {
            id: 'river_idol_2',
            category: 'idolos',
            difficulty: 'facil',
            question: '¿Qué delantero uruguayo apodado "El Príncipe" levantó la Libertadores 1996 como capitán?',
            options: ['Antonio Alzamendi', 'Enzo Francescoli', 'Rubén Sosa', 'Rodrigo Mora'],
            correct: 1,
            explanation: 'Enzo Francescoli fue ídolo en sus dos ciclos en el club y capitán en la consagración de la Libertadores 1996.'
        },
        {
            id: 'river_idol_3',
            category: 'idolos',
            difficulty: 'media',
            question: '¿Qué arquero legendario ostenta el récord de más partidos jugados en la historia de River (551)?',
            options: ['Ubaldo Fillol', 'Amadeo Carrizo', 'Ángel Comizzo', 'Franco Armani'],
            correct: 1,
            explanation: 'Amadeo Carrizo jugó 551 partidos oficiales entre 1945 y 1968 y revolucionó el puesto saliendo del área y usando guantes.'
        },
        {
            id: 'river_idol_4',
            category: 'idolos',
            difficulty: 'media',
            question: '¿Qué cinco delanteros integraron la mítica delantera de "La Máquina" en la década de 1940?',
            options: [
                'Muñoz, Moreno, Pedernera, Labruna y Loustau',
                'Sívori, Mas, Onega, Pinino y Ermindo',
                'Francescoli, Alonso, Morresi, Funes y Alzamendi',
                'Ortega, Saviola, Aimar, Ángel y Salas'
            ],
            correct: 0,
            explanation: 'Juan Carlos Muñoz, José Manuel Moreno, Adolfo Pedernera, Ángel Labruna y Félix Loustau conformaron la delantera de "La Máquina".'
        },
        {
            id: 'river_idol_5',
            category: 'idolos',
            difficulty: 'dificil',
            question: '¿Qué goleador fue comprado por River a Tigre en 1932 por 35.000 pesos, dando origen al apodo "Los Millonarios"?',
            options: ['Carlos Peucelle', 'Bernabé Ferreyra', 'Renato Cesarini', 'Luis María Rongo'],
            correct: 1,
            explanation: 'Por el pase récord de Bernabé Ferreyra ("El Mortero de Rufino") en 1932, la prensa comenzó a llamar a River "Los Millonarios".'
        },

        // CLÁSICOS Y PARTIDOS MEMORABLES (5)
        {
            id: 'river_clas_1',
            category: 'clasicos',
            difficulty: 'facil',
            question: '¿Quién anotó el tercer gol definitivo en la final de la Libertadores 2018 en Madrid ante Boca (3-1)?',
            options: ['Lucas Pratto', 'Juan Fernando Quintero', 'Gonzalo "Pity" Martínez', 'Ignacio Scocco'],
            correct: 2,
            explanation: 'Sobre el final del tiempo suplementario, el Pity Martínez corrió con el arco vacío para sellar el 3-1 en el Santiago Bernabéu.'
        },
        {
            id: 'river_clas_2',
            category: 'clasicos',
            difficulty: 'facil',
            question: '¿De qué color era la recordada pelota con la que Norberto "Beto" Alonso anotó dos goles en La Bombonera en 1986?',
            options: ['Blanca clásica', 'Naranja', 'Amarilla', 'Dorada'],
            correct: 1,
            explanation: 'El 6 de abril de 1986, River ya campeón dio la vuelta olímpica y venció 2-0 a Boca con dos tantos del Beto Alonso con pelota naranja.'
        },
        {
            id: 'river_clas_3',
            category: 'clasicos',
            difficulty: 'media',
            question: '¿Con qué club empató 1-1 River en la final de la Libertadores 1996 en el Monumental antes de dar la vuelta (2-0)?',
            options: ['Atlético Nacional', 'América de Cali', 'Gremio', 'São Paulo'],
            correct: 1,
            explanation: 'Tras caer 1-0 en Colombia, River venció 2-0 al América de Cali en Núñez con un doblete de Hernán Crespo.'
        },
        {
            id: 'river_clas_4',
            category: 'clasicos',
            difficulty: 'media',
            question: '¿Qué resultado registró River frente a Tigres de México en la final de vuelta de la Libertadores 2015 en el Monumental?',
            options: ['1-0', '2-0', '3-0', '3-1'],
            correct: 2,
            explanation: 'River goleó 3-0 a Tigres bajo la lluvia el 5 de agosto de 2015 con goles de Lucas Alario, Carlos Sánchez (penal) y Ramiro Funes Mori.'
        },
        {
            id: 'river_clas_5',
            category: 'clasicos',
            difficulty: 'dificil',
            question: '¿Qué juvenil anotó el gol del 1-0 ante Argentinos Juniors en cancha de Vélez para consagrar a River campeón en 1975 tras 18 años?',
            options: ['Reinaldo Merlo', 'Rubén Bruno', 'Pedro González', 'Héctor Ártico'],
            correct: 1,
            explanation: 'Con el plantel profesional en huelga, la Reserva dirigida por Federico Vairo ganó 1-0 el 14 de agosto de 1975 con gol de Rubén Bruno.'
        },

        // ESTADIO Y MÍSTICA (5)
        {
            id: 'river_mist_1',
            category: 'mistica',
            difficulty: 'facil',
            question: '¿En qué barrio de la Ciudad de Buenos Aires está ubicado actualmente el Estadio Monumental?',
            options: ['Palermo', 'Núñez / Belgrano', 'La Boca', 'Caballito'],
            correct: 1,
            explanation: 'El Monumental se ubica en Avenida Figueroa Alcorta 7597, en el barrio de Belgrano (históricamente asociado también a Núñez).'
        },
        {
            id: 'river_mist_2',
            category: 'mistica',
            difficulty: 'facil',
            question: '¿Qué dirigente histórico da su nombre oficial al Estadio Monumental?',
            options: ['José María Aguilar', 'Antonio Vespucio Liberti', 'Rafael Aragón Cabrera', 'Alfredo Davicce'],
            correct: 1,
            explanation: 'Antonio Vespucio Liberti fue el presidente visionario que impulsó la construcción del Monumental, inaugurado en 1938.'
        },
        {
            id: 'river_mist_3',
            category: 'mistica',
            difficulty: 'media',
            question: '¿Contra qué equipo uruguayo se inauguró el Estadio Monumental el 26 de mayo de 1938?',
            options: ['Nacional', 'Peñarol', 'Danubio', 'Defensor Sporting'],
            correct: 1,
            explanation: 'River venció 3-1 a Peñarol de Montevideo en la jornada inaugural del Monumental.'
        },
        {
            id: 'river_mist_4',
            category: 'mistica',
            difficulty: 'media',
            question: '¿En qué barrio porteño tuvo River Plate su primera cancha antes de mudarse a Recoleta y luego a Núñez?',
            options: ['La Boca', 'Barracas', 'Almagro', 'Villa Crespo'],
            correct: 0,
            explanation: 'River nació en La Boca en 1901 y tuvo allí sus primeros terrenos (Dársena Sur) antes de trasladarse a Alvear y Tagle en 1923.'
        },
        {
            id: 'river_mist_5',
            category: 'mistica',
            difficulty: 'dificil',
            question: '¿En qué intersección porteña estaba ubicado el mítico estadio de River entre 1923 y 1937 antes del Monumental?',
            options: ['Avenida Alvear y Tagle', 'Avenida La Plata y Las Casas', 'Avenida Santa Fe y Callao', 'Brandsen y Del Valle Iberlucea'],
            correct: 0,
            explanation: 'El estadio de Alvear y Tagle (hoy Avenida del Libertador y Tagle, en Recoleta) fue la casa millonaria durante 14 años.'
        },

        // OJO DE HINCHA / DATOS RAROS (5)
        {
            id: 'river_dato_1',
            category: 'datos',
            difficulty: 'facil',
            media: {
                type: 'image',
                src: 'assets/media/river_banda.svg',
                alt: 'Camiseta blanca con banda roja diagonal'
            },
            question: 'Según la tradición del club, ¿cómo nació la icónica banda roja diagonal de la camiseta de River?',
            options: [
                'De una cinta roja cruzada sobre la camisa blanca tras una noche de carnaval',
                'Fue diseñada por un sastre francés en 1930',
                'Copiada del uniforme de la selección de Perú en 1940',
                'Era el distintivo de un club ferroviario inglés'
            ],
            correct: 0,
            explanation: 'En los orígenes del club, jóvenes fundadores tomaron una cinta roja de un carro de carnaval y la cruzaron con alfileres sobre la camiseta blanca.'
        },
        {
            id: 'river_dato_2',
            category: 'datos',
            difficulty: 'media',
            question: '¿Qué mediocampista de River tuvo que atajar todo el partido ante Independiente Santa Fe en la Copa Libertadores 2021?',
            options: ['Enzo Pérez', 'Leonardo Ponzio', 'Jonatan Maidana', 'Milton Casco'],
            correct: 0,
            explanation: 'El 19 de mayo de 2021, sin arqueros disponibles por un brote de COVID-19, el mediocampista Enzo Pérez atajó todo el partido en el triunfo 2-1.'
        },
        {
            id: 'river_dato_3',
            category: 'datos',
            difficulty: 'media',
            question: '¿Qué club europeo tiene una amistad histórica con River Plate desde la tragedia de Superga en 1949?',
            options: ['Inter de Milán', 'Torino', 'Athletic Club', 'Real Madrid'],
            correct: 1,
            explanation: 'River viajó a Italia en mayo de 1949 para jugar un partido benéfico por las familias del plantel del Torino fallecido en Superga.'
        },
        {
            id: 'river_dato_4',
            category: 'datos',
            difficulty: 'facil',
            question: '¿De dónde surgió exactamente el nombre "River Plate" al fundar el club en 1901?',
            options: [
                'De unos cajones portuarios rotulados con el nombre en inglés del Río de la Plata',
                'De un equipo escocés llamado River Plate FC',
                'De una calle del centro porteño',
                'De un barco británico encallado en Quilmes'
            ],
            correct: 0,
            explanation: 'Pedro Martínez vio unos cajones en el puerto con la inscripción "The River Plate" y propuso ese nombre frente a otras opciones.'
        },
        {
            id: 'river_dato_5',
            category: 'datos',
            difficulty: 'dificil',
            question: '¿Qué récord histórico del fútbol argentino estableció River en los años 1996 y 1997 bajo la conducción de Ramón Díaz?',
            options: ['Bicampeonato', 'Tricampeonato (Apertura 96, Clausura 97, Apertura 97)', 'Tetracampeonato', 'Campeón invicto sin goles en contra'],
            correct: 1,
            explanation: 'River logró el Tricampeonato consecutivo en torneos cortos (Apertura 96, Clausura 97 y Apertura 97), además de la Supercopa 1997.'
        }
    ]
});
