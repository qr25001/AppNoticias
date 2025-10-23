import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDuao_EtLZZglQsen3ysCSe97i06gwE8TE",
  authDomain: "appnoticias-11230.firebaseapp.com",
  projectId: "appnoticias-11230",
  storageBucket: "appnoticias-11230.firebasestorage.app",
  messagingSenderId: "480324832505",
  appId: "1:480324832505:web:ecc8acff0b867155cae628"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Inicializar y exportar servicios
export const auth = getAuth(app);  // autenticar
export const db = getFirestore(app); // base de datos
export const storage = getStorage(app); // archivos
export { app };