// REEMPLAZO DE "firebase/functions" EN LA DEMO (ver el alias en vite.config.js).
//
// El plan gratuito (Spark) no tiene funciones en el servidor. Estas hacen lo
// mismo desde el navegador, con los límites que ponen firestore.rules.
//
// Los usuarios que crea un visitante son DE MUESTRA: tienen ficha pero no
// cuenta, así que no pueden iniciar sesión y se pueden borrar sin riesgo.
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { ref, serverTimestamp as horaRtdb, set } from "firebase/database";
import { database, db } from "../Components/Firebase/Firebase";
import RolesPermisos from "../Components/RolesPermisos/RolesPermisos";

const MAXIMO_USUARIOS = 20;

export const getFunctions = () => null;

const fallo = (codigo, mensaje) =>
  Object.assign(new Error(mensaje), { code: `functions/${codigo}` });

const validarRol = (role) => {
  if (!role || !Object.hasOwn(RolesPermisos, role)) {
    throw fallo("invalid-argument", "El rol no es válido.");
  }
};

const usuarios = () => collection(db, "users");
const deMuestra = () => getDocs(query(usuarios(), where("demo", "==", true)));

const FUNCIONES = {
  async createUser({ email, name, genero, role }) {
    validarRol(role);
    if (!email) throw fallo("invalid-argument", "El correo es obligatorio.");
    const existentes = (await deMuestra()).docs;
    if (existentes.some((d) => d.data().email === email)) {
      throw fallo("already-exists", "El correo ya está registrado.");
    }
    if (existentes.length >= MAXIMO_USUARIOS) {
      throw fallo(
        "resource-exhausted",
        "La demo llegó al máximo de usuarios de muestra. Elimina uno para crear otro.",
      );
    }
    const ficha = await addDoc(usuarios(), {
      name,
      genero,
      email,
      role,
      permisos: RolesPermisos[role],
      demo: true,
      createdAt: serverTimestamp(),
    });
    return { success: true, uid: ficha.id };
  },

  async actualizarUsuario({ uid, name, genero, role }) {
    validarRol(role);
    await updateDoc(doc(db, "users", uid), {
      name: String(name).trim(),
      genero: genero || "",
      role,
      permisos: RolesPermisos[role],
    });
    return { success: true };
  },

  async deleteUser({ email }) {
    const encontrado = (await deMuestra()).docs.find((d) => d.data().email === email);
    if (!encontrado) throw fallo("not-found", "El usuario no existe en el sistema.");
    await deleteDoc(encontrado.ref);
    return { success: true };
  },

  // Los usuarios de muestra no tienen sesiones que cerrar.
  cerrarSesiones: async () => ({ success: true }),
  cerrarSesionAparato: async () => ({ success: true }),
  quitarDosPasos: async () => ({ success: true }),
  sincronizarMiRol: async () => ({ cambio: false }),

  async crearCotizacion(datos) {
    if (!datos?.items?.length) {
      throw fallo("invalid-argument", "La cotización debe contener al menos un equipo.");
    }
    const cotizacionId = `COT-${Date.now()}`;
    const referencia = await addDoc(collection(db, "cotizaciones"), {
      ...datos,
      atendidoPor: "",
      atendidoPorUid: "",
      status: "pendiente",
      statusPrevio: null,
      cotizacionId,
      createdAt: Date.now(),
    });
    // La campanita. Si falla, la cotización igual quedó guardada.
    try {
      await set(ref(database, "timbreCotizaciones"), { cotizacionId, en: horaRtdb() });
    } catch (error) {
      console.error("No se pudo tocar el timbre de cotizaciones:", error);
    }
    return { success: true, id: referencia.id };
  },
};

export const httpsCallable = (_funciones, nombre) => async (datos) => ({
  data: await FUNCIONES[nombre](datos ?? {}),
});
