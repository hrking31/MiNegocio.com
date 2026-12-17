import { screen } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";
import { renderConProviders } from "../../test/utils";
import { authContext } from "../../Context/useAuth";
import Login from "./Login";

// La puerta de la demo: un solo botón, sin cuentas ni contraseñas.
const abrir = (entrarComoVisitante) =>
  renderConProviders(
    <authContext.Provider value={{ entrarComoVisitante }}>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/adminforms" element={<p>Panel de administración</p>} />
      </Routes>
    </authContext.Provider>,
  );

const tocar = (usuario) =>
  usuario.click(screen.getByRole("button", { name: "ENTRAR COMO VISITANTE" }));

describe("Login de la demo", () => {
  it("no pide correo ni contraseña", () => {
    abrir(vi.fn());

    expect(screen.queryByLabelText(/Correo/)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/Contraseña/)).not.toBeInTheDocument();
  });

  it("entra como visitante y lo lleva al panel", async () => {
    const entrar = vi.fn(() => Promise.resolve());
    const { usuario } = abrir(entrar);

    await tocar(usuario);

    expect(entrar).toHaveBeenCalled();
    expect(await screen.findByText("Panel de administración")).toBeInTheDocument();
  });

  it("manda el apodo que la persona escriba", async () => {
    const entrar = vi.fn(() => Promise.resolve());
    const { usuario } = abrir(entrar);

    await usuario.type(screen.getByLabelText(/Cómo te llamas/), "Laura");
    await tocar(usuario);

    expect(entrar).toHaveBeenCalledWith("Laura");
  });

  it("si falla, lo dice y se queda donde está", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { usuario } = abrir(vi.fn(() => Promise.reject(new Error("x"))));

    await tocar(usuario);

    expect(
      await screen.findByText("No se pudo entrar a la demo. Inténtalo de nuevo."),
    ).toBeInTheDocument();
    expect(screen.queryByText("Panel de administración")).not.toBeInTheDocument();
  });
});
