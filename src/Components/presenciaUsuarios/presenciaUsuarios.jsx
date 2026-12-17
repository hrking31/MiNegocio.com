import { ref, set, onValue, onDisconnect, serverTimestamp } from "firebase/database";
import { database } from "../../Components/Firebase/Firebase.js";

// Guarda el uid que está saliendo a propósito, para que las otras pestañas no
// lo vuelvan a anotar (ver entrarComoDueno en AuthContext).
export const CLAVE_PAUSA = "presenciaPausada";

// Anota "en línea" mientras haya conexión. Al perderla, el registro de un
// visitante se borra (no vuelve a usarse) y el del dueño queda con la hora.
//
// Una misma cuenta puede estar abierta en varios aparatos o pestañas: cuando
// uno se desconecta, los que siguen abiertos la vuelven a anotar.
//
// `nombre` y `rol`: el apodo y el rol de prueba del visitante, si los cambió.
export const registrarConexion = (uid, nombre, { visitante = false, rol } = {}) => {
  const userRef = ref(database, `usuariosConectados/${uid}`);
  const connectedRef = ref(database, ".info/connected");
  let listo = false;
  let detenido = false;
  // Si las reglas rechazan la escritura, no se insiste.
  let rechazado = false;

  const fallo = (error) => {
    rechazado = true;
    console.error("Error crítico de seguridad en RTDB (Reglas bloqueadas):", error);
  };

  const anotar = () =>
    set(userRef, {
      online: true,
      timestamp: serverTimestamp(),
      ...(nombre && { nombre }),
      ...(rol && rol !== "administrador" && { rol }),
    }).catch(fallo);

  const pararConexion = onValue(connectedRef, (snapshot) => {
    listo = false;
    if (!snapshot.val()) return;

    const salida = onDisconnect(userRef);
    (visitante ? salida.remove() : salida.set({ online: false, timestamp: serverTimestamp() }))
      .then(() => {
        if (detenido) return;
        listo = true;
        anotar();
      })
      .catch(fallo);
  });

  const pararRegistro = onValue(userRef, (snapshot) => {
    if (!listo || rechazado || snapshot.val()?.online === true) return;
    if (localStorage.getItem(CLAVE_PAUSA) === uid) return;
    anotar();
  });

  return () => {
    detenido = true;
    listo = false;
    pararConexion();
    pararRegistro();
  };
};
