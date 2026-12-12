import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import StorefrontIcon from "@mui/icons-material/Storefront";
import TvIcon from "@mui/icons-material/Tv";
import RequestQuoteIcon from "@mui/icons-material/RequestQuote";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import FolderSharedIcon from "@mui/icons-material/FolderShared";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import BuildIcon from "@mui/icons-material/Build";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import InstallMobileIcon from "@mui/icons-material/InstallMobile";
import GitHubIcon from "@mui/icons-material/GitHub";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import logoClaro from "../../../docs/logo/logo-claro.svg";
import logoOscuro from "../../../docs/logo/logo-oscuro.svg";

const URL_GITHUB = "https://github.com/hrking31/mi-negocio.com";

// Los pasos de "Cómo funciona", en el orden en que ocurre el negocio.
const PASOS = [
  {
    titulo: "El cliente arma su pedido",
    texto: "Elige equipos en la tienda, ajusta días y cantidades y envía la solicitud.",
  },
  {
    titulo: "El negocio la recibe",
    texto: "Llega al panel de la empresa y por WhatsApp, y suena el aviso para no perderla.",
  },
  {
    titulo: "Cotiza y factura",
    texto: "Prepara la cotización en PDF y registra al cliente con su factura.",
  },
  {
    titulo: "Cobra y hace seguimiento",
    texto: "Abonos, devoluciones y llamadas de cobro, con los vencimientos a la vista.",
  },
];

