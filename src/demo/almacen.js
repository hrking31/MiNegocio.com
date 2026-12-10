// REEMPLAZO DE "firebase/storage" EN LA DEMO (ver el alias en vite.config.js).
//
// La demo vive en el plan gratuito (Spark), que no incluye Storage. Las fotos
// se achican y se guardan como texto en la colección "archivos" de Firestore.
// Imita solo lo que la app usa, para no tener que cambiar ninguna pantalla.
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../Components/Firebase/Firebase";
import achicarImagen from "../Utils/achicarImagen";

// Un documento de Firestore admite 1 MB. Un equipo lleva dentro el texto de
// todas sus fotos: por eso son tan pequeñas.
const MAXIMO = 80 * 1024;
const MAXIMO_MINIATURA = 25 * 1024;
const LADOS = [900, 700, 500, 360];

export const getStorage = () => null;

const COLECCION = "archivos";
const idDe = (ruta) => ruta.replaceAll("/", "~");

export const ref = (_almacen, ruta = "") => ({ fullPath: ruta });

const achicarHasta = async (archivo, maximo) => {
  let foto = archivo;
  for (const ladoMayor of LADOS) {
    if (foto.size <= maximo) return foto;
    foto = await achicarImagen(archivo, { ladoMayor, calidad: 0.7, tipo: "image/webp" });
  }
  if (foto.size > maximo * 2) {
    throw new Error("La foto es demasiado pesada para la demo. Elige otra.");
  }
  return foto;
};

const aTexto = (archivo) =>
  new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve(lector.result);
    lector.onerror = () => reject(lector.error);
    lector.readAsDataURL(archivo);
  });

export const uploadBytes = async (destino, archivo) => {
  const ruta = destino.fullPath;
  const maximo = ruta.endsWith("-miniatura") ? MAXIMO_MINIATURA : MAXIMO;
  const dato = await aTexto(await achicarHasta(archivo, maximo));
  await setDoc(doc(db, COLECCION, idDe(ruta)), {
    ruta,
    carpeta: ruta.slice(0, ruta.lastIndexOf("/") + 1),
    dato,
    creadoEn: serverTimestamp(),
  });
  return { ref: destino };
};

export const getDownloadURL = async (destino) => {
  const archivo = await getDoc(doc(db, COLECCION, idDe(destino.fullPath)));
  if (!archivo.exists()) {
    throw Object.assign(new Error("No existe el archivo"), { code: "storage/object-not-found" });
  }
  return archivo.data().dato;
};

export const deleteObject = async (destino) => {
  // Algunas pantallas borran por el enlace, y aquí el enlace es la foto misma:
  // no hay cómo saber su ruta. Queda suelta hasta la limpieza de la demo.
  if (destino.fullPath.startsWith("data:")) return;
  await deleteDoc(doc(db, COLECCION, idDe(destino.fullPath)));
};

export const listAll = async (carpeta) => {
  const ruta = carpeta.fullPath.endsWith("/") ? carpeta.fullPath : `${carpeta.fullPath}/`;
  const lista = await getDocs(query(collection(db, COLECCION), where("carpeta", "==", ruta)));
  return { items: lista.docs.map((d) => ({ fullPath: d.data().ruta })) };
};
