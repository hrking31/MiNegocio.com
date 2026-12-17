import sinTildes from "../../Utils/sinTildes";
import RolesPermisos from "../RolesPermisos/RolesPermisos";

// LO QUE COMPARTEN LAS PIEZAS DE LA PANTALLA DE USUARIOS (2026-10-28).

// Los cuatro roles, en el orden en que se ofrecen, con lo que hacen en
// palabras. Los permisos de cada uno salen de RolesPermisos.
export const ROLES = [
  {
    clave: "administrador",
    nombre: "Administrador",
    descripcion: "Acceso total, incluida la gestión de usuarios.",
  },
  {
    clave: "gestorFacturacion",
    nombre: "Gestor Facturación",
    descripcion: "Cotizaciones, cuentas de cobro y cartera.",
  },
  {
    clave: "gestorEditor",
    nombre: "Gestor Editor",
    descripcion: "Crea, edita y elimina equipos del catálogo.",
  },
  {
    clave: "gestorIntegral",
    nombre: "Gestor Integral",
    descripcion: "Gestor Editor y Gestor Facturación.",
  },
];

export const rolDe = (clave) => ROLES.find((rol) => rol.clave === clave) || null;

export const nombreDelRol = (clave) => rolDe(clave)?.nombre || "Sin rol";

export const permisosDelRol = (clave) => RolesPermisos[clave] || [];

// "Laura Martínez" → "LM". Sin nombre, la primera letra del correo.
export const iniciales = (nombre = "", correo = "") => {
  const partes = nombre.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return (correo.charAt(0) || "?").toUpperCase();
  return (partes[0][0] + (partes[1]?.[0] || "")).toUpperCase();
};

// Cuánto hace que se desconectó, corto, para la lista: "hace 3 h".
const haceCuanto = (momento, ahora = Date.now()) => {
  const minutos = Math.floor((ahora - momento) / 60000);
  if (minutos < 1) return "hace un momento";
  if (minutos < 60) return `hace ${minutos} min`;
  const horas = Math.floor(minutos / 60);
  if (horas < 24) return `hace ${horas} h`;
  const dias = Math.floor(horas / 24);
  return dias === 1 ? "ayer" : `hace ${dias} días`;
};

// En línea o desde cuándo no, a partir de la presencia (usuariosConectados).
// `corto` va en la lista; `largo`, en la ficha.
export const estadoConexion = (presencia, genero) => {
  if (presencia?.online) return { enLinea: true, corto: "En línea", largo: "En línea ahora" };
  if (!presencia?.timestamp) return { enLinea: false, corto: "", largo: "Sin conexión reciente" };
  const hace = haceCuanto(presencia.timestamp);
  const desconectado = genero === "femenino" ? "Desconectada" : "Desconectado";
  return { enLinea: false, corto: hace, largo: `${desconectado} · ${hace}` };
};

// Los visitantes entran sin registro: se distinguen por el comienzo de su sesión.
export const nombreVisitante = (uid) => `Visitante ${uid.slice(0, 4).toUpperCase()}`;

// El apodo que la persona escribe en el carné (opcional). Queda en su navegador
// y viaja con la presencia, para que los demás lo vean.
export const MAXIMO_APODO = 20;
const CLAVE_APODO = "apodoVisitante";

// Nadie puede hacerse pasar por el dueño.
export const AVISO_NOMBRE_RESERVADO = "Ese nombre está reservado. Elige otro.";
export const nombreReservado = (nombre = "") =>
  /dueno|propietario/.test(sinTildes(nombre).toLowerCase().replace(/[^a-z]/g, ""));

export const leerApodo = () => localStorage.getItem(CLAVE_APODO) || "";

export const guardarApodo = (apodo = "") => {
  const limpio = apodo.trim().slice(0, MAXIMO_APODO);
  if (limpio && !nombreReservado(limpio)) localStorage.setItem(CLAVE_APODO, limpio);
  else localStorage.removeItem(CLAVE_APODO);
};

// El rol y el género que el visitante elige para probar la app. Empieza como
// administrador; queda en su navegador hasta que cierra sesión.
const CLAVE_PERFIL = "perfilVisitante";

export const leerPerfilVisitante = () => {
  let guardado = {};
  try {
    guardado = JSON.parse(localStorage.getItem(CLAVE_PERFIL)) || {};
  } catch {
    // Un valor dañado se ignora.
  }
  const role = Object.hasOwn(RolesPermisos, guardado.role) ? guardado.role : "administrador";
  return { genero: guardado.genero || "", role };
};

export const guardarPerfilVisitante = (perfil) => {
  if (perfil) localStorage.setItem(CLAVE_PERFIL, JSON.stringify(perfil));
  else localStorage.removeItem(CLAVE_PERFIL);
};

// Los correos que se muestran son de muestra: no hay ninguno real.
export const CORREO_VISITANTE = "visitante@demo.com";
export const CORREO_DUENO = "propietario@demo.com";

// Una tarjeta por cada visitante conectado ahora. No tienen ficha en la base:
// se arman con la presencia, y desaparecen al desconectarse.
export const visitantesConectados = (presencia, fichas) => {
  const conFicha = new Set(fichas.map((ficha) => ficha.id));
  return Object.entries(presencia)
    .filter(([uid, estado]) => estado?.online && !conFicha.has(uid))
    .map(([uid, estado]) => ({
      id: uid,
      email: CORREO_VISITANTE,
      name: estado.nombre && !nombreReservado(estado.nombre) ? estado.nombre : nombreVisitante(uid),
      role: estado.rol || "administrador",
      visitante: true,
    }));
};

// La lista como la muestra la pantalla: por orden alfabético y, si hay algo
// escrito en el buscador, solo quien lo tenga en el nombre, el correo o el rol.
export const filtrarUsuarios = (usuarios, busqueda) => {
  const termino = sinTildes(busqueda.trim());
  return usuarios
    .filter(
      (usuario) =>
        !termino ||
        [usuario.name, usuario.email, nombreDelRol(usuario.role)].some((campo) =>
          sinTildes(campo).includes(termino),
        ),
    )
    .sort((a, b) => (a.name || a.email || "").localeCompare(b.name || b.email || ""));
};
