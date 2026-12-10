import {
  Box,
  Button,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

export default function ModalDemo({ open, onClose }) {
  const navigate = useNavigate();

  return (
    <>
      <Dialog open={open} onClose={onClose}>
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <InfoIcon  />
          Acceso Demo
        </DialogTitle>

        <DialogContent>
          <DialogContentText component="div">
            <Box>
              <Typography variant="body1">
                Entra como visitante, <strong>sin registro ni contraseña</strong>,
                y usa el panel completo de administración.
              </Typography>
              <Typography
                variant="body1"
                sx={{ mt: 3, fontWeight: "bold"}}
              >
                ¡Crea tu producto y comienza a probar la app!
              </Typography>

              <Typography variant="body2" sx={{ mt: 1 }}>
                🛠️ ¡Pruébala completamente! Cada sección fue pensada para
                ofrecer una experiencia real de administración de contenido.
              </Typography>
            </Box>
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Ver la tienda</Button>
          <Button onClick={() => navigate("/acceso")} variant="contained">
            Entrar al panel
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

ModalDemo.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
