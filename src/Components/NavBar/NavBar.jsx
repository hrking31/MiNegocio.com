import { useDispatch } from "react-redux";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { clearSearchEquipo } from "../../Store/Slices/searchSlice";
import Logos from "../../assets/MiNegocio.svg";
import { useNavigate, useLocation } from "react-router-dom";
import CartContador from "../CartContador/CartContador.jsx";

// LA BARRA DE LA TIENDA: logo, título y el carrito. Solo la usa la
// tienda (AppTienda). Hasta el 2026-11-07 la app era una sola y la barra se
// escondía en las pantallas del personal; ahora el personal tiene su propia
// app, sin barra.
export default function MenuAppBar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery("(max-width:915px)");
  const isKioskMode = location.pathname.startsWith("/kiosk");

  const handleLogoClick = () => {
    dispatch(clearSearchEquipo());
    navigate(isKioskMode ? "/kioskhome" : "/home");
  };

  const handlecartClick = () => {
    if (isKioskMode) {
      navigate("/kioskcart");
    } else {
      navigate("/vistacart");
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="fixed"
        sx={{
          top: isSmallScreen ? "auto" : 0,
          bottom: isSmallScreen ? 0 : "auto",
          boxShadow: theme.shadows[4],
          zIndex: theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar
          sx={{
            minHeight: {
              xs: "56px !important",
              sm: "64px !important",
              lg: "72px !important",
            },
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 2,
          }}
        >
          <Box
            onClick={handleLogoClick}
            sx={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
                          <img
                src={Logos}
                alt="logo"
                style={{
                  display: "block",
                  height: "clamp(32px, 3vw, 48px)",
                  width: "clamp(32px, 3vw, 48px)",
                  objectFit: "cover",
                }}
              />
          </Box>

          <Typography
            variant="h1"
            component="div"
            sx={{
              flexGrow: 1,
              textAlign: "center",
            }}
          >
            {isSmallScreen ? "Mi negocio" : "Mi negocio.com"}
          </Typography>

          <IconButton
            onClick={handlecartClick}
            disableRipple
            sx={{
              cursor: "pointer",
              p: 0.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              // Mismo color que el título del NavBar (h1), no "primary.light"
              // (ese token cambia de tema en tema y no está pensado para esto).
              color: theme.palette.custom.navbarText,
              "&:hover": {
                backgroundColor: "transparent",
              },
              "&:focus": {
                outline: "none",
              },
            }}
          >
            <CartContador />
          </IconButton>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