export default function Landing() {
  const theme = useTheme();
  const { palette } = theme;
  const oscuro = palette.mode === "dark";

  // Cada función lleva el color de su área, los mismos que usa el menú del panel.
  const funciones = [
    {
      icono: <StorefrontIcon />,
      color: palette.custom.accent,
      titulo: "Tienda y carrito",
      texto:
        "Catálogo con buscador y fotos. El cliente arma su pedido y lo envía por WhatsApp y al panel de administración de la empresa.",
    },
    {
      icono: <TvIcon />,
      color: palette.primary.main,
      titulo: "Modo kiosco",
      texto:
        "La misma tienda en una pantalla del mostrador, con protector de pantalla y sin iniciar sesión.",
    },
    {
      icono: <RequestQuoteIcon />,
      color: palette.info.main,
      titulo: "Cotizaciones",
      texto:
        "Recibe las solicitudes de la tienda, responde y descarga la cotización en PDF con tu marca.",
    },
    {
      icono: <ReceiptLongIcon />,
      color: palette.success.main,
      titulo: "Cuentas de cobro",
      texto:
        "Crea, busca y reimprime cuentas de cobro en PDF, con vista previa en pantalla.",
    },
    {
      icono: <FolderSharedIcon />,
      color: palette.warning.main,
      titulo: "Clientes y facturas",
      texto:
        "Ficha de cada cliente con sus facturas, abonos, depósitos, cargos adicionales y devoluciones.",
    },
    {
      icono: <SupportAgentIcon />,
      color: palette.custom.seccionGestion,
      titulo: "Seguimiento de cartera",
      texto:
        "Quién debe, qué equipos vencieron y a quién llamar hoy. Registra llamadas, prórrogas y devoluciones.",
    },
    {
      icono: <BuildIcon />,
      color: palette.custom.seccionEquiposAgregados,
      titulo: "Equipos con fotos",
      texto:
        "Crea y edita equipos con variantes y varias fotos. Las imágenes se comprimen solas.",
    },
    {
      icono: <AdminPanelSettingsIcon />,
      color: palette.custom.seccionDespacho,
      titulo: "Usuarios y roles",
      texto:
        "Cada persona ve solo lo que le toca. Roles con permisos y verificación en dos pasos.",
    },
    {
      icono: <InstallMobileIcon />,
      color: palette.custom.seccionDeposito,
      titulo: "App instalable",
      texto:
        "Se instala en el celular como una app, abre sin conexión y avisa cuando hay una versión nueva.",
    },
  ];

  return (
    <Box sx={{ overflowX: "hidden" }}>
      {/* ── Portada ───────────────────────────────────────────────── */}
      <Box
        component="header"
        sx={{
          position: "relative",
          textAlign: "center",
          px: 2,
          pt: { xs: 5, md: 9 },
          pb: { xs: 6, md: 10 },
          backgroundImage: `radial-gradient(ellipse at 50% 0%, ${alpha(
            palette.primary.main,
            oscuro ? 0.28 : 0.16,
          )} 0%, ${alpha(palette.primary.main, 0)} 70%), radial-gradient(circle at 85% 90%, ${alpha(
            palette.custom.accent,
            oscuro ? 0.12 : 0.1,
          )} 0%, ${alpha(palette.custom.accent, 0)} 55%)`,
        }}
      >
        <Container maxWidth="md">
          <Box
            component="img"
            src={oscuro ? logoOscuro : logoClaro}
            alt="Mi negocio.com"
            sx={{ width: { xs: "78%", sm: 380, md: 460 }, maxWidth: "100%", mb: { xs: 3, md: 4 } }}
          />

          <Typography
            variant="h2"
            component="h1"
            sx={{ fontSize: { xs: "1.7rem", sm: "2.4rem", md: "3rem" }, lineHeight: 1.15, mb: 2 }}
          >
            Alquiler, cotizaciones y cobros en un solo lugar
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 620, mx: "auto", mb: 4, fontSize: { xs: "1rem", md: "1.125rem" } }}
          >
            Tus clientes arman el pedido desde el celular. Tú cotizas, facturas y haces
            seguimiento desde un panel hecho para usarse en la calle, no solo en la oficina.
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            justifyContent="center"
            alignItems="stretch"
            sx={{ maxWidth: { xs: 360, sm: "none" }, mx: "auto" }}
          >
            <Button
              component={Link}
              to="/home"
              state={{ mostrarModal: true }}
              variant="contained"
              size="large"
              startIcon={<PlayArrowIcon />}
              sx={{ py: 1.4, px: 4, fontWeight: 700 }}
            >
              Ver demo
            </Button>
            <Button
              href={URL_GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              size="large"
              startIcon={<GitHubIcon />}
              sx={{ py: 1.4, px: 4 }}
            >
              Código en GitHub
            </Button>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            flexWrap="wrap"
            justifyContent="center"
            sx={{ mt: 3 }}
          >
            {["Sin registro", "Instalable en el celular", "Modo claro y oscuro"].map(
              (etiqueta) => (
                <Chip
                  key={etiqueta}
                  size="small"
                  label={etiqueta}
                  variant="outlined"
                  sx={{ borderColor: "divider", color: "text.secondary" }}
                />
              ),
            )}
          </Stack>
        </Container>
      </Box>

      {/* ── Funciones ─────────────────────────────────────────────── */}
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 9 }, px: { xs: 2, md: 3 } }}>
        <Encabezado
          sobre="Todo lo que incluye"
          titulo="Un sistema completo para negocios de alquiler"
          texto="Esta demo muestra la aplicación real, con todas sus funciones."
        />

        <Grid container spacing={{ xs: 2, md: 3 }}>
          {funciones.map((f) => (
            <Grid item xs={12} sm={6} md={4} key={f.titulo}>
              <TarjetaFuncion {...f} />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ── Avisos con la app cerrada ─────────────────────────────── */}
      <Box
        sx={{
          bgcolor: alpha(palette.primary.main, oscuro ? 0.1 : 0.06),
          borderTop: "1px solid",
          borderBottom: "1px solid",
          borderColor: "divider",
          py: { xs: 5, md: 9 },
          px: { xs: 2, md: 3 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box
                sx={(t) => ({
                  ...t.iconoDeRecuadro(palette.custom.accent, 44),
                  mb: 2,
                })}
              >
                <NotificationsActiveIcon />
              </Box>
              <Typography variant="h3" sx={{ mb: 1.5, fontSize: { xs: "1.5rem", md: "2rem" } }}>
                Avisos aunque la app esté cerrada
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 2.5 }}>
                Cuando entra una solicitud o hay algo que cobrar, el aviso llega al celular
                como el de WhatsApp. No tienes que tener la app abierta para enterarte a tiempo.
              </Typography>

              <Stack spacing={1.25} sx={{ mb: 2.5 }}>
                {[
                  "Se activan con un solo toque, una vez por aparato.",
                  "Cada persona los recibe en su celular y en su computador.",
                  "En iPhone funcionan con la app instalada en la pantalla de inicio.",
                ].map((linea) => (
                  <Stack key={linea} direction="row" spacing={1.25} alignItems="flex-start">
                    <CheckCircleIcon
                      fontSize="small"
                      sx={{ color: "custom.accent", mt: "2px", flexShrink: 0 }}
                    />
                    <Typography variant="body2">{linea}</Typography>
                  </Stack>
                ))}
              </Stack>

              <Typography variant="caption" color="text.secondary">
                En esta demo no se envían avisos reales: así se ven en la versión completa.
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <MaquetaAvisos />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── Cómo funciona ─────────────────────────────────────────── */}
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 9 }, px: { xs: 2, md: 3 } }}>
        <Encabezado sobre="Cómo funciona" titulo="Del pedido al cobro en cuatro pasos" />

        <Grid container spacing={{ xs: 2, md: 3 }}>
          {PASOS.map((paso, i) => (
            <Grid item xs={12} sm={6} md={3} key={paso.titulo}>
              <Box
                sx={{
                  height: "100%",
                  p: 2.5,
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: "background.paper",
                }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    fontWeight: 800,
                    mb: 1.5,
                  }}
                >
                  {i + 1}
                </Box>
                <Typography variant="h6" component="h3" sx={{ mb: 0.75 }}>
                  {paso.titulo}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {paso.texto}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ── Cierre ────────────────────────────────────────────────── */}
      <Box
        sx={{
          textAlign: "center",
          px: 2,
          py: { xs: 6, md: 9 },
          bgcolor: "primary.main",
          color: "primary.contrastText",
        }}
      >
        <Container maxWidth="sm">
          <Typography
            variant="h3"
            component="h2"
            sx={{ color: "inherit", fontSize: { xs: "1.5rem", md: "2rem" }, mb: 1.5 }}
          >
            ¿Quieres verlo funcionando?
          </Typography>
          <Typography sx={{ mb: 3, opacity: 0.9 }}>
            Entra como visitante, sin registro. Los datos son compartidos: no escribas
            información real.
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            justifyContent="center"
            sx={{ maxWidth: { xs: 360, sm: "none" }, mx: "auto" }}
          >
            <Button
              component={Link}
              to="/home"
              state={{ mostrarModal: true }}
              variant="contained"
              size="large"
              sx={{
                py: 1.3,
                px: 4,
                fontWeight: 700,
                bgcolor: "primary.contrastText",
                color: "primary.main",
                "&:hover": { bgcolor: "primary.contrastText", opacity: 0.9 },
              }}
            >
              Ver demo
            </Button>
            <Button
              href="mailto:hrking31@gmail.com"
              variant="outlined"
              size="large"
              sx={{
                py: 1.3,
                px: 4,
                color: "inherit",
                borderColor: alpha(palette.primary.contrastText, 0.6),
                "&:hover": { borderColor: "primary.contrastText", bgcolor: alpha(palette.primary.contrastText, 0.1) },
              }}
            >
              Contáctame
            </Button>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}

