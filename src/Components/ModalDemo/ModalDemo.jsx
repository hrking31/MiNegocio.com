import {
  Box,
  Button,
  Stack,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import SpaceDashboardIcon from "@mui/icons-material/SpaceDashboard";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

// La bienvenida de la demo. Tiene que dejar claro tres cosas: que la app tiene
// DOS partes (la tienda y el panel), cómo se pasa de una a otra y qué probar.
export default function ModalDemo({ open, onClose }) {
  const navigate = useNavigate();

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" scroll="paper">
      <DialogTitle sx={{ pb: 1 }}>Bienvenido a la demo de Mi negocio.com</DialogTitle>

      <DialogContent>
        <Typography variant="body1" sx={{ mb: 2 }}>
          Esta aplicación tiene <strong>dos partes</strong>. Entras como
          visitante, sin registro ni contraseña.
        </Typography>

        <Stack spacing={1.5} sx={{ mb: 2.5 }}>
          <Parte
            icono={<StorefrontIcon />}
            color="custom.accent"
            titulo="La tienda"
            texto="Es lo que ven tus clientes: el catálogo de equipos y el carrito para pedir cotización."
          />
          <Parte
            icono={<SpaceDashboardIcon />}
            color="primary.main"
            titulo="El panel de gestión"
            texto="Es lo que usa la empresa: solicitudes, cotizaciones, cuentas de cobro, clientes, equipos y usuarios."
          />
        </Stack>

        <Typography variant="subtitle2" sx={{ mb: 0.75, color: "text.primary" }}>
          Prueba esto
        </Typography>
        <Box
          component="ol"
          sx={{ m: 0, pl: 2.5, "& li": { mb: 0.5 }, color: "text.secondary" }}
        >
          <li>
            <Typography variant="body2" component="span">
              Toca <strong>Entrar al panel</strong>.
            </Typography>
          </li>
          <li>
            <Typography variant="body2" component="span">
              Crea un equipo nuevo, con foto si quieres.
            </Typography>
          </li>
          <li>
            <Typography variant="body2" component="span">
              Vuelve a la tienda y búscalo en el catálogo.
            </Typography>
          </li>
        </Box>

        <Typography variant="subtitle2" sx={{ mt: 2, mb: 0.75, color: "text.primary" }}>
          ¿Cómo pasar de una parte a otra?
        </Typography>
        <Box
          component="ul"
          sx={{ m: 0, pl: 2.5, "& li": { mb: 0.75 }, color: "text.secondary" }}
        >
          <li>
            <Typography variant="body2" component="span">
              <strong>De la tienda al panel:</strong> botón{" "}
              <strong>Panel de gestión</strong>.
            </Typography>
            <Box component="ul" sx={{ m: 0, mt: 0.5, pl: 2.5 }}>
              <li>
                <Typography variant="body2" component="span">
                  Computador: al final de la columna izquierda.
                </Typography>
              </li>
              <li>
                <Typography variant="body2" component="span">
                  Celular: al final del menú ☰.
                </Typography>
              </li>
            </Box>
          </li>
          <li>
            <Typography variant="body2" component="span">
              <strong>Del panel a la tienda:</strong> ícono de la tienda 🏪, arriba.
            </Typography>
          </li>
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 2 }}>
          Los datos son compartidos entre todos los visitantes: no escribas
          información real.
        </Typography>
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          pb: 2,
          flexDirection: { xs: "column-reverse", sm: "row" },
          gap: 1,
          "& > :not(style)": { m: 0 },
        }}
      >
        <Button onClick={onClose} sx={{ width: { xs: "100%", sm: "auto" } }}>
          Ver la tienda
        </Button>
        <Button
          onClick={() => navigate("/acceso", { state: { desdeDemo: true } })}
          variant="contained"
          sx={{ width: { xs: "100%", sm: "auto" } }}
        >
          Entrar al panel
        </Button>
      </DialogActions>
    </Dialog>
  );
}

ModalDemo.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

// Una de las dos partes de la app, con su ícono y una frase.
function Parte({ icono, color, titulo, texto }) {
  return (
    <Stack
      direction="row"
      spacing={1.5}
      alignItems="flex-start"
      sx={{
        p: 1.5,
        borderRadius: 2,
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Box sx={{ color, display: "flex", pt: "2px" }}>{icono}</Box>
      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "text.primary" }}>
          {titulo}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {texto}
        </Typography>
      </Box>
    </Stack>
  );
}

Parte.propTypes = {
  icono: PropTypes.node.isRequired,
  color: PropTypes.string.isRequired,
  titulo: PropTypes.string.isRequired,
  texto: PropTypes.string.isRequired,
};
