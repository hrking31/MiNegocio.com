import { Box, Typography, useTheme } from "@mui/material";
import PropTypes from "prop-types";
import "./loadingLogo.css";
import "./variantes.css";

// Pantallas de carga de la app. Cada vista elige la suya con `variante`:
//   intercambio  las flechas del logo dan la vuelta y el logo late (la de siempre)
//   anillo       un anillo se llena alrededor del logo (guardar, crear)
//   camion       un camión con el logo recorre la ruta (enviar la solicitud)
//   manos        las dos mitades del apretón se juntan (acceso al panel)
//   nombre       «Mi negocio.com» se escribe letra a letra (arranque general)
//   ondas        ondas y una campana, como los avisos (listas del panel)
// Los colores salen de las variables del theme, así que sirven en claro y oscuro.
// Todo es CSS, sin librerías, y se detiene con «reducir movimiento».

const MANOS =
  "M323.4 85.2l-96.8 78.4c-16.1 13-19.2 36.4-7 53.1c12.9 17.8 38 21.3 55.3 7.8l99.3-77.2c7-5.4 17-4.2 22.5 2.8s4.2 17-2.8 22.5l-20.9 16.2L550.2 352H592c26.5 0 48-21.5 48-48V176c0-26.5-21.5-48-48-48H516h-4-.7l-3.9-2.5L434.8 79c-15.3-9.8-33.2-15-51.4-15c-21.8 0-43 7.5-60 21.2zm22.8 124.4l-51.7 40.2C263 274.4 217.3 268 193.7 235.6c-22.2-30.5-16.6-73.1 12.7-96.8l83.2-67.3c-11.6-4.9-24.1-7.4-36.8-7.4C234 64 215.7 69.6 200 80l-72 48H48c-26.5 0-48 21.5-48 48V304c0 26.5 21.5 48 48 48H156.2l91.4 83.4c19.6 17.9 49.9 16.5 67.8-3.1c5.5-6.1 9.2-13.2 11.1-20.6l17 15.6c19.5 17.9 49.9 16.6 67.8-2.9c4.5-4.9 7.8-10.6 9.9-16.5c19.4 13 45.8 10.3 62.1-7.5c17.9-19.5 16.6-49.9-2.9-67.8l-134.2-123z";
// Camión de Ferrequipos (mismo trazo que Components/Camion), viewBox 1024.
const CAMION =
  "M957.6 572.8L836.8 391.2c-3.2-4.8-8-7.2-13.6-7.2H704V224c0-17.6-14.4-32-32-32H96c-17.6 0-32 14.4-32 32v448c0 17.6 14.4 32 32 32h32c0 70.4 57.6 128 128 128s128-57.6 128-128h256c0 70.4 57.6 128 128 128s128-57.6 128-128h32c17.6 0 32-14.4 32-32v-90.4c0-3.2-0.8-6.4-2.4-8.8zM256 768c-35.2 0-64-28.8-64-64s28.8-64 64-64 64 28.8 64 64-28.8 64-64 64z m384-128H366.4c-22.4-38.4-63.2-64-110.4-64s-88.8 25.6-110.4 64H128V256h512v384z m128 128c-35.2 0-64-28.8-64-64s28.8-64 64-64 64 28.8 64 64-28.8 64-64 64z m128-128h-17.6c-22.4-38.4-63.2-64-110.4-64-23.2 0-44.8 6.4-64 17.6V448h95.2c5.6 0 10.4 2.4 12.8 7.2L892.8 572c1.6 2.4 3.2 5.6 3.2 8.8V640z";
const DURAZNO = "#FFBE98";
const VERDE = "#0B5960";

// El logo de la marca (docs/logo): cuadro verde, flechas y apretón de manos.
function Marca({ className = "" }) {
  return (
    <svg
      className={`ll-marca ${className}`}
      viewBox="36 0 440 440"
      role="img"
      aria-label="Mi negocio.com"
    >
      <rect x="36" y="0" width="440" height="440" rx="96" fill={VERDE} />
      <g className="ll-flechas">
        <path d="M104.1 176.4A158 158 0 0 1 373.4 114.3" fill="none" stroke={DURAZNO} strokeWidth="24" strokeLinecap="round" />
        <path d="M395.7,94.2L402.9,147L351.1,134.4Z" fill={DURAZNO} stroke={DURAZNO} strokeWidth="6" strokeLinejoin="round" />
        <path d="M407.9 263.6A158 158 0 0 1 138.6 325.7" fill="none" stroke={DURAZNO} strokeWidth="24" strokeLinecap="round" />
        <path d="M116.3,345.8L109.1,293L160.9,305.6Z" fill={DURAZNO} stroke={DURAZNO} strokeWidth="6" strokeLinejoin="round" />
      </g>
      <svg x="140" y="104" width="232" height="232" viewBox="0 0 640 512">
        <path d={MANOS} fill={DURAZNO} />
      </svg>
    </svg>
  );
}
Marca.propTypes = { className: PropTypes.string };

function Intercambio() {
  return <Marca className="ll-v-intercambio" />;
}

