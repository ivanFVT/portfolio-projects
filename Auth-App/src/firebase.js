// Importa las funciones necesarias del SDK
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyChLaikw7qSfxgiBshGEkw9eW7e1clbpzA",
  authDomain: "auth-app-edaeb.firebaseapp.com",
  projectId: "auth-app-edaeb",
  storageBucket: "auth-app-edaeb.firebasestorage.app",
  messagingSenderId: "1022568586279",
  appId: "1:1022568586279:web:939bb32b90246963e08202",
  measurementId: "G-56PQZ1BHZS",
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta la instancia de autenticación
export const auth = getAuth(app);
