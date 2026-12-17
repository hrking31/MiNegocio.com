import { useCallback, useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../Firebase/Firebase";

// EL PERSONAL, para la pantalla de Usuarios: las fichas de `users`. Se lee al
// abrir la pantalla y otra vez con `recargar` (después de crear, guardar o
// eliminar).
//
// `cargando` vale también al recargar; la vista muestra el logo solo si
// todavía no hay nadie en la lista.
export default function useUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  const recargar = useCallback(async () => {
    setCargando(true);
    try {
      const fichas = await getDocs(collection(db, "users"));
      setUsuarios(fichas.docs.map((ficha) => ({ id: ficha.id, ...ficha.data() })));
      setError(false);
    } catch (errorUsuarios) {
      console.error("Error al obtener los usuarios:", errorUsuarios);
      setError(true);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    recargar();
  }, [recargar]);

  return { usuarios, cargando, error, recargar };
}
