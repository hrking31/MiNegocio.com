[Español](README.md) · **English**

<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo/logo-oscuro.svg">
    <img alt="Mi negocio.com" src="docs/logo/logo-claro.svg" width="420">
  </picture>
</h1>

<p align="center">Rentals, quotes and billing in one place</p>

<p align="center">
  <a href="https://mi-negocio-30949.web.app"><strong>Visit the site →</strong></a>
</p>

A system for equipment rental businesses: customers build their order in the store, and the business quotes, bills and follows up from an admin panel. Enter as a visitor, no sign-up.

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" alt="React 18">
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" alt="Vite 6">
  <img src="https://img.shields.io/badge/MUI-5-007FFF?logo=mui&logoColor=white" alt="MUI 5">
  <img src="https://img.shields.io/badge/Firebase-12-FFCA28?logo=firebase&logoColor=black" alt="Firebase 12">
  <img src="https://img.shields.io/badge/PWA-installable-5A0FC8?logo=pwa&logoColor=white" alt="PWA">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Deploy_to-Firebase_Hosting-FFCA28?logo=firebase&logoColor=black" alt="Deploy to Firebase Hosting">
</p>

## Screenshots

<p align="center">
  <img src="docs/capturas/pc-panel.png" alt="Management panel on a computer" width="100%">
</p>

<p align="center">
  <img src="docs/capturas/pc-cotizacion.png" alt="Quote form on a computer" width="100%">
</p>

<p align="center">
  <img src="docs/capturas/movil-acceso.png" alt="Visitor sign-in on a phone" width="28%">
  &nbsp;&nbsp;
  <img src="docs/capturas/movil-panel.png" alt="Management panel on a phone" width="28%">
  &nbsp;&nbsp;
  <img src="docs/capturas/movil-cotizacion.png" alt="Quote on a phone" width="28%">
</p>

## Features

| | |
|---|---|
| 🛒 **Store** | Catalogue, search and cart; orders reach WhatsApp and the panel |
| 📺 **Kiosk mode** | The store on a counter screen |
| 🧾 **Quotes** | Requests from the store and PDF documents |
| 💰 **Billing statements** | Create, search and export to PDF |
| 👥 **Customers and invoices** | Records, payments, returns and receivables follow-up |
| 🔧 **Equipment** | Create, edit and delete, with photos |
| 🪪 **Users** | Roles and permissions (sample users on this site) |
| 🌙 **Light and dark mode** | Desktop and mobile |

Data is shared by all visitors: do not enter real information. The interface is in Spanish.

## Tech stack

React · Vite · Material UI · Redux Toolkit · React Router · Firebase (Authentication, Firestore, Realtime Database, Hosting) · App Check · jsPDF · PWA · Vitest

## How it works

1. The customer picks equipment in the store and sends a request.
2. The business sees it in the panel and prepares the quote.
3. It records the customer, invoices, payments and returns.
4. The panel shows rented equipment and pending payments.

Everything runs on Firebase's free plan, without Cloud Functions: photos are compressed and stored in the database.

## Run locally

You need Node.js 20 or later and a Firebase project.

```bash
git clone https://github.com/hrking31/MiNegocio.com.git
cd MiNegocio.com
npm install
npm run dev
```

Before starting, in the Firebase console:

1. Enable **Anonymous** sign-in in Authentication.
2. Create Firestore and Realtime Database, and deploy the rules: `firebase deploy --only firestore:rules,database`.
3. Create `src/Components/Firebase/firebaseConfig.js`:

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

4. In `src/Components/Firebase/appCheckConfig.js`, set your reCAPTCHA Enterprise key or leave it empty.

## Environment variables

None: configuration lives in the two files above.

## Tests

| Command | What it does |
|---|---|
| `npm run test:run` | Runs the tests |
| `npm run test:coverage` | Tests with coverage |
| `npm run lint` | Checks code style |

## License

The code is released under the [MIT](LICENSE) license. © 2026 Hernando Rey. The hands in the logo come from [Font Awesome Free](https://fontawesome.com/license/free) (CC BY 4.0). Payment method logos belong to their owners and are not covered by the license.

---

<p align="center">
  <a href="https://hernandorey-31.web.app/en">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/firma-en-oscuro.svg">
      <img alt="Hernando Rey, Full Stack Developer and Electronics Engineer" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/firma-en-claro.svg" width="100%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://hernandorey-31.web.app/en"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-portfolio-oscuro.svg"><img alt="Portfolio" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-portfolio-claro.svg" height="41"></picture></a>
  <a href="https://www.linkedin.com/in/hernandorey/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-linkedin-oscuro.svg"><img alt="LinkedIn" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-linkedin-claro.svg" height="41"></picture></a>
  <a href="https://github.com/hrking31"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-github-oscuro.svg"><img alt="GitHub" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-github-claro.svg" height="41"></picture></a>
  <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=hrking31@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-correo-oscuro.svg"><img alt="hrking31@gmail.com" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-correo-claro.svg" height="41"></picture></a>
</p>
