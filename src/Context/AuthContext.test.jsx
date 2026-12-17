import { render, screen, act } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../Store/Slices/userSlice";
import presenciaReducer from "../Store/Slices/presenciaSlice";
import { AuthProvider } from "./AuthContext";
import { useAuth } from "./useAuth";
import RolesPermisos from "../Components/RolesPermisos/RolesPermisos";
import { UID_DUENO } from "../demo/dueno";

// A la demo solo entran dos clases de sesión: el visitante anónimo y el dueño.
const nube = vi.hoisted(() => ({
  alCambiarSesion: null,
  salir: vi.fn(() => Promise.resolve()),
  leerFicha: vi.fn(),
  auth: {},
}));

vi.mock("../Components/Firebase/Firebase", () => ({ auth: nube.auth, db: {}, database: {} }));

vi.mock("firebase/auth", () => ({
  onAuthStateChanged: (_auth, cb) => {
    nube.alCambiarSesion = cb;
    return () => {};
  },
  signOut: nube.salir,
}));

vi.mock("firebase/firestore", () => ({
  doc: (_db, ...partes) => partes.join("/"),
  getDoc: nube.leerFicha,
}));

vi.mock("firebase/database", () => ({
  ref: () => ({}),
  set: vi.fn(),
  onValue: () => () => {},
}));

vi.mock("../Components/presenciaUsuarios/presenciaUsuarios", () => ({
  registrarConexion: () => () => {},
}));

vi.mock("../demo/pizarra", () => ({ default: () => () => {} }));

function QuienSoy() {
  const { user, loading } = useAuth();
  if (loading) return <p>cargando</p>;
  return <p>{user ? `${user.name}: ${user.role}` : "sin sesión"}</p>;
}

const montar = () => {
  const store = configureStore({
    reducer: { user: userReducer, presence: presenciaReducer },
  });
  render(
    <Provider store={store}>
      <AuthProvider>
        <QuienSoy />
      </AuthProvider>
    </Provider>,
  );
  return store;
};

const entrar = (sesion) => {
  nube.auth.currentUser = sesion;
  return act(async () => nube.alCambiarSesion(sesion));
};

beforeEach(() => vi.clearAllMocks());

describe("AuthContext — quién entra a la demo", () => {
  it("el visitante entra como administrador y con todos sus permisos (el menú se arma con ellos)", async () => {
    const store = montar();
    await entrar({ uid: "v1", isAnonymous: true });

    expect(await screen.findByText("Visitante V1: administrador")).toBeInTheDocument();
    expect(store.getState().user.permisos).toEqual(RolesPermisos.administrador);
  });

  it("el dueño toma el nombre de su ficha", async () => {
    nube.leerFicha.mockResolvedValue({ exists: () => true, data: () => ({ name: "Hernando" }) });
    montar();
    await entrar({ uid: UID_DUENO, email: "duenio@minegocio.com" });

    expect(await screen.findByText("Hernando: administrador")).toBeInTheDocument();
  });

  it("cualquier otra cuenta se cierra", async () => {
    montar();
    await entrar({ uid: "otro", isAnonymous: false });

    expect(nube.salir).toHaveBeenCalled();
  });

  it("sin sesión, no hay usuario", async () => {
    montar();
    await entrar(null);

    expect(screen.getByText("sin sesión")).toBeInTheDocument();
  });
});
