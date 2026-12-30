import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** La vista previa responde como el servidor publicado: 404.html en las direcciones que no existen. */
const pagina404: Plugin = {
  name: 'pagina-404',
  configurePreviewServer(s) {
    return () => { s.middlewares.use((_, res) => { res.statusCode = 404; res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(readFileSync('dist/404.html')); }); };
  },
};

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), pagina404],
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
}));
