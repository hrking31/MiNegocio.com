import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { renderConProviders } from "../../test/utils";
import VistaUsuarios from "./VistaUsuarios";
import { UID_DUENO } from "../../demo/dueno";

// USUARIOS: crear, ver, editar y eliminar en una sola pantalla (2026-10-28;
// antes eran dos pantallas y dos botones en el menú). Lo que importa: el
// personal se lee una vez; tocar a alguien abre su ficha y EDITAR su editor;
// con cambios sin guardar pregunta antes de dejarlo; y NUEVO USUARIO abre el
// formulario.
const nube = vi.hoisted(() => ({
  getDocs: vi.fn(),
}));

vi.mock("../../Components/Firebase/Firebase", () => ({ db: {} }));
vi.mock("firebase/firestore", () => ({
  collection: (_db, ...partes) => partes.join("/"),
  getDocs: nube.getDocs,
}));
const sesion = vi.hoisted(() => ({ logout: vi.fn(), cambiarMiPerfil: vi.fn() }));
vi.mock("../../Context/useAuth", () => ({ useAuth: () => sesion }));
// Del encabezado solo importan los botones de la vista.
vi.mock("../../Components/HeaderUsuario/HeaderUsuario", () => ({
  default: function HeaderFalso({ acciones }) {
    return <div>{acciones}</div>;
  },
}));

const personal = [
  { id: "u1", name: "Aida Pérez", email: "aida@minegocio.com", genero: "femenino", role: "gestorEditor" },
  { id: "u2", name: "Carlos Ríos", email: "carlos@minegocio.com", genero: "masculino", role: "gestorFacturacion" },
];

const comoDocs = (lista) => ({ docs: lista.map(({ id, ...resto }) => ({ id, data: () => resto })) });

// Todos los anchos mínimos coinciden: el computador ancho.
const matchMediaOriginal = window.matchMedia;
beforeEach(() => {
  vi.clearAllMocks();
  window.matchMedia = (query) => ({ ...matchMediaOriginal(query), matches: query.includes("min-width") });
  nube.getDocs.mockResolvedValue(comoDocs(personal));
});
afterEach(() => {
  window.matchMedia = matchMediaOriginal;
});

const abrir = (ruta = "/vistausuarios") =>
  renderConProviders(
    <Routes>
      <Route path="/vistausuarios/*" element={<VistaUsuarios />} />
      <Route path="/adminforms" element={<div>MENÚ PRINCIPAL</div>} />
    </Routes>,
    {
      ruta,
      estadoInicial: {
        user: { uid: "admin", name: "Jefe", photoURL: "", role: "administrador", genero: "masculino" },
        presence: { usuariosConectados: { u1: { online: true, timestamp: Date.now() } } },
      },
    },
  );

