import firebaseConfig from "./firebaseConfig";
import {
  RECAPTCHA_SITE_KEY,
  USAR_TOKEN_DEBUG_EN_DEV,
} from "./appCheckConfig";
import { initializeApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";
import { getFunctions } from "firebase/functions";

const app = initializeApp(firebaseConfig);

// ── App Check ──────────────────────────────────────────────────────────
//
// App Check verifica que cada petición salga de esta app en un navegador
// real, no de un script con las credenciales copiadas. Es la defensa contra
// bots de la demo pública.
//
// A diferencia de Mi negocio.com (que lo enciende solo al entrar al carrito),
// acá arranca con la app: en la demo la exigencia de App Check se activa
// también para Firestore y Realtime Database, y el catálogo y el login se
// cargan antes de que nadie pase por el carrito.
//
// Se activa solo si hay clave configurada, así la app sigue funcionando
// mientras no se haya registrado el sitio en la consola de Firebase.
let appCheckEncendido = Promise.resolve(null);

if (RECAPTCHA_SITE_KEY) {
  if (import.meta.env.DEV && USAR_TOKEN_DEBUG_EN_DEV) {
    self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
  }

  appCheckEncendido = Promise.resolve(
    initializeAppCheck(app, {
      provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_SITE_KEY),
      // Renueva el token solo, sin esperar a que una petición falle.
      isTokenAutoRefreshEnabled: true,
    }),
  );
} else if (import.meta.env.DEV) {
  console.warn(
    "App Check desactivado: falta RECAPTCHA_SITE_KEY en src/Components/Firebase/appCheckConfig.js",
  );
}

// El carrito (VistaCart y KioskCart) lo llama al entrar, como en Mi negocio.com.
// Acá App Check ya arrancó con la app, así que solo devuelve esa promesa.
export const activarAppCheck = () => appCheckEncendido;

export const storage = getStorage(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const database = getDatabase(app);
export const functions = getFunctions(app);
