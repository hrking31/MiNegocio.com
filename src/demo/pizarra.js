// LOS TOTALES DEL MENÚ Y EL ESTADO DE CADA CLIENTE, sin servidor.
//
// Con servidor los mantendrían funciones en la nube. Aquí, mientras alguien
// tiene el panel abierto, el navegador escucha clientes y facturas y rehace
// las cuentas con las mismas fórmulas de la app. Solo escribe lo que cambió.
import {
  collection,
  collectionGroup,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../Components/Firebase/Firebase";
import {
  abrirTramosFactura,
  calcularEstadoCliente,
  calcularTotalesFacturas,
  facturaAbierta,
  facturaCerrada,
  obtenerFechaHoyBogota,
} from "../Components/ClienteDetalle/facturaCuentas";
import { datosFactura } from "../Components/ClienteDetalle/facturaModelo";

// Tope de lecturas por visita: cuida el cupo gratis si alguien llena la base.
const MAXIMO = 300;
const ESPERA = 1500;

const ordenado = (v) => {
  if (Array.isArray(v)) return v.map(ordenado);
  if (!v || typeof v !== "object") return v;
  return Object.fromEntries(Object.keys(v).sort().map((k) => [k, ordenado(v[k])]));
};
const igual = (a, b) => JSON.stringify(ordenado(a)) === JSON.stringify(ordenado(b));

async function recalcular(clientes, facturas) {
  const hoy = obtenerFechaHoyBogota();
  const porCliente = new Map();
  const abiertas = {};
  const numeros = {};

  for (const f of facturas) {
    const clienteId = f.ref.parent.parent?.id;
    if (!clienteId) continue;
    const datos = f.data();
    porCliente.set(clienteId, [...(porCliente.get(clienteId) ?? []), datos]);

    const numero = String(datosFactura(datos).numeroFactura ?? "").trim();
    if (numero) numeros[clienteId] = { ...numeros[clienteId], [f.id]: numero };
    if (facturaAbierta(datos, hoy)) abiertas[clienteId] = (abiertas[clienteId] ?? 0) + 1;

    const grupos = abrirTramosFactura(datos, hoy);
    if (grupos) await updateDoc(f.ref, { grupos });
    const cerrada = facturaCerrada(datos, hoy);
    if (cerrada !== datosFactura(datos).cerrada) {
      await updateDoc(f.ref, { "factura.cerrada": cerrada });
    }
  }

  for (const c of clientes) {
    const estado = calcularEstadoCliente(porCliente.get(c.id) ?? [], hoy);
    if (estado !== c.data().estado) await updateDoc(c.ref, { estado });
  }

  // El sello: la lista de clientes solo vuelve a pedirlos si cambió.
  const firma = JSON.stringify(clientes.map((c) => [c.id, ordenado(c.data())]));
  let huella = 0;
  for (let i = 0; i < firma.length; i += 1) huella = (huella * 31 + firma.charCodeAt(i)) | 0;

  const referencia = doc(db, "resumen", "totales");
  const actual = (await getDoc(referencia)).data() ?? {};
  const nuevo = {
    ...calcularTotalesFacturas(facturas.map((f) => f.data()), hoy),
    facturasAbiertasPorCliente: abiertas,
    numerosFacturaPorCliente: numeros,
    huellaClientes: huella,
  };
  const cambio = Object.entries(nuevo).some(([k, v]) => !igual(actual[k], v));
  if (!cambio) return;

  await setDoc(referencia, {
    ...nuevo,
    clientesActualizadoEn:
      actual.huellaClientes === huella ? (actual.clientesActualizadoEn ?? Date.now()) : Date.now(),
    actualizadoEn: Date.now(),
  });
}

// Arranca la escucha y devuelve cómo detenerla.
export default function mantenerPizarra() {
  let clientes = null;
  let facturas = null;
  let reloj = null;

  const programar = () => {
    if (!clientes || !facturas) return;
    clearTimeout(reloj);
    reloj = setTimeout(
      () =>
        recalcular(clientes, facturas).catch((error) =>
          console.error("No se pudieron actualizar los totales:", error),
        ),
      ESPERA,
    );
  };

  const alFallar = (error) => console.error("No se pudo escuchar para los totales:", error);
  const parar = [
    onSnapshot(query(collection(db, "clientes"), limit(MAXIMO)), (s) => {
      clientes = s.docs;
      programar();
    }, alFallar),
    onSnapshot(query(collectionGroup(db, "facturas"), limit(MAXIMO)), (s) => {
      facturas = s.docs;
      programar();
    }, alFallar),
  ];

  return () => {
    clearTimeout(reloj);
    parar.forEach((fn) => fn());
  };
}
