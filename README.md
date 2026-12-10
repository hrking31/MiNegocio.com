**Español** · [English](README.en.md)

<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo/logo-oscuro.svg">
    <img alt="Mi negocio.com" src="docs/logo/logo-claro.svg" width="420">
  </picture>
</h1>

<p align="center">Alquiler, cotizaciones y cobros en un solo lugar</p>

<p align="center">
  <a href="https://mi-negocio-30949.web.app"><strong>Visitar el sitio →</strong></a>
</p>

Sistema para negocios que alquilan equipos: los clientes arman su pedido en la tienda y el negocio lo cotiza, factura y le hace seguimiento desde un panel. Se entra como visitante, sin registro.

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" alt="React 18">
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" alt="Vite 6">
  <img src="https://img.shields.io/badge/MUI-5-007FFF?logo=mui&logoColor=white" alt="MUI 5">
  <img src="https://img.shields.io/badge/Firebase-12-FFCA28?logo=firebase&logoColor=black" alt="Firebase 12">
  <img src="https://img.shields.io/badge/PWA-instalable-5A0FC8?logo=pwa&logoColor=white" alt="PWA">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Desplegar_en-Firebase_Hosting-FFCA28?logo=firebase&logoColor=black" alt="Desplegar en Firebase Hosting">
</p>

## Capturas

<p align="center">
  <img src="docs/capturas/pc-panel.png" alt="Panel de gestión en un computador" width="100%">
</p>

<p align="center">
  <img src="docs/capturas/pc-cotizacion.png" alt="Formulario de cotización en un computador" width="100%">
</p>

<p align="center">
  <img src="docs/capturas/movil-acceso.png" alt="Entrada como visitante en un celular" width="28%">
  &nbsp;&nbsp;
  <img src="docs/capturas/movil-panel.png" alt="Panel de gestión en un celular" width="28%">
  &nbsp;&nbsp;
  <img src="docs/capturas/movil-cotizacion.png" alt="Cotización en un celular" width="28%">
</p>

## Funciones

| | |
|---|---|
| 🛒 **Tienda** | Catálogo, buscador y carrito; el pedido llega por WhatsApp y al panel |
| 📺 **Modo kiosco** | La tienda en una pantalla para el mostrador |
| 🧾 **Cotizaciones** | Solicitudes de la tienda y documentos en PDF |
| 💰 **Cuentas de cobro** | Creación, búsqueda y PDF |
| 👥 **Clientes y facturas** | Fichas, abonos, devoluciones y seguimiento de cartera |
| 🔧 **Equipos** | Crear, editar y eliminar, con fotos |
| 🪪 **Usuarios** | Roles y permisos (en este sitio, usuarios de muestra) |
| 🌙 **Modo claro y oscuro** | En computador y celular |

Los datos son compartidos entre todos los visitantes: no escribas datos reales.

## Tecnologías

React · Vite · Material UI · Redux Toolkit · React Router · Firebase (Authentication, Firestore, Realtime Database, Hosting) · App Check · jsPDF · PWA · Vitest

## Cómo funciona

1. El cliente elige equipos en la tienda y envía su solicitud.
2. El negocio la ve en el panel y prepara la cotización.
3. Registra el cliente, sus facturas, abonos y devoluciones.
4. El panel muestra equipos alquilados y pagos pendientes.

Todo funciona en el plan gratuito de Firebase, sin funciones en la nube: las fotos se comprimen y se guardan en la base de datos.

## Probar en local

Necesitas Node.js 20 o superior y un proyecto de Firebase.

```bash
git clone https://github.com/hrking31/MiNegocio.com.git
cd MiNegocio.com
npm install
npm run dev
```

Antes de arrancar, en la consola de Firebase:

1. Activa el acceso **Anónimo** en Authentication.
2. Crea Firestore y Realtime Database, y publica las reglas: `firebase deploy --only firestore:rules,database`.
3. Crea `src/Components/Firebase/firebaseConfig.js`:

```js
export default {
  apiKey: "…",
  authDomain: "…",
  databaseURL: "…",
  projectId: "…",
  storageBucket: "…",
  messagingSenderId: "…",
  appId: "…",
};
```

4. En `src/Components/Firebase/appCheckConfig.js`, pon tu clave de reCAPTCHA Enterprise o déjala vacía.

## Variables de entorno

No usa variables de entorno: la configuración va en los dos archivos del paso anterior.

## Pruebas

| Comando | Qué hace |
|---|---|
| `npm run test:run` | Corre las pruebas |
| `npm run test:coverage` | Pruebas con cobertura |
| `npm run lint` | Revisa el estilo del código |

## Licencia

El código se publica bajo la licencia [MIT](LICENSE). © 2026 Hernando Rey. El dibujo de las manos del logo es de [Font Awesome Free](https://fontawesome.com/license/free) (CC BY 4.0). Los logos de medios de pago pertenecen a sus dueños y no los cubre la licencia.

---

<p align="center">
  <a href="https://hernandorey-31.web.app/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/firma-es-oscuro.svg">
      <img alt="Hernando Rey, Desarrollador Full Stack e Ingeniero Electrónico" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/firma-es-claro.svg" width="100%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://hernandorey-31.web.app/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-portafolio-oscuro.svg"><img alt="Portafolio" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-portafolio-claro.svg" height="41"></picture></a>
  <a href="https://www.linkedin.com/in/hernandorey/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-linkedin-oscuro.svg"><img alt="LinkedIn" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-linkedin-claro.svg" height="41"></picture></a>
  <a href="https://github.com/hrking31"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-github-oscuro.svg"><img alt="GitHub" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-github-claro.svg" height="41"></picture></a>
  <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=hrking31@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-correo-oscuro.svg"><img alt="hrking31@gmail.com" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-correo-claro.svg" height="41"></picture></a>
</p>
