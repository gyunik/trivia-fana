// ==========================================================================
// CONFIGURACIÓN DE FIREBASE REALTIME DATABASE PARA MULTIJUGADOR ONLINE
// ==========================================================================
// Para que tu hija y sus amigas jueguen en diferentes dispositivos:
// 1. Entrá a https://console.firebase.google.com/ con tu cuenta de Google.
// 2. Creá un proyecto gratuito (ej: "trivia-fana").
// 3. Andá a "Compilación" > "Realtime Database" > "Crear base de datos" (habilitando trivia_fana_rooms).
// 4. Andá a Configuración del proyecto (el engranaje ⚙️) > "Tus apps" > Web </> y copiá tus datos acá:

const FIREBASE_CONFIG = {
    apiKey: "AIzaSyCDY2KA3agVmz742gYfVSPpaL1zR4Tk-9E",
    authDomain: "trivia-fana.firebaseapp.com",
    databaseURL: "https://trivia-fana-default-rtdb.firebaseio.com",
    projectId: "trivia-fana",
    storageBucket: "trivia-fana.firebasestorage.app",
    messagingSenderId: "58163056483",
    appId: "1:58163056483:web:fe66deaaab1c066749cd56"
};

// Función para verificar si Firebase está configurado con claves reales
function isFirebaseConfigured() {
    return FIREBASE_CONFIG && 
           FIREBASE_CONFIG.apiKey && 
           FIREBASE_CONFIG.apiKey !== "TU_API_KEY_AQUI" &&
           FIREBASE_CONFIG.databaseURL && 
           !FIREBASE_CONFIG.databaseURL.includes("TU_PROJECT_ID");
}

// Inicializar Firebase
let firebaseApp = null;
let realtimeDb = null;

try {
    if (typeof firebase !== 'undefined' && isFirebaseConfigured()) {
        firebaseApp = firebase.initializeApp(FIREBASE_CONFIG);
        realtimeDb = firebase.database();
        console.log("🟢 Firebase Realtime Database inicializado correctamente.");
    } else {
        console.warn("⚠️ Firebase no está configurado aún o está usando valores por defecto.");
    }
} catch (err) {
    console.error("Error al inicializar Firebase:", err);
}