// El rótulo y el título que abren cada sección.
function Encabezado({ sobre, titulo, texto }) {
  return (
    <Box sx={{ textAlign: "center", mb: { xs: 3.5, md: 5 }, maxWidth: 720, mx: "auto" }}>
      <Typography
        variant="overline"
        sx={{ color: "custom.accent", fontWeight: 700, letterSpacing: "0.12em" }}
      >
        {sobre}
      </Typography>
      <Typography variant="h3" component="h2" sx={{ fontSize: { xs: "1.5rem", md: "2.1rem" }, mb: 1 }}>
        {titulo}
      </Typography>
      {texto && (
        <Typography color="text.secondary">{texto}</Typography>
      )}
    </Box>
  );
}

Encabezado.propTypes = {
  sobre: PropTypes.string.isRequired,
  titulo: PropTypes.string.isRequired,
  texto: PropTypes.string,
};

// Una función del sistema: recuadro con el color de su área.
function TarjetaFuncion({ icono, color, titulo, texto }) {
  return (
    <Box
      sx={(t) => ({
        ...t.recuadro(color),
        height: "100%",
        p: { xs: 2, md: 2.5 },
        transition: "transform 0.25s ease",
        "@media (hover: hover)": { "&:hover": { transform: "translateY(-4px)" } },
        "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } },
      })}
    >
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.25 }}>
        <Box sx={(t) => t.iconoDeRecuadro(color, 38)}>{icono}</Box>
        <Typography variant="h6" component="h3" sx={{ color: "text.primary" }}>
          {titulo}
        </Typography>
      </Stack>
      <Typography variant="body2" color="text.secondary">
        {texto}
      </Typography>
    </Box>
  );
}

