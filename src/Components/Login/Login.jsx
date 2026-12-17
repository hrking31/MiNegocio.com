import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useAuth } from "../../Context/useAuth";
import useSnackbar from "../../Hooks/useSnackbar";
import AppSnackbar from "../AppSnackbar/AppSnackbar";
import LogoNegocio from "../../assets/MiNegocio.svg";
import { UID_DUENO } from "../../demo/dueno";
import { AVISO_NOMBRE_RESERVADO, MAXIMO_APODO, leerApodo, nombreReservado } from "../Usuarios/usuarios";

// Vive DENTRO del carné de la puerta (ver PuertaCarne y VistaAcceso): el logo,
// el botón de visitante y el código de barras de adorno. Los visitantes entran
// con una sesión anónima y, si quieren, un apodo; el ingreso con Google es solo
// para el dueño. Con la sesión ya abierta (quien vuelve desde la demo), el
// botón es CONTINUAR.
//
// El carné es blanco también en modo oscuro (es el objeto de la marca), así
// que adentro los colores son fijos, de día.
const TINTA = "#0F172A";
const SUAVE = "#475569";
const VERDE = "#0E6B73";

const botonVerde = {
  height: 46,
  borderRadius: "8px",
  bgcolor: VERDE,
  color: "#FFFFFF",
  font: '700 15px "Montserrat", sans-serif',
  letterSpacing: ".06em",
  boxShadow: "none",
  "&:hover": { bgcolor: "#0B5960", boxShadow: "none" },
};

// El campo, con colores de día como el resto del carné.
const campo = {
  "& .MuiInputBase-input": { color: TINTA },
  "& .MuiInputLabel-root": { color: SUAVE },
  "& .MuiInputLabel-root.Mui-focused": { color: VERDE },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#C9CEDC" },
  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: VERDE },
  "& .MuiFormHelperText-root": { color: SUAVE, textAlign: "center", mx: 0 },
};

// La "G" de Google con sus cuatro colores.
const LogoGoogle = () => (
  <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24s.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

export default function Login() {
  const navigate = useNavigate();
  const { user, entrarComoVisitante, entrarComoDueno } = useAuth();
  const esDueno = user?.uid === UID_DUENO;
  const [apodo, setApodo] = useState(leerApodo);
  const { snackbar, showSnackbar, closeSnackbar } = useSnackbar("error");

  const handleDueno = async () => {
    closeSnackbar();
    try {
      if (await entrarComoDueno()) navigate("/adminforms");
      else showSnackbar("Esa cuenta no es la del dueño.");
    } catch (error) {
      // Cerrar la ventana de Google sin elegir cuenta no es un error.
      if (error.code === "auth/popup-closed-by-user") return;
      console.error("No se pudo entrar con Google:", error);
      showSnackbar("No se pudo entrar con Google. Inténtalo de nuevo.");
    }
  };

  const handleVisitante = async (event) => {
    event.preventDefault();
    closeSnackbar();
    if (!esDueno && nombreReservado(apodo)) {
      showSnackbar(AVISO_NOMBRE_RESERVADO);
      return;
    }
    try {
      if (!esDueno) await entrarComoVisitante(apodo);
      navigate("/adminforms");
    } catch (error) {
      console.error("No se pudo entrar como visitante:", error);
      showSnackbar("No se pudo entrar a la demo. Inténtalo de nuevo.");
    }
  };

  return (
    <>
      <Box sx={{ p: "14px 26px 12px", display: "grid", gap: "14px" }}>
        {/* El logo recortado al dibujo: el archivo trae margen alrededor. */}
        <Box
          component="svg"
          viewBox="0 0 100 100"
          role="img"
          aria-label="Mi negocio.com"
          sx={{ justifySelf: "center", height: 88, width: "auto", display: "block", mt: "4px" }}
        >
          <image href={LogoNegocio} x="0" y="0" width="100" height="100" />
        </Box>

        <Typography
          component="h1"
          sx={{
            justifySelf: "center",
            textAlign: "center",
            font: '700 17px "Montserrat", sans-serif',
            letterSpacing: ".02em",
            color: TINTA,
            mb: "4px",
          }}
        >
          Acceso a la demo
        </Typography>

        <Box component="form" onSubmit={handleVisitante} sx={{ display: "grid", gap: "10px" }}>
          {!esDueno && (
            <TextField
              size="small"
              label="¿Cómo te llamas? (opcional)"
              value={apodo}
              onChange={(e) => setApodo(e.target.value)}
              autoComplete="off"
              inputProps={{ maxLength: MAXIMO_APODO }}
              helperText="Usa un apodo: los demás visitantes lo verán."
              sx={campo}
            />
          )}
          <Button type="submit" variant="contained" sx={botonVerde}>
            {user ? "CONTINUAR" : "ENTRAR COMO VISITANTE"}
          </Button>
        </Box>
        <Typography sx={{ font: '400 12px "Open Sans", sans-serif', color: SUAVE, textAlign: "center" }}>
          Sin registro ni contraseña. No escribas datos reales.
        </Typography>

        {!esDueno && (
          <Button size="small" onClick={handleDueno} startIcon={<LogoGoogle />} sx={{ color: SUAVE }}>
            Soy el dueño
          </Button>
        )}
      </Box>

      {/* El pie del carné: un código de barras de adorno. */}
      <Box sx={{ display: "grid", p: "6px 24px 18px" }}>
        <Box
          aria-hidden="true"
          sx={{
            width: "100%",
            height: 26,
            opacity: 0.8,
            background:
              "repeating-linear-gradient(90deg, #0F172A 0 2px, transparent 2px 4px, #0F172A 4px 7px, transparent 7px 9px, #0F172A 9px 10px, transparent 10px 14px, #0F172A 14px 17px, transparent 17px 19px)",
            maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          }}
        />
      </Box>

      <AppSnackbar snackbar={snackbar} onClose={closeSnackbar} />
    </>
  );
}
