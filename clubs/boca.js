// ==========================================================================
// TRIVIA FANA - CLUB ATLÉTICO BOCA JUNIORS
// ==========================================================================

registerClub({
    id: 'boca',
    name: 'Boca Juniors',
    shortName: 'Boca',
    nickname: 'El Xeneize',
    founded: 1905,
    stadium: 'La Bombonera',
    colors: {
        primary: '#00338d',
        secondary: '#ffd100',
        accent: '#f59e0b',
        headerBg: '#002b75',
        cardBg: '#081b3a',
        cardBorder: '#ffd100',
        textOnPrimary: '#ffd100',
        gradient: 'linear-gradient(135deg, #00338d 0%, #001f5c 100%)'
    },
    kits: [
        {
            id: 'titular',
            label: 'Titular',
            primary: '#00338d',
            secondary: '#ffd100',
            textColor: '#ffd100',
            gradient: 'linear-gradient(135deg, #00338d 0%, #002366 100%)',
            stripeBg: 'linear-gradient(180deg, #00338d 34%, #ffd100 34%, #ffd100 66%, #00338d 66%)'
        },
        {
            id: 'suplente',
            label: 'Suplente',
            primary: '#ffd100',
            secondary: '#00338d',
            textColor: '#002366',
            gradient: 'linear-gradient(135deg, #ffd100 0%, #eab308 100%)',
            stripeBg: 'linear-gradient(180deg, #ffd100 34%, #00338d 34%, #00338d 66%, #ffd100 66%)'
        },
        {
            id: 'tercera',
            label: 'Alternativa',
            primary: '#f8fafc',
            secondary: '#00338d',
            textColor: '#00338d',
            gradient: 'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 100%)',
            stripeBg: 'linear-gradient(180deg, #f8fafc 34%, #00338d 34%, #00338d 66%, #f8fafc 66%)'
        },
        {
            id: 'especial',
            label: 'Especial',
            primary: '#0f172a',
            secondary: '#ffd100',
            textColor: '#fde047',
            gradient: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
            stripeBg: 'linear-gradient(180deg, #0f172a 34%, #ffd100 34%, #ffd100 66%, #0f172a 66%)'
        }
    ],
    crestSvg: `<svg viewBox="0 0 64 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><path d="M10 10 H54 V34 C54 48 32 58 32 58 C32 58 10 48 10 34 Z" fill="#00338d" stroke="#ffd100" stroke-width="4"/><rect x="12" y="25" width="40" height="14" fill="#ffd100"/><text x="32" y="36" text-anchor="middle" font-size="11" font-weight="900" fill="#002366" font-family="sans-serif">CABJ</text></svg>`,
    questions: [
        // HISTORIA Y TÍTULOS (5)
        {
            id: 'boca_hist_1',
            category: 'historia',
            difficulty: 'facil',
            question: '¿En qué año se fundó el Club Atlético Boca Juniors?',
            options: ['1901', '1903', '1905', '1908'],
            correct: 2,
            explanation: 'Boca Juniors fue fundado el 3 de abril de 1905 por cinco jóvenes hijos de inmigrantes italianos en la Plaza Solís de La Boca.'
        },
        {
            id: 'boca_hist_2',
            category: 'historia',
            difficulty: 'facil',
            question: '¿Cuántas Copas Libertadores de América ganó Boca Juniors hasta 2024?',
            options: ['4', '5', '6', '7'],
            correct: 2,
            explanation: 'Boca levantó 6 Copas Libertadores: 1977, 1978, 2000, 2001, 2003 y 2007.'
        },
        {
            id: 'boca_hist_3',
            category: 'historia',
            difficulty: 'media',
            question: '¿Contra qué club europeo ganó Boca Juniors su primera Copa Intercontinental en 1977?',
            options: ['Liverpool', 'Borussia Mönchengladbach', 'Bayern Múnich', 'Hamburgo'],
            correct: 1,
            explanation: 'Tras empatar 2-2 en La Bombonera, Boca goleó 3-0 al Borussia Mönchengladbach en Karlsruhe en 1978 por la edición 1977.'
        },
        {
            id: 'boca_hist_4',
            category: 'historia',
            difficulty: 'media',
            question: '¿Quién fue el director técnico de Boca en las tres Libertadores ganadas entre 2000 y 2003?',
            options: ['Alfio Basile', 'Carlos Bianchi', 'Miguel Ángel Russo', 'Juan Carlos Lorenzo'],
            correct: 1,
            explanation: 'Carlos Bianchi dirigió la era más dorada del club, conquistando las Libertadores 2000, 2001 y 2003, además de 2 Intercontinentales.'
        },
        {
            id: 'boca_hist_5',
            category: 'historia',
            difficulty: 'dificil',
            question: '¿En qué año realizó Boca Juniors su histórica gira por Europa que le valió el título de "Campeón de Honor"?',
            options: ['1921', '1925', '1929', '1931'],
            correct: 1,
            explanation: 'En 1925 Boca disputó 19 partidos en España, Alemania y Francia con 15 victorias, recibiendo la distinción oficial de la Asociación Argentina.'
        },

        // ÍDOLOS Y JUGADORES (5)
        {
            id: 'boca_idol_1',
            category: 'idolos',
            difficulty: 'facil',
            question: '¿Quién es el máximo goleador histórico de Boca Juniors en partidos oficiales?',
            options: ['Juan Román Riquelme', 'Carlos Tevez', 'Martín Palermo', 'Francisco Varallo'],
            correct: 2,
            explanation: 'Martín Palermo anotó 236 goles oficiales con la camiseta de Boca, superando el récord de Roberto Cherro.'
        },
        {
            id: 'boca_idol_2',
            category: 'idolos',
            difficulty: 'facil',
            question: '¿Qué número de camiseta identificó históricamente a Juan Román Riquelme en Boca?',
            options: ['8', '10', '7', '11'],
            correct: 1,
            explanation: 'La número 10 de Riquelme es uno de los mayores símbolos xeneizes, coronada con una Copa Libertadores inolvidable en 2007.'
        },
        {
            id: 'boca_idol_3',
            category: 'idolos',
            difficulty: 'media',
            question: '¿Qué defensor central tiene el récord de más partidos jugados con la camiseta de Boca Juniors?',
            options: ['Silvio Marzolini', 'Roberto Mouzo', 'Jorge Bermúdez', 'Oscar Ruggeri'],
            correct: 1,
            explanation: 'Roberto Mouzo disputó 426 partidos oficiales con Boca entre 1971 y 1984.'
        },
        {
            id: 'boca_idol_4',
            category: 'idolos',
            difficulty: 'media',
            question: '¿En qué torneo de 1981 brilló Diego Maradona para salir campeón con Boca Juniors?',
            options: ['Nacional 1981', 'Metropolitano 1981', 'Apertura 1981', 'Libertadores 1981'],
            correct: 1,
            explanation: 'Diego Maradona fue la gran figura del Metropolitano 1981 dirigido por Silvio Marzolini, anotando 17 goles en el torneo.'
        },
        {
            id: 'boca_idol_5',
            category: 'idolos',
            difficulty: 'dificil',
            question: '¿Qué arquero atajó el penal decisivo frente a Cruzeiro en la final de la Libertadores 1977?',
            options: ['Antonio Roma', 'Hugo Orlando Gatti', 'Carlos Navarro Montoya', 'Américo Tesoriere'],
            correct: 1,
            explanation: 'El "Loco" Hugo Gatti le atajó el último penal a Vanderley en el desempate de Montevideo para darle a Boca su primera Libertadores.'
        },

        // CLÁSICOS Y PARTIDOS MEMORABLES (5)
        {
            id: 'boca_clas_1',
            category: 'clasicos',
            difficulty: 'facil',
            question: '¿A qué gigante europeo derrotó Boca 2-1 en la final Intercontinental de Tokio 2000?',
            options: ['Barcelona', 'AC Milan', 'Real Madrid', 'Manchester United'],
            correct: 2,
            explanation: 'Boca venció 2-1 al Real Madrid de los Galácticos con dos goles de Martín Palermo antes de los 6 minutos.'
        },
        {
            id: 'boca_clas_2',
            category: 'clasicos',
            difficulty: 'facil',
            question: '¿Con qué apodo se conoce mundialmente al clásico entre Boca Juniors y River Plate?',
            options: ['Clásico Porteño', 'Superclásico', 'Clásico de Avellaneda', 'Clásico Mayor'],
            correct: 1,
            explanation: 'El Boca vs. River es conocido como el Superclásico del fútbol argentino y uno de los derbis más apasionantes del planeta.'
        },
        {
            id: 'boca_clas_3',
            category: 'clasicos',
            difficulty: 'media',
            question: '¿Qué futbolista convirtió el recordado gol de tiro libre en la final del Nacional 1976 ante River?',
            options: ['Vicente Pernía', 'Rubén Suñé', 'Mario Zanabria', 'Ernesto Mastrángelo'],
            correct: 1,
            explanation: 'El "Chapa" Rubén Suñé sorprendió ejecutando rápido un tiro libre en cancha de Racing para el 1-0 definitivo en la única final liguera entre ambos.'
        },
        {
            id: 'boca_clas_4',
            category: 'clasicos',
            difficulty: 'media',
            question: '¿En qué recordada noche de 1981 Diego Maradona le convirtió un gol a River dejando en el piso a Fillol y Tarantini?',
            options: ['10 de abril de 1981 (3-0)', '27 de septiembre de 1981 (2-2)', '15 de agosto de 1981 (1-0)', '19 de diciembre de 1981 (2-1)'],
            correct: 0,
            explanation: 'El 10 de abril de 1981, bajo la lluvia en La Bombonera, Boca goleó 3-0 a River con dos tantos de Brindisi y esa obra maestra de Maradona.'
        },
        {
            id: 'boca_clas_5',
            category: 'clasicos',
            difficulty: 'dificil',
            question: '¿Quién anotó los dos goles de Boca en el 2-2 ante River en el Monumental que consagró al Xeneize campeón del Nacional 1969?',
            options: ['Ángel Clemente Rojas', 'Norberto Madurga', 'Nicolás Novello', 'Silvio Marzolini'],
            correct: 1,
            explanation: 'El "Muñeco" Norberto Madurga marcó un doblete inolvidable el 14 de diciembre de 1969 para dar la vuelta olímpica en Núñez.'
        },

        // ESTADIO Y MÍSTICA (5)
        {
            id: 'boca_mist_1',
            category: 'mistica',
            difficulty: 'facil',
            question: '¿Cuál es la dirección oficial del Estadio Alberto J. Armando ("La Bombonera")?',
            options: ['Avenida del Libertador 7597', 'Brandsen 805', 'Avenida La Plata 1700', 'Alsina 490'],
            correct: 1,
            explanation: 'La Bombonera está ubicada en Brandsen 805, en el corazón del barrio de La Boca.'
        },
        {
            id: 'boca_mist_2',
            category: 'mistica',
            difficulty: 'facil',
            question: '¿De dónde proviene el apodo "Xeneize" que identifica a Boca Juniors?',
            options: ['Del dialecto genovés', 'De un barrio inglés', 'De una marca textil', 'De un barco español'],
            correct: 0,
            explanation: '"Zeneize" (adaptado a "Xeneize") significa "genovés" en el dialecto ligur, en homenaje a los inmigrantes italianos fundadores del club.'
        },
        {
            id: 'boca_mist_3',
            category: 'mistica',
            difficulty: 'media',
            question: '¿En qué fecha y ante qué rival se inauguró oficialmente La Bombonera?',
            options: ['25 de mayo de 1940 vs. San Lorenzo', '3 de abril de 1938 vs. River', '9 de julio de 1942 vs. Racing', '12 de octubre de 1935 vs. Huracán'],
            correct: 0,
            explanation: 'El 25 de mayo de 1940 Boca inauguró su estadio venciendo 2-0 a San Lorenzo con goles de Ricardo Alarcón y Aníbal Tenorio.'
        },
        {
            id: 'boca_mist_4',
            category: 'mistica',
            difficulty: 'media',
            question: '¿Qué arquitecto diseñó la estructura original de La Bombonera para aprovechar el terreno estrecho?',
            options: ['Viktor Sulčič', 'José Luis Delpini', 'Amancio Williams', 'Viktor Sulčič y José Luis Delpini'],
            correct: 3,
            explanation: 'El estudio Delpini-Sulčič-Bes ideó el emblemático diseño de bandejas superpuestas que le valió el apodo de "Bombonera".'
        },
        {
            id: 'boca_mist_5',
            category: 'mistica',
            difficulty: 'dificil',
            question: '¿Cómo se llama la tribuna que cierra el lado de los palcos y lleva el nombre de un histórico dirigente?',
            options: ['Tribuna Natalio Pescia', 'Platea Preferencial / Palcos VIP', 'Tribuna Socios Sur', 'Sector K'],
            correct: 1,
            explanation: 'Sobre la calle Del Valle Iberlucea se levantan los palcos VIP inaugurados en 1996, mientras que la bandeja media popular lleva el nombre de Natalio Pescia.'
        },

        // OJO DE HINCHA / DATOS RAROS (5)
        {
            id: 'boca_dato_1',
            category: 'datos',
            difficulty: 'facil',
            media: {
                type: 'image',
                src: 'assets/media/boca_franja.svg',
                alt: 'Camiseta azul con franja horizontal amarilla'
            },
            question: 'En 1907 Boca adoptó los colores de esta camiseta inspirándose en la bandera de un barco en el puerto. ¿De qué país era?',
            options: ['Brasil', 'Suecia', 'Ucrania', 'Colombia'],
            correct: 1,
            explanation: 'Juan Brichetto vio ingresar al puerto de La Boca un buque de bandera sueca y propuso adoptar el azul y amarillo.'
        },
        {
            id: 'boca_dato_2',
            category: 'datos',
            difficulty: 'media',
            question: '¿Qué particularidad tenía el diseño de la primera franja amarilla de Boca en 1907 antes de ser horizontal?',
            options: ['Era una banda diagonal', 'Era a cuadros', 'Tenía estrellas blancas', 'Era vertical en el centro'],
            correct: 0,
            explanation: 'Inicialmente en 1907 tuvo una banda diagonal amarilla, pero al confundirse con otros diseños se estableció la franja horizontal definitiva en 1913.'
        },
        {
            id: 'boca_dato_3',
            category: 'datos',
            difficulty: 'media',
            question: '¿En qué año debutó Boca Juniors en Primera División, categoría de la que nunca descendió?',
            options: ['1908', '1913', '1919', '1922'],
            correct: 1,
            explanation: 'Boca ascendió por reestructuración en 1913 y desde entonces disputó todas las temporadas en la máxima categoría del fútbol argentino.'
        },
        {
            id: 'boca_dato_4',
            category: 'datos',
            difficulty: 'facil',
            question: '¿Qué goleador de Boca convirtió en 2009 un histórico gol de cabeza desde 38,9 metros frente a Vélez?',
            options: ['Martín Palermo', 'Rolando Schiavi', 'Sebastián Battaglia', 'Claudio Morel Rodríguez'],
            correct: 0,
            explanation: 'Martín Palermo anotó un recordado gol de cabeza desde 38,9 metros frente a Vélez en el Apertura 2009.'
        },
        {
            id: 'boca_dato_5',
            category: 'datos',
            difficulty: 'dificil',
            question: '¿Cuántos goles marcó Boca en su mayor goleada histórica en Primera División (11-1 ante Tigre en 1942)?',
            options: ['9 goles', '10 goles', '11 goles', '12 goles'],
            correct: 2,
            explanation: 'El 7 de junio de 1942 Boca aplastó 11-1 a Tigre, con cuatro tantos de Jaime Sarlanga y tres de Mario Boyé.'
        }
    ]
});
