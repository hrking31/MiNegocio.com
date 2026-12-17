import { Button } from "@mui/material";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { useAuth } from "../../Context/useAuth";
import { nombreDelRol } from "./usuarios";

// Solo el Administrador entra a Usuarios: un visitante que se puso otro rol
// necesita cómo volver. Flota abajo, en el menú.
export default function VolverAAdministrador() {
  const { user, cambiarMiPerfil } = useAuth();
  if (!user?.visitante || user.role === "administrador") return null;

  return (
    <Button
      variant="contained"
      color="accent"
      size="small"
      startIcon={<AdminPanelSettingsIcon />}
      onClick={() => cambiarMiPerfil({ name: user.name, genero: user.genero, role: "administrador" })}
      sx={{
        position: "fixed",
        bottom: 12,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 10,
        borderRadius: 5,
        whiteSpace: "nowrap",
        textTransform: "none",
      }}
    >
      Probando como {nombreDelRol(user.role)} · Volver a Administrador
    </Button>
  );
}
