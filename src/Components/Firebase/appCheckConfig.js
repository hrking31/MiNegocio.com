// Clave del sitio de reCAPTCHA Enterprise (Fraud Defense), usada por App Check.
//
// App Check hace que Firebase solo acepte peticiones que vengan de esta app
// abierta en un navegador real. Un script (Node, Python, curl) que use las
// credenciales de la cuenta demo queda bloqueado aunque las tenga.
//
// Esta clave es pública por diseño (viaja en el HTML de cualquier sitio que
// use reCAPTCHA); lo secreto es la clave privada, que queda en la consola de
// Google y nunca toca este repositorio.
//
// Mientras esté vacía, App Check no se activa y la app funciona igual que
// antes. Para obtenerla: consola de Firebase -> Compilación -> App Check ->
// registrar la app web con el proveedor Fraud Defense (reCAPTCHA Enterprise).
export const RECAPTCHA_SITE_KEY = "6Le67EMuAAAAAElDNMKGWg0_CXpgjFjDuJe6tHxn";

// Token de depuración para desarrollo local (npm run dev). En localhost no
// hay dominio verificado, así que Firebase rechazaría las peticiones: este
// token le dice que confíe en esta máquina.
//
// Al ponerlo en `true`, la consola del navegador imprime un token que hay que
// registrar una vez en App Check -> Apps -> Administrar tokens de depuración.
export const USAR_TOKEN_DEBUG_EN_DEV = true;