TarjetaFuncion.propTypes = {
  icono: PropTypes.node.isRequired,
  color: PropTypes.string.isRequired,
  titulo: PropTypes.string.isRequired,
  texto: PropTypes.string.isRequired,
};

// Un teléfono con dos avisos de ejemplo, para mostrar cómo se ven.
function MaquetaAvisos() {
  const avisos = [
    {
      cuando: "ahora",
      titulo: "Nueva solicitud de cotización",
      texto: "Carlos Mendoza pidió 3 equipos por 5 días.",
    },
    {
      cuando: "hace 2 h",
      titulo: "Equipos por vencer hoy",
      texto: "2 facturas vencen hoy. Toca para ver a quién llamar.",
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 340,
        mx: "auto",
        p: 1.5,
        borderRadius: "36px",
        border: "2px solid",
        borderColor: "divider",
        bgcolor: "background.default",
        boxShadow: (t) => `0 24px 48px -16px ${alpha(t.palette.common.black, 0.35)}`,
      }}
    >
      <Box
        sx={{
          borderRadius: "26px",
          bgcolor: "background.paper",
          px: 1.5,
          pt: 2.5,
          pb: 2,
        }}
      >
        <Typography
          align="center"
          sx={{ fontSize: "2.4rem", fontWeight: 300, lineHeight: 1, color: "text.primary" }}
        >
          9:41
        </Typography>
        <Typography align="center" variant="caption" color="text.secondary" sx={{ display: "block", mb: 2 }}>
          La pantalla está bloqueada
        </Typography>

        <Stack spacing={1.25}>
          {avisos.map((a) => (
            <Box
              key={a.titulo}
              sx={{
                display: "flex",
                gap: 1.25,
                p: 1.5,
                borderRadius: 3,
                bgcolor: "background.elevated",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box
                sx={(t) => ({
                  ...t.iconoDeRecuadro(t.palette.custom.accent, 36),
                  bgcolor: alpha(t.palette.custom.accent, 0.18),
                })}
              >
                <NotificationsActiveIcon sx={{ fontSize: 20 }} />
              </Box>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Stack direction="row" justifyContent="space-between" spacing={1}>
                  <Typography variant="caption" color="text.secondary" noWrap>
                    MI NEGOCIO.COM
                  </Typography>
                  <Typography variant="caption" color="text.secondary" noWrap>
                    {a.cuando}
                  </Typography>
                </Stack>
                <Typography variant="body2" sx={{ fontWeight: 700, color: "text.primary" }}>
                  {a.titulo}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {a.texto}
                </Typography>
              </Box>
            </Box>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}
