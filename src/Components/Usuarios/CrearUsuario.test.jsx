import { screen } from "@testing-library/react";
import { renderConProviders } from "../../test/utils";
import CrearUsuario from "./CrearUsuario";

// Crear un usuario de muestra (la pantalla de Usuarios). Se prueba que no se
// mande nada incompleto y que se mande lo correcto. Los permisos no viajan:
// se calculan a partir del rol (ver demo/funciones.js).
const crearUsuario = vi.hoisted(() => vi.fn());

vi.mock("../Firebase/Firebase", () => ({ functions: {} }));
vi.mock("firebase/functions", () => ({ httpsCallable: () => crearUsuario }));

// Crear y Limpiar viven afuera del formulario (encabezado o pie) y llegan por
// su id: acá van al lado.
const abrir = () => {
  const onTerminar = vi.fn();
  const resultado = renderConProviders(
    <>
      <CrearUsuario idFormulario="form-prueba" onTerminar={onTerminar} />
      <button type="submit" form="form-prueba">
        CREAR
      </button>
    </>,
  );
  return { ...resultado, onTerminar };
};

const llenar = async (
  usuario,
  { nombre = "Aida Pérez", correo = "aida@minegocio.com", rol = /^Gestor Editor/ } = {},
) => {
  if (nombre) await usuario.type(screen.getByLabelText(/Nombre completo/), nombre);
  if (correo) await usuario.type(screen.getByLabelText(/^Correo/), correo);
  await usuario.click(screen.getByRole("button", { name: "Femenino" }));
  if (rol) await usuario.click(screen.getByRole("radio", { name: rol }));
};

const crear = (usuario) => usuario.click(screen.getByRole("button", { name: "CREAR" }));

beforeEach(() => {
  crearUsuario.mockReset();
  crearUsuario.mockResolvedValue({ data: { uid: "nuevo1" } });
});

describe("CrearUsuario — lo que no deja pasar", () => {
  it.each([
    ["sin nombre", { nombre: "" }, "Escribe el nombre."],
    // El campo es type="email": uno sin punto en el dominio pasa esa barrera
    // y llega a la validación del componente.
    ["con un correo sin dominio completo", { correo: "aida@minegocio" }, "El correo no tiene un formato válido."],
    ["sin rol", { rol: null }, "Elige un rol."],
  ])("%s no crea nada", async (_caso, datos, mensaje) => {
    const { usuario, onTerminar } = abrir();

    await llenar(usuario, datos);
    await crear(usuario);

    expect(onTerminar).toHaveBeenCalledWith({ mensaje, severidad: "error" });
    expect(crearUsuario).not.toHaveBeenCalled();
  });
});

describe("CrearUsuario — lo que manda", () => {
  it("manda los datos y el rol, sin permisos, y avisa con el id nuevo", async () => {
    const { usuario, onTerminar } = abrir();

    await llenar(usuario);
    await crear(usuario);

    expect(crearUsuario).toHaveBeenCalledWith({
      email: "aida@minegocio.com",
      name: "Aida Pérez",
      genero: "femenino",
      role: "gestorEditor",
    });
    expect(onTerminar).toHaveBeenCalledWith({
      mensaje: "Aida Pérez quedó creado.",
      severidad: "success",
      uid: "nuevo1",
    });
  });

  it("si el servidor la rechaza, avisa su motivo y deja lo escrito", async () => {
    crearUsuario.mockRejectedValue(new Error("El correo ya está registrado."));
    const { usuario, onTerminar } = abrir();

    await llenar(usuario);
    await crear(usuario);

    expect(onTerminar).toHaveBeenCalledWith({ mensaje: "El correo ya está registrado.", severidad: "error" });
    expect(await screen.findByLabelText(/Nombre completo/)).toHaveValue("Aida Pérez");
  });
});
