import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static', // Cambiar de 'server' a 'static'
  // Elimina la línea del adapter si tenías @astrojs/node
});