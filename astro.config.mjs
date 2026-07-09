// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Sitio de usuario de GitHub Pages -> se sirve en la raíz del dominio.
// https://andersonfuentesp.github.io/
export default defineConfig({
  site: 'https://andersonfuentesp.github.io',
  base: '/',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
