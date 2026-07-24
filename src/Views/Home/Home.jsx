import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { fetchEquiposData } from "../../Store/Slices/equiposSlice";
import { useAuth } from "../../Context/useAuth";
import Drawer from "../../Components/Drawer/Drawer.jsx";
import ModalDemo from "../../Components/ModalDemo/ModalDemo.jsx";
import LoadingLogo from "../../Components/LoadingLogo/LoadingLogo";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const esVistaHome = searchParams.get("vistahome") === "si";
  const { user, loading } = useAuth();
  const equipos = useSelector((state) => state.equipos.equipos); //solo realiza consulta al cargar la pagina
  const shouldOpen = location.state?.mostrarModal === true;
  const [open, setOpen] = useState(shouldOpen);

  useEffect(() => {
    if (equipos.length === 0) {
      dispatch(fetchEquiposData()); // Solo se hace la consulta si `equipos` está vacío
    }
  }, [dispatch, equipos]);

  useEffect(() => {
    if (!loading && user && !esVistaHome) {
      navigate("/adminforms", { replace: true });
    }
  }, [user, loading, esVistaHome, navigate]);

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return <LoadingLogo />;
  }

  return (
    <>
      <Drawer />
      <ModalDemo open={open} onClose={handleClose} />
    </>
  );
}
