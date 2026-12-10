import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ref, onValue } from "firebase/database";
import { database } from "./Components/Firebase/Firebase.js";
import Landing from "./Views/Landing/Landing";
import Home from "./Views/Home/Home";
import Detail from "./Views/Detail/Detail";
import AdminForms from "./Views/AdminForms/AdminForms";
import VistaCotizacion from "./Views/VistaCotizacion/VistaCotizacion";
import VistaCuentaDeCobro from "./Views/VistaCuentaDeCobro/VistaCuentaDeCobro";
import VistaCuentasCobro from "./Views/VistaCuentasCobro/VistaCuentasCobro";
import VistaEquipos from "./Views/VistaEquipos/VistaEquipos";
import VistaUsuarios from "./Views/VistaUsuarios/VistaUsuarios";
import VistaNoAutorizada from "./Views/VistaNoAutorizada/VistaNoAutorizada";
import VistaCart from "./Views/VistaCart/VistaCart";
import KioskHome from "./Views/KioskHome/KioskHome";
import KioskDetail from "./Views/KioskDetail/KioskDetail";
import KioskCart from "./Views/KioskCart/KioskCart";
import VistaCotizacionesAdmin from "./Views/VistaCotizacionesAdmin/VistaCotizacionesAdmin";
import VistaClientes from "./Views/VistaClientes/VistaClientes";
import VistaClienteDetalle from "./Views/VistaClienteDetalle/VistaClienteDetalle";
import VistaSeguimientoClientes from "./Views/VistaSeguimientoClientes/VistaSeguimientoClientes";
import VistaAcceso from "./Views/VistaAcceso/VistaAcceso";
import { Routes, Route } from "react-router-dom";
import { ProtectedRoutes } from "./Components/ProtectedRoutes/ProtectedRoutes";
import NavBar from "./Components/NavBar/NavBar";
import KioskScreensaver from "./Components/KioskScreensaver/KioskScreensaver.jsx";
import { addToCart } from "./Store/Slices/cartSlice.js";
import { setCliente } from "./Store/Slices/clienteSlice";

