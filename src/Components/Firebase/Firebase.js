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

// La app de Firebase, para quien necesite armar un servicio bajo demanda. Lo
// usa Utils/avisos.js con la mensajería: ese servicio NO se puede crear acá
// arriba porque revienta en los navegadores que no soportan notificaciones
// (Safari sin instalar la app, por ejemplo), y este archivo lo carga TODA la
// app, incluida la tienda pública.
export { app };

// La llave pública de las notificaciones (par de claves VAPID, generado en
// Consola de Firebase → Configuración del proyecto → Cloud Messaging →
// Certificados push web). Es pública por diseño, igual que la de reCAPTCHA:
// identifica al remitente ante el navegador, no autoriza a enviar nada. Quien
// envía es el servidor, con sus credenciales de administrador.
//
// En la demo va VACÍA a propósito: los avisos los manda una Cloud Function y
// la demo corre en el plan gratuito, sin funciones. Vacía, el botón "Activar
// avisos" no se muestra (ver avisosSoportados en Utils/avisos.js).
export const LLAVE_AVISOS = "";