describe("VistaUsuarios", () => {
  it("lee el personal una vez y tocar a alguien abre su ficha", async () => {
    const { usuario } = abrir();

    expect(await screen.findByText("Elige a alguien de la lista")).toBeInTheDocument();
    await usuario.click(screen.getByRole("button", { name: /Aida Pérez/ }));

    expect(screen.getByRole("heading", { name: /Aida Pérez/ })).toBeInTheDocument();
    // Pasar a la ficha no vuelve a leer.
    expect(nube.getDocs).toHaveBeenCalledTimes(1);
  });

  it("muestra a quien está visitando la demo, solo para mirar", async () => {
    const { usuario } = renderConProviders(
      <Routes>
        <Route path="/vistausuarios/*" element={<VistaUsuarios />} />
      </Routes>,
      {
        ruta: "/vistausuarios",
        estadoInicial: {
          user: { uid: "abcd99", name: "Visitante ABCD", role: "administrador" },
          presence: {
            usuariosConectados: {
              abcd99: { online: true, timestamp: Date.now() },
              zzzz11: { online: false, timestamp: Date.now() },
              wxyz22: { online: true, timestamp: Date.now() },
            },
          },
        },
      },
    );

    await usuario.click(await screen.findByRole("button", { name: /Visitante WXYZ/ }));

    expect(screen.queryByText(/Visitante conectado ahora/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "EDITAR" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "ELIMINAR" })).toBeDisabled();
    expect(screen.queryByText("Visitante ZZZZ")).not.toBeInTheDocument();
  });

  it("el visitante cambia su propio rol, sin poder eliminarse", async () => {
    const { usuario } = renderConProviders(
      <Routes>
        <Route path="/vistausuarios/*" element={<VistaUsuarios />} />
        <Route path="/adminforms" element={<div>MENÚ PRINCIPAL</div>} />
      </Routes>,
      {
        ruta: "/vistausuarios/abcd99",
        estadoInicial: {
          user: { uid: "abcd99", name: "Laura", genero: "", role: "administrador" },
          presence: { usuariosConectados: { abcd99: { online: true, timestamp: Date.now() } } },
        },
      },
    );

    await usuario.click(await screen.findByRole("button", { name: "EDITAR" }));
    expect(screen.getByRole("button", { name: "Eliminar usuario" })).toBeDisabled();

    await usuario.click(screen.getByRole("radio", { name: /^Gestor Editor/ }));
    await usuario.click(screen.getByRole("button", { name: "Guardar cambios" }));

    expect(sesion.cambiarMiPerfil).toHaveBeenCalledWith({
      uid: "abcd99",
      name: "Laura",
      genero: "",
      role: "gestorEditor",
    });
    expect(screen.getByText("MENÚ PRINCIPAL")).toBeInTheDocument();
  });

  it("la ficha del dueño tiene los mismos botones, apagados, y un correo de muestra", async () => {
    nube.getDocs.mockResolvedValue(comoDocs([{ id: UID_DUENO, name: "Hernando", role: "administrador" }]));
    abrir(`/vistausuarios/${UID_DUENO}`);

    expect(await screen.findByRole("button", { name: "EDITAR" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "ELIMINAR" })).toBeDisabled();
    expect(screen.getAllByText("propietario@demo.com").length).toBeGreaterThan(0);
  });

  it("a un usuario de muestra solo lo elimina quien lo creó", async () => {
    nube.getDocs.mockResolvedValue(
      comoDocs([
        { ...personal[0], creadoPor: "admin" },
        { ...personal[1], creadoPor: "otra-sesion" },
      ]),
    );
    const { usuario } = abrir("/vistausuarios/u1");

    expect(await screen.findByRole("button", { name: "ELIMINAR" })).toBeEnabled();
    await usuario.click(screen.getByRole("button", { name: /Carlos Ríos/ }));
    expect(screen.getByRole("button", { name: "ELIMINAR" })).toBeDisabled();
  });

  it("EDITAR abre el editor de esa persona", async () => {
    const { usuario } = abrir("/vistausuarios/u1");

    await usuario.click(await screen.findByRole("button", { name: "EDITAR" }));

    expect(screen.getByLabelText(/Nombre completo/)).toHaveValue("Aida Pérez");
  });

  it("con cambios sin guardar, pregunta antes de pasar a otra persona", async () => {
    const { usuario } = abrir("/vistausuarios/u1/editar");

    await usuario.type(await screen.findByLabelText(/Nombre completo/), " X");
    await usuario.click(screen.getByRole("button", { name: /Carlos Ríos/ }));

    expect(await screen.findByText("Cambios sin guardar")).toBeInTheDocument();
    expect(screen.getByLabelText(/Nombre completo/)).toHaveValue("Aida Pérez X");

    await usuario.click(screen.getByRole("button", { name: "Salir sin guardar" }));
    expect(await screen.findByDisplayValue("Carlos Ríos")).toBeInTheDocument();
  });

  it("NUEVO USUARIO abre el formulario de crear", async () => {
    const { usuario } = abrir();

    await usuario.click(await screen.findByRole("button", { name: /NUEVO USUARIO/ }));

    expect(screen.getByLabelText(/Nombre completo/)).toHaveValue("");
    expect(screen.getByRole("button", { name: "Crear usuario" })).toBeInTheDocument();
  });
});

// Entre 1010 y 1500px (2026-10-29), como en Equipos: con alguien abierto la
// lista se guarda en una franja de caras, y su flecha la saca entera.
describe("VistaUsuarios — en el computador angosto", () => {
  beforeEach(() => {
    window.matchMedia = (query) => ({ ...matchMediaOriginal(query), matches: /min-width:1010px/.test(query) });
  });

  it("las caras de la franja abren a otra persona", async () => {
    const { usuario } = abrir("/vistausuarios/u1");

    expect(await screen.findByRole("heading", { name: /Aida Pérez/ })).toBeInTheDocument();
    await usuario.click(screen.getByRole("button", { name: "Carlos Ríos" }));
    expect(await screen.findByRole("heading", { name: /Carlos Ríos/ })).toBeInTheDocument();
  });

  it("la flecha saca la lista completa", async () => {
    const { usuario } = abrir("/vistausuarios/u1");

    await usuario.click(await screen.findByRole("button", { name: "Ver la lista completa" }));
    expect(await screen.findByPlaceholderText("Buscar usuario...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Esconder la lista" })).toBeInTheDocument();
  });
});
