import { useState } from "react";
import PropTypes from "prop-types";
import { Box, Stack, TextField, Typography, useTheme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import PersonIcon from "@mui/icons-material/Person";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import DashboardIcon from "@mui/icons-material/Dashboard";
import { httpsCallable } from "firebase/functions";
import { functions } from "../Firebase/Firebase";
import { usePantallaCompacta } from "../../Utils/pantalla";
import LoadingLogo from "../LoadingLogo/LoadingLogo";
import Seccion from "../FormularioEquipo/Seccion";
import AvatarUsuario from "./AvatarUsuario";
import ElegirGenero from "./ElegirGenero";
import ElegirRol from "./ElegirRol";
import MenuDelRol from "./MenuDelRol";
import { coloresDeUsuarios } from "./piezasUsuarios";
import { AVISO_NOMBRE_RESERVADO, nombreDelRol, nombreReservado, permisosDelRol } from "./usuarios";
import BOTONES_MENU from "../RolesPermisos/botonesMenu";

const VACIO = { name: "", email: "", genero: "", role: "" };

const esCorreo = (correo) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

// CREAR UNA PERSONA (2026-10-28), en la pantalla de Usuarios, como Crear
// equipo: recuadros de color y, al lado, cómo va a quedar.
// - DATOS: nombre, correo y género;
// - ROL: las cuatro tarjetas;
// - MENÚ: su saludo y los botones de su menú, como lo verá al entrar.
//
// Crear y Limpiar viven afuera (encabezado o pie) y llegan por
// `idFormulario`.
export default function CrearUsuario({ idFormulario, anchoCompleto = false, onTerminar }) {
  const theme = useTheme();
  const colores = coloresDeUsuarios(theme);
  const esCelular = usePantallaCompacta();
  const [form, setForm] = useState(VACIO);
  const [creando, setCreando] = useState(false);

  const poner = (campo) => (valor) => setForm((f) => ({ ...f, [campo]: valor }));
  const botonesDelRol = BOTONES_MENU.filter((b) => permisosDelRol(form.role).includes(b.permiso)).length;

  const crear = async (event) => {
    event.preventDefault();
    const avisar = (mensaje) => onTerminar({ mensaje, severidad: "error" });
    if (!form.name.trim()) return avisar("Escribe el nombre.");
    if (nombreReservado(form.name)) return avisar(AVISO_NOMBRE_RESERVADO);
    if (!esCorreo(form.email.trim())) return avisar("El correo no tiene un formato válido.");
    if (!form.role) return avisar("Elige un rol.");

    setCreando(true);
    try {
      const { data } = await httpsCallable(functions, "createUser")({
        email: form.email.trim(),
        name: form.name.trim(),
        genero: form.genero,
        // Los permisos no viajan: el servidor los calcula a partir del rol.
        role: form.role,
      });
      onTerminar({ mensaje: `${form.name.trim()} quedó creado.`, severidad: "success", uid: data?.uid });
    } catch (error) {
      console.error(error);
      onTerminar({ mensaje: error.message || "No se pudo crear la cuenta.", severidad: "error" });
      setCreando(false);
    }
  };

  if (creando) return <LoadingLogo variante="anillo" height="40vh" text="Creando usuario..." />;

  // En el computador ancho, lo de adentro de un recuadro se reparte el alto
  // que le da la grilla, con aire entre una cosa y otra.
  const repartir = anchoCompleto ? { flex: 1, justifyContent: "space-evenly" } : undefined;

  const datos = (
    <Seccion titulo="DATOS" icono={<PersonIcon />} color={colores.datos}>
      <Stack spacing={2} sx={repartir}>
        <TextField
          name="name"
          label="Nombre completo"
          autoComplete="off"
          value={form.name}
          onChange={(e) => poner("name")(e.target.value)}
          fullWidth
        />
        <TextField
          name="email"
          type="email"
          label="Correo"
          autoComplete="off"
          value={form.email}
          onChange={(e) => poner("email")(e.target.value)}
          fullWidth
        />
        <ElegirGenero valor={form.genero} onChange={poner("genero")} />
      </Stack>
    </Seccion>
  );

  const rol = (
    <Seccion titulo="ROL" icono={<VerifiedUserIcon />} color={colores.rol}>
      <ElegirRol valor={form.role} onChange={poner("role")} columnas={esCelular ? 1 : 2} llenar={anchoCompleto} />
    </Seccion>
  );

  const muestra = (
    <Seccion titulo="MENÚ" icono={<DashboardIcon />} color={colores.muestra}>
      <Stack spacing={anchoCompleto ? 2 : 1.5} sx={anchoCompleto ? { flex: 1 } : undefined}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            p: 1.5,
            borderRadius: 2,
            bgcolor: alpha(colores.muestra, 0.06),
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <AvatarUsuario usuario={{ id: "nuevo", name: form.name, email: form.email }} tamano={48} />
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="body2" color="text.secondary">
              {form.genero === "femenino" ? "Bienvenida," : form.genero === "masculino" ? "Bienvenido," : "Hola,"}
            </Typography>
            <Typography noWrap sx={{ fontWeight: 700 }}>
              {form.name.trim() || "Sin nombre"}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {form.role ? nombreDelRol(form.role) : "Sin rol"}
            </Typography>
          </Box>
        </Box>
        <Typography variant="body2" sx={{ fontWeight: 700 }}>
          {form.role
            ? `Su menú: ${botonesDelRol} de ${BOTONES_MENU.length} botones`
            : "Elige un rol para ver su menú"}
        </Typography>
        <MenuDelRol rol={form.role} compacto={esCelular} llenar={anchoCompleto} />
      </Stack>
    </Seccion>
  );

  return (
    <form
      id={idFormulario}
      onSubmit={crear}
      onReset={(e) => {
        e.preventDefault();
        setForm(VACIO);
      }}
      style={anchoCompleto ? { minHeight: "100%", display: "flex" } : undefined}
    >
      {anchoCompleto ? (
        // DATOS y ROL arriba, del mismo alto; el MENÚ abajo, a lo ancho.
        <Box
          sx={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gridTemplateRows: "auto 1fr",
            gap: 2,
            pb: 2,
          }}
        >
          {datos}
          {rol}
          <Box sx={{ gridColumn: "1 / -1", display: "grid" }}>{muestra}</Box>
        </Box>
      ) : (
        <Stack spacing={2} sx={{ pt: 1, pb: 2, flex: 1 }}>
          {datos}
          {rol}
          {muestra}
        </Stack>
      )}
    </form>
  );
}

CrearUsuario.propTypes = {
  idFormulario: PropTypes.string.isRequired,
  anchoCompleto: PropTypes.bool,
  // ({ mensaje, severidad, uid }): la vista avisa y, si se creó (`uid`),
  // vuelve a leer la lista y abre su ficha.
  onTerminar: PropTypes.func.isRequired,
};
