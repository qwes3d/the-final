// vite.config.js
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src', // use src as root
  build: {
    rollupOptions: {
      input: {
        main: 'src/index.html',
        funzone: 'src/funzone/index.html',
        favorites: 'src/favorites/index.html'
      }
    },
    outDir: '../dist', // optional: output goes to top-level /dist
    emptyOutDir: true
  }
});