function Anillo() {
  return (
    <div className="ll-anillo">
      <svg className="ll-anillo-arco" viewBox="0 0 150 150" aria-hidden="true">
        <circle className="ll-anillo-fondo" cx="75" cy="75" r="68" fill="none" strokeWidth="6" />
        <circle className="ll-anillo-lleno" cx="75" cy="75" r="68" fill="none" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <Marca />
    </div>
  );
}

function Camion() {
  return (
    <div className="ll-camion-escena" aria-hidden="true">
      {/* El mismo camión de Ferrequipos (ícono cuadrado, sin estirar), con el
          apretón de manos de la marca dentro de la caja. */}
      <svg className="ll-camion" width="130" height="130" viewBox="0 0 1024 1024">
        <circle className="ll-humo" cx="40" cy="640" r="26" />
        <circle className="ll-humo ll-humo-2" cx="40" cy="640" r="26" />
        <path d={CAMION} fill="var(--ff-acento)" />
        <svg x="196" y="298" width="376" height="300" viewBox="0 0 640 512">
          <path d={MANOS} fill="var(--ff-acento)" />
        </svg>
        {/* Rines que giran dentro de las llantas del ícono (centros 256 y 768, hueco de radio 64). */}
        {[256, 768].map((cx) => (
          <g key={cx} className="ll-rueda">
            <circle cx={cx} cy="704" r="12" fill="var(--ff-acento)" />
            <path
              d={`M${cx} 656v96M${cx - 48} 704h96M${cx - 34} 670l68 68M${cx + 34} 670l-68 68`}
              stroke="var(--ff-acento)"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        ))}
      </svg>
      <div className="ll-ruta" />
    </div>
  );
}

function Manos() {
  return (
    <div className="ll-manos">
      <div className="ll-manos-chispa" />
      <svg viewBox="0 0 640 512" aria-hidden="true">
        <defs>
          <clipPath id="ll-mitad-izq"><rect x="0" y="0" width="322" height="512" /></clipPath>
          <clipPath id="ll-mitad-der"><rect x="322" y="0" width="330" height="512" /></clipPath>
        </defs>
        <g className="ll-mitad-i"><g clipPath="url(#ll-mitad-izq)"><path d={MANOS} fill={DURAZNO} /></g></g>
        <g className="ll-mitad-d"><g clipPath="url(#ll-mitad-der)"><path d={MANOS} fill={DURAZNO} /></g></g>
      </svg>
    </div>
  );
}

function Nombre() {
  const letras = "Mi negocio".split("");
  return (
    <div className="ll-nombre">
      <Marca className="ll-nombre-marca" />
      <div className="ll-palabra" aria-label="Mi negocio.com">
        {letras.map((l, i) => (
          <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 0.07}s` }}>
            {l === " " ? " " : l}
          </span>
        ))}
        <span className="ll-com" aria-hidden="true" style={{ animationDelay: `${letras.length * 0.07}s` }}>.com</span>
      </div>
      <div className="ll-linea"><i /></div>
    </div>
  );
}

function Ondas() {
  return (
    <div className="ll-ondas">
      <i className="ll-onda" />
      <i className="ll-onda" />
      <i className="ll-onda" />
      <Marca />
      <div className="ll-campana" aria-hidden="true">
        <svg viewBox="0 0 448 512">
          <path d="M224 0c-17.7 0-32 14.3-32 32V51.2C119 66 64 130.6 64 208v18.8c0 47-17.3 92.4-48.5 127.6l-7.4 8.3c-8.4 9.4-10.4 22.9-5.3 34.4S19.4 416 32 416H416c12.6 0 24-7.4 29.2-18.9s3.1-25-5.3-34.4l-7.4-8.3C401.3 319.2 384 273.9 384 226.8V208c0-77.4-55-142-128-156.8V32c0-17.7-14.3-32-32-32zm45.3 493.3c12-12 18.7-28.3 18.7-45.3H224 160c0 17 6.7 33.3 18.7 45.3s28.3 18.7 45.3 18.7s33.3-6.7 45.3-18.7z" />
        </svg>
      </div>
    </div>
  );
}

const VARIANTES = {
  intercambio: Intercambio,
  anillo: Anillo,
  camion: Camion,
  manos: Manos,
  nombre: Nombre,
  ondas: Ondas,
};

const LoadingLogo = ({
  height = "90vh",
  text = "Cargando...",
  variante = "intercambio",
}) => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";
  const Escena = VARIANTES[variante] || Intercambio;

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      height={height}
      width="100%"
      role="status"
      aria-live="polite"
      sx={{
        backgroundColor: "transparent",
        userSelect: "none",
      }}
    >
      <Box className={`ll-escena ll-escena-${variante}`}>
        <Escena />
      </Box>

      <Typography
        variant="h5"
        className={isDarkMode ? "shimmer-text-dark" : "shimmer-text-light"}
        sx={{
          fontWeight: 700,
          letterSpacing: "2px",
          textTransform: "uppercase",
          mb: 1.5,
          textAlign: "center",
        }}
      >
        {text}
      </Typography>
    </Box>
  );
};

LoadingLogo.propTypes = {
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  text: PropTypes.string,
  variante: PropTypes.oneOf(Object.keys(VARIANTES)),
};

export default LoadingLogo;