function App() {
  const location = useLocation();
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const cliente = useSelector((state) => state.cliente);
  const initialized = useRef(false);
  const lastQuotationIdRef = useRef(null);
  const isKioskRoute = location.pathname.toLowerCase().includes("kiosk");

  useEffect(() => {
    // en modo kiosk el estado vive solo en Redux: no se hidrata desde localStorage
    if (isKioskRoute) return;

    if (items.length === 0) {
      const storedCart = localStorage.getItem("cart");
      if (storedCart) {
        const parsed = JSON.parse(storedCart);
        parsed.items.forEach((item) => {
          dispatch(addToCart(item));
        });
      }
    }

    const isClienteVacio =
      ["tipo", "nombre", "telefono", "identificacion"].every(
        (campo) => (cliente[campo] ?? "") === "",
      ) &&
      Object.values(cliente.direccion || {}).every((v) => v === "");
    if (isClienteVacio) {
      const storedCliente = localStorage.getItem("datosCliente");

      if (storedCliente) {
        const parsedCliente = JSON.parse(storedCliente);
        dispatch(setCliente(parsedCliente));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo debe hidratar una vez al montar la app
  }, [dispatch]);

  useEffect(() => {
    // en modo kiosk el carrito no se persiste: es de un solo cliente a la vez
    if (isKioskRoute) return;

    if (items.length > 0) {
      localStorage.setItem("cart", JSON.stringify({ items }));
    } else {
      localStorage.removeItem("cart");
    }
  }, [items, isKioskRoute]);

  // La campanita de solicitudes nuevas.
  //
  // Antes esto escuchaba TODAS las cotizaciones para enterarse de que había una
  // nueva: cada arranque de la app descargaba el historial entero, incluso para
  // quien solo entraba a facturación. Ahora las cotizaciones viven en Firestore
  // (ver Components/AdminCotizaciones/cotizacionesDb.js) y acá solo se escucha
  // el TIMBRE: un dato de dos campos en la base en tiempo real que la Cloud
  // Function crearCotizacion cambia con cada solicitud. Enterarse ya no cuesta
  // ninguna lectura de Firestore.
  //
  // El timbre no se apaga nunca. Cada dispositivo se acuerda de cuál fue el
  // último que le sonó: si el de la base es otro, suena y lo anota. Así dos
  // personas con la app abierta escuchan las dos, y quien abra después no se
  // encuentra con un timbre "ya usado" que no le suena.
  useEffect(() => {
    const timbreRef = ref(database, "timbreCotizaciones");

    const unsubscribe = onValue(timbreRef, (snapshot) => {
      const timbre = snapshot.val();
      const idSonado = timbre?.cotizacionId ?? null;

      // La primera lectura es el estado actual del timbre, no un pedido nuevo:
      // solo se anota, para no sonar cada vez que alguien abre la app.
      if (!initialized.current) {
        lastQuotationIdRef.current = idSonado;
        initialized.current = true;
        return;
      }

      if (!idSonado || idSonado === lastQuotationIdRef.current) return;

      lastQuotationIdRef.current = idSonado;

      const suppressNotificationSound =
        isKioskRoute || location.pathname.toLowerCase().includes("vistacart");

      if (!suppressNotificationSound) {
        const audio = new Audio("/notification.mp3");
        audio.play().catch(() => {});
      }
    });

    return () => unsubscribe();
  }, [location.pathname, isKioskRoute]);

  // La barra es de la tienda: las pantallas del personal tienen su encabezado.
  const conBarra = /^\/(home|detail|vistacart|kiosk)/i.test(location.pathname);

  return (
    <div>
      {conBarra && <NavBar />}

      {isKioskRoute && <KioskScreensaver timeout={45000} />}

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="/vistacart" element={<VistaCart />} />
        <Route path="/kioskhome" element={<KioskHome />} />
        <Route path="/kioskdetail/:id" element={<KioskDetail />} />
        <Route path="/kioskcart" element={<KioskCart />} />
        <Route path="/acceso" element={<VistaAcceso />} />
      <Route
        path="/adminforms"
        element={
          <ProtectedRoutes>
            <AdminForms />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/vistacotizacionesadmin"
        element={
          <ProtectedRoutes allowedRoles={["solicitudesCotizaciones"]}>
            <VistaCotizacionesAdmin />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/vistacotizacion"
        element={
          <ProtectedRoutes allowedRoles={["cotizacion"]}>
            <VistaCotizacion />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/vistacuentadecobro"
        element={
          <ProtectedRoutes allowedRoles={["cuentaCombro"]}>
            <VistaCuentaDeCobro />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/vistacuentascobro"
        element={
          <ProtectedRoutes allowedRoles={["cuentaCombro"]}>
            <VistaCuentasCobro />
          </ProtectedRoutes>
        }
      />
      {/* Crear, ver, editar y eliminar equipos, en una sola pantalla
          (2026-10-26; crear desde el 2026-10-29): la lista, crear, la
          ficha de uno y su editor, cada uno en su dirección. */}
      <Route
        path="/vistaequipos/:id?"
        element={
          <ProtectedRoutes allowedRoles={["eliminarEditarEquipos"]}>
            <VistaEquipos />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/vistaequipos/nuevo"
        element={
          <ProtectedRoutes allowedRoles={["crearEquipos"]}>
            <VistaEquipos creando />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/vistaequipos/:id/editar"
        element={
          <ProtectedRoutes allowedRoles={["eliminarEditarEquipos"]}>
            <VistaEquipos editando />
          </ProtectedRoutes>
        }
      />
      {/* Crear, ver, editar y eliminar usuarios, en una sola pantalla
          (2026-10-28). Una sola ruta: la lista, crear, la ficha y el
          editor cuelgan de ella (ver VistaUsuarios). */}
      <Route
        path="/vistausuarios/*"
        element={
          <ProtectedRoutes allowedRoles={["crearUsuarios", "eliminarUsuarios"]}>
            <VistaUsuarios />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/vistaclientes"
        element={
          <ProtectedRoutes allowedRoles={["clientes"]}>
            <VistaClientes />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/vistaclientes/:id"
        element={
          <ProtectedRoutes allowedRoles={["clientes"]}>
            <VistaClienteDetalle />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/vistaseguimientoclientes"
        element={
          <ProtectedRoutes allowedRoles={["gestionCartera"]}>
            <VistaSeguimientoClientes />
          </ProtectedRoutes>
        }
      />
      <Route path="/vistanoautorizada" element={<VistaNoAutorizada />} />
      </Routes>
    </div>
  );
}

export default App;
