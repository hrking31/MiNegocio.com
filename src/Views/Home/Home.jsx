import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { fetchEquiposData } from "../../Store/Slices/equiposSlice";
import Drawer from "../../Components/Drawer/Drawer.jsx";
import ModalDemo from "../../Components/ModalDemo/ModalDemo.jsx";

// La tienda: se ve siempre, haya o no una sesión de visitante abierta.
export default function Home() {
  const dispatch = useDispatch();
  const location = useLocation();
  const equipos = useSelector((state) => state.equipos.equipos); //solo realiza consulta al cargar la pagina
  const shouldOpen = location.state?.mostrarModal === true;
  const [open, setOpen] = useState(shouldOpen);

  useEffect(() => {
    if (equipos.length === 0) {
      dispatch(fetchEquiposData()); // Solo se hace la consulta si `equipos` está vacío
    }
  }, [dispatch, equipos]);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Drawer />
      <ModalDemo open={open} onClose={handleClose} />
    </>
  );
}
