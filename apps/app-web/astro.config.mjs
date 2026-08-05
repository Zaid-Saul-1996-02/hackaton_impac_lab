// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// Configuración de la app.
//
// output: 'static' = todas las rutas se PRERENDERIZAN por defecto.
// El adaptador de Node (modo standalone) está presente igualmente porque el
// endpoint del chat necesita servidor: una isla de cliente no puede llamar a
// Claude sin exponer la API key.
//
// Para que UNA ruta se renderice en el servidor (solo /api/chat), esa ruta
// declara en su frontmatter:  export const prerender = false;
export default defineConfig({
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  // Sin integraciones de UI, sin Tailwind, sin librerías de iconos.
  integrations: [],
  build: {
    // Un solo archivo de estilos: el sitio tiene que cargar con conexión mala.
    inlineStylesheets: 'auto',
  },
  server: {
    port: 4321,
    host: true,
  },
});
