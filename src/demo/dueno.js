// EL DUEÑO DE LA DEMO Y SUS EQUIPOS DE MUESTRA.
//
// Los equipos de esta lista solo los puede editar o eliminar la cuenta del
// dueño; los que se creen después, cualquier visitante. El bloqueo de verdad
// está en firestore.rules: la lista y el UID de aquí y de allá deben ser
// iguales. Aquí solo sirven para no mostrar botones que la base rechazaría.

// El identificador de la cuenta (consola de Firebase > Authentication). No es
// una contraseña.
export const UID_DUENO = "rPay2dLWNRVbhJZhdEqeyEBJZml1";

export const EQUIPOS_PROTEGIDOS = [
  "APq7k6ZR88JKyH3P5IcW", // Retroexcavadora John Deere 310SK
  "ROZKYUbvI3xg2jvxOZfm", // Corne ZMK Visualizer
  "Rn6Rsch6dEWphLNMjFwl", // Alarmas ITX
  "a77hk0r7dbdfu94r7cfl", // Demo Bolsa
  "dWjNWPUDeEV9RyIfqFGU", // Chat de Tránsito IA
  "kVvegpyZNN8PRBhEMRxM", // VoxDei
  "q08jWB4FNldniRxdapRm", // Mi negocio.com
  "rD4cQUYBfxuK2W2ZYu2G", // Corne Keyboard
];

export const puedeCambiarEquipo = (equipoId, uid) =>
  uid === UID_DUENO || !EQUIPOS_PROTEGIDOS.includes(equipoId);
