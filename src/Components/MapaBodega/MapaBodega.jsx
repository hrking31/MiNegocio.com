import PropTypes from "prop-types";
import { Box } from "@mui/material";

// EL MAPA DE LA BODEGA, de Google Maps. Uno solo para toda la tienda: la
// columna izquierda del computador y "Dónde estamos" del menú del celular
// (2026-11-06).
const MAPA =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d692.3287768407203!2d-74.79564608597019!3d11.008355068301533!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ef42d9a57389ed3%3A0x55833121217e52bf!2sCra.%2068%20%2374-158%2C%20Nte.%20Centro%20Historico%2C%20Barranquilla%2C%20Atl%C3%A1ntico!5e0!3m2!1ses-419!2sco!4v1753979151953!5m2!1ses-419!2sco";

export default function MapaBodega({ alto = 400 }) {
  return (
    <Box sx={{ width: "100%", height: alto, overflow: "hidden", display: "flex", justifyContent: "center" }}>
      <iframe
        title="Ubicación de Mi negocio.com"
        src={MAPA}
        style={{ border: 0, width: "100%", height: "100%" }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </Box>
  );
}

MapaBodega.propTypes = {
  alto: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};
