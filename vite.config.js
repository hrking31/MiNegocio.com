/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  // La demo corre en el plan gratuito: sin Storage ni funciones en la nube.
  // Estos dos módulos los reemplazan (ver src/demo/).
  resolve: {
    alias: {
      "firebase/storage": fileURLToPath(new URL("./src/demo/almacen.js", import.meta.url)),
      "firebase/functions": fileURLToPath(new URL("./src/demo/funciones.js", import.meta.url)),
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "prompt",
      injectRegister: null,
      devOptions: {
        enabled: true,
      },
      workbox: {
        // El ayudante de los avisos (public/firebase-messaging-sw.js) queda
        // FUERA de la caché de la PWA. Son dos service workers distintos: si
        // este se guardara en caché, el navegador podría seguir usando una
        // versión vieja aunque se despliegue una nueva, y los avisos dejarían
        // de llegar sin que nada avise.
        globIgnores: ["**/firebase-messaging-sw.js", "**/og-image.png"],
      },
      manifest: {
        id: "/",
        name: "Mi negocio.com",
        short_name: "Mi Negocio",
        description:
          "La solución todo en uno para gestionar tu negocio, productos, y clientes.",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#ffffff",
        icons: [
          {
            src: "/web-app-manifest-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/web-app-manifest-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/web-app-manifest-maskable-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules") && id.includes("firebase")) {
            return "firebase";
          }
          if (id.includes("node_modules") && id.includes("jspdf")) {
            return "jspdf";
          }
        },
      },
    },
  },
  // Configuración de Vitest (motor de pruebas).
  test: {
    // jsdom simula un navegador en Node para poder renderizar componentes.
    environment: "jsdom",
    // Deja usar describe/it/expect sin importarlos en cada archivo de test.
    globals: true,
    // Se ejecuta antes de cada archivo de test (carga los matchers de jest-dom).
    setupFiles: "./src/test/setup.js",
    // No procesar CSS en los tests: no aporta y los hace más lentos.
    css: false,
    // Las pruebas de pantalla dibujan formularios grandes y escriben campo por
    // campo. Con los 5 segundos que trae de fábrica, algunas fallaban por
    // tiempo al correr todas juntas —no por un error, solo por lentitud—.
    testTimeout: 20000,
    // Como mucho 3 procesos a la vez: sin límite, este PC se queda sin memoria.
    maxWorkers: 3,
  },
});
