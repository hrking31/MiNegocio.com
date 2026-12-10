import {
  Box,
  Typography,
  IconButton,
  useMediaQuery,
  Tooltip,
  useTheme,
} from "@mui/material";
import Instagram from "@mui/icons-material/Instagram";
import Facebook from "@mui/icons-material/Facebook";
import Email from "@mui/icons-material/Email";
import Business from "@mui/icons-material/Business";
import RecaptchaNotice from "../RecaptchaNotice/RecaptchaNotice";

export default function Footer() {
  const theme = useTheme();
  const isSmall = useMediaQuery("(max-width:600px)");

  return (
    <Box
      component="footer"
      sx={{
        textAlign: "center",
        // mt: 6,
        pt: 4,
        pb: 1,
        backgroundColor: theme.palette.footer.background,
        color: theme.palette.footer.text,
        borderTop: `1px solid ${theme.palette.divider}`,

        px: 2,
      }}
    >
      <Typography
        variant={isSmall ? "h6" : "h5"}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 1,
          color:
            theme.palette.custom.accent,
        }}
      >
        <Business
          sx={{
            color: theme.palette.custom.accent,
          }}
        />
        Mi negocio.com
      </Typography>

      <Typography variant="subtitle1" sx={{ mt: 0.5 }}>
        La solución todo en uno para gestionar tu negocio, productos y clientes.
      </Typography>

      <Box sx={{ mt: 1 }}>
        <Typography variant="subtitle2">
          📍 Cra. 68 #74-158, Barranquilla, Colombia.
        </Typography>
        <Typography variant="subtitle2">
          🕒 Lunes: 8:00 AM - 6:00 PM | Sábado: 8:00 AM - 2:00 PM
        </Typography>
      </Box>

      <Box
        sx={{
          mt: { xs: 0, md: 1 },
          display: "flex",
          justifyContent: "center",
          gap: 2,
        }}
      >
        <Tooltip title="Email">
          <IconButton
            href="mailto:hrking31@gmail.com"
            target="_blank"
            rel="noopener"
            sx={{
              color: theme.palette.custom.accent,
            }}
          >
            <Email />
          </IconButton>
        </Tooltip>
        <Tooltip title="Instagram">
          <IconButton
            href="https://www.instagram.com/hrking31?igsh=M3l1aW1tbzRmb2l5"
            target="_blank"
            rel="noopener"
            sx={{
              color: theme.palette.custom.accent,
            }}
          >
            <Instagram />
          </IconButton>
        </Tooltip>
        <Tooltip title="Facebook">
          <IconButton
            href="https://www.facebook.com/share/19vyzWCtg5/"
            target="_blank"
            rel="noopener"
            sx={{
              color: theme.palette.custom.accent,
            }}
          >
            <Facebook />
          </IconButton>
        </Tooltip>
      </Box>

      <Typography
        variant="copyright"
        sx={{
          color:
            theme.palette.custom.accent,
          mt: { xs: 0.5, md: 1 },
        }}
      >
        © {new Date().getFullYear()} Mi negocio.com. Todos los derechos
        reservados.
      </Typography>

      <RecaptchaNotice />
    </Box>
  );
}
