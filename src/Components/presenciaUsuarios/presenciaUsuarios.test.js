import { CLAVE_PAUSA, registrarConexion } from "./presenciaUsuarios";

const rtdb = vi.hoisted(() => ({
  oyentes: {},
  set: vi.fn(() => Promise.resolve()),
  alSalirBorrar: vi.fn(() => Promise.resolve()),
  alSalirGuardar: vi.fn(() => Promise.resolve()),
}));

vi.mock("../../Components/Firebase/Firebase.js", () => ({ database: {} }));
vi.mock("firebase/database", () => ({
  ref: (_db, ruta) => ruta,
  set: rtdb.set,
  onValue: (ruta, cb) => {
    rtdb.oyentes[ruta] = cb;
    return () => delete rtdb.oyentes[ruta];
  },
  onDisconnect: () => ({ remove: rtdb.alSalirBorrar, set: rtdb.alSalirGuardar }),
  serverTimestamp: () => "ahora",
}));

const llega = async (ruta, valor) => {
  rtdb.oyentes[ruta]({ val: () => valor });
  await Promise.resolve();
};
const conectar = () => llega(".info/connected", true);

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
});

describe("presencia en línea", () => {
  it("el registro del visitante se borra al desconectarse; el del dueño, no", async () => {
    registrarConexion("v1", "Laura", { visitante: true });
    await conectar();
    expect(rtdb.alSalirBorrar).toHaveBeenCalled();
    expect(rtdb.set).toHaveBeenCalledWith("usuariosConectados/v1", {
      online: true,
      timestamp: "ahora",
      nombre: "Laura",
    });

    registrarConexion("dueño");
    await conectar();
    expect(rtdb.alSalirGuardar).toHaveBeenCalledWith({ online: false, timestamp: "ahora" });
  });

  it("si otro aparato la marca desconectada, se vuelve a anotar", async () => {
    registrarConexion("u1");
    await conectar();
    rtdb.set.mockClear();

    await llega("usuariosConectados/u1", { online: false });

    expect(rtdb.set).toHaveBeenCalledTimes(1);
  });

  it("si está saliendo a propósito, no se vuelve a anotar", async () => {
    registrarConexion("v1", "", { visitante: true });
    await conectar();
    rtdb.set.mockClear();
    localStorage.setItem(CLAVE_PAUSA, "v1");

    await llega("usuariosConectados/v1", null);

    expect(rtdb.set).not.toHaveBeenCalled();
  });
});
