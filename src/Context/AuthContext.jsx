import { useEffect, useState, useRef } from "react";
import RolesPermisos from "../Components/RolesPermisos/RolesPermisos";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { auth, db, database } from "../Components/Firebase/Firebase";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { onValue, ref, remove, set } from "firebase/database";
import {
  signInAnonymously,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { setUserData, clearUserData } from "../Store/Slices/userSlice";
import { setUsuariosConectados } from "../Store/Slices/presenciaSlice";
import {
  CLAVE_PAUSA,
  registrarConexion,
} from "../Components/presenciaUsuarios/presenciaUsuarios";
import { authContext } from "./useAuth";
import {
  guardarApodo,
  guardarPerfilVisitante,
  leerApodo,
  leerPerfilVisitante,
  nombreVisitante,
} from "../Components/Usuarios/usuarios";
import mantenerPizarra from "../demo/pizarra";
import { UID_DUENO } from "../demo/dueno";

// La ficha del dueño, para que salga en Usuarios: sin correo, y sin "demo",
// así las reglas no dejan que un visitante la cambie o la borre.
const fichaDelDueno = async (cuenta) => {
  const referencia = doc(db, "users", cuenta.uid);
  const ficha = await getDoc(referencia);
  if (ficha.exists()) return ficha.data();
  const nueva = {
    name: cuenta.displayName || "Dueño",
    genero: "",
    role: "administrador",
    permisos: RolesPermisos.administrador,
    photoURL: cuenta.photoURL || null,
    createdAt: serverTimestamp(),
  };
  await setDoc(referencia, nueva);
  return nueva;
};

// La sesión de un visitante, con lo que haya elegido (apodo, género y rol).
const visitanteDe = (uid) => {
  const { genero, role } = leerPerfilVisitante();
  return {
    uid,
    email: "visitante@demo",
    name: leerApodo() || nombreVisitante(uid),
    genero,
    role,
    permisos: RolesPermisos[role],
    photoURL: null,
    visitante: true,
  };
};

export function AuthProvider({ children }) {
  const dispatch = useDispatch();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const detenerPresenciaRef = useRef(null);
  const presenciaDeRef = useRef(null);

  const detenerPresencia = () => {
    if (detenerPresenciaRef.current) {
      detenerPresenciaRef.current();
      detenerPresenciaRef.current = null;
    }
    presenciaDeRef.current = null;
  };

  // El registro del visitante se borra; el del dueño queda con la hora.
  const marcarDesconectado = async (uid, visitante) => {
    try {
      const registro = ref(database, `usuariosConectados/${uid}`);
      if (visitante) await remove(registro);
      else await set(registro, { online: false, timestamp: Date.now() });
    } catch (error) {
      console.error("Error al marcar como offline en RTDB:", error);
    }
  };

  // Vuelve a anotar a un visitante (al cambiar de apodo o de idea).
  const conectar = (uid, apodo) => {
    detenerPresencia();
    detenerPresenciaRef.current = registrarConexion(uid, apodo, {
      visitante: true,
      rol: leerPerfilVisitante().role,
    });
    presenciaDeRef.current = uid;
  };

  // LA DEMO: cada visitante recibe su propia sesión, sin registro ni clave. Si
  // ya la tiene (volvió al carné), solo se actualiza su apodo.
  const entrarComoVisitante = async (apodo = "") => {
    guardarApodo(apodo);
    const actual = auth.currentUser;
    if (!actual?.isAnonymous) return signInAnonymously(auth);
    refrescarVisitante(actual.uid);
  };

  const refrescarVisitante = (uid) => {
    const visitante = visitanteDe(uid);
    setUser(visitante);
    dispatch(setUserData(visitante));
    conectar(uid, leerApodo());
  };

  // El visitante cambia su nombre, género o rol desde la vista de Usuarios.
  const cambiarMiPerfil = ({ name, genero, role }) => {
    const { uid } = auth.currentUser;
    guardarApodo(name === nombreVisitante(uid) ? "" : name);
    guardarPerfilVisitante({ genero, role });
    refrescarVisitante(uid);
  };

  // EL DUEÑO entra con su cuenta de Google. Responde si era la suya.
  const entrarComoDueno = async () => {
    const proveedor = new GoogleAuthProvider();
    proveedor.setCustomParameters({ prompt: "select_account" });
    // Si había una visita abierta, su registro se borra antes de cambiar de
    // cuenta (después las reglas ya no dejan) y sin esperar, para que el
    // navegador no bloquee la ventana de Google.
    const visita = auth.currentUser?.isAnonymous ? auth.currentUser.uid : null;
    if (visita) {
      localStorage.setItem(CLAVE_PAUSA, visita);
      detenerPresencia();
      marcarDesconectado(visita, true);
    }
    try {
      const { user: cuenta } = await signInWithPopup(auth, proveedor);
      return cuenta.uid === UID_DUENO;
    } catch (error) {
      if (visita) {
        localStorage.removeItem(CLAVE_PAUSA);
        conectar(visita, leerApodo());
      }
      throw error;
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      const currentUser = auth.currentUser;
      if (currentUser) {
        detenerPresencia();

        await marcarDesconectado(currentUser.uid, currentUser.isAnonymous);
      }
    } finally {
      guardarPerfilVisitante(null);
      await signOut(auth);
      setUser(null);
      dispatch(clearUserData());
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        detenerPresencia();
        setUser(null);
        dispatch(clearUserData());
        setLoading(false);
        return;
      }

      // El dueño entra igual que un visitante (sin ficha, sin confirmar
      // correo); lo único que cambia es su UID, que las reglas reconocen.
      const esDueno = currentUser.uid === UID_DUENO;

      // Solo entran los visitantes anónimos y el dueño.
      if (!esDueno && !currentUser.isAnonymous) {
        signOut(auth);
        return;
      }

      const visitante = esDueno
        ? {
            uid: currentUser.uid,
            email: currentUser.email,
            name: "Dueño",
            genero: "",
            role: "administrador",
            permisos: RolesPermisos.administrador,
            photoURL: null,
          }
        : visitanteDe(currentUser.uid);
      if (presenciaDeRef.current !== currentUser.uid) {
        detenerPresencia();
        detenerPresenciaRef.current = registrarConexion(
          currentUser.uid,
          esDueno ? "" : leerApodo(),
          {
            visitante: !esDueno,
            rol: esDueno ? "" : visitante.role,
          },
        );
        presenciaDeRef.current = currentUser.uid;
      }
      setUser(visitante);
      dispatch(setUserData(visitante));
      setLoading(false);
      // El nombre y la foto del dueño salen de su ficha.
      if (esDueno) {
        fichaDelDueno(currentUser)
          .then((ficha) => {
            if (auth.currentUser?.uid !== currentUser.uid) return;
            const conFicha = {
              ...visitante,
              name: ficha.name,
              photoURL: ficha.photoURL || null,
            };
            setUser(conFicha);
            dispatch(setUserData(conFicha));
          })
          .catch((error) =>
            console.error("No se pudo leer la ficha del dueño:", error),
          );
      }
    });

    return () => {
      unsubscribe();
      detenerPresencia();
    };
  }, [dispatch]);

  useEffect(() => {
    if (!user || !user.uid) {
      dispatch(setUsuariosConectados({}));
      return;
    }
    const usuariosRef = ref(database, "usuariosConectados");

    const unsubscribe = onValue(usuariosRef, (snapshot) => {
      if (snapshot.exists()) {
        dispatch(setUsuariosConectados(snapshot.val()));
      } else {
        dispatch(setUsuariosConectados({}));
      }
    });

    return () => unsubscribe();
  }, [dispatch, user]);

  // Los totales del menú, que sin servidor se calculan en el navegador.
  const conCartera = Boolean(user?.role);
  useEffect(() => {
    if (!conCartera) return;
    return mantenerPizarra();
  }, [conCartera]);

  return (
    <authContext.Provider
      value={{
        entrarComoVisitante,
        entrarComoDueno,
        cambiarMiPerfil,
        logout,
        user,
        loading,
      }}
    >
      {children}
    </authContext.Provider>
  );
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
